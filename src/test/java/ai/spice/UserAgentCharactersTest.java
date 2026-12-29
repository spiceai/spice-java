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

import junit.framework.TestCase;

/**
 * Tests which characters a custom user agent may hold.
 */
public class UserAgentCharactersTest extends TestCase {

    public void testCharacterThatCannotBeSentIsRejected() throws Exception {
        String[] userAgents = { "my-app/1.2\n", "my-app/1.2\r\nX-Other: 1", "my-app\u0007", "my\tapp",
                "my-app\u007f", "Acm\u00e9/1.0", "Acme\u2122/1.0" };
        for (String userAgent : userAgents) {
            try {
                SpiceClient.builder().withUserAgent(userAgent);
                fail("accepted " + describe(userAgent));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("printable ASCII"));
            }
        }
    }

    public void testRejectionNamesTheCharacter() throws Exception {
        try {
            SpiceClient.builder().withUserAgent("my-app/1.2\n");
            fail("accepted a line break");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("U+000A at index 10"));
        }
    }

    public void testConstructorRejectsTheSameCharacters() throws Exception {
        try {
            new SpiceClient(null, null, Config.getLocalFlightAddressUri(), Config.getLocalHttpAddressUri(), 3,
                    "my-app/1.2\n", Long.MAX_VALUE).close();
            fail("accepted a line break");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("printable ASCII"));
        }
    }

    public void testConstructorTakesNoUserAgent() throws Exception {
        new SpiceClient(null, null, Config.getLocalFlightAddressUri(), Config.getLocalHttpAddressUri(), 3,
                null, Long.MAX_VALUE).close();
    }

    public void testPrintableAsciiReachesTheRuntime() throws Exception {
        String userAgent = "Acme, Inc. (build 7; x86_64) ~app/1.2";
        AtomicReference<String> seen = new AtomicReference<>();
        HttpServer httpServer = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        httpServer.createContext("/", exchange -> {
            seen.set(exchange.getRequestHeaders().getFirst("User-Agent"));
            exchange.getRequestBody().readAllBytes();
            exchange.sendResponseHeaders(201, -1);
            exchange.close();
        });
        httpServer.start();
        try (SpiceClient client = SpiceClient.builder()
                .withHttpAddress(new URI("http://localhost:" + httpServer.getAddress().getPort()))
                .withUserAgent(userAgent).build()) {
            client.refreshDataset("taxi_trips");
            assertEquals(userAgent + " " + Config.getUserAgent(), seen.get());
        } finally {
            httpServer.stop(0);
        }
    }

    private static String describe(String userAgent) {
        StringBuilder out = new StringBuilder();
        for (char c : userAgent.toCharArray()) {
            out.append(c < ' ' || c > '~' ? String.format("\\u%04x", (int) c) : String.valueOf(c));
        }
        return out.toString();
    }
}
