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
import java.time.LocalDate;
import java.util.Arrays;

import org.apache.arrow.vector.FieldVector;
import org.apache.arrow.vector.Float2Vector;
import org.apache.arrow.vector.types.FloatingPointPrecision;
import org.apache.arrow.vector.types.pojo.ArrowType;
import org.apache.arrow.vector.VectorSchemaRoot;

import junit.framework.TestCase;

/**
 * Tests for parameter root construction: allocation sizing and type mapping.
 */
public class ParamRootTest extends TestCase {

    /**
     * The parameter root always holds exactly one row; its vectors must be
     * sized for that, not for Arrow's default ~3970-value capacity (which
     * previously allocated ~48KB per string parameter per query).
     */
    public void testParameterRootIsRightSizedForOneRow() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(
                    42, 42L, "hello", 3.5, true, LocalDate.of(2026, 7, 30), new BigDecimal("9.99"))) {
                assertEquals(1, root.getRowCount());
                for (FieldVector vector : root.getFieldVectors()) {
                    assertTrue(
                            "vector " + vector.getField() + " should be sized for ~1 value, capacity was "
                                    + vector.getValueCapacity(),
                            vector.getValueCapacity() < 512);
                }
            }
        }
    }

    public void testParameterRootValues() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(7, "abc")) {
                assertEquals(1, root.getRowCount());
                assertEquals("$1", root.getSchema().getFields().get(0).getName());
                assertEquals("$2", root.getSchema().getFields().get(1).getName());
                assertEquals(7, root.getVector(0).getObject(0));
                assertEquals("abc", root.getVector(1).getObject(0).toString());
            }
        }
    }

    public void testUnsupportedTypeThrowsIllegalArgument() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try {
                client.createParameterRoot(new Object());
                fail("Expected IllegalArgumentException");
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage().contains("Unsupported parameter type"));
            }
        }
    }
    private static Object bindOne(Object param, ArrowType expectedType) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(param)) {
            assertEquals(expectedType, root.getSchema().getFields().get(0).getType());
            return root.getVector(0).getObject(0);
        }
    }

    /** 1E+2 is the integer 100; stripTrailingZeros() produces values like it. */
    public void testDecimalWithNegativeScaleBindsAsInteger() throws Exception {
        assertEquals(new BigDecimal("100"),
                bindOne(new BigDecimal("100").stripTrailingZeros(), new ArrowType.Decimal(3, 0, 128)));
        assertEquals(new BigDecimal("1000"),
                bindOne(new BigDecimal("1E+3"), new ArrowType.Decimal(4, 0, 128)));
    }

    /** Past 38 digits the inferred type is decimal256, which must also be writable. */
    public void testDecimalPast38DigitsBindsAsDecimal256() throws Exception {
        BigDecimal value = new BigDecimal("123456789012345678901234567890123456789.5");
        assertEquals(value, bindOne(value, new ArrowType.Decimal(40, 1, 256)));
    }

    public void testDecimalPast76DigitsIsRejected() throws Exception {
        BigDecimal value = new BigDecimal("1" + "0".repeat(76));
        try {
            bindOne(value, null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("decimal256"));
        }
    }

    /** A compact huge exponent is rejected by its digit count, without expanding it. */
    public void testDecimalHugeExponentIsRejected() throws Exception {
        try {
            bindOne(new BigDecimal("1E+2147483647"), null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("1E+2147483647"));
        }
    }

    public void testExplicitDecimalHugeExponentIsRejected() throws Exception {
        try {
            bindOne(Param.decimal128(new BigDecimal("1E+100000000"), 38, 0), null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("1E+100000000"));
        }
    }

    public void testExplicitDecimalHugeNegativeExponentIsRejected() throws Exception {
        try {
            bindOne(Param.decimal128(new BigDecimal("1E-100000000"), 38, 0), null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("fractional digits"));
        }
    }

    public void testExplicitDecimal256Binds() throws Exception {
        assertEquals(new BigDecimal("1.5"),
                bindOne(Param.decimal256(new BigDecimal("1.5"), 50, 1), new ArrowType.Decimal(50, 1, 256)));
    }

    /** An explicit scale wider than the value's pads with zeros. */
    public void testExplicitDecimalScaleIsPadded() throws Exception {
        assertEquals(new BigDecimal("1.50"),
                bindOne(Param.decimal128(new BigDecimal("1.5"), 10, 2), new ArrowType.Decimal(10, 2, 128)));
    }

    /** Narrowing the scale would round, so it is refused rather than done silently. */
    public void testExplicitDecimalScaleNeverRounds() throws Exception {
        try {
            bindOne(Param.decimal128(new BigDecimal("1.25"), 10, 1), null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("fractional digits"));
        }
    }

    public void testExplicitDecimalPrecisionOverflowIsRejected() throws Exception {
        try {
            bindOne(Param.decimal128(new BigDecimal("12345"), 4, 0), null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("does not fit decimal(4, 0)"));
        }
    }

    /** Param.float16 takes IEEE 754 half-precision bits; 0x3C00 is 1.0. */
    public void testFloat16Binds() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(Param.float16((short) 0x3C00))) {
            assertEquals(new ArrowType.FloatingPoint(FloatingPointPrecision.HALF),
                    root.getSchema().getFields().get(0).getType());
            assertEquals(1.0f, ((Float2Vector) root.getVector(0)).getValueAsFloat(0));
        }
    }

    public void testFixedSizeBinaryBinds() throws Exception {
        byte[] uuid = new byte[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16 };
        assertTrue(Arrays.equals(uuid,
                (byte[]) bindOne(Param.fixedSizeBinary(uuid, 16), new ArrowType.FixedSizeBinary(16))));
    }

    /** A value that does not match the declared width says so, naming both sizes. */
    public void testFixedSizeBinaryWrongWidthIsRejected() throws Exception {
        try {
            bindOne(Param.fixedSizeBinary(new byte[] { 1, 2, 3 }, 16), null);
            fail("Expected IllegalArgumentException");
        } catch (IllegalArgumentException expected) {
            assertTrue(expected.getMessage(), expected.getMessage().contains("3 bytes"));
            assertTrue(expected.getMessage(), expected.getMessage().contains("FixedSizeBinary(16)"));
        }
    }
}
