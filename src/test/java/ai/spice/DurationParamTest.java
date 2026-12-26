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

import java.time.Duration;

import org.apache.arrow.vector.DurationVector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.types.TimeUnit;

import junit.framework.TestCase;

/**
 * Duration parameter encoding: every duration that fits the unit binds, and
 * one that does not is rejected with a message that names the unit.
 */
public class DurationParamTest extends TestCase {

    private static final long SECONDS_PER_DAY = 86_400L;
    private static final Duration THREE_CENTURIES = Duration.ofDays(300L * 365L);

    private static Param micros(Duration value) {
        return Param.duration(value, TimeUnit.MICROSECOND);
    }

    private static long encode(SpiceClient client, Object param) {
        try (VectorSchemaRoot root = client.createParameterRoot(param)) {
            return DurationVector.get(root.getVector(0).getDataBuffer(), 0);
        }
    }

    public void testLongDurationBindsInMicroseconds() throws Exception {
        long expected = 300L * 365L * SECONDS_PER_DAY * 1_000_000L;
        try (SpiceClient client = SpiceClient.builder().build()) {
            assertEquals(expected, encode(client, micros(THREE_CENTURIES)));
            // A plain Duration is inferred as microseconds.
            assertEquals(expected, encode(client, THREE_CENTURIES));
            assertEquals(-expected, encode(client, micros(THREE_CENTURIES.negated())));
        }
    }

    public void testLongDurationBindsInMillisecondsAndSeconds() throws Exception {
        long seconds = 300L * 365L * SECONDS_PER_DAY;
        try (SpiceClient client = SpiceClient.builder().build()) {
            assertEquals(seconds * 1_000L, encode(client, Param.duration(THREE_CENTURIES, TimeUnit.MILLISECOND)));
            assertEquals(seconds, encode(client, Param.duration(THREE_CENTURIES, TimeUnit.SECOND)));
        }
    }

    public void testMicrosecondRangeEdges() throws Exception {
        Duration max = Duration.ofSeconds(Long.MAX_VALUE / 1_000_000L, (Long.MAX_VALUE % 1_000_000L) * 1_000L);
        Duration min = Duration.ofSeconds(Long.MIN_VALUE / 1_000_000L, (Long.MIN_VALUE % 1_000_000L) * 1_000L);
        try (SpiceClient client = SpiceClient.builder().build()) {
            assertEquals(Long.MAX_VALUE, encode(client, micros(max)));
            assertEquals(Long.MIN_VALUE, encode(client, micros(min)));
            for (Duration out : new Duration[] { max.plusNanos(1_000), min.minusNanos(1_000) }) {
                try {
                    encode(client, micros(out));
                    fail("expected out-of-range error for " + out);
                } catch (IllegalArgumentException e) {
                    assertTrue(e.getMessage(), e.getMessage().contains("out of range for unit MICROSECOND"));
                }
            }
        }
    }

    public void testNanosecondRangeEdges() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            assertEquals(Long.MAX_VALUE,
                    encode(client, Param.duration(Duration.ofNanos(Long.MAX_VALUE), TimeUnit.NANOSECOND)));
            assertEquals(Long.MIN_VALUE,
                    encode(client, Param.duration(Duration.ofNanos(Long.MIN_VALUE), TimeUnit.NANOSECOND)));
            try {
                encode(client, Param.duration(THREE_CENTURIES, TimeUnit.NANOSECOND));
                fail("expected out-of-range error");
            } catch (IllegalArgumentException e) {
                assertTrue(e.getMessage(), e.getMessage().contains("out of range for unit NANOSECOND"));
            }
        }
        // allocator closed cleanly above: no leaked param buffers
    }

    public void testMillisecondOverflowIsRejected() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            try {
                encode(client, Param.duration(Duration.ofSeconds(Long.MAX_VALUE), TimeUnit.MILLISECOND));
                fail("expected out-of-range error");
            } catch (IllegalArgumentException e) {
                assertTrue(e.getMessage(), e.getMessage().contains("out of range for unit MILLISECOND"));
            }
        }
    }

    public void testSubUnitPartIsDroppedTowardZero() throws Exception {
        try (SpiceClient client = SpiceClient.builder().build()) {
            assertEquals(1L, encode(client, micros(Duration.ofNanos(1_999))));
            assertEquals(-1L, encode(client, micros(Duration.ofNanos(-1_999))));
            assertEquals(1L, encode(client, Param.duration(Duration.ofNanos(1_999_999), TimeUnit.MILLISECOND)));
            assertEquals(-1L, encode(client, Param.duration(Duration.ofNanos(-1_999_999), TimeUnit.MILLISECOND)));
            assertEquals(-1_999L, encode(client, Param.duration(Duration.ofNanos(-1_999), TimeUnit.NANOSECOND)));
        }
    }
}
