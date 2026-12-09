# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
npm run build        # Build dist/skrutable.bundle.js via Rollup
npm run dev          # Build in watch mode
npm test             # Run all tests with Jest
npm run test:watch   # Run tests in watch mode
```

For the npm publishing workflow, see the Development section in README.md. The browser extension built on this library lives in the skrutable_front_end repository.

To run a single test file:
```bash
npx jest tests/shared_cases.test.js
```

To run a single test by name:
```bash
npx jest -t "test_test_as_anuzwuB"
```

## Architecture

This is a JavaScript port of the Python [skrutable](https://github.com/tylergneill/skrutable) library. The build target is a browser-loadable UMD bundle (`dist/skrutable.bundle.js`) with global name `Skrutable`, generated via Rollup from ES modules in `src/`.

### Module dependency chain

```
src/index.js (Skrutable facade)
  ├── transliteration.js (Transliterator)
  │     ├── phonemes.js          — character sets, SLP vowel/consonant lists
  │     ├── scheme_maps.js       — per-scheme transliteration tables (by_name dict)
  │     ├── scheme_detection.js  — SchemeDetector, auto-detect logic
  │     ├── virAma_avoidance.js  — Indic script virāma (halant) insertion rules
  │     └── config.js
  ├── scansion.js (Scanner + Verse)
  │     ├── transliteration.js
  │     ├── scheme_detection.js
  │     ├── meter_patterns.js    — gaṇa weight table
  │     ├── phonemes.js
  │     └── config.js
  └── meter_identification.js (MeterIdentifier + VerseTester)
        ├── scansion.js
        ├── meter_patterns.js    — all meter definitions
        └── config.js
```

### Key design patterns

- **Agent/patient split**: "agent" classes (Transliterator, Scanner, MeterIdentifier, VerseTester) hold methods; "patient" `Verse` is a plain property bundle populated by those methods and returned to the caller.
- **SLP as internal pivot**: all processing converts input to SLP1 first, then operates in SLP before converting output back to the requested scheme.
- **Shared definitions**: the data both libraries use (scheme maps, phonemes, virāma avoidance, meter patterns, config, scheme vectors and impossible bigrams) lives in JSON files in `../src/skrutable/definitions/`, which Python reads too. `scheme_maps.js`, `phonemes.js`, `virAma_avoidance.js`, `meter_patterns.js`, `config.js` and `scheme_detection.js` import those files and only reshape them for the JS code. Change data there, not in the JS modules. `meter_patterns.js` and `config.js` still derive a few older JS-only shapes and settings, marked as such, which go once the JS catches up with Python.

### Supported transliteration schemes

IAST, SLP1 (`SLP`), DEV (Devanagari), HK (Harvard-Kyoto), ITRANS, Velthuis, Bengali, Gujarati. Pass scheme names as uppercase strings. `null` triggers auto-detection.

### Resplit options for meter identification

`identify_meter(text, resplitOption, resplit_keep_midpoint, fromScheme)` accepts:
- `'none'` — use the verse as given
- `'resplit_max'` — try all line-boundary splits (default)
- `'resplit_lite'` — try only the midpoint split
- `'single_pAda'` — treat input as a single quarter-verse

### Tests

Tests run with Jest + Babel (configured in `babel.config.json` for ES module interop and JSON import attributes) and import directly from `src/` modules, not from the built bundle. The npm package ships only the bundles in `dist/`, since `src/` reads files outside `js/`.

Almost all tests are the shared cases in `../tests/shared_cases/`, run by `tests/shared_cases.test.js`. They hold the Python library's output (Python leads), and cases this port doesn't match yet fail until the port catches up. New tests go there, so both libraries run them. A JS-only test should be rare; if one is ever needed, put it in its own file under `tests/`.
