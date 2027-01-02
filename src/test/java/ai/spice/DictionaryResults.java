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

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.apache.arrow.memory.BufferAllocator;
import org.apache.arrow.vector.BigIntVector;
import org.apache.arrow.vector.FieldVector;
import org.apache.arrow.vector.IntVector;
import org.apache.arrow.vector.LargeVarCharVector;
import org.apache.arrow.vector.VarCharVector;
import org.apache.arrow.vector.VectorSchemaRoot;
import org.apache.arrow.vector.complex.ListVector;
import org.apache.arrow.vector.dictionary.Dictionary;
import org.apache.arrow.vector.dictionary.DictionaryProvider;
import org.apache.arrow.vector.types.pojo.ArrowType;
import org.apache.arrow.vector.types.pojo.DictionaryEncoding;
import org.apache.arrow.vector.types.pojo.Field;
import org.apache.arrow.vector.types.pojo.FieldType;
import org.apache.arrow.vector.types.pojo.Schema;

import junit.framework.Assert;

/**
 * A result with a dictionary-encoded string column and a list of
 * dictionary-encoded strings. Each variant has its own dictionaries, so a
 * reader that keeps an earlier stream's dictionary decodes other values.
 */
final class DictionaryResults {

    static final int ROWS = 4;
    /** Added to a variant to give its color dictionary LargeUtf8 values instead of Utf8. */
    static final int LARGE_COLORS = 100;

    private static final String[][] COLORS = { { "red", "green" }, { "blue", "red", "green" } };
    private static final String[][] TAGS = { { "a", "b" }, { "c" } };
    private static final ArrowType.Int INDEX = new ArrowType.Int(32, true);
    private static final DictionaryEncoding COLOR_ENCODING = new DictionaryEncoding(1, false, INDEX);
    private static final DictionaryEncoding TAG_ENCODING = new DictionaryEncoding(2, false, INDEX);

    private DictionaryResults() {
    }

    static String color(int variant, int row) {
        String[] values = COLORS[variant % COLORS.length];
        return values[row % values.length];
    }

    static List<String> tags(int variant, int row) {
        String[] values = TAGS[variant % TAGS.length];
        return Arrays.asList(values[row % values.length], values[0]);
    }

    /** A filled root and the dictionaries its columns are encoded with. */
    static final class Result implements AutoCloseable {
        final VectorSchemaRoot root;
        final DictionaryProvider.MapDictionaryProvider dictionaries;

        Result(VectorSchemaRoot root, DictionaryProvider.MapDictionaryProvider dictionaries) {
            this.root = root;
            this.dictionaries = dictionaries;
        }

        @Override
        public void close() {
            root.close();
            for (long id : dictionaries.getDictionaryIds()) {
                dictionaries.lookup(id).getVector().close();
            }
        }
    }

    static Result create(BufferAllocator allocator, int variant) {
        String[] colors = COLORS[variant % COLORS.length];
        String[] tagValues = TAGS[variant % TAGS.length];
        DictionaryProvider.MapDictionaryProvider dictionaries = new DictionaryProvider.MapDictionaryProvider(
                new Dictionary(variant >= LARGE_COLORS ? largeStrings(allocator, "colors", colors)
                        : strings(allocator, "colors", colors), COLOR_ENCODING),
                new Dictionary(strings(allocator, "tags", tagValues), TAG_ENCODING));

        Schema schema = new Schema(Arrays.asList(
                Field.nullable("id", new ArrowType.Int(64, true)),
                new Field("color", new FieldType(true, INDEX, COLOR_ENCODING), null),
                new Field("tags", FieldType.nullable(ArrowType.List.INSTANCE), Collections.singletonList(
                        new Field("item", new FieldType(true, INDEX, TAG_ENCODING), null)))));
        VectorSchemaRoot root = VectorSchemaRoot.create(schema, allocator);
        root.allocateNew();
        BigIntVector ids = (BigIntVector) root.getVector("id");
        IntVector colorIndices = (IntVector) root.getVector("color");
        ListVector tags = (ListVector) root.getVector("tags");
        IntVector tagIndices = (IntVector) tags.getDataVector();
        for (int row = 0; row < ROWS; row++) {
            ids.setSafe(row, row);
            colorIndices.setSafe(row, row % colors.length);
            int start = tags.startNewValue(row);
            tagIndices.setSafe(start, row % tagValues.length);
            tagIndices.setSafe(start + 1, 0);
            tags.endValue(row, 2);
        }
        tagIndices.setValueCount(ROWS * 2);
        root.setRowCount(ROWS);
        return new Result(root, dictionaries);
    }

    private static LargeVarCharVector largeStrings(BufferAllocator allocator, String name, String[] values) {
        LargeVarCharVector vector = new LargeVarCharVector(name, allocator);
        vector.allocateNew();
        for (int i = 0; i < values.length; i++) {
            vector.setSafe(i, values[i].getBytes(StandardCharsets.UTF_8));
        }
        vector.setValueCount(values.length);
        return vector;
    }

    private static VarCharVector strings(BufferAllocator allocator, String name, String[] values) {
        VarCharVector vector = new VarCharVector(name, allocator);
        vector.allocateNew();
        for (int i = 0; i < values.length; i++) {
            vector.setSafe(i, values[i].getBytes(StandardCharsets.UTF_8));
        }
        vector.setValueCount(values.length);
        return vector;
    }

    /** Asserts that root holds {@code variant}'s rows once decoded with dictionaries. */
    static void assertDecodes(int variant, VectorSchemaRoot root, Map<Long, Dictionary> dictionaries) {
        Assert.assertEquals(ROWS, root.getRowCount());
        FieldVector colorIndices = root.getVector("color");
        ListVector tags = (ListVector) root.getVector("tags");
        for (int row = 0; row < ROWS; row++) {
            Assert.assertEquals("color of row " + row, color(variant, row),
                    decode(colorIndices, row, dictionaries));
            List<String> decoded = new ArrayList<>();
            for (int i = tags.getElementStartIndex(row); i < tags.getElementEndIndex(row); i++) {
                decoded.add(decode(tags.getDataVector(), i, dictionaries));
            }
            Assert.assertEquals("tags of row " + row, tags(variant, row), decoded);
        }
    }

    private static String decode(FieldVector indices, int position, Map<Long, Dictionary> dictionaries) {
        DictionaryEncoding encoding = indices.getField().getDictionary();
        Assert.assertNotNull(indices.getName() + " is dictionary-encoded", encoding);
        Dictionary dictionary = dictionaries.get(encoding.getId());
        Assert.assertNotNull("dictionary " + encoding.getId(), dictionary);
        int index = ((Number) indices.getObject(position)).intValue();
        Assert.assertTrue("dictionary " + encoding.getId() + " has " + dictionary.getVector().getValueCount()
                + " values, and the row refers to value " + index, index < dictionary.getVector().getValueCount());
        return String.valueOf(dictionary.getVector().getObject(index));
    }
}
