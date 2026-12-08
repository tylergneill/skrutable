// meter_identification.test.js - JS-only meter identification tests.
// (Ports of the Python tests were dropped; the shared cases in
// ../../../tests/shared_cases/ cover meter identification for both libraries.)

import { MeterIdentifier } from '../../src/meter_identification.js';

describe('Meter Identification', () => {
    test('test_vaMSasTa_imperfect_not_upajAti', () => {
        const MI = new MeterIdentifier();
        const input_string = `tatas tu nīlo vijayī mahābalaḥ; praśasyamānaḥ svakṛtena karmaṇā / sametya rāmeṇa salakṣmaṇena; prahṛṣṭarūpas tu babhūva yūthapaḥ // 6.046.051`; // R
        const object_result = MI.identify_meter(input_string, 'resplit_max', false, 'IAST');
        const output = object_result.summarize();
        const truncated_output = object_result.meterLabel.substring(0, 10);
        const expected_output = "vaṃśastham";
        expect(truncated_output).toBe(expected_output);
    });

    test('test_identify_meter_mandakranta', () => {
        const MI = new MeterIdentifier();
        const input_string = `tasya sTitvA kaTamapi puraH kOtukADAnahetorantarbAzpaSciramanucaro rAjarAjasya daDyO meGAloke Bavati suKino 'pyanyaTAvftti cetaH kaRWASlezapraRayini jane kiM punardUrasaMsTe`;
        const object_result = MI.identify_meter(input_string, 'resplit_max', true, 'SLP');
        const output = object_result.meterLabel.split(' ')[0];
        const expected_output = "mandākrāntā";
        expect(output).toBe(expected_output);
    });

    test('test_identify_meter_prthvi', () => {
        const MI = new MeterIdentifier();
        const input_string = `laBeta sikatAsu tElamapi yatnataH pIqayanpibecca mfga-tfzRikAsu salilaM pipAsArditaH । kadAcidapi paryavan SaSavizARamAsAdayennatu pratinivizwa-mUrKa-jana-cittamArADayet ॥`;
        const object_result = MI.identify_meter(input_string, 'resplit_max', true, 'SLP');
        const output = object_result.meterLabel.split(' ')[0];
        const expected_output = "pṛthvī";
        expect(output).toBe(expected_output);
    });

    test('test_identify_meter_shardulvikridit', () => {
        const MI = new MeterIdentifier();
        const input_string = `vyAlaM bAlamfRAlatantuBirasO rodDuM samujjfmBate CettuM vajramaRiM SirIzakusumaprAntena sannahyati ।
mADuryaM maDubindunA racayituM kzArAmuDerIhate netuM vAYCanti yaH KalAnpaTi satAM sUktEH suDAsyandiBiH ॥`;
        const object_result = MI.identify_meter(input_string, 'resplit_max', true, 'SLP');
        const output = object_result.meterLabel.split(' ')[0];
        const expected_output = "śārdūlavikrīḍitam";
        expect(output).toBe(expected_output);
    });

    test('test_identify_meter_shikharini', () => {
        const MI = new MeterIdentifier();
        const input_string = `yadA kiYcij-jYo'haM dvipa iva madAnDaH samaBavaM tadA sarvajYo'smItyaBavadavaliptaM mama manaH ।
yadA kiYcitkiYcidbuDajana-sakASAdavagataM tadA mUrKo'smIti jvara iva mado me vyapagataH ॥`;
        const object_result = MI.identify_meter(input_string, 'resplit_max', true, 'SLP');
        const output = object_result.meterLabel.split(' ')[0];
        const expected_output = "śikhariṇī";
        expect(output).toBe(expected_output);
    });

    test('test_resplit_keep_midpoint_pins_bc_break', () => {
        // Artificially miscut anuṣṭup: the user-supplied newline falls after pāda 1 only,
        // putting three pādas on line 2. keep_mid=true honours that bad bc break and
        // fails to identify the meter; keep_mid=false ignores it and finds anuṣṭup.
        const MI = new MeterIdentifier();
        const input_string = `dharmakṣetre kurukṣetre samavetā /\nyuyutsavaḥ māmakāḥ pāṇḍavāś caiva kim akurvata sañjaya //`;
        const result_keep = MI.identify_meter(input_string, 'resplit_max', true, 'IAST');
        const result_free = MI.identify_meter(input_string, 'resplit_max', false, 'IAST');
        expect(result_keep.meterLabel).toBe("na kiṃcid adhyavasitam");
        expect(result_free.meterLabel.substring(0, 7)).toBe("anuṣṭup");
    });

    test('test_identify_meter_single_anuzwuB_half_no_spurious_split', () => {
        // regression: a lone anuṣṭup half-verse, given as a single line,
        // must come back as a single line (no internal daṇḍa/line break),
        // not split by resplit_max's artificial 4-way quarter split
        const MI = new MeterIdentifier();
        const input_string = "asmindeSe mahAkAyo virADo nihato mayA";
        const object_result = MI.identify_meter(input_string, 'resplit_max', false, 'SLP');
        expect(object_result.meterLabel).toContain("ardham eva");
        expect(object_result.textSyllabified.split('\n').length).toBe(1);
        expect(object_result.textSyllabified).toBe(
            "a smi nde Se ma hA kA yo vi rA Do ni ha to ma yA"
        );
    });
});
