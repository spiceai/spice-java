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

import org.apache.arrow.flight.FlightStream;

import junit.framework.TestCase;

/**
 * Tests that closing the in-process Flight SQL server waits for its handlers.
 */
public class TestFlightSqlServerCloseTest extends TestCase {

    public void testCloseWaitsForARunningDoGet() throws Exception {
        TestFlightSqlServer server = new TestFlightSqlServer();
        server.rowsPerBatch = 1;
        server.batchesPerEndpoint = 20_000;
        try (SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build()) {
            FlightStream stream = client.sql("SELECT 1");
            assertTrue(stream.next());
            stream.close();
        }
        server.close();
    }
}
