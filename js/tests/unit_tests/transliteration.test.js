// transliteration.test.js - JavaScript port of test_transliteration.py

import { Transliterator } from '../../src/transliteration.js';

describe('Transliteration', () => {

    test('test_mapping_mAmakAH', () => {
        const input = "mAmakAH pARqavAS cEva kim akurvata saYjaya /\nDarmakzetre kurukzetre samavetA yuyutsavaH /";
        const T = new Transliterator();
        T.contents = input;
        T.mapReplace('SLP', 'DEV');
        const output = T.contents;
        const expected_output = "मआमअकआः पआणडअवआश चऐवअ कइम अकउरवअतअ सअञजअयअ /\nधअरमअकषएतरए कउरउकषएतरए सअमअवएतआ यउयउतसअवअः /";
        expect(output).toBe(expected_output);
    });

    test('test_linear_preprocessing_cAtura', () => {
        const input = "चातुर";
        const T = new Transliterator();
        T.contents = input;
        T.linearPreprocessing('DEV', 'SLP');
        const output = T.contents;
        const expected_output = "चातुरa";
        expect(output).toBe(expected_output);
    });

    // anunāsika (candrabindu) round-trip tests

    // Decomposed (NFD) input: combining diacritics must be merged before
    // transliteration, as in the Python library's IAST_SLP map.
    // Expected outputs checked against Python skrutable.

    test('test_nfd_iast_input_matches_nfc', () => {
        const T = new Transliterator();
        const cases = [
            ['Aṣṭottara', 'अष्टोत्तर'],
            ['kṛṣṇārjunau śṛṇuta ḍhakkā', 'कृष्णार्जुनौ शृणुत ढक्का'],
        ];
        for (const [nfc, expected] of cases) {
            const nfd = nfc.normalize('NFD');
            expect(nfd).not.toBe(nfc);
            expect(T.transliterate(nfc, 'IAST', 'DEV')).toBe(expected);
            expect(T.transliterate(nfd, 'IAST', 'DEV')).toBe(expected);
        }
    });

    test('test_curly_apostrophe_avagraha', () => {
        // U+2019 is normalized to a straight apostrophe (avagraha), as in Python.
        const T = new Transliterator();
        expect(T.transliterate('rAmo’pi', 'HK', 'IAST')).toBe("rāmo'pi");
    });

});
