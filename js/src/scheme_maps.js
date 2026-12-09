// Transliteration tables, loaded from the Python package's
// src/skrutable/definitions/scheme_maps.json, which both libraries share.
//
// The JSON file documents the tables. Here each table is flattened to the list
// of [from, to] pairs that the Transliterator applies in order; the notes and
// comments in the file are dropped.

import definitions from '../../src/skrutable/definitions/scheme_maps.json' with { type: 'json' };

export const roman_schemes_1 = definitions.schemes.roman_1;
export const indic_schemes = definitions.schemes.indic;
export const roman_schemes_2 = definitions.schemes.roman_2;
export const all_schemes = [...roman_schemes_1, ...indic_schemes, ...roman_schemes_2];

// e.g. by_name.IAST_SLP is [['ñ', 'ñ'], ['Ñ', 'ñ'], ...]
export const by_name = Object.fromEntries(
  Object.entries(definitions.maps).map(([name, steps]) => [
    name,
    steps.flatMap(step => step.pairs.map(pair => [pair[0], pair[1]])),
  ])
);
