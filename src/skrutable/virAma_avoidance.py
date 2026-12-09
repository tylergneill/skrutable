"""Regexes for avoiding virāma, loaded from definitions/virAma_avoidance.json.

The JSON file is shared with the JS library and explains the rules. Each
pattern is applied to SLP text and replaced by r'\\1\\2', which drops the space
between its two groups.
"""
from skrutable import phonemes
from skrutable.utils import load_definitions

_definitions = load_definitions('virAma_avoidance.json')

# Letters that the {placeholders} in the patterns stand for.
_letters = {
	'vowels': ''.join(phonemes.SLP_vowels),
	'voiced_consonants': ''.join(phonemes.SLP_voiced_consonants),
	'unvoiced_consonants': ''.join(phonemes.SLP_unvoiced_consonants),
}

def _fill(pattern):
	for name, letters in _letters.items():
		pattern = pattern.replace('{%s}' % name, letters)
	return pattern

replacements = [_fill(p) for step in _definitions['steps'] for p in step['patterns']]
