"""
Shared test cases for the Python and JavaScript Skrutable libraries.

The JSON files next to this script hold input/expected-output cases that
both libraries run:

    transliteration.json        Transliterator.transliterate()
    scheme_detection.json       SchemeDetector.detect_scheme() and .confidence
    scansion.json               Scanner.scan()
    meter_identification.json   MeterIdentifier.identify_meter()
    split.json                  Splitter.split(), with the splitter model's
                                reply given in the case ("splitter_output")
    summarize.json              Verse.summarize() on identify_meter(input),
                                args being summarize()'s show_* options

Each case looks like this:

    {"id": "transliterate/IAST-DEV/gita_1_1",
     "input": "dharmakṣetre ...",
     "args": {"from_scheme": "IAST", "to_scheme": "DEV"},
     "expected": "धर्मक्षेत्रे ..."}

"args" are keyword arguments, named as in the Python library. The JS runner
(js/tests/shared_cases.test.js) maps them onto the JS method's parameters.

"expected" is whatever the Python library outputs today. Python leads and
JS follows, so these files describe the target. Where the JS doesn't match
yet, its run of the case fails.

"expected" values are pinned by hand: to add a case or change an answer,
edit the JSON. A changed "expected" is a change in library behavior.

The Python runner (src/skrutable/tests/unit_tests/test_shared_cases.py)
imports run_case() from here.
"""

import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CASE_FILES = [
	'transliteration.json',
	'scheme_detection.json',
	'scansion.json',
	'meter_identification.json',
	'split.json',
	'summarize.json',
]

# Verse attributes compared for scan() and identify_meter() cases.
# Python names; the JS runner converts them to camelCase (text_SLP -> textSLP).
SCAN_FIELDS = [
	'original_scheme',
	'text_cleaned',
	'text_SLP',
	'text_syllabified',
	'syllable_weights',
	'morae_per_line',
	'gaRa_abbreviations',
]
METER_FIELDS = [
	'meter_label',
	'identification_score',
	'text_syllabified',  # shows how the verse was (re)split into lines
]


def load_cases(filename):
	"""Return the parsed JSON for one case file."""
	with open(os.path.join(HERE, filename), encoding='utf-8') as f:
		return json.load(f)


def run_case(kind, case):
	"""Run one case with the Python library and return its output in JSON form.

	kind is the file's "kind" field: transliterate, detect_scheme, scan,
	identify_meter, split or summarize. A fresh library object is made for every case, so no
	state carries over from one case to the next.
	"""
	# Imported here so this module can be loaded (e.g. by tooling) without
	# skrutable on the path.
	from skrutable.transliteration import Transliterator
	from skrutable.scheme_detection import SchemeDetector
	from skrutable.scansion import Scanner
	from skrutable.meter_identification import MeterIdentifier
	from skrutable.splitting import Splitter

	text, args = case['input'], case.get('args', {})
	if kind == 'transliterate':
		return Transliterator().transliterate(text, **args)
	if kind == 'detect_scheme':
		SD = SchemeDetector()
		scheme = SD.detect_scheme(text, **args)
		return {'scheme': scheme, 'confidence': SD.confidence}
	if kind == 'scan':
		V = Scanner().scan(text, **args)
		return {f: getattr(V, f) for f in SCAN_FIELDS}
	if kind == 'identify_meter':
		V = MeterIdentifier().identify_meter(text, **args)
		return {f: getattr(V, f) for f in METER_FIELDS}
	if kind == 'split':
		# The case gives the splitter model's reply, so no network call is made.
		Spl = Splitter()
		Spl._get_dharmamitra_split = lambda *a, **kw: list(case['splitter_output'])
		return Spl.split(text, **args)
	if kind == 'summarize':
		# identify_meter() with its defaults, then summarize() with the case's options.
		return MeterIdentifier().identify_meter(text).summarize(**args)
	raise ValueError(f'unknown case kind: {kind}')
