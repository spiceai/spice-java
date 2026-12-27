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

import org.apache.arrow.vector.UInt1Vector;
import org.apache.arrow.vector.UInt2Vector;
import org.apache.arrow.vector.UInt4Vector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * An integer parameter outside its Arrow type's range must be rejected, not
 * bound as a different number.
 */
public class IntegerParamRangeTest extends TestCase {

    private static void assertRejected(Object value, ArrowType type) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(Param.of(value, type))) {
                fail(value + " was bound to " + type + " as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("out of range"));
            }
        }
    }

    public void testUint8OutOfRangeIsRejected() throws Exception {
        assertRejected((short) 256, new ArrowType.Int(8, false));
        assertRejected((short) -1, new ArrowType.Int(8, false));
    }

    public void testUint16OutOfRangeIsRejected() throws Exception {
        assertRejected(65536, new ArrowType.Int(16, false));
        assertRejected(-1, new ArrowType.Int(16, false));
    }

    public void testUint32OutOfRangeIsRejected() throws Exception {
        assertRejected(4294967296L, new ArrowType.Int(32, false));
        assertRejected(-1L, new ArrowType.Int(32, false));
    }

    public void testSignedOutOfRangeIsRejected() throws Exception {
        assertRejected(128, new ArrowType.Int(8, true));
        assertRejected(-32769, new ArrowType.Int(16, true));
        assertRejected(2147483648L, new ArrowType.Int(32, true));
    }

    public void testFactoryValuesOutOfRangeAreRejected() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            for (Param param : new Param[] { Param.uint8((short) 300), Param.uint16(70000),
                    Param.uint32(4294967301L) }) {
                try (VectorSchemaRoot root = client.createParameterRoot(param)) {
                    fail(param + " was bound as " + root.getVector(0).getObject(0));
                } catch (IllegalArgumentException expected) {
                    assertTrue(expected.getMessage(), expected.getMessage().contains("out of range"));
                }
            }
        }
    }

    public void testRangeBoundariesStillBind() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(
                        Param.uint8((short) 255), Param.uint16(65535), Param.uint32(4294967295L),
                        Param.uint8((short) 0), Param.int8(Byte.MIN_VALUE), Param.int64(Long.MIN_VALUE),
                        Param.uint64(Long.MAX_VALUE))) {
            assertEquals(Short.valueOf((short) 255), ((UInt1Vector) root.getVector(0)).getObjectNoOverflow(0));
            assertEquals(Character.valueOf((char) 65535), ((UInt2Vector) root.getVector(1)).getObject(0));
            assertEquals(Long.valueOf(4294967295L), ((UInt4Vector) root.getVector(2)).getObjectNoOverflow(0));
            assertEquals(Short.valueOf((short) 0), ((UInt1Vector) root.getVector(3)).getObjectNoOverflow(0));
            assertEquals(Byte.valueOf(Byte.MIN_VALUE), root.getVector(4).getObject(0));
            assertEquals(Long.valueOf(Long.MIN_VALUE), root.getVector(5).getObject(0));
            assertEquals(Long.valueOf(Long.MAX_VALUE), root.getVector(6).getObject(0));
        }
    }
}
