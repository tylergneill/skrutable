// meter_identification.test.js - JavaScript port of test_meter_identification.py

import { Scanner } from '../../src/scansion.js';
import { MeterIdentifier, VerseTester } from '../../src/meter_identification.js';
import { loadConfigDictFromJsonFile } from '../../src/config.js';

const config = loadConfigDictFromJsonFile();
const disable_non_trizwuB_upajAti = config["disable_non_trizwuB_upajAti"];
const meter_scores = config["meter_scores"]; // dict

describe('Meter Identification', () => {
    test('test_test_as_anuzwuB', () => {
        const S = new Scanner();
        const input_string = `yadA yadA hi Darmasya
glAnirBavati BArata
aByutTAnamaDarmasya
tadAtmAnaM sfjAmyaham`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.test_as_anuzwuB(V);
        const output = V.meterLabel;
        const expected_output = "anuṣṭup (1,2: pathyā, 3,4: pathyā)";
        expect(output).toBe(expected_output);
    });

    test('test_count_pAdasamatva', () => {
        const S = new Scanner();
        const input_string = `sampūrṇakumbho na karoti śabdam
ardho ghaṭo ghoṣamupaiti nūnam
vidvānkulīno na karoti garvaṃ
jalpanti mūḍhāstu guṇairvihīnāḥ`;
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.count_pAdasamatva(V);
        const output = VT.pAdasamatva_count;
        const expected_output = 4;
        expect(output).toBe(expected_output);
    });

    test('test_count_pAdasamatva_zero', () => {
        const S = new Scanner();
        const input_string = "sampūrṇakumbho na karoti śabdam";
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.resplit_option = 'single_pAda';
        VT.count_pAdasamatva(V);
        const output = VT.pAdasamatva_count;
        const expected_output = 0;

        expect(output).toBe(expected_output);
    });

    test('test_identify_meter_upajAti', () => {
        const MI = new MeterIdentifier();
        const input_string = `kolAhale kAkakulasya jAte
virAjate kokilakUjitaM kim
parasparaM saMvadatAM KalAnAM
mOnaM viDeyaM satataM suDIBiH`;
        const object_result = MI.identify_meter(input_string, 'resplit_max', false, 'SLP');
        const output = object_result.meterLabel.substring(0, 7);
        const expected_output = "upajāti";
        expect(output).toBe(expected_output);
    });

    test('test_evaluate_samavftta_sampUrRakumBo', () => {
        const S = new Scanner();
        const input_string = `sampūrṇakumbho na karoti śabdam
ardho ghaṭo ghoṣamupaiti nūnam
vidvānkulīno na karoti garvaṃ
jalpanti mūḍhāstu guṇairvihīnāḥ`;
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.count_pAdasamatva(V);
        VT.evaluate_samavftta(V);
        const output = V.meterLabel.substring(0, 10);
        const expected_output = "indravajrā";

        expect(output).toBe(expected_output);
    });

    test('test_evaluate_samavftta_sampUrRakumBo_1', () => {
        const S = new Scanner();
        const input_string = "sampūrṇakumbho na karoti śabdam";
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.resplit_option = "single_pAda";
        VT.count_pAdasamatva(V);
        VT.evaluate_samavftta(V);
        expect(V.meterLabel).toContain("1 eva pādaḥ");
        const basic_meter_label_output = V.meterLabel.substring(0, 10);
        const expected_output = "indravajrā";
        expect(basic_meter_label_output).toBe(expected_output);
    });

    test('test_evaluate_samavftta_sampUrRakumBo_3', () => {
        const S = new Scanner();
        const input_string = `sampūrṇakumbha na karoti śabdam
ardho ghaṭo ghoṣamupaiti nūnam
vidvānkulīno na karoti garvaṃ
jalpanti mūḍhāstu guṇairvihīnāḥ`;
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.count_pAdasamatva(V);
        VT.evaluate_samavftta(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["samavṛtta, imperfect (3)"];
        expect(output).toBe(expected_output);
    });

    test('test_evaluate_upajAti_kolAhale', () => {
        const S = new Scanner();
        const input_string = `kolAhale kAkakulasya jAte
virAjate kokilakUjitaM kim
parasparaM saMvadatAM KalAnAM
mOnaM viDeyaM satataM suDIBiH`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.evaluate_upajAti(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["upajātiḥ, perfect"];
        expect(output).toBe(expected_output);
    });

    test('test_evaluate_upajAti_kolAhala', () => {
        const S = new Scanner();
        const input_string = `kolAhala kAkakulasya jAte
virAjate kokilakUjitaM kim
parasparaM saMvadatAM KalAnAM
mOnaM viDeyaM satataM suDIBiH`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.count_pAdasamatva(V);
        VT.evaluate_upajAti(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["upajātiḥ, perfect"];
        expect(output).toBe(expected_output);
    });

    test('test_evaluate_upajAti_kolAha', () => {
        const S = new Scanner();
        const input_string = `kolAha kAkakulasya jAte
virAjate kokilakUjitaM kim
parasparaM saMvadatAM KalAnAM
mOnaM viDeyaM satataM suDIBiH`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.count_pAdasamatva(V);
        VT.evaluate_upajAti(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["upajātiḥ, imperfect"];
        if (!disable_non_trizwuB_upajAti) {
            expect(output).toBe(expected_output);
        }
    });

    test('test_test_as_samavftta_etc_kolAhale', () => {
        const S = new Scanner();
        const input_string = `kolAhale kAkakulasya jAte
virAjate kokilakUjitaM kim
parasparaM saMvadatAM KalAnAM
mOnaM viDeyaM satataM suDIBiH`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.test_as_samavftta_etc(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["upajātiḥ, perfect"];
        expect(output).toBe(expected_output);
    });

    test('test_test_as_samavftta_etc_sampUrRakumBo_3', () => {
        const S = new Scanner();
        const input_string = `sampūrṇakumbha na karoti śabdam
ardho ghaṭo ghoṣamupaiti nūnam
vidvānkulīno na karoti garvaṃ
jalpanti mūḍhāstu guṇairvihīnāḥ`;
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.test_as_samavftta_etc(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["upajātiḥ, perfect"];
        expect(output).toBe(expected_output);
    });

    test('test_test_as_samavftta_etc_kudeSam_3', () => {
        const S = new Scanner();
        const input_string = `kudeSamAsAdyA kuto 'rTasaYcayaH
kuputramAsAdya kuto jalAYjaliH
kugehinIM prApya kuto gfhe suKam
kuSizyamaDyApayataH kuto yaSaH`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.test_as_samavftta_etc(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["samavṛtta, imperfect (3)"];
        expect(output).toBe(expected_output);
    });

    test('test_combine_results_kolAhale', () => {
        const S = new Scanner();
        const input_string = `kolAhale kAkakulasya jAte
virAjate kokilakUjitaM kim
parasparaM saMvadatAM KalAnAM
mOnaM viDeyaM satataM suDIBiH`; // id_score == 8
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        // VT.count_pAdasamatva(V);
        VT.evaluate_upajAti(V);
        VT.combine_results(V, 'something better', 9);
        const output = V.identificationScore;
        const expected_output = 9; // the "better" one
        expect(output).toBe(expected_output);
    });

    test('test_identify_meter_SArdUlavikrIqitA_1', () => {
        const S = new Scanner();
        const input_string = "sA ramyA nagarI mahAn sa nfpatiH sAmantacakraM ca tat";
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.resplit_option = "single_pAda";
        VT.count_pAdasamatva(V);
        VT.evaluate_samavftta(V);
        expect(V.meterLabel).toContain("1 eva pādaḥ");
        const basic_meter_label_output = V.meterLabel.split(' ')[0];
        const expected_output = "śārdūlavikrīḍitam";
        expect(basic_meter_label_output).toBe(expected_output);
    });

    test('test_find_meter', () => {
        const MI = new MeterIdentifier();
        const input_string = `tadA yadA yadA hi Darmasya
glAnirBavati BArata
aByutTAnamaDarmasya
tadAtmAnaM sfjAmyaham tadA blA blA blA
yasya kasya taror mUlaM yena kenApi miSritam |
yasmE kasmE pradAtavyaM yad vA tad vA Bavizyati ||`;
        const object_result_list = MI.find_meter(input_string, 'SLP');
        const output = object_result_list.length;
        const expected_output = 4;
        // expect(output).toBe(expected_output); // commented out in Python version
    });

    test('test_test_as_jAti', () => {
        const S = new Scanner();
        const input_string = `karabadarasadfSamaKilaM
BuvanatalaM yatprasAdataH kavayaH
paSyanti sUkzmamatayaH
sA jayati sarasvatI devI`;
        const V = S.scan(input_string, 'SLP');
        const VT = new VerseTester();
        VT.test_as_jAti(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["jāti, perfect"];
        expect(output).toBe(expected_output);
    });

    test('test_evaluate_ardhasamavftta', () => {
        const S = new Scanner();
        const input_string = `iti vilapati pārthive pranaṣṭe
karuṇataraṃ dviguṇaṃ ca rāmahetoḥ /
vacanam anuniśamya tasya devī
bhayam agamat punar eva rāmamātā //`;
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.count_pAdasamatva(V);
        VT.evaluate_ardhasamavftta(V);
        const output = V.identificationScore;
        const expected_output = meter_scores["ardhasamavṛtta, perfect"];
        expect(output).toBe(expected_output);
    });

    test('test_identify_meter_vaMSasTa_1', () => {
        const S = new Scanner();
        const input_string = "purā śaratsūryamarīcisaṃnibhān";
        const V = S.scan(input_string, 'IAST');
        const VT = new VerseTester();
        VT.resplit_option = "single_pAda";
        VT.count_pAdasamatva(V);
        VT.evaluate_samavftta(V);
        expect(V.meterLabel).toContain("1 eva pādaḥ");
        const basic_meter_label_output = V.meterLabel.split(' ')[0];
        const expected_output = "vaṃśastham";
        expect(basic_meter_label_output).toBe(expected_output);
    });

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
