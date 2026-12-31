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

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

import org.apache.arrow.vector.VarCharVector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * A value bound as an Arrow string must have text of its own. An array or an
 * object without a {@code toString()} has only its class name and identity
 * hash, which must be rejected: never bound as the string.
 */
public class StringParamValueTest extends TestCase {

    private static void assertRejected(Object value, ArrowType type) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(Param.of(value, type))) {
                fail(value.getClass().getSimpleName() + " was bound to " + type + " as "
                        + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("has no text to bind as " + type));
            }
        }
    }

    private static String bound(Object value) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(Param.of(value, ArrowType.Utf8.INSTANCE))) {
            return new String(((VarCharVector) root.getVector(0)).get(0), StandardCharsets.UTF_8);
        }
    }

    public void testByteArrayIsRejected() throws Exception {
        byte[] bytes = "abc".getBytes(StandardCharsets.UTF_8);
        assertRejected(bytes, ArrowType.Utf8.INSTANCE);
        assertRejected(bytes, ArrowType.LargeUtf8.INSTANCE);
    }

    public void testByteArrayMessageNamesTheAlternatives() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(
                    Param.of(new byte[] { 1 }, ArrowType.Utf8.INSTANCE))) {
                fail("bound as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("Param.binary"));
                assertFalse(expected.getMessage(), expected.getMessage().contains("[B@"));
            }
        }
    }

    public void testOtherArraysAreRejected() throws Exception {
        assertRejected(new char[] { 'a', 'b' }, ArrowType.Utf8.INSTANCE);
        assertRejected(new String[] { "a" }, ArrowType.Utf8.INSTANCE);
        assertRejected(new int[] { 1 }, ArrowType.LargeUtf8.INSTANCE);
    }

    public void testObjectWithoutToStringIsRejected() throws Exception {
        assertRejected(new Object(), ArrowType.Utf8.INSTANCE);
        assertRejected(new NoText(), ArrowType.LargeUtf8.INSTANCE);
    }

    public void testValuesWithTextStillBind() throws Exception {
        assertEquals("abc", bound("abc"));
        assertEquals("abc", bound(new StringBuilder("abc")));
        assertEquals("x", bound('x'));
        assertEquals("42", bound(42));
        assertEquals("1.50", bound(new BigDecimal("1.50")));
        assertEquals("true", bound(true));
        assertEquals("SECONDS", bound(java.util.concurrent.TimeUnit.SECONDS));
        UUID id = UUID.fromString("123e4567-e89b-12d3-a456-426614174000");
        assertEquals(id.toString(), bound(id));
        assertEquals("text of its own", bound(new WithText()));
        assertEquals("text of its own", bound(new InheritsText()));
    }

    private static final class NoText {
    }

    private static class WithText {
        @Override
        public String toString() {
            return "text of its own";
        }
    }

    private static final class InheritsText extends WithText {
    }
}
