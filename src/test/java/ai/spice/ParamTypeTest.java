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
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.FloatingPointPrecision;
import org.apache.arrow.vector.types.TimeUnit;
import org.apache.arrow.vector.types.pojo.ArrowType;

import junit.framework.TestCase;

/**
 * An explicit parameter type that Arrow does not define is refused before it
 * is bound, with a message that names the parameter.
 */
public class ParamTypeTest extends TestCase {

    private static final LocalTime TIME = LocalTime.of(1, 2, 3);
    private static final BigDecimal DECIMAL = new BigDecimal("1.5");

    private static void assertRefused(String expected, Object value, ArrowType type) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(7, Param.of(value, type))) {
                fail(type + " was bound as " + root.getVector(1).getClass().getSimpleName());
            } catch (IllegalArgumentException e) {
                assertTrue(e.getMessage(), e.getMessage().startsWith("Parameter $2 has type "));
                assertTrue(e.getMessage(), e.getMessage().contains(expected));
            }
        }
    }

    private static void assertBinds(Param param) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(param)) {
            assertEquals(param.getType(), root.getSchema().getFields().get(0).getType());
        }
    }

    public void testTime32InMicrosecondsOrNanosecondsIsRefused() throws Exception {
        assertRefused("use Param.time64", TIME, new ArrowType.Time(TimeUnit.MICROSECOND, 32));
        assertRefused("use Param.time64", TIME, new ArrowType.Time(TimeUnit.NANOSECOND, 32));
        assertRefused("64 bits wide, not 16", TIME, new ArrowType.Time(TimeUnit.MICROSECOND, 16));
    }

    public void testTime64InSecondsOrMillisecondsIsRefused() throws Exception {
        assertRefused("use Param.time32", TIME, new ArrowType.Time(TimeUnit.SECOND, 64));
        assertRefused("use Param.time32", TIME, new ArrowType.Time(TimeUnit.MILLISECOND, 64));
    }

    public void testTypedNullOfAnUndefinedTimeIsRefused() throws Exception {
        assertRefused("use Param.time64", null, new ArrowType.Time(TimeUnit.MICROSECOND, 32));
    }

    public void testMissingUnitIsRefused() throws Exception {
        assertRefused("needs a time unit", TIME, new ArrowType.Time(null, 32));
        assertRefused("needs a time unit", LocalDateTime.of(2024, 1, 1, 0, 0),
                new ArrowType.Timestamp(null, "UTC"));
        assertRefused("needs a time unit", Duration.ofSeconds(1), new ArrowType.Duration(null));
        assertRefused("needs a date unit", LocalDate.of(2024, 1, 1), new ArrowType.Date(null));
        assertRefused("needs a precision", 1.5, new ArrowType.FloatingPoint(null));
    }

    public void testDecimalPrecisionOutOfRangeIsRefused() throws Exception {
        assertRefused("precision of 1 to 38, not 50", DECIMAL, new ArrowType.Decimal(50, 2, 128));
        assertRefused("precision of 1 to 38, not 0", DECIMAL, new ArrowType.Decimal(0, 0, 128));
        assertRefused("precision of 1 to 76, not 77", DECIMAL, new ArrowType.Decimal(77, 2, 256));
    }

    public void testDecimalScaleAbovePrecisionIsRefused() throws Exception {
        BigDecimal small = new BigDecimal("0.000000001");
        assertRefused("scale (9) greater than its precision (5)", small,
                Param.decimal128(small, 5, 9).getType());
        assertRefused("scale (9) greater than its precision (5)", small,
                Param.decimal256(small, 5, 9).getType());
    }

    public void testDecimalOfAnotherWidthIsRefused() throws Exception {
        assertRefused("128 or 256 bits wide, not 64", DECIMAL, new ArrowType.Decimal(5, 2, 64));
        assertRefused("128 or 256 bits wide, not 32", DECIMAL, new ArrowType.Decimal(5, 2, 32));
    }

    public void testFixedSizeBinaryWithoutAWidthIsRefused() throws Exception {
        assertRefused("byte width of 1 or more, not 0", new byte[0], Param.fixedSizeBinary(new byte[0], 0).getType());
        assertRefused("byte width of 1 or more, not -1", null, new ArrowType.FixedSizeBinary(-1));
    }

    public void testTypesArrowDefinesStillBind() throws Exception {
        assertBinds(Param.time32(TIME, TimeUnit.SECOND));
        assertBinds(Param.time32(TIME, TimeUnit.MILLISECOND));
        assertBinds(Param.time64(TIME, TimeUnit.MICROSECOND));
        assertBinds(Param.time64(TIME, TimeUnit.NANOSECOND));
        assertBinds(Param.decimal128(DECIMAL, 38, 2));
        assertBinds(Param.decimal128(new BigDecimal("1000"), 5, -3));
        assertBinds(Param.decimal128(new BigDecimal("0.12345"), 5, 5));
        assertBinds(Param.decimal256(DECIMAL, 76, 2));
        assertBinds(Param.fixedSizeBinary(new byte[] { 1 }, 1));
        assertBinds(Param.of(1.5f, new ArrowType.FloatingPoint(FloatingPointPrecision.SINGLE)));
        assertBinds(Param.of(null, new ArrowType.Time(TimeUnit.NANOSECOND, 64)));
    }
}
