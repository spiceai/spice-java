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
import java.math.BigInteger;

import org.apache.arrow.vector.UInt1Vector;
import org.apache.arrow.vector.UInt8Vector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * A float, double or BigDecimal bound as an Arrow integer must be that
 * integer exactly, or be rejected: never a wrapped, saturated or truncated
 * number.
 */
public class NonIntegerParamRangeTest extends TestCase {

    private static final ArrowType INT16 = new ArrowType.Int(16, true);
    private static final ArrowType INT32 = new ArrowType.Int(32, true);
    private static final ArrowType INT64 = new ArrowType.Int(64, true);
    private static final ArrowType UINT8 = new ArrowType.Int(8, false);
    private static final ArrowType UINT32 = new ArrowType.Int(32, false);
    private static final ArrowType UINT64 = new ArrowType.Int(64, false);

    private static void assertRejected(Object value, ArrowType type, String expectedMessage) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(Param.of(value, type))) {
                fail(value + " was bound to " + type + " as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains(expectedMessage));
            }
        }
    }

    public void testDoubleOutOfRangeIsRejected() throws Exception {
        assertRejected(3_000_000_000.0, INT32, "out of range");
        assertRejected(1e30, INT64, "out of range");
        assertRejected(-1.0, UINT32, "out of range");
        assertRejected(-1.0, UINT64, "out of range");
        assertRejected(18446744073709551616.0, UINT64, "out of range");
        assertRejected(Double.POSITIVE_INFINITY, INT64, "not a finite number");
    }

    public void testFloatOutOfRangeIsRejected() throws Exception {
        assertRejected(40000.0f, INT16, "out of range");
        assertRejected(256.0f, UINT8, "out of range");
    }

    public void testBigDecimalOutOfRangeIsRejected() throws Exception {
        assertRejected(new BigDecimal("1E+30"), INT64, "out of range");
        assertRejected(new BigDecimal("18446744073709551616"), UINT64, "out of range");
        assertRejected(new BigDecimal("1E+999999999"), INT32, "out of range");
    }

    public void testFractionIsRejected() throws Exception {
        assertRejected(3.9, INT32, "fractional part");
        assertRejected(1.5f, INT16, "fractional part");
        assertRejected(0.5, UINT64, "fractional part");
        assertRejected(new BigDecimal("42.5"), INT64, "fractional part");
        assertRejected(new BigDecimal("1E-999999999"), INT64, "fractional part");
    }

    public void testNaNIsRejected() throws Exception {
        assertRejected(Double.NaN, INT32, "not a finite number");
        assertRejected(Float.NaN, UINT64, "not a finite number");
    }

    public void testWholeNumbersStillBind() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(
                        Param.of(3.0, INT32), Param.of(-2147483648.0, INT32),
                        Param.of(new BigDecimal("42.00"), INT64), Param.of(new BigDecimal("1E+2"), INT64),
                        Param.of(255.0f, UINT8), Param.of(9223372036854775808.0, UINT64),
                        Param.of(new BigDecimal("18446744073709551615"), UINT64))) {
            assertEquals(Integer.valueOf(3), root.getVector(0).getObject(0));
            assertEquals(Integer.valueOf(Integer.MIN_VALUE), root.getVector(1).getObject(0));
            assertEquals(Long.valueOf(42), root.getVector(2).getObject(0));
            assertEquals(Long.valueOf(100), root.getVector(3).getObject(0));
            assertEquals(Short.valueOf((short) 255), ((UInt1Vector) root.getVector(4)).getObjectNoOverflow(0));
            assertEquals(BigInteger.ONE.shiftLeft(63), ((UInt8Vector) root.getVector(5)).getObjectNoOverflow(0));
            assertEquals(BigInteger.ONE.shiftLeft(64).subtract(BigInteger.ONE),
                    ((UInt8Vector) root.getVector(6)).getObjectNoOverflow(0));
        }
    }

    public void testManyTrailingZerosBindWithoutStripping() throws Exception {
        BigDecimal one = new BigDecimal(BigInteger.TEN.pow(200_000), 200_000);
        long started = System.nanoTime();
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(Param.of(one, INT64))) {
            assertEquals(Long.valueOf(1), root.getVector(0).getObject(0));
        }
        long millis = (System.nanoTime() - started) / 1_000_000;
        assertTrue("binding took " + millis + " ms", millis < 2_000);
    }

    public void testTinyFractionIsRejectedWithoutExpandingIt() throws Exception {
        long started = System.nanoTime();
        assertRejected(new BigDecimal("1E-100000000"), INT64, "fractional part");
        assertRejected(new BigDecimal("-1E-100000000"), UINT8, "out of range");
        assertRejected(new BigDecimal("1E-600000000"), UINT64, "fractional part");
        assertRejected(new BigDecimal(BigInteger.TEN.pow(200_000).add(BigInteger.ONE), 199_999), INT64,
                "fractional part");
        long millis = (System.nanoTime() - started) / 1_000_000;
        assertTrue("rejecting took " + millis + " ms", millis < 2_000);
    }
}
