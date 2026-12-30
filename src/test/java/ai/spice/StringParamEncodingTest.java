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

import java.nio.charset.StandardCharsets;
import java.util.Arrays;

import org.apache.arrow.vector.VarCharVector;
import org.apache.arrow.vector.VectorSchemaRoot;

import junit.framework.TestCase;

/**
 * A string with an unpaired surrogate has no UTF-8 encoding, so it must be
 * rejected: never bound as a different string.
 */
public class StringParamEncodingTest extends TestCase {

    private static void assertRejected(Object param) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(param)) {
                fail("bound as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("unpaired surrogate"));
            }
        }
    }

    public void testUnpairedHighSurrogateIsRejected() throws Exception {
        assertRejected("a\uD83Db");
        assertRejected(Param.string("a\uD83D"));
    }

    public void testUnpairedLowSurrogateIsRejected() throws Exception {
        assertRejected("\uDE00b");
        assertRejected(Param.largeString("a\uDE00b"));
    }

    public void testSurrogatePairStillBinds() throws Exception {
        String text = "a\uD83D\uDE00b?";
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(text)) {
            byte[] bound = ((VarCharVector) root.getVector(0)).get(0);
            byte[] expected = { 'a', (byte) 0xF0, (byte) 0x9F, (byte) 0x98, (byte) 0x80, 'b', '?' };
            assertTrue(Arrays.toString(bound), Arrays.equals(expected, bound));
            assertEquals(text, new String(bound, StandardCharsets.UTF_8));
        }
    }
}
