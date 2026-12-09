"""Phoneme and character lists, loaded from definitions/phonemes.json.

The JSON file is shared with the JS library. Everything here that isn't read
straight from it is computed from it or from the transliteration tables.
"""
from skrutable import scheme_maps
from skrutable.utils import load_definitions

_definitions = load_definitions('phonemes.json')

SLP_short_vowels = _definitions['SLP_short_vowels']
SLP_long_vowels = _definitions['SLP_long_vowels']
SLP_vowels = SLP_short_vowels + SLP_long_vowels
SLP_vowels_with_mAtrAs = SLP_vowels[1:] # every vowel but 'a' has a vowel sign

DEV_vowel_mAtrAs = _definitions['vowel_mAtrAs']['DEV']
BENGALI_vowel_mAtrAs = _definitions['vowel_mAtrAs']['BENGALI']
GUJARATI_vowel_mAtrAs = _definitions['vowel_mAtrAs']['GUJARATI']

# e.g. vowel_mAtrA_lookup['DEV']['o'] == 'ो'
vowel_mAtrA_lookup = {
	scheme: dict(zip(SLP_vowels_with_mAtrAs, signs))
	for scheme, signs in _definitions['vowel_mAtrAs'].items()
}

vowels_that_preempt_virAma = ( SLP_vowels + DEV_vowel_mAtrAs +
                               BENGALI_vowel_mAtrAs + GUJARATI_vowel_mAtrAs )

SLP_unvoiced_consonants = _definitions['SLP_unvoiced_consonants']
SLP_voiced_consonants = _definitions['SLP_voiced_consonants']
SLP_consonants = SLP_unvoiced_consonants + SLP_voiced_consonants
SLP_consonants_for_scansion = SLP_consonants

SLP_vowels_set = set(SLP_vowels)
SLP_long_vowels_set = set(SLP_long_vowels)
SLP_consonants_for_scansion_set = set(SLP_consonants_for_scansion)

DEV_consonants = _definitions['indic_consonants']['DEV']
BENGALI_consonants = _definitions['indic_consonants']['BENGALI']
GUJARATI_consonants = _definitions['indic_consonants']['GUJARATI']
SLP_and_indic_consonants = ( SLP_consonants + DEV_consonants +
                             BENGALI_consonants + GUJARATI_consonants )

virAmas = _definitions['virAmas']

DEV_nums = _definitions['indic_numerals']['DEV']
BENGALI_nums = _definitions['indic_numerals']['BENGALI']
GUJARATI_nums = _definitions['indic_numerals']['GUJARATI']

# Character sets for cleaning text before scansion, e.g. character_set['HK'].
# Roman schemes come from the JSON file; WX and the Indic scripts are built from
# the letters their transliteration tables read (plus the virāma, minus numerals).
character_set = {scheme: list(chars) for scheme, chars in _definitions['character_sets'].items()}
character_set['WX'] = list({pair[0] for pair in scheme_maps.WX_SLP if pair[0] != 'lY'}) + ['lY']
for _scheme in ['DEV', 'BENGALI', 'GUJARATI']:
	_nums = _definitions['indic_numerals'][_scheme]
	character_set[_scheme] = [virAmas[_scheme]] + [
		pair[0] for pair in scheme_maps.by_name[_scheme + '_SLP'] if pair[0] not in _nums
	]
for _chars in character_set.values():
	_chars.extend([' ', '\t', '\n'])

SLP_chars = character_set['SLP']
IAST_chars = character_set['IAST']
HK_chars = character_set['HK']
VH_chars = character_set['VH']
ITRANS_chars = character_set['ITRANS']
WX_chars = character_set['WX']
DEV_chars = character_set['DEV']
BENGALI_chars = character_set['BENGALI']
GUJARATI_chars = character_set['GUJARATI']

character_set_lookup = {k: set(v) for k, v in character_set.items()}
