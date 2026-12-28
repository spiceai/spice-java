/*
Copyright 2024-2026 The Spice.ai OSS Authors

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
import java.net.http.HttpRequest;

import junit.framework.TestCase;

/**
 * {@code isHealthy()}, {@code isReady()} and {@code runtimeStatus()} must give
 * up on a runtime that accepts the connection but never answers.
 */
public class ProbeTimeoutTest extends TestCase {

    private static final URI HTTP_ADDRESS = URI.create("http://127.0.0.1:8090");

    public void testHealthProbeRequestHasTimeout() throws Exception {
        assertBounded(SpiceClient.buildProbeRequest(HTTP_ADDRESS, "/health", null));
    }

    public void testReadyProbeRequestHasTimeout() throws Exception {
        assertBounded(SpiceClient.buildProbeRequest(HTTP_ADDRESS, "/v1/ready", "key"));
    }

    public void testStatusRequestHasTimeout() throws Exception {
        assertBounded(SpiceClient.buildProbeRequest(HTTP_ADDRESS, "/v1/status", "key", "agent"));
    }

    private static void assertBounded(HttpRequest request) {
        assertTrue("a request without a timeout waits forever for the response: " + request.uri(),
                request.timeout().isPresent());
        assertFalse("timeout must be positive", request.timeout().get().isNegative()
                || request.timeout().get().isZero());
    }
}
