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

import java.net.URI;
import java.time.Duration;
import java.util.Collections;
import java.util.concurrent.atomic.AtomicInteger;

import org.apache.arrow.flight.FlightDescriptor;
import org.apache.arrow.flight.FlightInfo;
import org.apache.arrow.flight.FlightServer;
import org.apache.arrow.flight.Location;
import org.apache.arrow.flight.Result;
import org.apache.arrow.flight.sql.NoOpFlightSqlProducer;
import org.apache.arrow.flight.sql.impl.FlightSql;
import org.apache.arrow.memory.BufferAllocator;
import org.apache.arrow.memory.RootAllocator;
import org.apache.arrow.vector.ipc.ArrowReader;
import org.apache.arrow.vector.types.pojo.Schema;

import com.google.protobuf.Any;
import com.google.protobuf.ByteString;

import junit.framework.TestCase;

/**
 * Closing a prepared statement is an RPC like any other: it carries the
 * client's credentials and is bounded by the query timeout.
 */
public class PreparedStatementCloseTest extends TestCase {

    private static final String SQL = "SELECT * FROM t WHERE id = $1";

    private static void runQuery(SpiceClient client) throws Exception {
        try (ArrowReader reader = client.sqlWithParams(SQL, 7L)) {
            assertTrue(LocalFlightServerTest.countRows(reader) > 0);
        }
    }

    public void testCachedStatementIsClosedOnAHandshakeAuthenticatedRuntime() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer("testapp", "testapp|secret")) {
            try (SpiceClient client = SpiceClient.builder()
                    .withFlightAddress(server.flightUri())
                    .withApiKey("testapp|secret")
                    .build()) {
                runQuery(client);
                assertEquals(1, server.createPreparedStatementCalls.get());
            }
            assertEquals("closing the client closes the statement it prepared", 1,
                    server.closePreparedStatementCalls.get());
        }
    }

    public void testUncachedStatementIsClosedOnAHandshakeAuthenticatedRuntime() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer("testapp", "testapp|secret");
                SpiceClient client = SpiceClient.builder()
                        .withFlightAddress(server.flightUri())
                        .withApiKey("testapp|secret")
                        .withPreparedStatementCacheSize(0)
                        .build()) {
            runQuery(client);
            runQuery(client);
            assertEquals(2, server.createPreparedStatementCalls.get());
            assertEquals("each statement is closed once its query has run", 2,
                    server.closePreparedStatementCalls.get());
        }
    }

    public void testResetClosesCachedStatementsOnAHandshakeAuthenticatedRuntime() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer("testapp", "testapp|secret");
                SpiceClient client = SpiceClient.builder()
                        .withFlightAddress(server.flightUri())
                        .withApiKey("testapp|secret")
                        .build()) {
            runQuery(client);
            client.reset();
            assertEquals("reset closes the statement cached on the old connection", 1,
                    server.closePreparedStatementCalls.get());
        }
    }

    /** Prepares and plans statements, and never answers a request to close one. */
    private static final class NeverClosesProducer extends NoOpFlightSqlProducer {
        final AtomicInteger closeCalls = new AtomicInteger();

        @Override
        public void createPreparedStatement(FlightSql.ActionCreatePreparedStatementRequest request,
                CallContext context, StreamListener<Result> listener) {
            listener.onNext(new Result(Any.pack(FlightSql.ActionCreatePreparedStatementResult.newBuilder()
                    .setPreparedStatementHandle(ByteString.copyFromUtf8("ps-1"))
                    .build()).toByteArray()));
            listener.onCompleted();
        }

        @Override
        public FlightInfo getFlightInfoPreparedStatement(FlightSql.CommandPreparedStatementQuery command,
                CallContext context, FlightDescriptor descriptor) {
            return new FlightInfo(new Schema(Collections.emptyList()), descriptor, Collections.emptyList(), -1, -1);
        }

        @Override
        public void closePreparedStatement(FlightSql.ActionClosePreparedStatementRequest request,
                CallContext context, StreamListener<Result> listener) {
            closeCalls.incrementAndGet();
        }
    }

    public void testCloseIsBoundedByTheQueryTimeoutWhenTheRuntimeNeverAnswers() throws Exception {
        NeverClosesProducer producer = new NeverClosesProducer();
        Thread closer = null;
        try (BufferAllocator allocator = new RootAllocator();
                FlightServer server = FlightServer
                        .builder(allocator, Location.forGrpcInsecure("localhost", 0), producer).build().start()) {
            SpiceClient client = SpiceClient.builder()
                    .withFlightAddress(new URI("grpc://localhost:" + server.getPort()))
                    .withQueryTimeout(Duration.ofMillis(500))
                    .build();
            try (ArrowReader reader = client.sqlWithParams("SELECT 1")) {
                assertFalse(reader.loadNextBatch());
            }

            closer = new Thread(() -> {
                try {
                    client.close();
                } catch (Exception e) {
                    throw new IllegalStateException(e);
                }
            });
            closer.setDaemon(true);
            closer.start();
            closer.join(10_000);

            assertEquals(1, producer.closeCalls.get());
            assertFalse("close() returns once the query timeout has passed", closer.isAlive());
        } finally {
            if (closer != null) {
                closer.join(30_000);
            }
        }
    }
}
