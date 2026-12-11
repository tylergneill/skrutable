// shared_cases.test.js - runs the shared test cases (tests/shared_cases/ at
// the repo root) against the JS library.
//
// Those cases hold the Python library's output, which is the target the JS
// follows. Each case passes if the JS output equals it and fails otherwise.
// Until the JS catches up with Python, some of them fail.

import fs from 'fs';
import path from 'path';

import { Transliterator } from '../src/transliteration.js';
import { SchemeDetector } from '../src/scheme_detection.js';
import { Scanner } from '../src/scansion.js';
import { MeterIdentifier } from '../src/meter_identification.js';
import { Splitter } from '../src/splitting.js';

const CASES_DIR = path.resolve(__dirname, '../../tests/shared_cases');
const CASE_FILES = [
  'transliteration.json',
  'scheme_detection.json',
  'scansion.json',
  'meter_identification.json',
  'split.json',
  'summarize.json',
];

// Each kind's JS method takes positional parameters; these lists give the
// Python keyword name for each position after the input text.
const PARAMS = {
  transliterate: ['from_scheme', 'to_scheme', 'avoid_virama_indic_scripts',
                  'avoid_virama_non_indic_scripts', 'preserve_anunasika',
                  'preserve_dandas'],
  detect_scheme: [],
  scan: ['from_scheme'],
  identify_meter: ['resplit_option', 'resplit_keep_midpoint', 'from_scheme'],
  split: ['from_scheme', 'to_scheme', 'splitter_model', 'preserve_compound_hyphens',
          'preserve_punctuation', 'preserve_dandas'],
  summarize: ['show_weights', 'show_morae', 'show_gaRas', 'show_alignment', 'show_label'],
};

// Python attribute name -> JS property name: text_SLP -> textSLP,
// gaRa_abbreviations -> gaRaAbbreviations.
const camel = (name) => name.replace(/_(\w)/g, (_, c) => c.toUpperCase());

// Turn a case's keyword args into the JS method's positional arguments.
// Positions not given stay undefined, so the JS default applies. An arg the
// JS method doesn't have throws, so the case fails rather than silently
// running with a different option.
function positional(kind, args) {
  const names = PARAMS[kind];
  const out = new Array(names.length).fill(undefined);
  for (const [key, value] of Object.entries(args)) {
    const i = names.indexOf(key);
    if (i === -1) throw new Error(`JS ${kind}() has no parameter for '${key}'`);
    out[i] = value;
  }
  // Drop trailing undefineds, so the call looks like one a person would write.
  while (out.length && out[out.length - 1] === undefined) out.pop();
  return out;
}

// Run one case and return its output in the same JSON form as "expected".
// Split cases return a Promise, which the test awaits.
function runCase(kind, testCase) {
  const args = positional(kind, testCase.args || {});
  const text = testCase.input;
  if (kind === 'transliterate') return new Transliterator().transliterate(text, ...args);
  if (kind === 'detect_scheme') {
    const SD = new SchemeDetector();
    const scheme = SD.detectScheme(text, ...args);
    return { scheme, confidence: SD.confidence };
  }
  if (kind === 'scan' || kind === 'identify_meter') {
    const V = kind === 'scan'
      ? new Scanner().scan(text, ...args)
      : new MeterIdentifier().identify_meter(text, ...args);
    // Compare only the fields the case pins, read under their JS names.
    const out = {};
    for (const field of Object.keys(testCase.expected)) out[field] = V[camel(field)];
    return out;
  }
  if (kind === 'split') {
    // The case gives the splitter model's reply, so no network call is made.
    const Spl = new Splitter();
    Spl._getDharmamitraSplit = async () => [...testCase.splitter_output];
    return Spl.split(text, ...args);
  }
  if (kind === 'summarize') {
    // identify_meter() with its defaults, then summarize() with the case's options.
    return new MeterIdentifier().identify_meter(text).summarize(...args);
  }
  throw new Error(`unknown case kind: ${kind}`);
}

const caseFiles = CASE_FILES.map(
  (f) => JSON.parse(fs.readFileSync(path.join(CASES_DIR, f), 'utf8'))
);

describe('Shared test cases', () => {
  for (const data of caseFiles) {
    describe(data.kind, () => {
      for (const c of data.cases) {
        test(c.id, async () => {
          expect(await runCase(data.kind, c)).toEqual(c.expected);
        });
      }
    });
  }
});
