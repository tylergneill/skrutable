// Phoneme and character lists, loaded from the Python package's
// src/skrutable/definitions/phonemes.json, which both libraries share.
// Everything here that isn't read straight from it is computed from it or from
// the transliteration tables.

import definitions from '../../src/skrutable/definitions/phonemes.json' with { type: 'json' };
import { by_name } from './scheme_maps.js';

export const SLP_short_vowels = definitions.SLP_short_vowels;
export const SLP_long_vowels = definitions.SLP_long_vowels;
export const SLP_vowels = [...SLP_short_vowels, ...SLP_long_vowels];
export const SLP_vowels_with_mAtrAs = SLP_vowels.slice(1); // every vowel but 'a' has a vowel sign

export const DEV_vowel_mAtrAs = definitions.vowel_mAtrAs.DEV;
export const BENGALI_vowel_mAtrAs = definitions.vowel_mAtrAs.BENGALI;
export const GUJARATI_vowel_mAtrAs = definitions.vowel_mAtrAs.GUJARATI;

// e.g. vowel_mAtrA_lookup.DEV.o === 'ो'
export const vowel_mAtrA_lookup = Object.fromEntries(
  Object.entries(definitions.vowel_mAtrAs).map(([scheme, signs]) => [
    scheme,
    Object.fromEntries(SLP_vowels_with_mAtrAs.map((vowel, i) => [vowel, signs[i]])),
  ])
);

export const vowels_that_preempt_virAma = [
  ...SLP_vowels, ...DEV_vowel_mAtrAs, ...BENGALI_vowel_mAtrAs, ...GUJARATI_vowel_mAtrAs,
];

export const SLP_unvoiced_consonants = definitions.SLP_unvoiced_consonants;
export const SLP_voiced_consonants = definitions.SLP_voiced_consonants;
export const SLP_consonants = [...SLP_unvoiced_consonants, ...SLP_voiced_consonants];
export const SLP_consonants_for_scansion = SLP_consonants;

export const DEV_consonants = definitions.indic_consonants.DEV;
export const BENGALI_consonants = definitions.indic_consonants.BENGALI;
export const GUJARATI_consonants = definitions.indic_consonants.GUJARATI;
export const SLP_and_indic_consonants = [
  ...SLP_consonants, ...DEV_consonants, ...BENGALI_consonants, ...GUJARATI_consonants,
];

export const virAmas = definitions.virAmas;

export const DEV_nums = definitions.indic_numerals.DEV;
export const BENGALI_nums = definitions.indic_numerals.BENGALI;
export const GUJARATI_nums = definitions.indic_numerals.GUJARATI;

// Character sets for cleaning text before scansion, e.g. character_set.HK.
// Roman schemes come from the JSON file; WX and the Indic scripts are built from
// the letters their transliteration tables read (plus the virāma, minus numerals).
export const character_set = Object.fromEntries(
  Object.entries(definitions.character_sets).map(([scheme, chars]) => [scheme, [...chars]])
);
character_set.WX = [...new Set(by_name.WX_SLP.map(pair => pair[0]).filter(c => c !== 'lY')), 'lY'];
for (const scheme of ['DEV', 'BENGALI', 'GUJARATI']) {
  const nums = definitions.indic_numerals[scheme];
  character_set[scheme] = [
    virAmas[scheme],
    ...by_name[scheme + '_SLP'].map(pair => pair[0]).filter(c => !nums.includes(c)),
  ];
}
for (const chars of Object.values(character_set)) {
  chars.push(' ', '\t', '\n');
}

export const SLP_chars = character_set.SLP;
export const IAST_chars = character_set.IAST;
export const HK_chars = character_set.HK;
export const VH_chars = character_set.VH;
export const ITRANS_chars = character_set.ITRANS;
export const WX_chars = character_set.WX;
export const DEV_chars = character_set.DEV;
export const BENGALI_chars = character_set.BENGALI;
export const GUJARATI_chars = character_set.GUJARATI;
