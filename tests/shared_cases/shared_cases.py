"""
Shared test cases for the Python and JavaScript Skrutable libraries.

The JSON files next to this script hold input/expected-output cases that
both libraries run:

    transliteration.json        Transliterator.transliterate()
    scheme_detection.json       SchemeDetector.detect_scheme()
    scansion.json               Scanner.scan()
    meter_identification.json   MeterIdentifier.identify_meter()

Each case looks like this:

    {"id": "transliterate/IAST-DEV/gita_1_1",
     "input": "dharmakṣetre ...",
     "args": {"from_scheme": "IAST", "to_scheme": "DEV"},
     "expected": "धर्मक्षेत्रे ..."}

"args" are keyword arguments, named as in the Python library. The JS runner
(js/tests/shared_cases.test.js) maps them onto the JS method's parameters.

"expected" is whatever the Python library outputs today. Python leads and
JS follows, so these files describe the target. Where the JS doesn't match
yet, the case id is listed in js/tests/shared_cases_known_gaps.json.

Usage:
    python tests/shared_cases/shared_cases.py   # (or: make shared-cases)

fills in "expected" for cases that don't have one yet ("expected": null),
using the current Python library. It never touches an existing "expected":
those are the pinned answers, and changing one is a deliberate act.

To add a case: add it to the right JSON file with "expected": null, run the
command, and check the value it wrote is right.

To change an answer on purpose (Python's behavior changed and the new
output is correct): set that case's "expected" back to null and rerun, or
edit the value by hand.

The Python runner (src/skrutable/tests/unit_tests/test_shared_cases.py)
imports run_case() from here, so the generator and the test can't disagree
about how a case is run.
"""

import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CASE_FILES = [
	'transliteration.json',
	'scheme_detection.json',
	'scansion.json',
	'meter_identification.json',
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
]


def load_cases(filename):
	"""Return the parsed JSON for one case file."""
	with open(os.path.join(HERE, filename), encoding='utf-8') as f:
		return json.load(f)


def run_case(kind, case):
	"""Run one case with the Python library and return its output in JSON form.

	kind is the file's "kind" field: transliterate, detect_scheme, scan or
	identify_meter. A fresh library object is made for every case, so no
	state carries over from one case to the next.
	"""
	# Imported here so this module can be loaded (e.g. by tooling) without
	# skrutable on the path.
	from skrutable.transliteration import Transliterator
	from skrutable.scheme_detection import SchemeDetector
	from skrutable.scansion import Scanner
	from skrutable.meter_identification import MeterIdentifier

	text, args = case['input'], case.get('args', {})
	if kind == 'transliterate':
		return Transliterator().transliterate(text, **args)
	if kind == 'detect_scheme':
		return SchemeDetector().detect_scheme(text, **args)
	if kind == 'scan':
		V = Scanner().scan(text, **args)
		return {f: getattr(V, f) for f in SCAN_FIELDS}
	if kind == 'identify_meter':
		V = MeterIdentifier().identify_meter(text, **args)
		return {f: getattr(V, f) for f in METER_FIELDS}
	raise ValueError(f'unknown case kind: {kind}')


def fill_missing():
	"""Fill in "expected" for cases that have none, from the Python library.

	Existing "expected" values are left exactly as they are.
	"""
	filled = 0
	for filename in CASE_FILES:
		data = load_cases(filename)
		ids = [c['id'] for c in data['cases']]
		duplicates = {i for i in ids if ids.count(i) > 1}
		if duplicates:
			sys.exit(f'{filename}: duplicate case ids: {sorted(duplicates)}')
		new_ids = []
		for case in data['cases']:
			if case.get('expected') is None:
				case['expected'] = run_case(data['kind'], case)
				new_ids.append(case['id'])
		if new_ids:
			with open(os.path.join(HERE, filename), 'w', encoding='utf-8') as f:
				json.dump(data, f, ensure_ascii=False, indent=1)
				f.write('\n')
			print(f'{filename}: filled {", ".join(new_ids)}')
		filled += len(new_ids)
	print(f'{filled} case(s) filled; existing expected values untouched')


if __name__ == '__main__':
	# Use this checkout's library, not an installed skrutable.
	sys.path.insert(0, os.path.join(HERE, '..', '..', 'src'))
	fill_missing()
