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

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import junit.framework.TestCase;

/**
 * Every HTTP method keeps the path of the HTTP address, as a runtime served
 * under a path prefix by a reverse proxy needs.
 */
public class HttpAddressPathPrefixTest extends TestCase {

    private static final String QUERY_ID = "0195d6a8-7c3e-7b54-9d1f-2a6c4e8b0f13";

    private HttpServer httpServer;
    private final AtomicReference<String> lastPath = new AtomicReference<>();

    @Override
    protected void setUp() throws Exception {
        super.setUp();
        httpServer = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        httpServer.createContext("/", this::handle);
        httpServer.start();
    }

    @Override
    protected void tearDown() throws Exception {
        httpServer.stop(0);
        super.tearDown();
    }

    private void handle(HttpExchange exchange) throws IOException {
        String path = exchange.getRequestURI().getRawPath();
        lastPath.set(path);
        exchange.getRequestBody().readAllBytes();
        byte[] body = responseFor(path).getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(path.endsWith("/refresh") ? 201 : 200, body.length == 0 ? -1 : body.length);
        exchange.getResponseBody().write(body);
        exchange.close();
    }

    private static String responseFor(String path) {
        if (path.endsWith("/health")) {
            return "ok";
        }
        if (path.endsWith("/v1/ready")) {
            return "ready";
        }
        if (path.endsWith("/v1/status")) {
            return "[]";
        }
        if (path.endsWith("/v1/search")) {
            return "{\"results\":[],\"duration_ms\":1}";
        }
        if (path.endsWith("/v1/sql/active")) {
            return "{\"queries\":[]}";
        }
        if (path.endsWith("/v1/nsql")) {
            return "{\"schema\":{\"fields\":[]},\"data\":[]}";
        }
        return "";
    }

    private SpiceClient newClient(String suffix) throws Exception {
        return SpiceClient.builder()
                .withHttpAddress(new URI("http://localhost:" + httpServer.getAddress().getPort() + suffix))
                .build();
    }

    private void assertEveryMethodKeepsThePrefix(String suffix) throws Exception {
        List<String> paths = new ArrayList<>();
        try (SpiceClient client = newClient(suffix)) {
            client.isHealthy();
            paths.add(lastPath.get());
            client.isReady();
            paths.add(lastPath.get());
            client.runtimeStatus();
            paths.add(lastPath.get());
            client.search(new SearchRequest("hello"));
            paths.add(lastPath.get());
            client.listActiveQueries();
            paths.add(lastPath.get());
            client.cancelActiveQuery(QUERY_ID);
            paths.add(lastPath.get());
            client.nsql(new NsqlRequest("how many rows?"));
            paths.add(lastPath.get());
            client.refreshDataset("taxi_trips");
            paths.add(lastPath.get());
        }
        assertEquals(Arrays.asList(
                "/spice/health",
                "/spice/v1/ready",
                "/spice/v1/status",
                "/spice/v1/search",
                "/spice/v1/sql/active",
                "/spice/v1/sql/" + QUERY_ID + "/cancel",
                "/spice/v1/nsql",
                "/spice/v1/datasets/taxi_trips/acceleration/refresh"), paths);
    }

    public void testEndpointDropsAQueryOnTheHttpAddress() throws Exception {
        assertEquals("http://localhost:8090/spice/v1/ready",
                SpiceClient.endpoint(new URI("http://localhost:8090/spice/?x=1#f"), "/v1/ready").toString());
        assertEquals("http://[::1]:8090/v1/datasets/my%20table/acceleration/refresh",
                SpiceClient.endpoint(new URI("http://[::1]:8090"), "v1/datasets/my%20table/acceleration/refresh")
                        .toString());
    }

    public void testEndpointRejectsAnAddressWithoutAHost() throws Exception {
        for (String address : new String[] {"http:///p", "https:/p", "http:foo", "/rel"}) {
            try {
                URI uri = SpiceClient.endpoint(new URI(address), "/v1/search");
                fail(address + " must be rejected, got " + uri);
            } catch (URISyntaxException expected) {
                assertTrue(expected.getMessage().contains("scheme and a host"));
            }
        }
    }

    public void testHttpMethodsKeepThePathPrefix() throws Exception {
        assertEveryMethodKeepsThePrefix("/spice");
    }

    public void testHttpMethodsKeepThePathPrefixWithTrailingSlash() throws Exception {
        assertEveryMethodKeepsThePrefix("/spice/");
    }
}
