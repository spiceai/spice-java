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

import java.io.File;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.TimeUnit;

import junit.framework.TestCase;

/**
 * Tests how the SPICE_FLIGHT_URL and SPICE_HTTP_URL environment variables are
 * read. The variables are read once per JVM, so each case runs in its own.
 */
public class AddressEnvironmentTest extends TestCase {

    /** Prints the addresses a default and a Spice Cloud builder resolve. */
    public static void main(String[] args) throws Exception {
        System.out.println("local " + Config.getLocalFlightAddressUri() + " " + Config.getLocalHttpAddressUri());
        System.out.println("cloud " + Config.getCloudFlightAddressUri() + " " + Config.getCloudHttpAddressUri());
        SpiceClient.builder().withSpiceCloud();
        System.out.println("builder ok");
    }

    public void testLineBreakAfterTheAddressIsIgnored() throws Exception {
        String output = run("grpc://flight.example:50051\n", "http://http.example:8090\r\n");
        assertTrue(output, output.contains("local grpc://flight.example:50051 http://http.example:8090\n"));
        assertTrue(output, output.contains("cloud grpc://flight.example:50051 http://http.example:8090\n"));
        assertTrue(output, output.contains("builder ok"));
    }

    public void testWhiteSpaceAroundTheAddressIsIgnored() throws Exception {
        String output = run(" grpc://flight.example:50051\t", "\thttp://http.example:8090 ");
        assertTrue(output, output.contains("local grpc://flight.example:50051 http://http.example:8090\n"));
        assertTrue(output, output.contains("builder ok"));
    }

    public void testBlankVariableFallsBackToTheDefault() throws Exception {
        String output = run(" ", "");
        assertTrue(output, output.contains("local http://localhost:50051 http://localhost:8090\n"));
        assertTrue(output, output.contains("cloud https://flight.spiceai.io:443 https://data.spiceai.io\n"));
        assertTrue(output, output.contains("builder ok"));
    }

    public void testAddressWithoutWhiteSpaceIsUnchanged() throws Exception {
        String output = run("grpc+tls://flight.example:443", "https://http.example/base");
        assertTrue(output, output.contains("local grpc+tls://flight.example:443 https://http.example/base\n"));
        assertTrue(output, output.contains("builder ok"));
    }

    private static String run(String flightUrl, String httpUrl) throws Exception {
        String java = System.getProperty("java.home") + File.separator + "bin" + File.separator + "java";
        ProcessBuilder builder = new ProcessBuilder(java, "-cp", System.getProperty("java.class.path"),
                AddressEnvironmentTest.class.getName());
        builder.environment().put("SPICE_FLIGHT_URL", flightUrl);
        builder.environment().put("SPICE_HTTP_URL", httpUrl);
        builder.redirectErrorStream(true);
        Process process = builder.start();
        String output = new String(process.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        assertTrue("child JVM did not exit", process.waitFor(60, TimeUnit.SECONDS));
        return output.replace("\r\n", "\n");
    }
}
