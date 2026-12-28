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

import java.time.LocalDate;

import org.apache.arrow.vector.DateDayVector;
import org.apache.arrow.vector.DateMilliVector;
import org.apache.arrow.vector.VectorSchemaRoot;

import junit.framework.TestCase;

/**
 * A date parameter outside its Arrow type's range must be rejected, not bound
 * as a different date. Date32 is a signed 32-bit count of days since the Unix
 * epoch and Date64 a signed 64-bit count of milliseconds:
 * https://arrow.apache.org/docs/format/Columnar.html#data-types
 */
public class DateParamRangeTest extends TestCase {

    private static final LocalDate DATE32_MAX = LocalDate.ofEpochDay(Integer.MAX_VALUE);
    private static final LocalDate DATE32_MIN = LocalDate.ofEpochDay(Integer.MIN_VALUE);

    private static void assertRejected(Object param) throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try (VectorSchemaRoot root = client.createParameterRoot(param)) {
                fail(param + " was bound as " + root.getVector(0).getObject(0));
            } catch (IllegalArgumentException expected) {
                assertTrue(expected.getMessage(), expected.getMessage().contains("out of range"));
            }
        }
    }

    public void testDate32OutOfRangeIsRejected() throws Exception {
        assertRejected(Param.date32(LocalDate.MAX));
        assertRejected(Param.date32(LocalDate.MIN));
        assertRejected(Param.date32(DATE32_MAX.plusDays(1)));
        assertRejected(Param.date32(DATE32_MIN.minusDays(1)));
    }

    public void testInferredDateOutOfRangeIsRejected() throws Exception {
        assertRejected(LocalDate.MAX);
        assertRejected(LocalDate.MIN);
    }

    public void testDate64OutOfRangeIsRejected() throws Exception {
        assertRejected(Param.date64(LocalDate.MAX));
        assertRejected(Param.date64(LocalDate.MIN));
    }

    public void testRangeBoundariesStillBind() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build();
                VectorSchemaRoot root = client.createParameterRoot(
                        Param.date32(DATE32_MAX), Param.date32(DATE32_MIN), LocalDate.of(2024, 2, 29),
                        Param.date64(DATE32_MAX), Param.date64(LocalDate.of(1969, 12, 31)))) {
            assertEquals(Integer.MAX_VALUE, ((DateDayVector) root.getVector(0)).get(0));
            assertEquals(Integer.MIN_VALUE, ((DateDayVector) root.getVector(1)).get(0));
            assertEquals(19782, ((DateDayVector) root.getVector(2)).get(0));
            assertEquals(Integer.MAX_VALUE * 86_400_000L, ((DateMilliVector) root.getVector(3)).get(0));
            assertEquals(-86_400_000L, ((DateMilliVector) root.getVector(4)).get(0));
        }
    }
}
