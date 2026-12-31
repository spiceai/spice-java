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

import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.DoubleAdder;
import java.util.concurrent.atomic.LongAdder;

import org.apache.arrow.vector.UInt1Vector;
import org.apache.arrow.vector.UInt8Vector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * A {@code Number} other than the boxed primitives, such as an
 * {@code AtomicLong}, must be rejected when it is outside its Arrow integer
 * type's range or is not a whole number: never bound as a different number.
 */
public class NumberParamRangeTest extends TestCase {

    private static final ArrowType INT8 = new ArrowType.Int(8, true);
    private static final ArrowType INT16 = new ArrowType.Int(16, true);
    private static final ArrowType INT32 = new ArrowType.Int(32, true);
    private static final ArrowType INT64 = new ArrowType.Int(64, true);
    private static final ArrowType UINT8 = new ArrowType.Int(8, false);
    private static final ArrowType UINT64 = new ArrowType.Int(64, false);

    /** A number whose {@code longValue()} is not its value. */
    private static final class Ratio extends Number {
        private static final long serialVersionUID = 1L;
        private final double value;

        Ratio(double value) {
            this.value = value;
        }

        @Override
        public int intValue() {
            return (int) value;
        }

        @Override
        public long longValue() {
            return (long) value;
        }

        @Override
        public float floatValue() {
            return (float) value;
        }

        @Override
        public double doubleValue() {
            return value;
        }

        @Override
        public String toString() {
            return Double.toString(value);
        }
    }

    /** An unsigned 64-bit number, held as {@code Long.toUnsignedString} reads it. */
    private static final class Unsigned extends Number {
        private static final long serialVersionUID = 1L;
        private final long bits;

        Unsigned(long bits) {
            this.bits = bits;
        }

        @Override
        public int intValue() {
            return (int) bits;
        }

        @Override
        public long longValue() {
            return bits;
        }

        @Override
        public float floatValue() {
            return (float) doubleValue();
        }

        @Override
        public double doubleValue() {
            return new java.math.BigInteger(Long.toUnsignedString(bits)).doubleValue();
        }

        @Override
        public String toString() {
            return Long.toUnsignedString(bits);
        }
    }

    private static void assertRejected(Number value, ArrowType type, String reason) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(Param.of(value, type))) {
                fail(value.getClass().getSimpleName() + " " + value + " was bound to " + type + " as "
                        + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains(reason));
            }
        }
    }

    private static LongAdder longAdder(long value) {
        LongAdder adder = new LongAdder();
        adder.add(value);
        return adder;
    }

    private static DoubleAdder doubleAdder(double value) {
        DoubleAdder adder = new DoubleAdder();
        adder.add(value);
        return adder;
    }

    public void testAtomicOutOfRangeIsRejected() throws Exception {
        assertRejected(new AtomicLong(300), INT8, "out of range");
        assertRejected(new AtomicLong(5_000_000_000L), INT32, "out of range");
        assertRejected(new AtomicInteger(-1), UINT8, "out of range");
        assertRejected(longAdder(70_000), INT16, "out of range");
    }

    public void testNumberThatIsNotWholeIsRejected() throws Exception {
        assertRejected(doubleAdder(1.5), INT32, "not a whole number");
        assertRejected(new Ratio(0.5), INT64, "not a whole number");
        assertRejected(new Ratio(0.5), UINT64, "not a whole number");
        assertRejected(new Ratio(Double.NaN), INT32, "not a whole number");
    }

    public void testNumberBeyondLongIsRejected() throws Exception {
        assertRejected(new Ratio(1e30), INT64, "not a whole number");
        assertRejected(new Ratio(1e30), UINT64, "not a whole number");
    }

    public void testUnsignedNumberAboveLongStillBindsAsUInt64() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(
                        Param.of(new Unsigned(Long.MIN_VALUE), UINT64),
                        Param.of(new Unsigned(-1L), UINT64))) {
            assertEquals(new java.math.BigInteger("9223372036854775808"),
                    ((UInt8Vector) root.getVector(0)).getObjectNoOverflow(0));
            assertEquals(new java.math.BigInteger("18446744073709551615"),
                    ((UInt8Vector) root.getVector(1)).getObjectNoOverflow(0));
        }
        assertRejected(new Unsigned(Long.MIN_VALUE), INT64, "not a whole number");
    }

    public void testInRangeNumbersStillBind() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(
                        Param.of(new AtomicLong(127), INT8),
                        Param.of(new AtomicInteger(-32768), INT16),
                        Param.of(longAdder(Long.MAX_VALUE), INT64),
                        Param.of(doubleAdder(3.0), INT32),
                        Param.of(new Ratio(7.0), UINT64),
                        Param.of(new AtomicLong(255), UINT8))) {
            assertEquals(Byte.valueOf((byte) 127), root.getVector(0).getObject(0));
            assertEquals(Short.valueOf((short) -32768), root.getVector(1).getObject(0));
            assertEquals(Long.valueOf(Long.MAX_VALUE), root.getVector(2).getObject(0));
            assertEquals(Integer.valueOf(3), root.getVector(3).getObject(0));
            assertEquals(Long.valueOf(7), ((UInt8Vector) root.getVector(4)).getObject(0));
            assertEquals(Short.valueOf((short) 255), ((UInt1Vector) root.getVector(5)).getObjectNoOverflow(0));
        }
    }
}
