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

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.apache.arrow.vector.FieldVector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.VectorUnloader;
import org.apache.arrow.vector.dictionary.Dictionary;
import org.apache.arrow.vector.dictionary.DictionaryProvider;
import org.apache.arrow.vector.ipc.message.ArrowDictionaryBatch;
import org.apache.arrow.vector.types.pojo.Field;
import org.apache.arrow.vector.types.pojo.Schema;
import org.apache.arrow.vector.util.DictionaryUtility;

/**
 * Carries the dictionaries of a result stream into the {@code ArrowReader}
 * that re-exposes its record batches.
 */
final class ResultDictionaries {

    private ResultDictionaries() {
    }

    /**
     * Returns {@code schema}, as read from a stream whose dictionary-encoded
     * fields have their index type, with those fields' value types restored:
     * the form {@code ArrowReader.readSchema()} returns.
     */
    static Schema messageSchema(Schema schema, DictionaryProvider dictionaries) {
        Set<Long> used = new HashSet<>();
        List<Field> fields = new ArrayList<>(schema.getFields().size());
        for (Field field : schema.getFields()) {
            fields.add(DictionaryUtility.toMessageFormat(field, dictionaries, used));
        }
        return used.isEmpty() ? schema : new Schema(fields, schema.getCustomMetadata());
    }

    /**
     * Whether a later stream of the same result, whose schema is
     * {@code schema}, has every dictionary {@code expected} names with the
     * same value type.
     */
    static boolean matches(Schema expected, Schema schema, DictionaryProvider dictionaries) {
        try {
            return expected.equals(messageSchema(schema, dictionaries));
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    /**
     * Returns the current values of dictionary {@code id} as a batch that
     * shares their buffers. The caller closes it, which
     * {@code ArrowReader.loadDictionary} does.
     */
    static ArrowDictionaryBatch unload(long id, DictionaryProvider dictionaries) {
        Dictionary dictionary = dictionaries.lookup(id);
        if (dictionary == null) {
            throw new IllegalStateException("The result stream has no dictionary " + id);
        }
        FieldVector values = dictionary.getVector();
        VectorSchemaRoot root = new VectorSchemaRoot(Collections.singletonList(values.getField()),
                Collections.singletonList(values), values.getValueCount());
        return new ArrowDictionaryBatch(id, new VectorUnloader(root).getRecordBatch(), false);
    }
}
