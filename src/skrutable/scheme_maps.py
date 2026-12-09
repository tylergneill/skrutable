"""Transliteration tables, loaded from definitions/scheme_maps.json.

The JSON file is shared with the JS library and documents the tables. Here each
table is flattened to the list of (from, to) pairs that Transliterator applies
in order; the notes and comments in the file are dropped.
"""
from skrutable.utils import load_definitions

_definitions = load_definitions('scheme_maps.json')

roman_schemes_1 = _definitions['schemes']['roman_1']
indic_schemes = _definitions['schemes']['indic']
roman_schemes_2 = _definitions['schemes']['roman_2']
all_schemes = roman_schemes_1 + indic_schemes + roman_schemes_2

# e.g. by_name['IAST_SLP'] == [('ñ', 'ñ'), ('Ñ', 'ñ'), ...]
by_name = {
	name: [(pair[0], pair[1]) for step in steps for pair in step['pairs']]
	for name, steps in _definitions['maps'].items()
}

# Module-level names (IAST_SLP, SLP_DEV, ...) for code that refers to one table directly.
globals().update(by_name)
