"""
Run the shared test cases (tests/shared_cases/ at the repo root) against the
Python library.

The JS library runs the same cases in js/tests/shared_cases.test.js.
"expected" in those files is pinned Python output, so a failure here means
Python's behavior changed. If that's a regression, fix it. If the new output
is right, set that case's "expected" to null and run `make shared-cases`
(or edit the value by hand).
"""

import importlib.util
import os

import pytest

CASES_DIR = os.path.normpath(os.path.join(
	os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..', 'tests', 'shared_cases'))

if not os.path.isdir(CASES_DIR):
	# Not running from a repo checkout (e.g. an installed package).
	pytest.skip('shared test cases not found', allow_module_level=True)

# Load run_case() and the case files from the shared_cases.py module,
# so this test runs cases exactly as the generator does.
_spec = importlib.util.spec_from_file_location('shared_cases', os.path.join(CASES_DIR, 'shared_cases.py'))
shared_cases = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(shared_cases)


def _all_cases():
	for filename in shared_cases.CASE_FILES:
		data = shared_cases.load_cases(filename)
		for case in data['cases']:
			yield pytest.param(data['kind'], case, id=case['id'])


@pytest.mark.parametrize('kind,case', list(_all_cases()))
def test_shared_case(kind, case):
	assert shared_cases.run_case(kind, case) == case['expected']
