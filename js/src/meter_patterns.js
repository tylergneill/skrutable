// Meter patterns, loaded from src/skrutable/definitions/meter_patterns.json,
// which the Python library reads too. Edit the data there; this module only
// puts it into the shapes the JS code uses.
import defs from '../../src/skrutable/definitions/meter_patterns.json' with { type: 'json' };

// traditional trisyllabic gaṇas, e.g. 'lgg' -> 'y'
export const gaRas_by_weights = defs.gaRas_by_weights;
export const weights_by_gaRa = Object.fromEntries(
  Object.entries(gaRas_by_weights).map(([weights, gaRa]) => [gaRa, weights])
);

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

// { syllables per pāda: { gaṇa regex: meter name } }; lengths with no meters are absent
export const samavfttas_by_family_and_gaRa = defs.samavfttas_by_family_and_gaRa;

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

// [{ name, std_ardha_morae, gaRa_6_morae, quarter_label, quarter_morae }, ...]
export const jAtis = defs.jAtis;

export const mAtragaNa_names = defs.mAtragaNa_names;
export const meter_melodies = defs.meter_melodies;

// --- Older JS shapes, still used by meter_identification.js. Both go once the JS
// --- identification catches up with Python's (step 4).

// Write pāda weights as a gaṇa regex with an anceps final syllable, the way the
// samavṛtta patterns are written: 'llllllglglg' -> 'nnrl(g|l)', 'llllllglglgg' -> 'nnr(y|j)'.
function weightsToGaRaRegex(weights) {
  const toGaRas = w => (w.match(/.{3}/g) || []).map(t => gaRas_by_weights[t]).join('');
  if (weights.length % 3 === 0) {
    const last = weights.slice(-3);
    return toGaRas(weights.slice(0, -3)) +
      `(${gaRas_by_weights[last]}|${gaRas_by_weights[last.slice(0, 2) + 'l']})`;
  }
  const body = weights.slice(0, -1);
  const cut = body.length - body.length % 3;
  return toGaRas(body.slice(0, cut)) + body.slice(cut) + '(g|l)';
}

// { 'odd gaṇa regex,even gaṇa regex': label }
export const ardhasamavftta_by_odd_even_regex_tuple = Object.fromEntries(
  defs.ardhasamavfttas.map(a => [`${weightsToGaRaRegex(a.odd)},${weightsToGaRaRegex(a.even)}`, a.label])
);

// [[regex on the four quarters' morae, each allowing one less, quarter morae, name], ...]
export const jAtis_by_morae = defs.jAtis.map(j => [
  '\\[' + j.quarter_morae.map(m => `(${m}|${m - 1})`).join(',') + '\\]',
  j.quarter_morae,
  j.name,
]);
