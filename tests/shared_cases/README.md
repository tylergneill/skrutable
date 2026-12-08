# Shared test cases

One set of input/expected-output cases that both libraries run: the Python
library (`src/skrutable/`) and the JavaScript library (`js/`).

| File | Method | Compares |
|---|---|---|
| `transliteration.json` | `Transliterator.transliterate()` | output text |
| `scheme_detection.json` | `SchemeDetector.detect_scheme()` | detected scheme |
| `scansion.json` | `Scanner.scan()` | the Verse fields listed in `expected` |
| `meter_identification.json` | `MeterIdentifier.identify_meter()` | `meter_label`, `identification_score` |

A case:

```json
{"id": "transliterate/IAST-DEV/gita_1_1",
 "input": "dharmakṣetre kurukṣetre ...",
 "args": {"from_scheme": "IAST", "to_scheme": "DEV"},
 "expected": "धर्मक्षेत्रे कुरुक्षेत्रे ..."}
```

`args` are keyword arguments named as in the Python library. The JS runner
maps them onto the JS method's parameters, and fails a case whose argument
the JS method doesn't have.

## Where the cases came from

- **Scheme pairs** (`transliterate/<from>-<to>/<text>`, `detect_scheme/<scheme>/<text>`):
  three IAST texts (Bhagavadgītā 1.1, a line with rare phonemes, a line with
  punctuation) rendered into every input scheme, then into every output scheme.
- **Everything else** (`<kind>/<test name>/<n>`): the inputs of the Python
  unit test of that name, recorded when this set was made.

## Python leads, JS follows

`expected` is always the Python library's output, so these files describe
the target. Python must pass every case. The JS must pass every case except
those listed in `js/tests/shared_cases_known_gaps.json`, which run as
expected failures. If a listed case starts passing, the JS run fails until
its id comes off the list, so the list stays honest as the JS catches up.

## Commands (from the repo root)

```bash
make test           # runs these cases in both libraries, with the unit tests
make shared-cases   # refresh every "expected" from the current Python library
make known-gaps     # rebuild the JS known-gaps list from what fails now
```

To add a case: append it to the right file (`"expected": null` is fine),
run `make shared-cases`, then `make known-gaps`, and review both diffs. A
changed `expected` means Python's behavior changed; a new gap means the JS
doesn't match on that case yet.
