# Shared definitions

The data that both libraries use, the Python library (`src/skrutable/`) and
the JavaScript library (`js/`). Both read these same files, so a change here
reaches both.

| File | Holds | Read by |
|---|---|---|
| `scheme_maps.json` | transliteration tables, into and out of SLP1 | `scheme_maps.py`, `scheme_maps.js` |
| `phonemes.json` | SLP vowels and consonants, Indic signs, character sets | `phonemes.py`, `phonemes.js` |
| `virAma_avoidance.json` | regexes that remove spaces so Indic output needs no virāma | `virAma_avoidance.py`, `virAma_avoidance.js` |
| `meter_patterns.json` | anuṣṭubh rules, samavṛtta, ardhasamavṛtta, viṣamavṛtta and jāti patterns | `meter_patterns.py`, `meter_patterns.js` |
| `config.json` | default settings and meter scores | `config.py`, `config.js` |
| `scheme_vectors.json` | character profiles for scheme detection | `scheme_detection.py`, `scheme_detection.js` |
| `impossible_bigrams.json` | letter pairs that rule a scheme out | `scheme_detection.py`, `scheme_detection.js` |

Each file opens with an `about` that says how to read it, and most have
notes on their sections. `scheme_vectors.json` is generated: rebuild it with
`generate_scheme_vectors.py` rather than editing it.

The modules that load these files only reshape the data for their language,
for example by turning lists into Python tuples. Anything computed from the
data, such as a set built from a table, stays in code. So to change a
table, a pattern or a setting, edit the JSON here, not the Python or JS.

Combining marks and invisible characters are written as `\u` escapes, so
that they can be seen and told apart. The Python package installs this
folder with the library. The npm package carries the data inlined in its
bundles.
