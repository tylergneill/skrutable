# Shared test cases

One set of input/expected-output cases that both libraries run: the Python
library (`src/skrutable/`) and the JavaScript library (`js/`).

| File | Method | Compares |
|---|---|---|
| `transliteration.json` | `Transliterator.transliterate()` | output text |
| `scheme_detection.json` | `SchemeDetector.detect_scheme()` | detected scheme and `confidence` |
| `scansion.json` | `Scanner.scan()` | the Verse fields listed in `expected` |
| `meter_identification.json` | `MeterIdentifier.identify_meter()` | `meter_label`, `identification_score`, `text_syllabified` |
| `split.json` | `Splitter.split()` | output text; `splitter_output` stands in for the splitter model's reply, so no network call is made |
| `summarize.json` | `Verse.summarize()` on the result of `identify_meter(input)` | output text; `args` are summarize()'s `show_*` options |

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
  or JS unit test of that name, recorded when this set was made. Unit tests
  whose checks these cases fully cover were then deleted, in both libraries,
  so each check lives in one place.

- **Python–JS comparison** (`<kind>/py_js_comparison/<name>`): inputs where
  a wide run of both libraries over the same inputs (December 2026) found them
  apart, pinned to the Python output once both agreed.

Tests belong here unless they really can't be shared. The exceptions are
Python unit tests of internals these cases can't reach (VerseTester,
diagnostics).

## Python leads, JS follows

`expected` is always the Python library's output, so these files describe
the target. Python must pass every case. The JS runs them too, and the
cases where it doesn't match Python yet fail until the JS catches up.

## Running them

`make test` from the repo root runs these cases in both libraries, along
with the unit tests.

`expected` values are pinned by hand. To add a case or change an answer,
edit the JSON; a changed `expected` is a change in library behavior.
