// Meter patterns, loaded from src/skrutable/definitions/meter_patterns.json,
// which the Python library reads too. Edit the data there; this module only
// puts it into the shapes the JS code uses.
import defs from '../../src/skrutable/definitions/meter_patterns.json' with { type: 'json' };

// traditional trisyllabic gaṇas, e.g. 'lgg' -> 'y'
export const gaRas_by_weights = defs.gaRas_by_weights;
export const weights_by_gaRa = Object.fromEntries(
  Object.entries(gaRas_by_weights).map(([weights, gaRa]) => [gaRa, weights])
);

// Expand a gaṇa string (no regex) to an lg weight string, e.g. 'yg' -> 'lggg'.
// A trailing single g or l (the final anceps) passes through unchanged.
export function expand_gaRa_pattern(gaRa_str) {
  return [...gaRa_str].map(ch => weights_by_gaRa[ch] ?? ch).join('');
}

// Pick the heavy form of the final anceps, e.g. '...(g|l)' -> '...g', '...(r|B)' -> '...r'.
export function choose_heavy_gaRa_pattern(gaRa_pattern) {
  return gaRa_pattern.slice(0, -5) + gaRa_pattern[gaRa_pattern.length - 4];
}

// anuṣṭubh: { even: regex, odd: { regex: label } }
export const anuzwuB_pAda = defs.anuzwuB_pAda;

// faulty anuṣṭubh pādas: { odd|even: { regex: { label, problem_syllables, rule } } }
export const anuzwuB_pAda_asamIcIna = defs.anuzwuB_pAda_asamIcIna;

// { syllables per pāda: family name }
export const samavftta_family_names = defs.samavftta_family_names;

// { syllables per pāda: { gaṇa regex: meter name } }, with an empty object for
// every length from 0 to 70, so that lookups by pāda length never fail
export const samavfttas_by_family_and_gaRa = Object.fromEntries(
  Array.from({ length: 71 }, (_, n) => [n, defs.samavfttas_by_family_and_gaRa[n] ?? {}])
);

export const all_known_samavRttas = Object.values(samavfttas_by_family_and_gaRa)
  .flatMap(family => Object.values(family));

// { 'odd weights,even weights': label }
export const ardhasamavftta_by_odd_even_weights = Object.fromEntries(
  defs.ardhasamavfttas.map(a => [`${a.odd},${a.even}`, a.label])
);

// { 'gaṇas of pāda 1,2,3,4': label }
export const vizamavftta_by_4_tuple = Object.fromEntries(
  defs.vizamavfttas.map(v => [v.pAdas.join(','), v.label])
);

// [[std_ardha_morae, name, gaṇa 6 morae in ardha 1, in ardha 2, quarter label, quarter morae], ...]
export const jAtis_by_ardha_morae = defs.jAtis.map(j => [
  j.std_ardha_morae, j.name, j.gaRa_6_morae[0], j.gaRa_6_morae[1], j.quarter_label, j.quarter_morae,
]);

export const mAtragaNa_names = defs.mAtragaNa_names;
export const meter_melodies = defs.meter_melodies;
