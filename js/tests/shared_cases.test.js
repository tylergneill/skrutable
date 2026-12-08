// shared_cases.test.js - runs the shared test cases (tests/shared_cases/ at
// the repo root) against the JS library.
//
// Those cases hold the Python library's output, which is the target the JS
// follows. Case ids listed in shared_cases_known_gaps.json are where the JS
// doesn't match Python yet. They run as expected failures (test.failing):
//   - a gap case that still fails passes the run, as expected;
//   - a gap case that starts matching Python FAILS the run, so take its id
//     off the list (npm run update-known-gaps does this);
//   - any other case that doesn't match fails the run as usual.

import fs from 'fs';
import path from 'path';

import { Transliterator } from '../src/transliteration.js';
import { SchemeDetector } from '../src/scheme_detection.js';
import { Scanner } from '../src/scansion.js';
import { MeterIdentifier } from '../src/meter_identification.js';

const CASES_DIR = path.resolve(__dirname, '../../tests/shared_cases');
const CASE_FILES = [
  'transliteration.json',
  'scheme_detection.json',
  'scansion.json',
  'meter_identification.json',
];
const GAPS_FILE = path.join(__dirname, 'shared_cases_known_gaps.json');
const knownGaps = new Set(JSON.parse(fs.readFileSync(GAPS_FILE, 'utf8')).gaps);
// scripts/update_known_gaps.mjs sets this to run every case as a normal test
// and rebuild the gap list from what fails.
const ignoreGaps = Boolean(process.env.SHARED_CASES_IGNORE_GAPS);

// Each kind's JS method takes positional parameters; these lists give the
// Python keyword name for each position after the input text.
const PARAMS = {
  transliterate: ['from_scheme', 'to_scheme', 'avoid_virama_indic_scripts',
                  'avoid_virama_non_indic_scripts', 'preserve_anunasika'],
  detect_scheme: [],
  scan: ['from_scheme'],
  identify_meter: ['resplit_option', 'resplit_keep_midpoint', 'from_scheme'],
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
function runCase(kind, testCase) {
  const args = positional(kind, testCase.args || {});
  const text = testCase.input;
  if (kind === 'transliterate') return new Transliterator().transliterate(text, ...args);
  if (kind === 'detect_scheme') return new SchemeDetector().detectScheme(text, ...args);
  if (kind === 'scan' || kind === 'identify_meter') {
    const V = kind === 'scan'
      ? new Scanner().scan(text, ...args)
      : new MeterIdentifier().identify_meter(text, ...args);
    // Compare only the fields the case pins, read under their JS names.
    const out = {};
    for (const field of Object.keys(testCase.expected)) out[field] = V[camel(field)];
    return out;
  }
  throw new Error(`unknown case kind: ${kind}`);
}

const caseFiles = CASE_FILES.map(
  (f) => JSON.parse(fs.readFileSync(path.join(CASES_DIR, f), 'utf8'))
);

describe('Shared test cases', () => {
  // A gap id that no longer names a case (renamed or removed) would hide
  // nothing and just rot, so the list must match the cases.
  test('every known gap names an existing case', () => {
    const ids = new Set(caseFiles.flatMap((d) => d.cases.map((c) => c.id)));
    expect([...knownGaps].filter((id) => !ids.has(id))).toEqual([]);
  });

  for (const data of caseFiles) {
    describe(data.kind, () => {
      for (const c of data.cases) {
        const run = knownGaps.has(c.id) && !ignoreGaps ? test.failing : test;
        run(c.id, () => {
          expect(runCase(data.kind, c)).toEqual(c.expected);
        });
      }
    });
  }
});
