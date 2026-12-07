// Regexes for avoiding virāma, loaded from the Python package's
// src/skrutable/definitions/virAma_avoidance.json, which both libraries share
// and which explains the rules. Each pattern is applied to SLP text and
// replaced by '$1$2', which drops the space between its two groups.

import definitions from '../../src/skrutable/definitions/virAma_avoidance.json' with { type: 'json' };
import { SLP_vowels, SLP_unvoiced_consonants, SLP_voiced_consonants } from './phonemes.js';

// Letters that the {placeholders} in the patterns stand for.
const letters = {
  vowels: SLP_vowels.join(''),
  voiced_consonants: SLP_voiced_consonants.join(''),
  unvoiced_consonants: SLP_unvoiced_consonants.join(''),
};

function fill(pattern) {
  for (const [name, chars] of Object.entries(letters)) {
    pattern = pattern.replaceAll(`{${name}}`, chars);
  }
  return pattern;
}

export const replacements = definitions.steps.flatMap(step => step.patterns.map(fill));

// Compiled once, at load time, rather than on every call.
const compiledReplacements = replacements.map(pattern => new RegExp(pattern, 'g'));

// Applies every rule in order to SLP text.
export function avoidVirama(text) {
  let result = text;
  for (const regex of compiledReplacements) {
    result = result.replace(regex, '$1$2');
  }
  return result;
}
