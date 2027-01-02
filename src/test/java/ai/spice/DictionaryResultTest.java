/*
Copyright 2026 The Spice.ai OSS Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

package ai.spice;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

import org.apache.arrow.flight.FlightStream;
import org.apache.arrow.memory.BufferAllocator;
import org.apache.arrow.memory.RootAllocator;
import org.apache.arrow.vector.dictionary.Dictionary;
import org.apache.arrow.vector.dictionary.DictionaryProvider;
import org.apache.arrow.vector.ipc.ArrowReader;
import org.apache.arrow.vector.ipc.ArrowStreamWriter;

import static org.junit.Assert.assertThrows;

import junit.framework.TestCase;

/**
 * A dictionary-encoded result column is readable from every query method:
 * the reader holds the values its indices refer to.
 */
public class DictionaryResultTest extends TestCase {

    public void testSqlStreamsDictionaries() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer()) {
            server.dictionaryResult = true;
            try (SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build();
                    FlightStream stream = client.sql("SELECT id, color, tags FROM t")) {
                assertTrue(stream.next());
                DictionaryProvider provider = stream.getDictionaryProvider();
                Map<Long, Dictionary> dictionaries = new HashMap<>();
                for (long id : provider.getDictionaryIds()) {
                    dictionaries.put(id, provider.lookup(id));
                }
                DictionaryResults.assertDecodes(0, stream.getRoot(), dictionaries);
                assertFalse(stream.next());
            }
        }
    }

    public void testSqlWithParamsStreamsDictionaries() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer()) {
            server.dictionaryResult = true;
            try (SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build();
                    ArrowReader reader = client.sqlWithParams("SELECT id, color, tags FROM t WHERE id >= $1", 0)) {
                assertTrue(reader.loadNextBatch());
                DictionaryResults.assertDecodes(0, reader.getVectorSchemaRoot(), reader.getDictionaryVectors());
                assertFalse(reader.loadNextBatch());
            }
        }
    }

    public void testSqlWithParamsStreamsEachEndpointsDictionaries() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer()) {
            server.dictionaryResult = true;
            server.endpointCount = 3;
            try (SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build();
                    ArrowReader reader = client.sqlWithParams("SELECT id, color, tags FROM t WHERE id >= $1", 0)) {
                for (int endpoint = 0; endpoint < 3; endpoint++) {
                    assertTrue("endpoint " + endpoint, reader.loadNextBatch());
                    DictionaryResults.assertDecodes(endpoint, reader.getVectorSchemaRoot(),
                            reader.getDictionaryVectors());
                }
                assertFalse(reader.loadNextBatch());
            }
        }
    }

    public void testAsyncResultsStreamEachChunksDictionaries() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer();
                SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build()) {
            AsyncQuery query = client.query("SELECT id, color, tags FROM t");
            server.setAsyncQueryChunks(query.getQueryId(), Arrays.asList(chunk(0), chunk(1)),
                    2 * DictionaryResults.ROWS);
            try (ArrowReader reader = query.results()) {
                for (int chunk = 0; chunk < 2; chunk++) {
                    assertTrue("chunk " + chunk, reader.loadNextBatch());
                    DictionaryResults.assertDecodes(chunk, reader.getVectorSchemaRoot(),
                            reader.getDictionaryVectors());
                }
                assertFalse(reader.loadNextBatch());
            }
        }
    }

    public void testSqlWithParamsRefusesAnEndpointWithAnotherDictionaryType() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer()) {
            server.dictionaryResult = true;
            server.endpointCount = 2;
            server.laterEndpointVariantOffset = DictionaryResults.LARGE_COLORS;
            try (SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build()) {
                try (ArrowReader reader = client.sqlWithParams("SELECT id, color, tags FROM t WHERE id >= $1", 0)) {
                    assertTrue(reader.loadNextBatch());
                    IOException e = assertThrows(IOException.class, reader::loadNextBatch);
                    assertTrue(e.getMessage(), e.getMessage().contains("different value type"));
                }
                assertEquals(0, client.allocator().getAllocatedMemory());
            }
        }
    }

    public void testAsyncResultsRefuseAChunkWithAnotherDictionaryType() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer();
                SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build()) {
            AsyncQuery query = client.query("SELECT id, color, tags FROM t2");
            server.setAsyncQueryChunks(query.getQueryId(),
                    Arrays.asList(chunk(0), chunk(1 + DictionaryResults.LARGE_COLORS)), 2 * DictionaryResults.ROWS);
            try (ArrowReader reader = query.results()) {
                assertTrue(reader.loadNextBatch());
                IOException e = assertThrows(IOException.class, reader::loadNextBatch);
                assertTrue(e.getMessage(), e.getMessage().contains("different value type"));
            }
            assertEquals(0, client.allocator().getAllocatedMemory());
        }
    }

    private static byte[] chunk(int variant) throws Exception {
        try (BufferAllocator allocator = new RootAllocator(Long.MAX_VALUE);
                DictionaryResults.Result result = DictionaryResults.create(allocator, variant);
                ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            try (ArrowStreamWriter writer = new ArrowStreamWriter(result.root, result.dictionaries, out)) {
                writer.start();
                writer.writeBatch();
                writer.end();
            }
            return out.toByteArray();
        }
    }
}
