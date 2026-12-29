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

import java.util.Collections;
import java.util.List;

import com.google.gson.Gson;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParseException;
import com.google.gson.JsonParser;
import com.google.gson.annotations.SerializedName;

/**
 * The result of a single {@link SpiceClient#search(SearchRequest)} call.
 */
public class SearchResponse {

    @SerializedName("results")
    private List<SearchMatch> results;

    @SerializedName("duration_ms")
    private long durationMs;

    /**
     * Reads a {@code /v1/search} body. The runtime always writes {@code results}
     * and {@code duration_ms}, and each match's {@code dataset} and
     * {@code _score} ({@code score} before Spice 2.0), so a body without them is
     * rejected rather than read as a search that found nothing.
     *
     * @throws JsonParseException when the body is not a search response
     */
    static SearchResponse fromJson(Gson gson, String body) {
        JsonElement root = JsonParser.parseString(body);
        if (!root.isJsonObject()) {
            throw new JsonParseException("the body is " + describe(root) + ", not an object");
        }
        JsonObject response = root.getAsJsonObject();
        JsonElement results = require(response, "results", "an array", "the response");
        require(response, "duration_ms", "a number", "the response");

        int index = 0;
        for (JsonElement entry : results.getAsJsonArray()) {
            String where = "result " + index;
            if (!entry.isJsonObject()) {
                throw new JsonParseException(where + " is " + describe(entry) + ", not an object");
            }
            JsonObject match = entry.getAsJsonObject();
            require(match, "dataset", "a string", where);
            require(match, !match.has("_score") && match.has("score") ? "score" : "_score", "a number", where);
            index++;
        }

        return gson.fromJson(response, SearchResponse.class);
    }

    private static JsonElement require(JsonObject parent, String property, String kind, String where) {
        JsonElement value = parent.get(property);
        if (value == null) {
            throw new JsonParseException(where + " has no \"" + property + "\"");
        }
        String actual = describe(value);
        if (!actual.equals(kind)) {
            throw new JsonParseException(
                    where + " has a \"" + property + "\" that is " + actual + ", not " + kind);
        }
        return value;
    }

    private static String describe(JsonElement value) {
        if (value.isJsonNull()) {
            return "null";
        }
        if (value.isJsonObject()) {
            return "an object";
        }
        if (value.isJsonArray()) {
            return "an array";
        }
        if (value.getAsJsonPrimitive().isNumber()) {
            return "a number";
        }
        return value.getAsJsonPrimitive().isString() ? "a string" : "a boolean";
    }

    /**
     * The matches, ordered by descending score.
     *
     * @return the matches, or an empty list if the runtime returned none
     */
    public List<SearchMatch> getResults() {
        return this.results == null ? Collections.emptyList() : this.results;
    }

    /**
     * How long the runtime reported the search took.
     *
     * @return the duration in milliseconds
     */
    public long getDurationMs() {
        return this.durationMs;
    }
}
