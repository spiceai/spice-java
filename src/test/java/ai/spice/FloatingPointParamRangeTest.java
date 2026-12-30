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

import org.apache.arrow.vector.Float4Vector;
import org.apache.arrow.vector.Float8Vector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.FloatingPointPrecision;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * A finite number bound as an Arrow float must stay finite, or be rejected:
 * never an infinity.
 */
public class FloatingPointParamRangeTest extends TestCase {

    private static final ArrowType FLOAT32 = new ArrowType.FloatingPoint(FloatingPointPrecision.SINGLE);
    private static final ArrowType FLOAT64 = new ArrowType.FloatingPoint(FloatingPointPrecision.DOUBLE);

    private static void assertRejected(Object value, ArrowType type) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(Param.of(value, type))) {
                fail(value + " was bound to " + type + " as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("out of range for " + type));
            }
        }
    }

    private static float boundFloat32(Object value) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(Param.of(value, FLOAT32))) {
            return ((Float4Vector) root.getVector(0)).get(0);
        }
    }

    private static double boundFloat64(Object value) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(Param.of(value, FLOAT64))) {
            return ((Float8Vector) root.getVector(0)).get(0);
        }
    }

    public void testFiniteDoubleBeyondFloat32IsRejected() throws Exception {
        assertRejected(1e300, FLOAT32);
        assertRejected(-1e39, FLOAT32);
        assertRejected(Double.MAX_VALUE, FLOAT32);
    }

    public void testFiniteBigNumberBeyondFloat32IsRejected() throws Exception {
        assertRejected(new BigDecimal("1E+50"), FLOAT32);
        assertRejected(new BigDecimal("-1E+50"), FLOAT32);
        assertRejected(BigInteger.TEN.pow(60), FLOAT32);
    }

    public void testFiniteBigNumberBeyondFloat64IsRejected() throws Exception {
        assertRejected(new BigDecimal("1E+400"), FLOAT64);
        assertRejected(new BigDecimal("-1E+400"), FLOAT64);
        assertRejected(BigInteger.TEN.pow(400), FLOAT64);
    }

    public void testInfinityAndNaNStillBind() throws Exception {
        assertEquals(Float.POSITIVE_INFINITY, boundFloat32(Double.POSITIVE_INFINITY));
        assertEquals(Float.NEGATIVE_INFINITY, boundFloat32(Float.NEGATIVE_INFINITY));
        assertTrue(Float.isNaN(boundFloat32(Double.NaN)));
        assertEquals(Double.NEGATIVE_INFINITY, boundFloat64(Double.NEGATIVE_INFINITY));
        assertEquals(Double.POSITIVE_INFINITY, boundFloat64(Float.POSITIVE_INFINITY));
        assertTrue(Double.isNaN(boundFloat64(Double.NaN)));
    }

    public void testNumbersInRangeStillBind() throws Exception {
        assertEquals(0.1f, boundFloat32(0.1));
        assertEquals(Float.MAX_VALUE, boundFloat32((double) Float.MAX_VALUE));
        assertEquals(-Float.MAX_VALUE, boundFloat32(new BigDecimal("-3.4028235E+38")));
        assertEquals(0.0f, boundFloat32(1e-50));
        assertEquals(9.223372E18f, boundFloat32(Long.MAX_VALUE));
        assertEquals(1.5f, boundFloat32(1.5f));
        assertEquals(1.5, boundFloat64(new BigDecimal("1.5")));
        assertEquals(Double.MAX_VALUE, boundFloat64(Double.MAX_VALUE));
        assertEquals(1e60, boundFloat64(BigInteger.TEN.pow(60)));
        assertEquals(7.0, boundFloat64(7));
    }
}
