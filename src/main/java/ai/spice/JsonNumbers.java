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

import java.io.IOException;
import java.math.BigInteger;

import com.google.gson.JsonParseException;
import com.google.gson.ToNumberStrategy;
import com.google.gson.stream.JsonReader;

/**
 * How JSON numbers in runtime responses become Java values when the target
 * type is {@code Object}.
 */
final class JsonNumbers {

    /**
     * Reads a JSON integer as a {@code Long}, or as a {@code BigInteger} when
     * it is outside the {@code long} range, and any other number as a
     * {@code Double}. Gson's default reads every number as a {@code Double},
     * which holds 53 bits of integer precision.
     */
    static final ToNumberStrategy EXACT_INTEGERS = JsonNumbers::read;

    private JsonNumbers() {
    }

    private static Number read(JsonReader in) throws IOException {
        String value = in.nextString();
        try {
            if (isInteger(value)) {
                try {
                    return Long.valueOf(value);
                } catch (NumberFormatException e) {
                    return new BigInteger(value);
                }
            }
            return Double.valueOf(value);
        } catch (NumberFormatException e) {
            throw new JsonParseException("Cannot parse " + value + "; at path " + in.getPreviousPath(), e);
        }
    }

    private static boolean isInteger(String value) {
        int start = value.startsWith("-") ? 1 : 0;
        if (start == value.length()) {
            return false;
        }
        for (int i = start; i < value.length(); i++) {
            char c = value.charAt(i);
            if (c < '0' || c > '9') {
                return false;
            }
        }
        return true;
    }
}
