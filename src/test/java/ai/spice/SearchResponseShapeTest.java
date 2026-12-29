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
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutionException;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import junit.framework.TestCase;

/**
 * What {@link SpiceClient#search(SearchRequest)} makes of a {@code 200} from
 * {@code /v1/search}. The runtime always writes {@code results} and
 * {@code duration_ms}, and each match's {@code dataset} and {@code _score}, so
 * a body without them is not a search that found nothing.
 */
public class SearchResponseShapeTest extends TestCase {

    private HttpServer httpServer;
    private volatile String responseBody;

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
        exchange.getRequestBody().readAllBytes();
        byte[] bytes = responseBody.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(200, bytes.length);
        try (OutputStream out = exchange.getResponseBody()) {
            out.write(bytes);
        }
    }

    private SearchResponse search(String body) throws Exception {
        responseBody = body;
        try (SpiceClient client = SpiceClient.builder()
                .withHttpAddress(new URI("http://localhost:" + httpServer.getAddress().getPort()))
                .build()) {
            return client.search(new SearchRequest("tickets to Tokyo"));
        }
    }

    private void assertRejected(String body, String problem) throws Exception {
        try {
            SearchResponse response = search(body);
            fail("Expected ExecutionException for " + body + ", got "
                    + (response == null ? "null" : response.getResults().size() + " result(s)"));
        } catch (ExecutionException e) {
            assertTrue("message for " + body + " was: " + e.getMessage(),
                    e.getMessage().contains("malformed search response"));
            assertTrue("message for " + body + " was: " + e.getMessage(), e.getMessage().contains(problem));
        }
    }

    public void testEmptyObjectIsRejected() throws Exception {
        assertRejected("{}", "no \"results\"");
    }

    public void testErrorEnvelopeIsRejected() throws Exception {
        assertRejected("{\"error\":\"upstream timed out\"}", "no \"results\"");
    }

    public void testNullBodyIsRejected() throws Exception {
        assertRejected("null", "null, not an object");
    }

    public void testEmptyBodyIsRejected() throws Exception {
        assertRejected("", "null, not an object");
    }

    public void testArrayBodyIsRejected() throws Exception {
        assertRejected("[]", "an array, not an object");
    }

    public void testNullResultsIsRejected() throws Exception {
        assertRejected("{\"results\":null,\"duration_ms\":3}", "\"results\" that is null, not an array");
    }

    public void testMissingDurationIsRejected() throws Exception {
        assertRejected("{\"results\":[]}", "no \"duration_ms\"");
    }

    public void testTextDurationIsRejected() throws Exception {
        assertRejected("{\"results\":[],\"duration_ms\":\"soon\"}", "\"duration_ms\" that is a string, not a number");
    }

    public void testNullResultIsRejected() throws Exception {
        assertRejected("{\"results\":[null],\"duration_ms\":3}", "result 0 is null, not an object");
    }

    public void testResultWithoutDatasetIsRejected() throws Exception {
        assertRejected("{\"results\":[{\"dataset\":\"a\",\"_score\":0.5},{}],\"duration_ms\":3}",
                "result 1 has no \"dataset\"");
    }

    public void testResultWithoutScoreIsRejected() throws Exception {
        assertRejected("{\"results\":[{\"dataset\":\"a\"}],\"duration_ms\":3}", "result 0 has no \"_score\"");
    }

    public void testTextScoreIsRejected() throws Exception {
        assertRejected("{\"results\":[{\"dataset\":\"a\",\"_score\":\"high\"}],\"duration_ms\":3}",
                "result 0 has a \"_score\" that is a string, not a number");
    }

    public void testNullScoreIsRejected() throws Exception {
        assertRejected("{\"results\":[{\"dataset\":\"a\",\"_score\":null}],\"duration_ms\":3}",
                "result 0 has a \"_score\" that is null, not a number");
    }

    public void testBodyThatIsNotJsonIsRejected() throws Exception {
        assertRejected("<html>not what was asked for</html>", "malformed search response");
    }

    public void testSearchThatFoundNothingIsAnEmptyResponse() throws Exception {
        SearchResponse response = search("{\"results\":[],\"duration_ms\":0}");
        assertTrue(response.getResults().isEmpty());
        assertEquals(0L, response.getDurationMs());
    }

    public void testMatchWithOnlyTheFieldsTheRuntimeAlwaysWritesIsRead() throws Exception {
        SearchResponse response = search(
                "{\"results\":[{\"matches\":{\"body\":[\"a\"]},\"_score\":0.75,\"dataset\":\"docs\"}],"
                        + "\"duration_ms\":12,\"added_later\":true}");
        SearchMatch match = response.getResults().get(0);
        assertEquals(12L, response.getDurationMs());
        assertEquals("docs", match.getDataset());
        assertEquals(0.75, match.getScore(), 1e-12);
        assertEquals("a", match.getMatches().get("body").get(0));
        assertTrue(match.getData().isEmpty());
        assertTrue(match.getPrimaryKey().isEmpty());
    }

    public void testScoreUnderTheNameOlderRuntimesUsedIsRead() throws Exception {
        SearchResponse response = search("{\"results\":[{\"dataset\":\"docs\",\"score\":0.25}],\"duration_ms\":1}");
        assertEquals(0.25, response.getResults().get(0).getScore(), 1e-12);
    }
}
