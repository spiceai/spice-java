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

import java.math.BigInteger;

import org.apache.arrow.vector.UInt8Vector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * A {@link BigInteger} parameter outside its Arrow integer type's range must
 * be rejected, not bound as a different number.
 */
public class BigIntegerParamRangeTest extends TestCase {

    private static final BigInteger TWO_POW_64 = BigInteger.ONE.shiftLeft(64);

    private static void assertRejected(BigInteger value, ArrowType type) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(Param.of(value, type))) {
                fail(value + " was bound to " + type + " as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("out of range"));
            }
        }
    }

    public void testNarrowTypesRejectOutOfRange() throws Exception {
        assertRejected(BigInteger.valueOf(256), new ArrowType.Int(8, false));
        assertRejected(BigInteger.valueOf(-32769), new ArrowType.Int(16, true));
        assertRejected(BigInteger.valueOf(4294967297L), new ArrowType.Int(32, true));
        assertRejected(TWO_POW_64.add(BigInteger.ONE), new ArrowType.Int(32, false));
    }

    public void testInt64RejectsOutOfRange() throws Exception {
        assertRejected(BigInteger.valueOf(Long.MAX_VALUE).add(BigInteger.ONE), new ArrowType.Int(64, true));
        assertRejected(BigInteger.valueOf(Long.MIN_VALUE).subtract(BigInteger.ONE), new ArrowType.Int(64, true));
    }

    public void testUint64RejectsOutOfRange() throws Exception {
        assertRejected(TWO_POW_64, new ArrowType.Int(64, false));
        assertRejected(BigInteger.valueOf(-1), new ArrowType.Int(64, false));
    }

    public void testRangeBoundariesStillBind() throws Exception {
        BigInteger maxUint64 = TWO_POW_64.subtract(BigInteger.ONE);
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(
                        Param.of(maxUint64, new ArrowType.Int(64, false)),
                        Param.of(BigInteger.ZERO, new ArrowType.Int(64, false)),
                        Param.of(BigInteger.valueOf(Long.MIN_VALUE), new ArrowType.Int(64, true)),
                        Param.of(BigInteger.valueOf(Long.MAX_VALUE), new ArrowType.Int(64, true)),
                        Param.of(BigInteger.valueOf(-128), new ArrowType.Int(8, true)))) {
            assertEquals(maxUint64, ((UInt8Vector) root.getVector(0)).getObjectNoOverflow(0));
            assertEquals(BigInteger.ZERO, ((UInt8Vector) root.getVector(1)).getObjectNoOverflow(0));
            assertEquals(Long.valueOf(Long.MIN_VALUE), root.getVector(2).getObject(0));
            assertEquals(Long.valueOf(Long.MAX_VALUE), root.getVector(3).getObject(0));
            assertEquals(Byte.valueOf((byte) -128), root.getVector(4).getObject(0));
        }
    }
}
