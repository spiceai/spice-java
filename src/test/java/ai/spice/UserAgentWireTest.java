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

import java.net.InetSocketAddress;
import java.net.URI;
import java.util.concurrent.atomic.AtomicReference;

import com.sun.net.httpserver.HttpServer;

import org.apache.arrow.flight.FlightStream;

import junit.framework.TestCase;

/**
 * Tests that the user agent reaches the server in the User-Agent header.
 */
public class UserAgentWireTest extends TestCase {

    public void testFlightSendsUserAgentWithoutApiKey() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer();
                SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri()).build()) {
            drain(client);
            assertFalse(server.userAgents.isEmpty());
            for (String userAgent : server.userAgents) {
                assertTrue(userAgent, userAgent.startsWith(Config.getUserAgent() + " "));
            }
        }
    }

    public void testFlightSendsUserAgentWithApiKey() throws Exception {
        try (TestFlightSqlServer server = TestFlightSqlServer.withStaticApiKey("test-key");
                SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri())
                        .withApiKey("test-key").build()) {
            drain(client);
            assertFalse(server.userAgents.isEmpty());
            for (String userAgent : server.userAgents) {
                assertTrue(userAgent, userAgent.startsWith(Config.getUserAgent() + " "));
            }
        }
    }

    public void testFlightPrependsCustomUserAgent() throws Exception {
        try (TestFlightSqlServer server = new TestFlightSqlServer();
                SpiceClient client = SpiceClient.builder().withFlightAddress(server.flightUri())
                        .withUserAgent("my-app/1.2").build()) {
            drain(client);
            assertFalse(server.userAgents.isEmpty());
            for (String userAgent : server.userAgents) {
                assertTrue(userAgent, userAgent.startsWith("my-app/1.2 " + Config.getUserAgent() + " "));
            }
        }
    }

    private static void drain(SpiceClient client) throws Exception {
        try (FlightStream stream = client.sql("SELECT 1")) {
            while (stream.next()) {
                stream.getRoot().clear();
            }
        }
    }

    public void testHttpSendsUserAgent() throws Exception {
        assertEquals(Config.getUserAgent(), httpUserAgent(null));
    }

    public void testHttpPrependsCustomUserAgent() throws Exception {
        assertEquals("my-app/1.2 " + Config.getUserAgent(), httpUserAgent("my-app/1.2"));
    }

    private static String httpUserAgent(String custom) throws Exception {
        AtomicReference<String> seen = new AtomicReference<>();
        HttpServer httpServer = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        httpServer.createContext("/", exchange -> {
            seen.set(exchange.getRequestHeaders().getFirst("User-Agent"));
            exchange.getRequestBody().readAllBytes();
            exchange.sendResponseHeaders(201, -1);
            exchange.close();
        });
        httpServer.start();
        try {
            SpiceClientBuilder builder = SpiceClient.builder()
                    .withHttpAddress(new URI("http://localhost:" + httpServer.getAddress().getPort()));
            if (custom != null) {
                builder = builder.withUserAgent(custom);
            }
            try (SpiceClient client = builder.build()) {
                client.refreshDataset("taxi_trips");
                String onRefresh = seen.getAndSet(null);
                client.isReady();
                assertEquals(onRefresh, seen.get());
            }
            return seen.get();
        } finally {
            httpServer.stop(0);
        }
    }
}
