// Sanskrit meter identification: VerseTester and MeterIdentifier.
//
// A port of src/skrutable/meter_identification.py, which leads: change the
// Python first, then follow it here. Method names follow the Python ones;
// Verse attributes use the JS Verse's camelCase names (meterLabel for
// meter_label). The Python module's profiling (timed(), flush_profiling_report)
// and its parallel identify_meter_batch() are not ported.
//
// Python dicts become plain objects here. Their integer keys (pāda numbers
// 1–4) are always added in increasing order, so iterating them gives the same
// order as in Python. Python's "x or None" on a dict becomes orNull(x).
import { Scanner, IndexError } from './scansion.js';
import { Transliterator } from './transliteration.js';
import * as meter_patterns from './meter_patterns.js';
import {
  SLP_consonants_for_scansion, SLP_vowels, SLP_long_vowels, SLP_consonants,
} from './phonemes.js';
import { config } from './config.js';

export const KRAMA_LABEL_SKT = 'padādau [puraḥsthita-saṃyogena] syāl laghutā [...] guroḥ (Vṛttaratn. 10)';
export const KRAMA_LABEL_ENG = 'word-initial pr/br/kr/hr/kṣ can count as simple consonant (Vṛttaratn. 10)';

const SLP_consonants_for_scansion_set = new Set(SLP_consonants_for_scansion);

// Load config variables
const scansion_syllable_separator = config.scansion_syllable_separator; // e.g. " "
const default_resplit_option = config.default_resplit_option; // e.g. "resplit_lite"
const default_resplit_keep_midpoint = config.default_resplit_keep_midpoint; // e.g. false
const allow_only_trizwuB_and_jagatI_upajAti = config.allow_only_trizwuB_and_jagatI_upajAti; // e.g. true
const meter_scores = config.meter_scores; // dict

export const ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD = 2;
export const VIZAMAVFTTA_EDIT_DISTANCE_THRESHOLD = 2;


// --- Helpers standing in for Python built-ins ---

// Python's re.match(pattern, s): the pattern must match at the start of s
// (but need not run to its end). Compiled regexes are cached by pattern.
const _anchoredRegexes = new Map();
function reMatch(pattern, s) {
  let regex = _anchoredRegexes.get(pattern);
  if (regex === undefined) {
    regex = new RegExp('^(?:' + pattern + ')');
    _anchoredRegexes.set(pattern, regex);
  }
  return regex.test(s);
}

// Python's s[-1], which raises IndexError on an empty string or list.
function last(s) {
  if (s.length === 0) throw new IndexError('index out of range');
  return s[s.length - 1];
}

// Python's s.count(c) for a single character.
function countChar(s, c) {
  let n = 0;
  for (const ch of s) if (ch === c) n++;
  return n;
}

// Python's "d or None" for a dict or list: null when empty.
function orNull(x) {
  if (x === null || x === undefined) return null;
  if (Array.isArray(x)) return x.length ? x : null;
  return Object.keys(x).length ? x : null;
}

// Python's copy(V): a shallow copy that keeps the Verse's methods.
function copyVerse(V) {
  return Object.assign(Object.create(Object.getPrototypeOf(V)), V);
}

// Python's max(sorted(set(items)), key=items.count): the most frequent item,
// ties going to the one that sorts first.
function mostFrequent(items, compare) {
  const unique = [...new Set(items)].sort(compare);
  let best = unique[0];
  let bestCount = -1;
  for (const u of unique) {
    const c = items.filter(x => x === u).length;
    if (c > bestCount) { best = u; bestCount = c; }
  }
  return best;
}

// Object keys that stand for pāda numbers come back from Object.keys() as
// strings; Python's int keys print the same, so this only matters for lookups.
const objEntries = (o) => Object.entries(o);

const _slp_to_iast = new Transliterator('SLP', 'IAST');

// Build '(xyz kramasaṃyoga)' label from a {j: trigger_syl} dict (SLP values → IAST).
function _krama_tag(notable_dict) {
  const syls = Object.keys(notable_dict).map(Number).sort((a, b) => a - b)
    .map(j => _slp_to_iast.transliterate(notable_dict[j])).join(', ');
  return `(${syls} kramasaṃyoga)`;
}

// Merge {pāda: {j: syl}} into one {j: syl} (later pādas win on equal j, as in Python).
function mergeNotable(krama_notable) {
  const merged = {};
  for (const d of Object.values(krama_notable)) Object.assign(merged, d);
  return merged;
}

// {pāda: label} for every pāda in krama_notable, or null when there are none.
function kramaLabels(krama_notable, label) {
  if (!orNull(krama_notable)) return null;
  const out = {};
  for (const p of Object.keys(krama_notable)) out[p] = label;
  return out;
}


export class Diagnostic {
  /**
   * What identification found for each pāda (or half, keyed 'odd'/'even'),
   * for display. Every field is optional (null when not applicable).
   */
  constructor({
    perfectIdLabel = null,         // 'pathyā', 'indravajrā', etc.; null if imperfect
    imperfectLabelSanskrit = null, // keyed by pāda (1–4 or 'odd'/'even'); Sanskrit only
    imperfectLabelEnglish = null,  // keyed by pāda (1–4 or 'odd'/'even'); English only
    problemSyllables = null,       // keyed by pāda (1–4 or 'odd'/'even'); null if perfect
    notableSyllables = null,       // keyed by pāda; green-highlighted "interesting/ok" syllables
    notableLabelSanskrit = null,   // keyed by pāda; Sanskrit label for the notable feature
    notableLabelEnglish = null,    // keyed by pāda; English label for the notable feature
    canonicalGana = null,          // keyed by pāda (1–4); canonical gaṇa string for Levenshtein-attributed length-deviant pādas
  } = {}) {
    this.perfectIdLabel = perfectIdLabel;
    this.imperfectLabelSanskrit = imperfectLabelSanskrit;
    this.imperfectLabelEnglish = imperfectLabelEnglish;
    this.problemSyllables = problemSyllables;
    this.notableSyllables = notableSyllables;
    this.notableLabelSanskrit = notableLabelSanskrit;
    this.notableLabelEnglish = notableLabelEnglish;
    this.canonicalGana = canonicalGana;
  }

  perfect() {
    return this.perfectIdLabel !== null;
  }

  // True if all original problems were explained by kramasaṃyoga (no remaining problems, no imperfect label).
  kramaRescued() {
    return this.perfectIdLabel === null
      && this.imperfectLabelSanskrit === null
      && this.notableSyllables !== null;
  }

  lengthError() {
    return this.imperfectLabelEnglish !== null
      && Object.values(this.imperfectLabelEnglish).some(v => v === 'hypermetric' || v === 'hypometric');
  }

  imperfect() {
    return this.imperfectLabelSanskrit !== null && !this.lengthError();
  }
}


// Precompute viṣamavṛtta canonical weight strings once (avoid per-call gaṇa→weight conversion)
const _vizamavftta_precomputed = Object.entries(meter_patterns.vizamavftta_by_4_tuple).map(
  ([key, label]) => {
    const gaRas = key.split(',');
    return [gaRas, gaRas.map(meter_patterns.expand_gaRa_pattern), label];
  }
);

// Precomputed upajāti candidate patterns by length:
// [canonical_gaRa_str, canonical_weights_str, meter_name, gaRa_regex_str]
const _upajAti_patterns_by_length = {};
for (const [L, patterns] of Object.entries(meter_patterns.samavfttas_by_family_and_gaRa)) {
  if (Object.keys(patterns).length === 0) continue;
  _upajAti_patterns_by_length[L] = Object.entries(patterns).map(([gaRa_pattern, meter_name]) => {
    const canonical_gaRa = meter_patterns.choose_heavy_gaRa_pattern(gaRa_pattern);
    return [canonical_gaRa, meter_patterns.expand_gaRa_pattern(canonical_gaRa), meter_name, gaRa_pattern];
  });
}


export function _levenshtein_align(observed, canonical) {
  /**
   * Returns [distance, problem_indices] comparing observed lg string to canonical,
   * excluding the final (anceps) position from both distance and problem reporting.
   *
   * - Same length, mismatches: problem_indices = list of mismatched 0-based positions.
   * - Hypermetric (len > canonical): problem_indices = [index of extra syllable] (positive).
   * - Hypometric (len < canonical): problem_indices = [-(gap_pos + 1)] where gap_pos is
   *   the 0-based canonical position of the missing syllable. The -(k+1) encoding keeps
   *   gap position 0 distinct from a positive index (never 0). Frontend recovers the
   *   canonical column as abs(v) - 1 for any negative v.
   */
  const obs = observed.slice(0, -1); // exclude final anceps
  const can = canonical.slice(0, -1);

  if (obs.length === can.length) {
    const bad = [];
    for (let i = 0; i < obs.length; i++) if (obs[i] !== can[i]) bad.push(i);
    return [bad.length, bad];
  }

  // Standard Levenshtein DP with early exit once threshold is exceeded
  const m = obs.length, n = can.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    let row_min = n; // track row minimum for early exit
    for (let j = 1; j <= n; j++) {
      const cost = obs[i - 1] === can[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (dp[i][j] < row_min) row_min = dp[i][j];
    }
    if (row_min > ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD) return [row_min, []];
  }

  const dist = dp[m][n];

  // Traceback to find the operation site
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (obs[i - 1] === can[j - 1] ? 0 : 1)) {
      i -= 1; j -= 1;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      // deletion from observed — observed has an extra syllable at position i-1
      return [dist, [i - 1]];
    } else {
      // insertion into observed — observed is missing canonical syllable at position j-1
      return [dist, [-(j - 1 + 1)]]; // encode as -(gap_pos + 1), always negative
    }
  }

  return [dist, []];
}

const _levenshteinCache = new Map();
function _levenshtein_align_cached(observed, canonical) {
  const key = observed + '|' + canonical;
  let result = _levenshteinCache.get(key);
  if (result === undefined) {
    result = _levenshtein_align(observed, canonical);
    _levenshteinCache.set(key, result);
  }
  return result;
}


export function _decompose_into_mAtragaNas(weights_str, gana_6_morae, gana_8_morae) {
  /**
   * Decomposes an ardha (half-verse) weight string into mātrā-gaṇas.
   * Returns list of l/g substrings, one per gaṇa position (8 total).
   * gana_6_morae: 1 for upagīti-style 6th gaṇa (la), 4 for ja/kha.
   * gana_8_morae: 2 for standard final long, 4 for āryāgīti (unused here, as in Python).
   *
   * Fully greedy: consume syllables into each gaṇa until the running mora count
   * meets or exceeds the target, then stop. A perfect verse hits each target
   * exactly and never overflows. An imperfect verse overflows at the gaṇa where
   * the syllable sequence diverges — making the specific problem visible to
   * validation. Gaṇa 8 takes all remaining syllables.
   */
  const ganas = [];
  let i = 0;
  const n = weights_str.length;

  while (i < n) {
    const pos = ganas.length + 1; // 1-indexed

    if (pos === 8) {
      ganas.push(weights_str.slice(i));
      break;
    }

    const target = pos === 6 ? gana_6_morae : 4;
    let seg = '';
    let seg_morae = 0;
    while (i < n && seg_morae < target) {
      const s = weights_str[i];
      seg += s;
      seg_morae += s === 'l' ? 1 : 2;
      i += 1;
    }
    ganas.push(seg);
  }

  return ganas;
}


const _jati_name_slugs = {
  'āryā': 'arya',
  'gīti': 'giti',
  'upagīti': 'upagiti',
  'udgīti': 'udgiti',
  'āryāgīti': 'aryagiti',
};

export function _validate_jAti_gaNas(ganas, gana_6_morae, jati_name = '', ardha_num = 0) {
  /**
   * Validates mātrā-gaṇa structure for the āryā family:
   *   1. (general) Odd positions (1,3,5,7) must not be ja (lgl).
   *   2. (meter-specific) Position 6 must be ja/kha (gana_6_morae==4) or la (gana_6_morae==1).
   *   3. (meter-specific) Position 8 must be a single anceps syllable (l or g) for all
   *      meters except āryāgīti, where it must be 4 morae and not kha (llll).
   *
   * Returns null if valid.
   * Returns [failure_code, bad_syllable_indices] on failure, where bad_syllable_indices
   * is a list of 0-indexed syllable offsets within the ardha weight string.
   *
   * Checks rules in position order on however many ganas were built, so the first
   * actual rule violation is always reported. Wrong gana count is only a fallback
   * when no earlier rule was broken.
   */
  const names = meter_patterns.mAtragaNa_names;
  const slug = _jati_name_slugs[jati_name] ?? jati_name;
  const prefix = slug ? `neill_${slug}_ardha${ardha_num}` : 'neill_jati';

  // build cumulative syllable offsets so we can report syllable positions
  const offsets = [];
  let cur = 0;
  for (const g of ganas) {
    offsets.push(cur);
    cur += g.length;
  }

  // check each position's rules in order, stopping at the first violation
  for (let pos = 1; pos <= Math.min(ganas.length, 8); pos++) {
    const g = ganas[pos - 1];
    const morae = countChar(g, 'l') + countChar(g, 'g') * 2;
    const start = offsets[pos - 1];
    const bad_syls = Array.from({ length: g.length }, (_, k) => start + k);

    if ([1, 2, 3, 4, 5, 7].includes(pos)) {
      if (morae !== 4) return [`${prefix}_general_0_gana${pos}_wrong_morae`, bad_syls];
      if ([1, 3, 5, 7].includes(pos) && names[g] === 'ja') return [`${prefix}_general_1_gana${pos}`, bad_syls];
    } else if (pos === 6) {
      if (gana_6_morae === 4 && !['ja', 'kha'].includes(names[g])) return [`${prefix}_2_gana6_not_ja_kha`, bad_syls];
      if (gana_6_morae === 1 && g !== 'l') return [`${prefix}_2_gana6_not_la`, bad_syls];
    } else if (pos === 8) {
      if (jati_name === 'āryāgīti') {
        if (morae !== 4 || names[g] === 'kha') return [`${prefix}_3_gana8_not_valid_aryagiti`, bad_syls];
      } else if (g !== 'l' && g !== 'g') {
        return [`${prefix}_3_gana8_not_anceps`, bad_syls];
      }
    }
  }

  if (ganas.length !== 8) return ['hahn_jati_wrong_gana_count', []];

  return null;
}


const _vowel_set = new Set(SLP_vowels);
const _already_heavy_finals = new Set([...SLP_long_vowels, ...SLP_consonants, 'M', 'H']);

export function _fix_conjunct_pada_boundaries(syllable_list, break_positions) {
  /**
   * After resplitting, a pāda may start with a syllable whose onset contains
   * multiple consonants (e.g. 'cCa' from saccha). These consonants phonologically
   * close the final syllable of the previous pāda, making it heavy by position.
   * This function moves all but the last onset consonant of such syllables back
   * to the end of the previous syllable, so scanSyllableWeights assigns the
   * correct weight.
   *
   * break_positions: list of syllable indices where pāda breaks occur (ab and cd
   * only — bc is the natural line break and not affected by resplitting).
   * syllable_list is modified in place.
   */
  for (const br of break_positions) {
    if (br <= 0 || br >= syllable_list.length) continue;
    const syl = syllable_list[br];
    // find index of first vowel in syllable
    const vowel_idx = [...syl].findIndex(c => _vowel_set.has(c));
    if (vowel_idx === -1 || vowel_idx < 2) continue; // no vowel found, or only 0-1 onset consonants — nothing to move
    // skip if previous syllable is already heavy by nature
    const prev = syllable_list[br - 1];
    if (prev && _already_heavy_finals.has(prev[prev.length - 1])) continue;
    // move all but the last onset consonant to the previous syllable
    const surplus = syl.slice(0, vowel_idx - 1);
    syllable_list[br - 1] = prev + surplus;
    syllable_list[br] = syl.slice(vowel_idx - 1);
  }
}


// Turn mātrā-gaṇa weight strings into their names, e.g. ['gg', 'llg'] -> 'ga sa'.
function ganasToAbbrevs(ganas) {
  return ganas.map(g => meter_patterns.mAtragaNa_names[g] ?? g).join(' ');
}

// Split an ardha's gaṇas into two pāda abbreviation strings by syllable count.
// Gaṇas spanning the pāda boundary stay with the pāda where they start.
function splitArdhaGanasToPadas(ganas, pada_a_syl_count) {
  let cur = 0;
  for (let i = 0; i < ganas.length; i++) {
    if (cur >= pada_a_syl_count) return [ganasToAbbrevs(ganas.slice(0, i)), ganasToAbbrevs(ganas.slice(i))];
    cur += ganas[i].length;
  }
  return [ganasToAbbrevs(ganas), ''];
}

// mAtragaNaAbbreviations for a whole verse: one line per pāda (four lines)
// or one line per ardha (fewer than four lines).
function mAtragaNaAbbreviationsFor(ardha1_ganas, ardha2_ganas, w_p) {
  if (w_p.length >= 4) {
    const [p1a, p1b] = splitArdhaGanasToPadas(ardha1_ganas, w_p[0].length);
    const [p2a, p2b] = splitArdhaGanasToPadas(ardha2_ganas, w_p[2].length);
    return [p1a, p1b, p2a, p2b].join('\n');
  }
  return [ganasToAbbrevs(ardha1_ganas), ganasToAbbrevs(ardha2_ganas)].join('\n');
}

// True if splitting an ardha's weights at `split` gives the expected morae
// for each pāda, allowing a light final syllable to stand for a heavy one.
function padaMoraeOk(ardha_w, split, exp_a, exp_b) {
  const a = ardha_w.slice(0, split), b = ardha_w.slice(split);
  const ma = countChar(a, 'l') + countChar(a, 'g') * 2;
  const mb = countChar(b, 'l') + countChar(b, 'g') * 2;
  const ok_a = ma === exp_a || (ma === exp_a - 1 && ardha_w.slice(Math.max(split - 1, 0), split) === 'l' && split > 0);
  const ok_b = mb === exp_b || (mb === exp_b - 1 && ardha_w.slice(-1) === 'l');
  return ok_a && ok_b;
}

// "asamīcīnā, pāda 2: vikṛtavṛtta" or "asamīcīnā, pāda 1: x; pāda 3: y", or null.
function asamIcInaSuffix(per_pada_sanskrit) {
  const sa_vals = objEntries(per_pada_sanskrit);
  if (sa_vals.length === 1) return `asamīcīnā, pāda ${sa_vals[0][0]}: ${sa_vals[0][1]}`;
  if (sa_vals.length) return 'asamīcīnā, ' + sa_vals.map(([p, v]) => `pāda ${p}: ${v}`).join('; ');
  return null;
}


export class VerseTester {
  /**
   * Internal agent-style object.
   *
   * Most methods take a populated scansion.Verse object as an argument;
   * test_as_anuzwuB_half() is an exception.
   *
   * Primary method attempt_identification embeds results in the Verse object
   * and returns 1 if identified, 0 if not.
   */

  constructor() {
    this.pAdasamatva_count = 0; // int
    this.resplit_option = default_resplit_option; // string
    this.resplit_keep_midpoint = default_resplit_keep_midpoint; // bool
    this.identification_attempt_count = 0;
    this._anuzwuB_half_cache = new Map();
    this._jAti_ardha_cache = new Map();
    this._ardha_stash = []; // accumulated across wiggle candidates
    this._vizama_stash = []; // accumulated across wiggle candidates
    this._samavftta_has_length_error = false; // set during evaluate_samavftta perfect_only pass
    this._upajAti_needs_lev = false; // set during evaluate_upajAti forward pass
  }

  combine_results(Vrs, new_label, new_score, new_is_perfect = false, new_diagnostic = null) {
    const old_label = Vrs.meterLabel || '';
    const old_score = Vrs.identificationScore;

    // currently strict
    // another more lenient option would test: abs(new_score - old_score) <= 1

    if (new_score < old_score) {
      return;
    } else if (new_score > old_score) {
      // override previous
      Vrs.meterLabel = new_label;
      Vrs.identificationScore = new_score;
      Vrs.isPerfect = new_is_perfect;
      Vrs.alternatives = [];
    } else {
      // tie, concatenate as old + new
      if (Vrs.meterLabel === null) {
        Vrs.meterLabel = new_label;
        Vrs.isPerfect = new_is_perfect;
      } else {
        // stash the first alternative before appending the second
        if (!Vrs.alternatives || Vrs.alternatives.length === 0) {
          Vrs.alternatives = [{ meterLabel: old_label, diagnostic: Vrs.diagnostic }];
        }
        Vrs.alternatives.push({ meterLabel: new_label, diagnostic: new_diagnostic });
        Vrs.meterLabel += ' atha vā ' + new_label;
      }
      // do not change score
    }
  }

  test_as_anuzwuB_half(odd_pAda_weights, even_pAda_weights) {
    /**
     * Accepts two strings of syllable weights (e.g. 'llglgllg').
     * Tries to match to known odd-even 'anuṣṭubh' foot pairings:
     *     pathyā
     *     vipulā (4.5 subtypes: na, ra, ma, bha, and variant bha).
     * Returns Diagnostic with perfectIdLabel set if match found,
     * a Diagnostic describing the problem if close, null otherwise.
     */
    const cache_key = odd_pAda_weights + '|' + even_pAda_weights;
    if (this._anuzwuB_half_cache.has(cache_key)) return this._anuzwuB_half_cache.get(cache_key);

    // Length check first: both pādas must be 8 syllables.
    // If both are wrong the split itself is bad — return null rather than
    // producing a misleading imperfect label for one side.
    const even_len_ok = even_pAda_weights.length === 8;
    const odd_len_ok = odd_pAda_weights.length === 8;
    const allIndices = (w) => Array.from({ length: w.length }, (_, k) => k);
    let result;
    if (!even_len_ok && !odd_len_ok) {
      result = null; // both wrong: bad split, not credible
    } else if (!even_len_ok) {
      const hyper = even_pAda_weights.length > 8;
      result = new Diagnostic({
        imperfectLabelSanskrit: { even: hyper ? 'adhikākṣarā' : 'ūnākṣarā' },
        imperfectLabelEnglish: { even: hyper ? 'hypermetric' : 'hypometric' },
        problemSyllables: { even: allIndices(even_pAda_weights) },
      });
    } else if (!odd_len_ok) {
      const hyper = odd_pAda_weights.length > 8;
      result = new Diagnostic({
        imperfectLabelSanskrit: { odd: hyper ? 'adhikākṣarā' : 'ūnākṣarā' },
        imperfectLabelEnglish: { odd: hyper ? 'hypermetric' : 'hypometric' },
        problemSyllables: { odd: allIndices(odd_pAda_weights) },
      });
    } else if (!reMatch(meter_patterns.anuzwuB_pAda.even, even_pAda_weights)) {
      // Both pādas are 8 syllables, but the even pāda fails the general rule:
      // try known asamīcīna patterns before falling back to the generic
      // ja-gaṇa violation label.
      result = null;
      for (const [weights_pattern, d] of Object.entries(meter_patterns.anuzwuB_pAda_asamIcIna.even)) {
        if (reMatch(weights_pattern, even_pAda_weights)) {
          result = new Diagnostic({
            imperfectLabelSanskrit: { even: d.label },
            imperfectLabelEnglish: { even: d.rule },
            problemSyllables: { even: d.problem_syllables },
          });
          break;
        }
      }
      if (result === null) {
        result = new Diagnostic({
          imperfectLabelSanskrit: { even: 'asamīcīnā, [caturthāt ...] yujo j' },
          imperfectLabelEnglish: { even: 'Syllables 5–7 in even pāda must be ja-gaṇa (Piṅgala; Hahn 2014 anuṣṭubh general rule 4)' },
          problemSyllables: { even: [4, 5, 6] },
        });
      }
    } else {
      // Even pāda is valid; check odd pāda for pathyā or a known vipulā.
      result = null;
      for (const [weights_pattern, label] of Object.entries(meter_patterns.anuzwuB_pAda.odd)) {
        if (reMatch(weights_pattern, odd_pAda_weights)) {
          const is_vipula = label.includes('vipulā');
          result = new Diagnostic({
            perfectIdLabel: label,
            notableSyllables: is_vipula ? { odd: [4, 5, 6] } : null,
            notableLabelSanskrit: is_vipula ? { odd: label } : null,
            notableLabelEnglish: is_vipula ? { odd: label } : null,
          });
          break;
        }
      }
      if (result === null) {
        // Odd pāda matched no perfect pattern — try asamīcīna patterns
        // before falling back to the generic ya-gaṇa violation label.
        for (const [weights_pattern, d] of Object.entries(meter_patterns.anuzwuB_pAda_asamIcIna.odd)) {
          if (reMatch(weights_pattern, odd_pAda_weights)) {
            const is_vipula = d.label.includes('vipulā');
            // extract vipulā name from label like "asamīcīnā, ma-vipulāyāḥ pūrvam raḥ syāt"
            const vipula_match = d.label.match(/[\p{L}\p{N}_]+-vipulā/u);
            const vipula_name = vipula_match ? vipula_match[0] : null;
            result = new Diagnostic({
              imperfectLabelSanskrit: { odd: d.label },
              imperfectLabelEnglish: { odd: d.rule },
              problemSyllables: { odd: d.problem_syllables },
              notableSyllables: is_vipula ? { odd: [4, 5, 6] } : null,
              notableLabelSanskrit: vipula_name ? { odd: vipula_name } : null,
              notableLabelEnglish: vipula_name ? { odd: vipula_name } : null,
            });
            break;
          }
        }
      }
      if (result === null) {
        result = new Diagnostic({
          imperfectLabelSanskrit: { odd: 'asamīcīnā, [vipulāyām asatyām] ya[gaṇaḥ ayujaḥ] caturthāt [syāt]' },
          imperfectLabelEnglish: { odd: 'Syllables 5–7 in odd pāda must be ya-gaṇa when no vipulā applies (Piṅgala; Hahn 2014 anuṣṭubh pathyā)' },
          problemSyllables: { odd: [4, 5, 6] },
        });
      }
    }

    this._anuzwuB_half_cache.set(cache_key, result);
    return result;
  }

  _apply_krama_to_anuzwuB_half(result, Vrs, odd_pada_num, even_pada_num) {
    /**
     * Post-cache krama rescue for one anuṣṭubh ardha.
     * For each half-key with problemSyllables, attempts check_kramasaMyoga using
     * the known expected weights for that position. If krama fully explains the
     * problems, returns a new Diagnostic with those syllables moved to notableSyllables.
     */
    if (result === null || !orNull(result.problemSyllables)) return result;

    const new_problem = { ...result.problemSyllables };
    const new_notable = result.notableSyllables ? { ...result.notableSyllables } : {};
    const new_nls = result.notableLabelSanskrit ? { ...result.notableLabelSanskrit } : {};
    const new_nle = result.notableLabelEnglish ? { ...result.notableLabelEnglish } : {};
    const new_ils = result.imperfectLabelSanskrit ? { ...result.imperfectLabelSanskrit } : {};
    const new_ile = result.imperfectLabelEnglish ? { ...result.imperfectLabelEnglish } : {};
    let changed = false;

    const wbp = Vrs.syllableWeights.split('\n');
    const four_line = wbp.length >= 4;
    for (const [half_key, pada_num, expected_at_indices] of [
      ['even', even_pada_num, { 4: 'l', 5: 'g', 6: 'l' }],
      ['odd', odd_pada_num, { 4: 'l', 5: 'l', 6: 'g' }],
    ]) {
      const prob = new_problem[half_key];
      if (!prob || prob.length === 0) continue;
      const eng = new_ile[half_key] ?? '';
      if (eng === 'hypermetric' || eng === 'hypometric') continue;
      let line_num, syl_offset;
      if (four_line) {
        line_num = pada_num - 1;
        syl_offset = 0;
      } else {
        line_num = Math.floor((pada_num - 1) / 2);
        syl_offset = half_key === 'odd' ? 0 : 8;
      }
      const full_line_weights = wbp[line_num];
      const pada_weights = full_line_weights.slice(syl_offset, syl_offset + 8);
      if (pada_weights.length !== 8) continue;
      // Filter to positions that are actually wrong given real weights
      const actual_bad = prob.filter(j => j < pada_weights.length
        && pada_weights[j] !== (expected_at_indices[j] ?? pada_weights[j]));
      if (actual_bad.length === 0) continue;
      const expected = {};
      for (const j of actual_bad) expected[j] = expected_at_indices[j];
      const [notable, remaining] = this.check_kramasaMyoga(
        Vrs, pada_num, pada_weights, expected, actual_bad, line_num, syl_offset,
      );
      if (notable !== null && remaining.length === 0) {
        delete new_problem[half_key];
        new_notable[half_key] = notable;
        new_nls[half_key] = KRAMA_LABEL_SKT;
        new_nle[half_key] = KRAMA_LABEL_ENG;
        delete new_ils[half_key];
        delete new_ile[half_key];
        changed = true;
      }
    }

    if (!changed) return result;

    return new Diagnostic({
      perfectIdLabel: orNull(new_ils) ? null : result.perfectIdLabel,
      imperfectLabelSanskrit: orNull(new_ils),
      imperfectLabelEnglish: orNull(new_ile),
      problemSyllables: orNull(new_problem),
      notableSyllables: orNull(new_notable),
      notableLabelSanskrit: orNull(new_nls),
      notableLabelEnglish: orNull(new_nle),
    });
  }

  test_as_anuzwuB(Vrs) {
    /**
     * Accepts Verse object.
     * Determines whether first four lines of Verse's syllableWeights is anuṣṭubh.
     * Internally sets Verse parameters if identified as such.
     * Tests halves ab and cd independently, reports if either half found to be valid.
     * Returns Diagnostic if anuṣṭubh, or null if not.
     */
    const w_p = Vrs.syllableWeights.split('\n'); // weights by pāda

    // make sure full four pādas
    if (w_p.length < 4) return null;

    // test each half independently
    let ab = this.test_as_anuzwuB_half(w_p[0], w_p[1]);
    ab = this._apply_krama_to_anuzwuB_half(ab, Vrs, 1, 2);
    let cd = this.test_as_anuzwuB_half(w_p[2], w_p[3]);
    cd = this._apply_krama_to_anuzwuB_half(cd, Vrs, 3, 4);

    // if per-pāda split produced nothing, retry treating each ardha as a single unit
    if (ab === null && cd === null) {
      const ardham_eva = this.test_as_anuzwuB_half(w_p[0] + w_p[1], w_p[2] + w_p[3]);
      if (ardham_eva === null) return null;
      if (ardham_eva.perfect()) {
        Vrs.meterLabel = `anuṣṭubh (ardham eva: ${ardham_eva.perfectIdLabel})`;
        Vrs.identificationScore = meter_scores['anuṣṭubh, 1 or 3 halves, all halves perfect)'];
        Vrs.isPerfect = true;
        Vrs.diagnostic = ardham_eva;
        return ardham_eva;
      } else if (ardham_eva.imperfect()) {
        const label_str = Object.values(ardham_eva.imperfectLabelSanskrit).join('; ');
        Vrs.meterLabel = `anuṣṭubh (ardham eva: ${label_str})`;
        Vrs.identificationScore = meter_scores['anuṣṭubh, 1 or 3 halves, at least one half imperfect)'];
        Vrs.isPerfect = false;
        Vrs.diagnostic = ardham_eva;
        return ardham_eva;
      }
      return null;
    }

    // if only one half produced a result, the split is too bad to call
    if (ab === null || cd === null) return null;

    const half_label = (r) => {
      if (r.perfect()) return r.perfectIdLabel;
      const merged = mergeNotable(r.notableSyllables);
      const syls = Object.keys(merged).map(Number).sort((a, b) => a - b)
        .map(j => _slp_to_iast.transliterate(merged[j])).join(', ');
      return `pathyā, ${syls} kramasaṃyoga`;
    };
    const imperfect_str = (r) => Object.values(r.imperfectLabelSanskrit).join('; ');
    const ok = (r) => r.perfect() || r.kramaRescued();
    const set = (label, scoreKey, is_perfect) => {
      Vrs.meterLabel = label;
      Vrs.identificationScore = meter_scores[scoreKey];
      Vrs.isPerfect = is_perfect;
      Vrs.diagnostic = { ab, cd };
    };

    // both halves perfect (or krama-rescued)
    if (ok(ab) && ok(cd)) {
      set(`anuṣṭubh (1,2: ${half_label(ab)}; 3,4: ${half_label(cd)})`, 'anuṣṭubh, full, both halves perfect)', true);
      return ab;
    }
    // one half imperfect
    if (ab.imperfect() && ok(cd)) {
      set(`anuṣṭubh (1,2: ${imperfect_str(ab)}; 3,4: ${half_label(cd)})`, 'anuṣṭubh, full, one half perfect, one imperfect)', false);
      return ab;
    }
    if (ok(ab) && cd.imperfect()) {
      set(`anuṣṭubh (1,2: ${half_label(ab)}; 3,4: ${imperfect_str(cd)})`, 'anuṣṭubh, full, one half perfect, one imperfect)', false);
      return cd;
    }
    // both halves imperfect
    if (ab.imperfect() && cd.imperfect()) {
      set(`anuṣṭubh (1,2: ${imperfect_str(ab)}; 3,4: ${imperfect_str(cd)})`, 'anuṣṭubh, full, both halves imperfect)', false);
      return ab;
    }
    // one half perfect, one length error
    if (ab.lengthError() && cd.perfect()) {
      set(`anuṣṭubh (1,2: ?? ${imperfect_str(ab)}; 3,4: ${cd.perfectIdLabel})`, 'anuṣṭubh, full, one half perfect, one length error)', false);
      return cd;
    }
    if (ab.perfect() && cd.lengthError()) {
      set(`anuṣṭubh (1,2: ${ab.perfectIdLabel}; 3,4: ?? ${imperfect_str(cd)})`, 'anuṣṭubh, full, one half perfect, one length error)', false);
      return ab;
    }
    // one half imperfect, one length error
    if (ab.lengthError() && cd.imperfect()) {
      set(`anuṣṭubh (1,2: ?? ${imperfect_str(ab)}; 3,4: ${imperfect_str(cd)})`, 'anuṣṭubh, full, one half imperfect, one length error)', false);
      return cd;
    }
    if (ab.imperfect() && cd.lengthError()) {
      set(`anuṣṭubh (1,2: ${imperfect_str(ab)}; 3,4: ?? ${imperfect_str(cd)})`, 'anuṣṭubh, full, one half imperfect, one length error)', false);
      return ab;
    }

    return null;
  }

  count_pAdasamatva(Vrs) {
    /**
     * Accepts Verse object with four-part (newline-separated) syllableWeights.
     * Since testing for samavṛtta, ignores final anceps syllable in each part.
     * Sets this.pAdasamatva_count to 0, 2, 3, or 4 (size of best matching group).
     */
    this.pAdasamatva_count = 0;

    // prepare weights-by-pāda for samatva count: omit last anceps syllable
    let wbp = Vrs.syllableWeights.split('\n').map(w => w.slice(0, -1));

    // make sure full four pādas
    if (wbp.length < 4) return 0;

    // avoid false positive if completely empty string argument list
    if (wbp[0] === '' && wbp[1] === '' && wbp[2] === '' && wbp[3] === '') return 0;

    // discard any empty strings
    wbp = wbp.filter(w => w !== '');

    // calculate max number of matching pādas in verse
    const max_match = Math.max(...wbp.map(i => wbp.filter(x => x === i).length));
    if ([2, 3, 4].includes(max_match)) this.pAdasamatva_count = max_match; // exclude 1 (= no matches)
  }

  evaluate_samavftta(Vrs, perfect_only = false) {
    // sufficient pAdasamatva already assured, now just evaluate

    const wbp = Vrs.syllableWeights.split('\n'); // weights by pāda

    // get index of most frequent pāda type
    const wbp_sans_final = wbp.map(w => w.slice(0, -1)); // omit final anceps from consideration
    const most_freq_pAda = mostFrequent(wbp_sans_final);
    const i = wbp_sans_final.indexOf(most_freq_pAda);

    const w_to_id = wbp[i]; // weights to id, including final anceps
    const g_to_id = Vrs.gaRaAbbreviations.split('\n')[i]; // gaRa abbreviation to id

    // look for match among regexes with same length
    let canonical_pattern = g_to_id; // fallback for ajñātasamavṛtta case
    let meter_label = null;
    const family = meter_patterns.samavfttas_by_family_and_gaRa[w_to_id.length] ?? {};
    for (const gaRa_pattern of Object.keys(family)) {
      if (reMatch(gaRa_pattern, g_to_id)) {
        canonical_pattern = meter_patterns.choose_heavy_gaRa_pattern(gaRa_pattern);
        meter_label = family[gaRa_pattern] + ` [${w_to_id.length}: ${canonical_pattern}]`;
        break;
      }
    }
    if (meter_label === null) {
      meter_label = 'ajñātasamavṛtta'; // i.e., might need to add to meter_patterns
      meter_label += ` [${w_to_id.length}: ${g_to_id}]`;
    }

    let score = meter_scores['samavṛtta, perfect'];
    let imperfect_note = null;

    if (this.pAdasamatva_count === 3) {
      imperfect_note = true;
      score = meter_scores['samavṛtta, imperfect (3)'];
    } else if (this.pAdasamatva_count === 2) {
      imperfect_note = true;
      score = meter_scores['samavṛtta, imperfect (2)'];
    } else if (this.pAdasamatva_count === 0) {
      imperfect_note = '1 eva pādaḥ';
      meter_label += ` (${imperfect_note})`;
      score = meter_scores['samavṛtta, quarter, perfect'];
    }

    if (meter_label.includes('ajñātasamavṛtta')) score -= meter_scores['samavṛtta, penalty, ajñātasamavṛtta'];

    const bare_meter_label = meter_label; // forward-pass label before per-pāda length notes

    // Build per-pāda diagnostic: length errors (Levenshtein), then pattern errors.
    // In perfect_only mode, skip Levenshtein — just register the result and return.
    const problem_syllables = {};
    const per_pada_sanskrit = {};
    const per_pada_english = {};
    const canonical = w_to_id; // includes final anceps
    const has_length_error = wbp.slice(0, 4).some(w => w.length !== canonical.length);

    if (perfect_only && has_length_error) {
      // Defer length-error annotation to the imperfect pass; register result now.
      this._samavftta_has_length_error = true;
      const old_score = Vrs.identificationScore;
      const diag = new Diagnostic({ perfectIdLabel: meter_label });
      this.combine_results(Vrs, meter_label, score, false, diag);
      if (score >= old_score) Vrs.diagnostic = diag;
      return;
    }

    const krama_notable = {};
    wbp.slice(0, 4).forEach((w, idx) => {
      const pada_num = idx + 1;
      if (w === canonical) {
        // no entry → perfect for this pāda
      } else if (w.length > canonical.length) {
        problem_syllables[pada_num] = _levenshtein_align(w, canonical)[1];
        per_pada_sanskrit[pada_num] = 'adhikākṣarā';
        per_pada_english[pada_num] = 'hypermetric';
      } else if (w.length < canonical.length) {
        problem_syllables[pada_num] = _levenshtein_align(w, canonical)[1];
        per_pada_sanskrit[pada_num] = 'ūnākṣarā';
        per_pada_english[pada_num] = 'hypometric';
      } else {
        // correct length but wrong pattern; final anceps always matches so skip it
        const bad = [];
        for (let j = 0; j < w.length - 1; j++) if (w[j] !== canonical[j]) bad.push(j);
        if (bad.length) {
          this.set_problem_diagnostic(Vrs, pada_num, w, canonical, bad,
            problem_syllables, per_pada_sanskrit, per_pada_english,
            canonical_pattern, krama_notable);
        }
      }
    });

    const has_any_error = Boolean(orNull(problem_syllables)) || Boolean(orNull(per_pada_english));
    const notableFields = {
      notableSyllables: orNull(krama_notable),
      notableLabelSanskrit: kramaLabels(krama_notable, KRAMA_LABEL_SKT),
      notableLabelEnglish: kramaLabels(krama_notable, KRAMA_LABEL_ENG),
    };

    let diagnostic;
    if (imperfect_note === null && !has_any_error) {
      // all four pādas match perfectly (possibly with kramasaṃyoga licence)
      if (orNull(krama_notable)) meter_label += ' ' + _krama_tag(mergeNotable(krama_notable));
      diagnostic = new Diagnostic({ perfectIdLabel: meter_label, ...notableFields });
    } else if (imperfect_note === null) {
      // correct pāda count but some pādas have length or pattern errors
      diagnostic = new Diagnostic({
        perfectIdLabel: meter_label,
        imperfectLabelSanskrit: orNull(per_pada_sanskrit),
        imperfectLabelEnglish: orNull(per_pada_english),
        problemSyllables: orNull(problem_syllables),
        ...notableFields,
      });
    } else {
      // fewer than 4 matching pādas; append per-pāda notes to the meter label
      const length_notes = objEntries(per_pada_sanskrit).map(([p, v]) => `pāda ${p} ${v}`);
      if (length_notes.length) meter_label += ` (${length_notes.join('; ')})`;
      if (orNull(krama_notable)) {
        const krama_explained_count = Object.keys(krama_notable).length;
        const new_samatva = this.pAdasamatva_count + krama_explained_count;
        if (new_samatva === 4) {
          imperfect_note = null;
          meter_label = meter_label.split(' (')[0] + ' ' + _krama_tag(mergeNotable(krama_notable));
          score = meter_scores['samavṛtta, perfect'];
        } else if (new_samatva === 3) {
          score = meter_scores['samavṛtta, imperfect (3)'];
        }
      }
      diagnostic = new Diagnostic({
        perfectIdLabel: imperfect_note === null ? meter_label : null,
        imperfectLabelSanskrit: orNull(per_pada_sanskrit),
        imperfectLabelEnglish: orNull(per_pada_english),
        problemSyllables: orNull(problem_syllables),
        ...notableFields,
      });
    }

    // score arbitration: may tie with pre-existing result (e.g., upajāti)
    const old_score = Vrs.identificationScore;
    if (this._samavftta_has_length_error && Vrs.meterLabel === bare_meter_label) {
      // Replace the forward-pass placeholder with the fully-annotated label.
      Vrs.meterLabel = meter_label;
      Vrs.diagnostic = diagnostic;
    } else {
      this.combine_results(Vrs, meter_label, score, !imperfect_note && !has_any_error, diagnostic);
      if (score >= old_score) Vrs.diagnostic = diagnostic;
    }
  }

  // Shared by the imperfect ardhasamavṛtta and viṣamavṛtta passes, here and
  // in MeterIdentifier.identify_meter(): pick the stash entry with the
  // smallest total Levenshtein distance, within threshold.
  // entry_canonical(entry, i) gives the canonical weights for pāda i (0-based).
  static _best_stash_entry(stash, threshold, entry_wbp, entry_canonical) {
    let best_total_dist = null;
    let best_entry = null;
    for (const entry of stash) {
      const wbp = entry_wbp(entry);
      let total_dist = 0;
      for (let i = 0; i < 4 && i < wbp.length; i++) {
        total_dist += _levenshtein_align(wbp[i], entry_canonical(entry, i))[0];
      }
      if (total_dist <= threshold && (best_total_dist === null || total_dist < best_total_dist)) {
        best_total_dist = total_dist;
        best_entry = entry;
      }
    }
    return [best_total_dist, best_entry];
  }

  // Shared by the same passes: per-pāda problems for the chosen stash entry,
  // trying kramasaṃyoga before calling a same-length pāda vikṛta.
  // Returns { label, problem_syllables, per_pada_sanskrit, per_pada_english, krama_notable }.
  _annotate_stash_entry(check_Vrs, wbp, canonical_for, best_label) {
    const problem_syllables = {};
    const per_pada_sanskrit = {};
    const per_pada_english = {};
    const krama_notable = {};
    const meter_name = best_label.split(' = ')[0];
    wbp.slice(0, 4).forEach((w, i) => {
      const pada_num = i + 1;
      const canonical = canonical_for(i);
      const [dist, prob_indices] = _levenshtein_align(w, canonical);
      if (dist === 0) return;
      if (w.length > canonical.length) {
        problem_syllables[pada_num] = prob_indices;
        per_pada_sanskrit[pada_num] = 'adhikākṣarā';
        per_pada_english[pada_num] = 'hypermetric';
      } else if (w.length < canonical.length) {
        problem_syllables[pada_num] = prob_indices;
        per_pada_sanskrit[pada_num] = 'ūnākṣarā';
        per_pada_english[pada_num] = 'hypometric';
      } else {
        const expected = {};
        for (const j of prob_indices) expected[j] = canonical[j];
        const [notable, remaining] = this.check_kramasaMyoga(check_Vrs, pada_num, w, expected, prob_indices);
        if (notable !== null && remaining.length === 0) {
          krama_notable[pada_num] = notable;
        } else {
          problem_syllables[pada_num] = prob_indices;
          per_pada_sanskrit[pada_num] = 'vikṛtavṛtta';
          per_pada_english[pada_num] = `does not match expected gaṇa pattern for ${meter_name}`;
        }
      }
    });
    const suffix = asamIcInaSuffix(per_pada_sanskrit);
    const krama_tag = (orNull(krama_notable) && !suffix) ? ' ' + _krama_tag(mergeNotable(krama_notable)) : '';
    const label = best_label + krama_tag + (suffix ? ` (${suffix})` : '');
    return { label, problem_syllables, per_pada_sanskrit, per_pada_english, krama_notable };
  }

  // The full Diagnostic for an annotated stash entry.
  static _stash_diagnostic(a, with_notable = true) {
    return new Diagnostic({
      perfectIdLabel: a.label,
      imperfectLabelSanskrit: orNull(a.per_pada_sanskrit),
      imperfectLabelEnglish: orNull(a.per_pada_english),
      problemSyllables: orNull(a.problem_syllables),
      ...(with_notable ? {
        notableSyllables: orNull(a.krama_notable),
        notableLabelSanskrit: kramaLabels(a.krama_notable, KRAMA_LABEL_SKT),
        notableLabelEnglish: kramaLabels(a.krama_notable, KRAMA_LABEL_ENG),
      } : {}),
    });
  }

  evaluate_ardhasamavftta(Vrs, perfect_only = false) {
    // bail early if even a perfect result can't beat what's already recorded
    if (meter_scores['ardhasamavṛtta, perfect'] <= Vrs.identificationScore) return;

    const wbp = Vrs.syllableWeights.split('\n'); // weights by pāda
    const stash_entry = (odd, even, label) => ({
      wbp, label, odd, even,
      tsyl: Vrs.textSyllabified, tslp: Vrs.textSLP,
      gaRa: Vrs.gaRaAbbreviations, morae: Vrs.moraePerLine,
    });
    const canonicalFor = (pada_num, odd, even) => ([1, 3].includes(pada_num) ? odd : even);

    if (perfect_only) {
      // Search all patterns; stash imperfect candidates (no Levenshtein yet), commit perfect immediately.
      for (const [key, meter_label] of Object.entries(meter_patterns.ardhasamavftta_by_odd_even_weights)) {
        const [odd_canonical, even_canonical] = key.split(',');
        const padas = wbp.slice(0, 4);
        // length pre-filter
        if (padas.some((w, i) => w.length !== canonicalFor(i + 1, odd_canonical, even_canonical).length)) {
          // stash if within threshold (no Levenshtein — just length check)
          if (padas.every((w, i) => Math.abs(w.length - canonicalFor(i + 1, odd_canonical, even_canonical).length)
              <= ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD)) {
            this._ardha_stash.push(stash_entry(odd_canonical, even_canonical, meter_label));
          }
          continue;
        }

        // exact length: direct string comparison for perfect match (no Levenshtein needed)
        if (padas.every((w, i) => w === canonicalFor(i + 1, odd_canonical, even_canonical))) {
          const score = meter_scores['ardhasamavṛtta, perfect'];
          const old_score = Vrs.identificationScore;
          const diag = new Diagnostic({ perfectIdLabel: meter_label });
          this.combine_results(Vrs, meter_label, score, true, diag);
          if (score >= old_score) Vrs.diagnostic = diag;
          this._ardha_stash = []; // perfect found; no need for imperfect pass
          return;
        }
        // same length but not perfect — stash without distance computation
        this._ardha_stash.push(stash_entry(odd_canonical, even_canonical, meter_label));
      }
      return;
    }

    // Imperfect pass: consume the stash built during perfect_only pass.
    // If no stash (e.g. called directly without a prior perfect_only pass), build it now.
    if (this._ardha_stash.length === 0) this.evaluate_ardhasamavftta(Vrs, true);
    if (this._ardha_stash.length === 0) return;

    // Run full Levenshtein on every stash entry to find minimum total distance.
    const [best_total_dist, best] = VerseTester._best_stash_entry(
      this._ardha_stash, ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD,
      e => e.wbp, (e, i) => canonicalFor(i + 1, e.odd, e.even));
    if (best === null) return;

    const score = meter_scores['ardhasamavṛtta, imperfect'] - (best_total_dist - 1);
    if (score <= 0) return;

    const ardha_Vrs = copyVerse(Vrs);
    ardha_Vrs.textSyllabified = best.tsyl;
    ardha_Vrs.textSLP = best.tslp;
    ardha_Vrs.syllableWeights = best.wbp.join('\n');

    const a = this._annotate_stash_entry(ardha_Vrs, best.wbp, i => canonicalFor(i + 1, best.odd, best.even), best.label);

    const old_score = Vrs.identificationScore;
    this.combine_results(Vrs, a.label, score, false, VerseTester._stash_diagnostic(a, false));
    if (score >= old_score) Vrs.diagnostic = VerseTester._stash_diagnostic(a);
  }

  _upajAti_match_pada_exact(pada_len, gaRa_str) {
    /**
     * Exact regex attribution for one upajāti pāda against its own length's patterns.
     * Returns [meter_label, is_ajnata] where meter_label is the formatted label string
     * and is_ajnata is true if no pattern matched.
     */
    const family = meter_patterns.samavfttas_by_family_and_gaRa[pada_len] ?? {};
    for (const gaRa_pattern of Object.keys(family)) {
      if (reMatch(gaRa_pattern, gaRa_str)) {
        const meter_label = family[gaRa_pattern]
          + ` [${pada_len}: ${meter_patterns.choose_heavy_gaRa_pattern(gaRa_pattern)}]`;
        return [meter_label, false];
      }
    }
    return [`ajñātam [${pada_len}: ${gaRa_str}]`, true];
  }

  _synthesize_upajAti_label(meter_labels, wbp_lens, unique_sorted_lens, family_lengths) {
    /**
     * Build [overall_meter_label, family, notable_label_dict] from per-pāda meter_labels.
     *
     * overall_meter_label format: "upajāti triṣṭubh: upendravajrā 1,3; vātormī 2; indravajrā 4"
     *   — subtypes sorted by pāda count desc, then first-occurrence asc; no syllable/gaṇa info.
     * notable_label_dict: {pada_num (1-based): bare_name} for all non-ajñātam pādas.
     */
    // Extract bare subtype name (strip " [len: gaṇas]" suffix).
    const bare_name = (lbl) => lbl.split(' [')[0];

    // Build notable_label_dict and group pāda numbers by bare name.
    const notable_label_dict = {};
    const name_to_padas = new Map(); // bare_name → [1-based pāda nums], in order
    meter_labels.forEach((lbl, i) => {
      const pada_num = i + 1;
      const name = bare_name(lbl);
      if (!name.startsWith('ajñātam')) notable_label_dict[pada_num] = name;
      if (!name_to_padas.has(name)) name_to_padas.set(name, []);
      name_to_padas.get(name).push(pada_num);
    });

    // Sort groups: count desc, then first occurrence asc.
    const sorted_groups = [...name_to_padas.entries()]
      .sort((a, b) => (b[1].length - a[1].length) || (a[1][0] - b[1][0]));
    const combined_meter_labels = sorted_groups
      .map(([name, padas]) => `${name} ${padas.join(',')}`).join('; ');

    // Pick family name from family_lengths: prefer 11, then 12, then smallest.
    const family_len = family_lengths.has(11) ? 11 : (family_lengths.has(12) ? 12 : Math.min(...family_lengths));
    let family = family_len < 27 ? meter_patterns.samavftta_family_names[family_len] : 'daṇḍaka';
    if (unique_sorted_lens.length === 2 && unique_sorted_lens[0] === 11 && unique_sorted_lens[1] === 12) {
      family = 'triṣṭubh + jagatī';
    }

    return [`upajāti ${family}: ${combined_meter_labels}`, family, notable_label_dict];
  }

  _upajAti_levenshtein_attribute_pada(pada_weights, family_lengths) {
    /**
     * Deferred-pass Levenshtein attribution for one upajāti pāda.
     *
     * Tries every known pattern of a family-context length within
     * ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD. Returns
     * [meter_name, canonical_gaRa, canonical_weights, problem_indices, distance]
     * or null if no pattern is within threshold.
     */
    const pada_len = pada_weights.length;
    let best = null; // [distance, meter_name, canonical_gaRa, canonical_weights, problem_indices]
    let all_at_best = [];
    for (const L_candidate of family_lengths) {
      if (Math.abs(pada_len - L_candidate) > ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD) continue;
      for (const [canonical_gaRa, canonical_weights, meter_name] of (_upajAti_patterns_by_length[L_candidate] || [])) {
        const [dist, prob_indices] = _levenshtein_align_cached(pada_weights, canonical_weights);
        if (dist > ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD) continue;
        const entry = [dist, meter_name, canonical_gaRa, canonical_weights, prob_indices];
        if (best === null || dist < best[0]) {
          best = entry;
          all_at_best = [entry];
        } else if (dist === best[0]) {
          all_at_best.push(entry);
        }
      }
    }
    if (best === null) return null;
    // special case: indravajrā/upendravajrā are equidistant by design; record jointly
    const names_at_best = new Set(all_at_best.map(e => e[1]));
    if (names_at_best.size === 2 && names_at_best.has('indravajrā') && names_at_best.has('upendravajrā')) {
      const indra = all_at_best.find(e => e[1] === 'indravajrā');
      const upendra = all_at_best.find(e => e[1] === 'upendravajrā');
      return ['indravajrā / upendravajrā', `${indra[2]} / ${upendra[2]}`, indra[3], indra[4], best[0]];
    }
    return [best[1], best[2], best[3], best[4], best[0]];
  }

  evaluate_upajAti(Vrs, perfect_only = true) {
    // sufficient length similarity already assured, now just evaluate

    const wbp_all = Vrs.syllableWeights.split('\n'); // weights by pāda
    const n_pAdas = Math.min(wbp_all.length, 4);
    const wbp = wbp_all.slice(0, 4);
    const wbp_lens = wbp.map(line => line.length);
    const gs_to_id = Vrs.gaRaAbbreviations.split('\n').slice(0, 4);
    const missing_pAdas = Math.max(0, 4 - n_pAdas);

    const unique_sorted_lens = [...new Set(wbp_lens)].sort((a, b) => a - b);
    const is_11_12 = unique_sorted_lens.length === 2 && unique_sorted_lens[0] === 11 && unique_sorted_lens[1] === 12;

    // Determine family lengths from most-frequent pāda length.
    // see Karashima 2016 "The Triṣṭubh-Jagatī Verses in the Saddharmapuṇḍarīka"
    const most_freq_pAda_len = mostFrequent(wbp_lens, (a, b) => a - b);
    if (allow_only_trizwuB_and_jagatI_upajAti && most_freq_pAda_len !== 11 && most_freq_pAda_len !== 12) return;
    // family_lengths: the set of lengths to match against. Always includes 11
    // and/or 12 if present; length-deviant pādas go ajñātam → Lev rescue candidate.
    let family_lengths = new Set();
    if (wbp_lens.includes(11)) family_lengths.add(11);
    if (wbp_lens.includes(12)) family_lengths.add(12);
    if (family_lengths.size === 0) family_lengths = new Set([most_freq_pAda_len]);

    // Calculate maximum achievable score before doing any pattern work,
    // and bail early if we can't beat the current best.
    let potential_score = meter_scores['upajāti, perfect'];
    if (!wbp_lens.includes(11)) potential_score -= meter_scores['upajāti, penalty, jagati'];
    potential_score -= missing_pAdas * meter_scores['upajāti, penalty, per missing pāda'];
    if (potential_score < Vrs.identificationScore) {
      // not going to beat pre-existing result (e.g. 7 from imperfect samavṛtta)
      return;
    }

    // Identify each pāda individually. Exact match is restricted to family lengths;
    // length-deviant pādas go straight to ajñātam and become Lev rescue candidates.
    const meter_labels = [];
    let any_ajnata = false;
    let any_exact = false;
    let vikrta_count = 0;
    const vikrta_info = {}; // pāda index (0-based) → [orig_len, canonical_len, problem_indices, canonical_gaRa, dist, canonical_weights]
    gs_to_id.forEach((g_to_id, i) => {
      let meter_label, is_ajnata;
      if (family_lengths.has(wbp_lens[i])) {
        [meter_label, is_ajnata] = this._upajAti_match_pada_exact(wbp_lens[i], g_to_id);
      } else {
        meter_label = `ajñātam [${wbp_lens[i]}: ${g_to_id}]`;
        is_ajnata = true;
      }
      if (is_ajnata) {
        any_ajnata = true;
        if (!perfect_only) {
          const lev_result = this._upajAti_levenshtein_attribute_pada(wbp[i], family_lengths);
          if (lev_result !== null) {
            const [meter_name, canonical_gaRa, canonical_weights, problem_indices, dist] = lev_result;
            meter_label = `${meter_name} [${canonical_weights.length}: ${canonical_gaRa}]`;
            vikrta_count += 1;
            vikrta_info[i] = [wbp_lens[i], canonical_weights.length, problem_indices, canonical_gaRa, dist, canonical_weights];
          }
        }
      } else {
        any_exact = true;
      }
      meter_labels.push(meter_label);
    });

    // forward pass: flag for deferred Levenshtein if any pāda is ajñātam
    // but only if at least one matched exactly (verse is plausibly upajāti)
    if (perfect_only && any_ajnata && any_exact) this._upajAti_needs_lev = true;

    let [overall_meter_label, , notable_label_dict] = this._synthesize_upajAti_label(
      meter_labels, wbp_lens, unique_sorted_lens, family_lengths);

    let score = meter_scores['upajāti, perfect'];
    if (!wbp_lens.includes(11)) score -= meter_scores['upajāti, penalty, jagati'];
    score -= missing_pAdas * meter_scores['upajāti, penalty, per missing pāda'];
    const ajnatam_count = meter_labels.filter(lbl => lbl.startsWith('ajñātam')).length;
    // vikṛta-rescued pādas carry the same penalty as ajñātam until calibration
    // introduces a dedicated vikṛtavṛtta penalty
    score -= (ajnatam_count + vikrta_count) * meter_scores['upajāti, penalty, per ajñātam pāda'];

    const imperfect_note = wbp_lens.length !== 4 && !is_11_12;

    // Build diagnostic from per-pāda attribution results.
    const problem_syllables = {};
    const per_pada_sanskrit = {};
    const per_pada_english = {};
    const canonical_gana = {};
    const krama_notable = {};
    for (let pada_num = 1; pada_num <= 4; pada_num++) {
      const i = pada_num - 1;
      const lbl = i < meter_labels.length ? meter_labels[i] : null;
      if (lbl && lbl.startsWith('ajñātam')) {
        const orig_len = wbp_lens[i];
        problem_syllables[pada_num] = Array.from({ length: orig_len }, (_, k) => k);
        const hyper = orig_len > most_freq_pAda_len;
        per_pada_sanskrit[pada_num] = hyper ? 'adhikākṣarā' : 'ūnākṣarā';
        per_pada_english[pada_num] = hyper ? 'hypermetric' : 'hypometric';
      } else if (i in vikrta_info) {
        const [orig_len, canonical_len, problem_indices, vikrta_canonical_gaRa, vikrta_dist, vikrta_canonical_weights] = vikrta_info[i];
        if (orig_len !== canonical_len) {
          // length-deviant vikṛta: flag as hyper/hypometric
          const hyper = orig_len > canonical_len;
          per_pada_sanskrit[pada_num] = hyper ? 'adhikākṣarā' : 'ūnākṣarā';
          per_pada_english[pada_num] = hyper ? 'hypermetric' : 'hypometric';
          // Only pinpoint the gap when dist==1; higher distances mean additional weight
          // mismatches that make the gap position unreliable.
          if (vikrta_dist === 1 && problem_indices.length) {
            problem_syllables[pada_num] = [...problem_indices];
            canonical_gana[pada_num] = vikrta_canonical_gaRa;
          } else {
            problem_syllables[pada_num] = Array.from({ length: orig_len }, (_, k) => k);
          }
        } else if (problem_indices.length) {
          // same-length vikṛta: attempt krama rescue before flagging as problem
          this.set_problem_diagnostic(Vrs, pada_num, wbp[i], vikrta_canonical_weights,
            [...problem_indices],
            problem_syllables, per_pada_sanskrit, per_pada_english,
            vikrta_canonical_gaRa, krama_notable);
        }
      }
    }

    // Append per-pāda imperfect notes to label.
    const length_notes = objEntries(per_pada_sanskrit).map(([p, v]) => `pāda ${p} ${v}`);
    if (length_notes.length) overall_meter_label += ` (${length_notes.join('; ')})`;

    const merged_notable_skt = orNull({ ...notable_label_dict, ...(kramaLabels(krama_notable, KRAMA_LABEL_SKT) || {}) });
    const merged_notable_eng = orNull({ ...notable_label_dict, ...(kramaLabels(krama_notable, KRAMA_LABEL_ENG) || {}) });
    const merged_notable_syl = orNull({ ...krama_notable });
    const notableFields = {
      notableSyllables: merged_notable_syl,
      notableLabelSanskrit: merged_notable_skt,
      notableLabelEnglish: merged_notable_eng,
    };

    let diagnostic;
    if (!orNull(per_pada_english) && !imperfect_note) {
      diagnostic = new Diagnostic({ perfectIdLabel: overall_meter_label, ...notableFields });
    } else if (!imperfect_note) {
      diagnostic = new Diagnostic({
        perfectIdLabel: overall_meter_label,
        imperfectLabelSanskrit: orNull(per_pada_sanskrit),
        imperfectLabelEnglish: orNull(per_pada_english),
        problemSyllables: orNull(problem_syllables),
        ...notableFields,
        canonicalGana: orNull(canonical_gana),
      });
    } else {
      diagnostic = new Diagnostic({
        imperfectLabelSanskrit: orNull(per_pada_sanskrit),
        imperfectLabelEnglish: orNull(per_pada_english),
        problemSyllables: orNull(problem_syllables),
        ...notableFields,
        canonicalGana: orNull(canonical_gana),
      });
    }

    // score arbitration: may tie with pre-existing result (e.g., samavṛtta).
    // Deferred pass overwrites the forward-pass placeholder directly (same
    // identification refined, not a new competitor).
    const old_score = Vrs.identificationScore;
    const is_perfect = !imperfect_note && !orNull(per_pada_english);
    if (!perfect_only && Vrs.meterLabel !== null && Vrs.meterLabel.startsWith('upajāti')) {
      Vrs.meterLabel = overall_meter_label;
      Vrs.identificationScore = score;
      Vrs.isPerfect = is_perfect;
      Vrs.diagnostic = diagnostic;
    } else {
      this.combine_results(Vrs, overall_meter_label, score, is_perfect, diagnostic);
      if (score >= old_score) Vrs.diagnostic = diagnostic;
    }
  }

  is_vizamavftta(Vrs, perfect_only = false) {
    // bail early if even a perfect result can't beat what's already recorded
    if (meter_scores['viṣamavṛtta, perfect'] <= Vrs.identificationScore) return false;

    const wbp = Vrs.syllableWeights.split('\n');
    if (wbp.length < 4) return false;
    const gs_to_id = Vrs.gaRaAbbreviations.split('\n');
    if (gs_to_id.length < 4) return false;

    if (perfect_only) {
      for (const [canonicals, canonical_weights, meter_label] of _vizamavftta_precomputed) {
        // Perfect match via gaṇa abbreviations
        if ([0, 1, 2, 3].every(i => gs_to_id[i] === canonicals[i])) {
          Vrs.identificationScore = meter_scores['viṣamavṛtta, perfect'];
          Vrs.meterLabel = meter_label;
          Vrs.diagnostic = new Diagnostic({ perfectIdLabel: meter_label });
          this._vizama_stash = [];
          return true;
        }
        // Not perfect — stash if weight lengths are within threshold
        if ([0, 1, 2, 3].every(i => Math.abs(wbp[i].length - canonical_weights[i].length) <= VIZAMAVFTTA_EDIT_DISTANCE_THRESHOLD)) {
          this._vizama_stash.push({
            wbp, label: meter_label, canonicals: canonical_weights,
            tsyl: Vrs.textSyllabified, tslp: Vrs.textSLP,
            gaRa: Vrs.gaRaAbbreviations, morae: Vrs.moraePerLine,
          });
        }
      }
      return false;
    }

    // Imperfect pass: consume the stash.
    if (this._vizama_stash.length === 0) this.is_vizamavftta(Vrs, true);
    if (this._vizama_stash.length === 0) return false;

    const [best_total_dist, best] = VerseTester._best_stash_entry(
      this._vizama_stash, VIZAMAVFTTA_EDIT_DISTANCE_THRESHOLD,
      e => e.wbp, (e, i) => e.canonicals[i]);
    if (best === null) return false;

    const score = meter_scores['viṣamavṛtta, imperfect'] - (best_total_dist - 1);
    if (score <= 0) return false;

    const vizama_Vrs = copyVerse(Vrs);
    vizama_Vrs.textSyllabified = best.tsyl;
    vizama_Vrs.textSLP = best.tslp;
    vizama_Vrs.syllableWeights = best.wbp.join('\n');

    const a = this._annotate_stash_entry(vizama_Vrs, best.wbp, i => best.canonicals[i], best.label);

    const old_score = Vrs.identificationScore;
    this.combine_results(Vrs, a.label, score, false, VerseTester._stash_diagnostic(a, false));
    if (score >= old_score) Vrs.diagnostic = VerseTester._stash_diagnostic(a);
    return true;
  }

  _attempt_jAti_ardha_krama_rescue(Vrs, ardha_w, bad_indices, g6, g8_morae,
    jAti_name, ardha_num, four_line, w_p) {
    /**
     * Attempt kramasaṃyoga rescue for one jāti ardha.
     * Flips all confirmed krama candidates simultaneously, re-decomposes, re-validates.
     * Returns [rescued, notable_indices, ardha_w_fixed] where notable_indices are ardha-level offsets.
     */
    // Only positions where ardha scans g but krama could make it l are candidates.
    const krama_candidates = [];
    for (const j of bad_indices) {
      if (ardha_w[j] !== 'g') continue;
      // Map ardha offset j to pāda-level line_num and syl_offset for check_kramasaMyoga.
      let line_num, local_j, pada_weights;
      const syl_offset = 0;
      if (four_line) {
        if (j < w_p[ardha_num * 2 - 2].length) {
          line_num = ardha_num * 2 - 2;
          local_j = j;
        } else {
          line_num = ardha_num * 2 - 1;
          local_j = j - w_p[ardha_num * 2 - 2].length;
        }
        pada_weights = w_p[line_num];
      } else {
        line_num = ardha_num - 1;
        local_j = j;
        pada_weights = ardha_w;
      }
      const [notable, remaining] = this.check_kramasaMyoga(
        Vrs, ardha_num, pada_weights, { [local_j]: 'l' }, [local_j], line_num, syl_offset,
      );
      if (notable !== null && remaining.length === 0) krama_candidates.push(j);
    }

    if (krama_candidates.length === 0) return [false, [], ardha_w];

    // Flip all candidates simultaneously and re-validate.
    const fixed = [...ardha_w];
    for (const j of krama_candidates) fixed[j] = 'l';
    const ardha_w_fixed = fixed.join('');
    const fixed_ganas = _decompose_into_mAtragaNas(ardha_w_fixed, g6, g8_morae);
    const err_fixed = _validate_jAti_gaNas(fixed_ganas, g6, jAti_name, ardha_num);
    if (err_fixed !== null) return [false, [], ardha_w];
    return [true, krama_candidates, ardha_w_fixed];
  }

  // Map ardha-level krama offsets to {pāda: [offsets within pāda]}.
  static _krama_notable_by_pada(krama1_notable, krama2_notable, four_line, w_p) {
    const notable_syllables = {};
    const add = (p, j) => { (notable_syllables[p] ||= []).push(j); };
    const pada1_len = four_line ? w_p[0].length : 0;
    for (const j of krama1_notable) {
      if (!four_line || j < pada1_len) add(1, j); else add(2, j - pada1_len);
    }
    const pada3_len = four_line ? w_p[2].length : 0;
    for (const j of krama2_notable) {
      if (!four_line || j < pada3_len) add(3, j); else add(4, j - pada3_len);
    }
    return notable_syllables;
  }

  // Labels the first pāda of each ardha whose pāda split misses the expected morae.
  static _bad_split_labels(ardha1_w, ardha2_w, quarter_morae, four_line, w_p) {
    const per_pada_sanskrit = {};
    const per_pada_english = {};
    for (const [pa, aw, exp_a, exp_b] of [
      [1, ardha1_w, quarter_morae[0], quarter_morae[1]],
      [3, ardha2_w, quarter_morae[2], quarter_morae[3]],
    ]) {
      if (!padaMoraeOk(aw, four_line ? w_p[pa - 1].length : aw.length, exp_a, exp_b)) {
        per_pada_sanskrit[pa] = 'asamīcīnapādaviccheda';
        per_pada_english[pa] = 'pāda split does not match expected mora pattern';
      }
    }
    return [per_pada_sanskrit, per_pada_english];
  }

  test_as_jAti(Vrs) {
    /**
     * Determines whether verse is of jāti (mātrāvṛtta) type.
     * Operates at the ardha (half-verse) level: concatenates pādas 1+2 and 3+4,
     * gates on ardha morae totals, then validates mātrā-gaṇa structure.
     * Returns 1 if identified, 0 if not.
     */
    const w_p = Vrs.syllableWeights.split('\n');
    if (w_p.length < 2 || !w_p[0] || !w_p[1]) return 0;

    // concatenate into two ardhas regardless of number of pādas
    let ardha1_w, ardha2_w;
    if (w_p.length >= 4) {
      ardha1_w = w_p[0] + w_p[1];
      ardha2_w = w_p[2] + w_p[3];
    } else {
      ardha1_w = w_p[0];
      ardha2_w = w_p[1];
    }

    const ardha_morae = (w) => countChar(w, 'l') + countChar(w, 'g') * 2;
    const m1 = ardha_morae(ardha1_w);
    const m2 = ardha_morae(ardha2_w);
    const four_line = w_p.length >= 4;

    for (const [std_ardha, jAti_name, g6_ardha1, g6_ardha2, , quarter_morae] of meter_patterns.jAtis_by_ardha_morae) {
      const g8_morae = jAti_name === 'āryāgīti' ? 4 : 2;

      // ardha-level morae gate: the final syllable is anceps — a light final
      // may stand for heavy, so one short is acceptable when the last is light.
      // (last() throws IndexError on an empty ardha, as Python's [-1] does.)
      const ok1 = m1 === std_ardha[0] || (m1 === std_ardha[0] - 1 && last(ardha1_w) === 'l');
      const ok2 = m2 === std_ardha[1] || (m2 === std_ardha[1] - 1 && last(ardha2_w) === 'l');
      if (!ok1 || !ok2) {
        // "Close" check: within 1 mora of expected on both ardhas.
        // A light final can stand for heavy, closing a 1-mora gap when hypometric —
        // so credit +1 only when actual < expected. A hypermetric ardha with a
        // light final is still hypermetric; the anceps doesn't hurt it.
        const eff1 = m1 + ((m1 < std_ardha[0] && last(ardha1_w) === 'l') ? 1 : 0);
        const eff2 = m2 + ((m2 < std_ardha[1] && last(ardha2_w) === 'l') ? 1 : 0);
        const close1 = Math.abs(eff1 - std_ardha[0]) <= 1;
        const close2 = Math.abs(eff2 - std_ardha[1]) <= 1;
        if (close1 && close2) {
          // For hypermetric ardhas (1 mora over), attempt krama rescue before
          // reporting as imperfect. A g→l flip removes 1 mora; if it also passes
          // gaṇa validation, the ardha is rescued to perfect.
          const cache_key = `${ardha1_w}|${ardha2_w}|${jAti_name}`;
          let pre_rescued1, pre_rescued2, pre_rescue1_notable, pre_rescue2_notable, ardha1_w_fixed, ardha2_w_fixed;
          if (this._jAti_ardha_cache.has(cache_key)) {
            const cc = this._jAti_ardha_cache.get(cache_key);
            ({ rescued1: pre_rescued1, rescued2: pre_rescued2,
              krama1_notable: pre_rescue1_notable, krama2_notable: pre_rescue2_notable,
              ardha1_w_kr: ardha1_w_fixed, ardha2_w_kr: ardha2_w_fixed } = cc);
          } else {
            pre_rescue1_notable = [];
            pre_rescue2_notable = [];
            ardha1_w_fixed = ardha1_w;
            ardha2_w_fixed = ardha2_w;
            pre_rescued1 = m1 === std_ardha[0] || (m1 === std_ardha[0] - 1 && last(ardha1_w) === 'l');
            pre_rescued2 = m2 === std_ardha[1] || (m2 === std_ardha[1] - 1 && last(ardha2_w) === 'l');
            if (!pre_rescued1 && m1 > std_ardha[0]) {
              const err1_pre = _validate_jAti_gaNas(_decompose_into_mAtragaNas(ardha1_w, g6_ardha1, g8_morae), g6_ardha1, jAti_name, 1);
              if (err1_pre) {
                [pre_rescued1, pre_rescue1_notable, ardha1_w_fixed] = this._attempt_jAti_ardha_krama_rescue(
                  Vrs, ardha1_w, err1_pre[1], g6_ardha1, g8_morae, jAti_name, 1, four_line, w_p);
              }
            }
            if (!pre_rescued2 && m2 > std_ardha[1]) {
              const err2_pre = _validate_jAti_gaNas(_decompose_into_mAtragaNas(ardha2_w, g6_ardha2, g8_morae), g6_ardha2, jAti_name, 2);
              if (err2_pre) {
                [pre_rescued2, pre_rescue2_notable, ardha2_w_fixed] = this._attempt_jAti_ardha_krama_rescue(
                  Vrs, ardha2_w, err2_pre[1], g6_ardha2, g8_morae, jAti_name, 2, four_line, w_p);
              }
            }
            this._jAti_ardha_cache.set(cache_key, {
              ardha1_ganas: null, ardha2_ganas: null,
              err1: null, err2: null,
              rescued1: pre_rescued1, rescued2: pre_rescued2,
              krama1_notable: pre_rescue1_notable, krama2_notable: pre_rescue2_notable,
              ardha1_w_kr: ardha1_w_fixed, ardha2_w_kr: ardha2_w_fixed,
            });
          }
          if (pre_rescued1 && pre_rescued2) {
            // check whether this candidate's pāda split matches
            // quarter_morae for the rescued ardha weights.
            const split_ok = four_line
              ? (padaMoraeOk(ardha1_w_fixed, w_p[0].length, quarter_morae[0], quarter_morae[1])
                && padaMoraeOk(ardha2_w_fixed, w_p[2].length, quarter_morae[2], quarter_morae[3]))
              : true;
            const gf1 = _decompose_into_mAtragaNas(ardha1_w_fixed, g6_ardha1, g8_morae);
            const gf2 = _decompose_into_mAtragaNas(ardha2_w_fixed, g6_ardha2, g8_morae);
            if (!split_ok) {
              const score = meter_scores['jāti, imperfect'];
              if (score >= Vrs.identificationScore) {
                // Label on first pāda of each ardha with a bad split.
                const [per_pada_sanskrit, per_pada_english] = VerseTester._bad_split_labels(
                  ardha1_w_fixed, ardha2_w_fixed, quarter_morae, four_line, w_p);
                const suffix = 'asamīcīnā, ' + objEntries(per_pada_sanskrit).map(([p, v]) => `pāda ${p}: ${v}`).join('; ');
                Vrs.meterLabel = jAti_name + ` (${suffix})`;
                Vrs.identificationScore = score;
                Vrs.isPerfect = false;
                Vrs.mAtragaNaAbbreviations = mAtragaNaAbbreviationsFor(gf1, gf2, w_p);
                Vrs.diagnostic = new Diagnostic({
                  imperfectLabelSanskrit: orNull(per_pada_sanskrit),
                  imperfectLabelEnglish: orNull(per_pada_english),
                });
              }
              return 1;
            }
            const notable_syllables = VerseTester._krama_notable_by_pada(
              pre_rescue1_notable, pre_rescue2_notable, four_line, w_p);
            const score = meter_scores['jāti, perfect'];
            if (score >= Vrs.identificationScore) {
              Vrs.meterLabel = jAti_name;
              Vrs.identificationScore = score;
              Vrs.isPerfect = true;
              Vrs.mAtragaNaAbbreviations = mAtragaNaAbbreviationsFor(gf1, gf2, w_p);
              Vrs.diagnostic = new Diagnostic({
                perfectIdLabel: jAti_name,
                notableSyllables: orNull(notable_syllables),
                notableLabelSanskrit: kramaLabels(notable_syllables, KRAMA_LABEL_SKT),
                notableLabelEnglish: kramaLabels(notable_syllables, KRAMA_LABEL_ENG),
              });
            }
            continue;
          }

          const likely_score = meter_scores['jāti, likely'];
          if (likely_score > Vrs.identificationScore) {
            const per_pada_sanskrit = {};
            const per_pada_english = {};
            // Attribute ardha-level mora error to the even pāda key, but label by ardha.
            const ardha_morae_pairs = [
              [m1, std_ardha[0], 1, ardha1_w, 2],
              [m2, std_ardha[1], 2, ardha2_w, 4],
            ];
            for (const [actual, expected, ardha_num, ardha_w, even_pada] of ardha_morae_pairs) {
              const anceps_ok = actual === expected - 1 && ardha_w.slice(-1) === 'l';
              if (actual !== expected && !anceps_ok) {
                const hyper = actual > expected;
                per_pada_sanskrit[even_pada] = `ardha ${ardha_num}: ` + (hyper ? 'adhikamātrā' : 'ūnamātrā') + `, ${expected}→${actual}`;
                per_pada_english[even_pada] = `ardha ${ardha_num} mora count off from expected ${expected}`;
              }
            }
            // Build meter label suffix from the per-ardha directions.
            const ardha_labels = [[1, 2], [2, 4]]
              .filter(([, even_pada]) => even_pada in per_pada_sanskrit)
              .map(([, even_pada]) => per_pada_sanskrit[even_pada]);
            const suffix = ardha_labels.length ? ardha_labels.join('; ') : 'asamīcīnā';
            // Decompose all ardhas for gaṇa abbreviations and problem syllable pinpointing.
            const ardha1_ganas = _decompose_into_mAtragaNas(ardha1_w, g6_ardha1, g8_morae);
            const ardha2_ganas = _decompose_into_mAtragaNas(ardha2_w, g6_ardha2, g8_morae);
            const problem_syllables = {};
            for (const [actual, expected, ardha_num, ardha_w] of ardha_morae_pairs) {
              const anceps_ok = actual === expected - 1 && ardha_w.slice(-1) === 'l';
              if (actual === expected || anceps_ok) continue;
              const g6 = ardha_num === 1 ? g6_ardha1 : g6_ardha2;
              const ganas = ardha_num === 1 ? ardha1_ganas : ardha2_ganas;
              const err = _validate_jAti_gaNas(ganas, g6, jAti_name, ardha_num);
              if (err) {
                const bad_syls = err[1];
                // map ardha-level offsets to pāda-level
                const pada_a = ardha_num * 2 - 1;
                const pada_b = ardha_num * 2;
                const pada_a_len = four_line ? w_p[pada_a - 1].length : 0;
                const a_syls = bad_syls.filter(k => k < pada_a_len);
                const b_syls = bad_syls.filter(k => k >= pada_a_len).map(k => k - pada_a_len);
                if (a_syls.length) problem_syllables[pada_a] = a_syls;
                if (b_syls.length) problem_syllables[pada_b] = b_syls;
                if (!a_syls.length && !b_syls.length) problem_syllables[pada_b] = bad_syls;
              }
            }
            Vrs.meterLabel = jAti_name + ` (${suffix})`;
            Vrs.identificationScore = likely_score;
            Vrs.isPerfect = false;
            Vrs.mAtragaNaAbbreviations = mAtragaNaAbbreviationsFor(ardha1_ganas, ardha2_ganas, w_p);
            Vrs.diagnostic = new Diagnostic({
              imperfectLabelSanskrit: orNull(per_pada_sanskrit),
              imperfectLabelEnglish: orNull(per_pada_english),
              problemSyllables: orNull(problem_syllables),
            });
          }
        }
        continue;
      }

      // Decompose each ardha into mātrā-gaṇas and validate against Hahn's rules.
      const cache_key = `${ardha1_w}|${ardha2_w}|${jAti_name}`;
      let ardha1_ganas, ardha2_ganas, err1, err2, rescued1, rescued2, krama1_notable, krama2_notable, ardha1_w_kr, ardha2_w_kr;
      if (this._jAti_ardha_cache.has(cache_key)) {
        ({ ardha1_ganas, ardha2_ganas, err1, err2, rescued1, rescued2,
          krama1_notable, krama2_notable, ardha1_w_kr, ardha2_w_kr } = this._jAti_ardha_cache.get(cache_key));
      } else {
        ardha1_ganas = _decompose_into_mAtragaNas(ardha1_w, g6_ardha1, g8_morae);
        ardha2_ganas = _decompose_into_mAtragaNas(ardha2_w, g6_ardha2, g8_morae);
        err1 = _validate_jAti_gaNas(ardha1_ganas, g6_ardha1, jAti_name, 1);
        err2 = _validate_jAti_gaNas(ardha2_ganas, g6_ardha2, jAti_name, 2);
        rescued1 = !err1;
        rescued2 = !err2;
        krama1_notable = [];
        krama2_notable = [];
        ardha1_w_kr = ardha1_w;
        ardha2_w_kr = ardha2_w;
        if (err1) {
          [rescued1, krama1_notable, ardha1_w_kr] = this._attempt_jAti_ardha_krama_rescue(
            Vrs, ardha1_w, err1[1], g6_ardha1, g8_morae, jAti_name, 1, four_line, w_p);
        }
        if (err2) {
          [rescued2, krama2_notable, ardha2_w_kr] = this._attempt_jAti_ardha_krama_rescue(
            Vrs, ardha2_w, err2[1], g6_ardha2, g8_morae, jAti_name, 2, four_line, w_p);
        }
        this._jAti_ardha_cache.set(cache_key, {
          ardha1_ganas, ardha2_ganas, err1, err2, rescued1, rescued2,
          krama1_notable, krama2_notable, ardha1_w_kr, ardha2_w_kr,
        });
      }

      // mAtragaNaAbbreviations: per-pāda space-separated gaṇa names.
      const mAtragaNa_abbrevs = mAtragaNaAbbreviationsFor(ardha1_ganas, ardha2_ganas, w_p);

      if (err1 || err2) {
        if (rescued1 && rescued2) {
          // check whether this candidate's pāda split matches quarter_morae.
          if (four_line) {
            const split_ok = padaMoraeOk(ardha1_w_kr, w_p[0].length, quarter_morae[0], quarter_morae[1])
              && padaMoraeOk(ardha2_w_kr, w_p[2].length, quarter_morae[2], quarter_morae[3]);
            if (!split_ok) {
              const score = meter_scores['jāti, imperfect'];
              if (score >= Vrs.identificationScore) {
                const [per_pada_sanskrit, per_pada_english] = VerseTester._bad_split_labels(
                  ardha1_w_kr, ardha2_w_kr, quarter_morae, four_line, w_p);
                const suffix = 'asamīcīnā, ' + objEntries(per_pada_sanskrit).map(([p, v]) => `pāda ${p}: ${v}`).join('; ');
                Vrs.meterLabel = jAti_name + ` (${suffix})`;
                Vrs.identificationScore = score;
                Vrs.isPerfect = false;
                Vrs.mAtragaNaAbbreviations = mAtragaNa_abbrevs;
                Vrs.diagnostic = new Diagnostic({
                  imperfectLabelSanskrit: orNull(per_pada_sanskrit),
                  imperfectLabelEnglish: orNull(per_pada_english),
                });
              }
              return 1;
            }
          }
          // All problems explained by krama — report as perfect with notable syllables.
          const notable_syllables = VerseTester._krama_notable_by_pada(krama1_notable, krama2_notable, four_line, w_p);
          const score = meter_scores['jāti, perfect'];
          if (score >= Vrs.identificationScore) {
            Vrs.meterLabel = jAti_name;
            Vrs.identificationScore = score;
            Vrs.isPerfect = true;
            // Recompute gaṇa decomposition using krama-flipped ardha weights.
            Vrs.mAtragaNaAbbreviations = mAtragaNaAbbreviationsFor(
              _decompose_into_mAtragaNas(ardha1_w_kr, g6_ardha1, g8_morae),
              _decompose_into_mAtragaNas(ardha2_w_kr, g6_ardha2, g8_morae), w_p);
            Vrs.diagnostic = new Diagnostic({
              perfectIdLabel: jAti_name,
              notableSyllables: orNull(notable_syllables),
              notableLabelSanskrit: kramaLabels(notable_syllables, KRAMA_LABEL_SKT),
              notableLabelEnglish: kramaLabels(notable_syllables, KRAMA_LABEL_ENG),
            });
          }
          return 1;
        }

        // Gaṇa rules broken — report the specific violation.
        // (Python notes an open question here: whether a pāda mora-count
        // mismatch ever occurs without an underlying gaṇa error.)
        //
        // Map the bad syllable offsets back to pāda-level indices.
        const ardha_syls_to_padas = (bad_offsets, pada_a, pada_b, pada_a_len) => ({
          [pada_a]: bad_offsets.filter(k => k < pada_a_len),
          [pada_b]: bad_offsets.filter(k => k >= pada_a_len).map(k => k - pada_a_len),
        });

        // prob: pāda → list of bad syllable offsets within that pāda.
        const prob = { 1: [], 2: [], 3: [], 4: [] };
        if (err1) Object.assign(prob, ardha_syls_to_padas(err1[1], 1, 2, four_line ? w_p[0].length : 0));
        if (err2) Object.assign(prob, ardha_syls_to_padas(err2[1], 3, 4, four_line ? w_p[2].length : 0));

        // build per-pāda labels — each error maps to the specific pādas where
        // prob has non-empty syllable lists; for ardha-level errors with no
        // specific syllables (e.g. wrong gaṇa count), label the ardha's first pāda
        const label_sa_by_pada = {};
        const label_en_by_pada = {};
        const padas_with_syls = (padas) => padas.filter(p => prob[p] && prob[p].length);
        for (const [err, padas] of [[err1, [1, 2]], [err2, [3, 4]]]) {
          if (!err) continue;
          const sa = _gana_error_sanskrit(err[0]);
          const en = _gana_error_english(err[0]);
          const hit = padas_with_syls(padas);
          for (const p of (hit.length ? hit : padas.slice(0, 1))) {
            label_sa_by_pada[p] = sa;
            label_en_by_pada[p] = en;
          }
        }

        // Build ardha-located error string: "1,2: <err>; 3,4: <err>"
        const ardha_error_str = (err, padas) => {
          if (!err) return null;
          // representative pāda for this ardha: first one with a syllable hit,
          // or just the first pāda of the ardha if no syllable-level location
          const hit = padas_with_syls(padas);
          const rep = hit.length ? hit[0] : padas[0];
          const sa = label_sa_by_pada[rep];
          if (sa === undefined) return null;
          return `${(hit.length ? hit : padas.slice(0, 1)).join(',')}: ${sa}`;
        };
        const parts = [ardha_error_str(err1, [1, 2]), ardha_error_str(err2, [3, 4])].filter(Boolean);
        const imperfect_label_sa = parts.length ? parts.join('; ') : _gana_error_sanskrit((err1 || err2)[0]);

        let jati_score = meter_scores['jāti, imperfect'];
        // penalise pāda mora mismatches so that resplit attempts with better
        // pāda alignment score higher and win arbitration
        if (four_line) {
          const n = Math.min(Vrs.moraePerLine.length, quarter_morae.length);
          for (let pi = 0; pi < n; pi++) {
            const actual = Vrs.moraePerLine[pi], expected = quarter_morae[pi];
            const is_ardha_final = pi % 2 === 1;
            const anceps_ok = is_ardha_final && actual === expected - 1 && w_p[pi] && last(w_p[pi]) === 'l';
            if (actual !== expected && !anceps_ok) jati_score -= meter_scores['jāti, penalty, per mora-mismatched pāda'];
          }
        }
        if (jati_score >= Vrs.identificationScore) {
          Vrs.meterLabel = jAti_name + ` (${imperfect_label_sa})`;
          Vrs.identificationScore = jati_score;
          Vrs.isPerfect = false;
          Vrs.mAtragaNaAbbreviations = mAtragaNa_abbrevs;
          Vrs.diagnostic = new Diagnostic({
            imperfectLabelSanskrit: orNull(label_sa_by_pada),
            imperfectLabelEnglish: orNull(label_en_by_pada),
            problemSyllables: orNull(prob),
          });
        }
        return 1;
      }

      // Gaṇa rules passed — check whether pāda-level morae also match.
      // anceps allowed only at ends of pādas 2 and 4 (ardha-final positions)
      const quarters_ok = (actual, expected, weights) => {
        if (actual.length < 4 || weights.length < 4) return false;
        return [0, 1, 2, 3].every(i => actual[i] === expected[i]
          || (i % 2 === 1 && actual[i] === expected[i] - 1 && weights[i] && last(weights[i]) === 'l'));
      };
      // Perfect: all four pāda morae match (with anceps allowance at ardha ends).
      // Imperfect: gaṇas valid but pāda split is off — report per-pāda mora mismatch.
      let score, diagnostic, new_label;
      if (quarters_ok(Vrs.moraePerLine, quarter_morae, w_p)) {
        score = meter_scores['jāti, perfect'];
        diagnostic = new Diagnostic({ perfectIdLabel: jAti_name });
        new_label = jAti_name;
      } else {
        score = meter_scores['jāti, imperfect'];
        const per_pada_sanskrit = {};
        const per_pada_english = {};
        const n = Math.min(Vrs.moraePerLine.length, quarter_morae.length);
        for (let i = 1; i <= n; i++) {
          const actual = Vrs.moraePerLine[i - 1], expected = quarter_morae[i - 1];
          const is_ardha_final = i % 2 === 0;
          const anceps_ok = is_ardha_final && actual === expected - 1
            && i - 1 < w_p.length && w_p[i - 1] && last(w_p[i - 1]) === 'l';
          if (actual !== expected && !anceps_ok) {
            per_pada_sanskrit[i] = actual > expected ? 'adhikamātrā' : 'ūnamātrā';
            per_pada_english[i] = `pāda mora count doesn't match expected pattern [${quarter_morae.join(', ')}]`;
          }
        }
        diagnostic = new Diagnostic({
          imperfectLabelSanskrit: orNull(per_pada_sanskrit),
          imperfectLabelEnglish: orNull(per_pada_english),
        });
        const sa_vals = Object.values(per_pada_sanskrit);
        const suffix = new Set(sa_vals).size === 1
          ? `asamīcīnā, ${sa_vals[0]}`
          : 'asamīcīnā, ' + objEntries(per_pada_sanskrit).map(([p, v]) => `pāda ${p}: ${v}`).join('; ');
        new_label = jAti_name + ` (${suffix})`;
      }

      // Score arbitration: only update if this result ties or beats current best.
      if (score >= Vrs.identificationScore) {
        Vrs.meterLabel = new_label;
        Vrs.identificationScore = score;
        Vrs.isPerfect = score === meter_scores['jāti, perfect'];
        Vrs.mAtragaNaAbbreviations = mAtragaNa_abbrevs;
        Vrs.diagnostic = diagnostic;
      }
      return 1;
    }

    return 0;
  }

  check_kramasaMyoga(Vrs, pada_num, pada_weights, expected_at_indices, bad_indices,
    line_num = null, syl_offset = 0) {
    /**
     * Checks whether bad_indices on a pāda are explained by kramasaṃyoga licence:
     * a heavy syllable before a word-initial pr/br/kr/hr/kṣ cluster may scan light.
     *
     * expected_at_indices: object {j: 'l'|'g'} — expected weight at each bad position.
     * Returns [notable_indices, remaining_bad]. If no candidates, returns [null, bad_indices].
     *
     * line_num: which line of textSyllabified to use (default: pada_num - 1).
     * syl_offset: syllable offset within that line where this pāda starts (default: 0).
     *   Used by anuṣṭubh where two pādas share one text line.
     */
    if (line_num === null) line_num = pada_num - 1;
    const verse_lines = Vrs.textSyllabified.split('\n');
    if (line_num >= verse_lines.length) throw new IndexError('list index out of range');
    const lineSyllables = (line) => line.split(scansion_syllable_separator).filter(s => s);
    const all_line_syllables = lineSyllables(verse_lines[line_num]);
    const syllables = all_line_syllables.slice(syl_offset, syl_offset + pada_weights.length);

    // absolute offset of this pāda's first syllable within the whole verse
    let line_abs_offset = 0;
    for (let i = 0; i < line_num; i++) line_abs_offset += lineSyllables(verse_lines[i]).length;
    const pada_abs_offset = line_abs_offset + syl_offset;

    const word_initial = new Set(
      Vrs.getWordInitialSyllables()
        .filter(i => pada_abs_offset <= i && i < pada_abs_offset + syllables.length)
        .map(i => i - pada_abs_offset)
    );

    const krama_candidates = {}; // j → trigger syllable text (SLP1)
    for (const j of bad_indices) {
      if (pada_weights[j] === 'g' && expected_at_indices[j] === 'l' && j + 1 < syllables.length) {
        const next_syl = syllables[j + 1];
        if (
          word_initial.has(j + 1)
          && next_syl.length >= 2
          && SLP_consonants_for_scansion_set.has(next_syl[0])
          && SLP_consonants_for_scansion_set.has(next_syl[1])
          && VerseTester._KRAMA_CLUSTERS.has(next_syl.slice(0, 2))
        ) {
          krama_candidates[j] = next_syl;
        }
      }
    }

    if (Object.keys(krama_candidates).length === 0) return [null, bad_indices];

    const remaining_bad = bad_indices.filter(j => !(j in krama_candidates));
    if (Object.keys(krama_candidates).every(j => expected_at_indices[j] === 'l')) {
      return [krama_candidates, remaining_bad];
    }
    return [null, bad_indices];
  }

  set_problem_diagnostic(Vrs, pada_num, pada_weights, canonical, bad_indices,
    problem_syllables, per_pada_sanskrit, per_pada_english,
    canonical_pattern, krama_notable) {
    /**
     * Records a same-length pāda's bad positions as problems.
     * Calls check_kramasaMyoga; if the bad positions are fully explained by kramasaṃyoga,
     * records them in krama_notable instead of problem_syllables.
     */
    const expected = {};
    for (const j of bad_indices) expected[j] = canonical[j];
    const [notable, remaining_bad] = this.check_kramasaMyoga(Vrs, pada_num, pada_weights, expected, bad_indices);
    if (notable !== null && remaining_bad.length === 0) {
      krama_notable[pada_num] = notable;
    } else {
      problem_syllables[pada_num] = bad_indices;
      per_pada_sanskrit[pada_num] = 'vikṛtavṛtta';
      per_pada_english[pada_num] = `does not match expected gaṇa pattern ${canonical_pattern}`;
    }
  }

  attempt_identification(Vrs) {
    /**
     * Receives static, populated Verse object on which to attempt identification.
     *
     * Runs through various possible meter types with respective identification scores
     * (see meter_scores in config.json), in this order:
     *   anuṣṭubh
     *   samavṛtta, upajāti, viṣamavṛtta
     *   ardhasamavṛtta (perfect only)
     *   jāti
     *   then deferred Levenshtein passes for samavṛtta and upajāti length errors
     *
     * Embeds identification results as Verse.meterLabel and Verse.identificationScore.
     * Returns 1 if identified, 0 if not.
     */
    this.identification_attempt_count += 1;
    this._samavftta_has_length_error = false;
    this._upajAti_needs_lev = false;

    // anuṣṭubh
    const success_anuzwuB = this.test_as_anuzwuB(Vrs);
    if (success_anuzwuB && Vrs.identificationScore === meter_scores['max score']) return 1;

    // samavṛtta / upajāti / viṣamavṛtta
    const wbp_lens = Vrs.syllableWeights.split('\n').map(line => line.length);
    let success_samavftta_etc = 0;
    if (wbp_lens.length >= 4 || (wbp_lens.length === 1 && this.resplit_option === 'single_pAda')) {
      this.count_pAdasamatva(Vrs); // populates this.pAdasamatva_count in [0,2,3,4]

      if (this.pAdasamatva_count === 4) {
        // perfect samavṛtta
        this.evaluate_samavftta(Vrs);
        success_samavftta_etc = 1;
      } else {
        // single-pāda samavṛtta (perfect)
        if (this.pAdasamatva_count === 0 && this.resplit_option === 'single_pAda') this.evaluate_samavftta(Vrs);

        // perfect viṣamavṛtta (Levenshtein for imperfect deferred)
        if (this.pAdasamatva_count === 0 && this.is_vizamavftta(Vrs, true)) success_samavftta_etc = 1;

        // perfect upajāti: all pādas same length
        const unique_sorted_lens = [...new Set(wbp_lens.slice(0, 4))].sort((a, b) => a - b);
        if (unique_sorted_lens.length === 1) {
          this.evaluate_upajAti(Vrs);
          if (Vrs.identificationScore === 8) success_samavftta_etc = 1;
        }

        // imperfect samavṛtta (Levenshtein for length errors deferred)
        if ([2, 3].includes(this.pAdasamatva_count)) this.evaluate_samavftta(Vrs, true);

        // imperfect upajāti: mixed lengths — after samavṛtta so its score
        // can trigger the potential_score bail inside evaluate_upajAti
        const is_11_12 = unique_sorted_lens.length === 2 && unique_sorted_lens[0] === 11 && unique_sorted_lens[1] === 12;
        if ([2, 3].includes(unique_sorted_lens.length) || is_11_12) this.evaluate_upajAti(Vrs);

        if (Vrs.meterLabel !== null) success_samavftta_etc = 1;
      }
    }

    if (success_samavftta_etc && Vrs.identificationScore >= 8) return 1;
    // i.e., if upajāti or anything imperfect, also continue on to check jāti

    // ardhasamavṛtta perfect-only pass
    // Odd pādas 10–12, even pādas 11–13; with threshold 2, viable range is 9–15.
    // Lower bound 9 excludes anuṣṭubh (8 syllables) which is the most common false candidate.
    const ardha_lens = wbp_lens.slice(0, 4);
    const ardha_viable = wbp_lens.filter(l => l === 11).length !== 4 // exclude 4×11 triṣṭubh upajāti
      && ardha_lens.every(l => l >= 9 && l <= 15);
    if (ardha_viable) this.evaluate_ardhasamavftta(Vrs, true);
    if (ardha_viable && Vrs.identificationScore >= meter_scores['ardhasamavṛtta, perfect']) return 1;

    // jāti
    const success_jAti = this.test_as_jAti(Vrs);
    if (success_jAti && Vrs.identificationScore >= meter_scores['max score']) return 1;

    // imperfect pass: deferred Levenshtein annotation for samavṛtta length errors.
    if (this._samavftta_has_length_error) this.evaluate_samavftta(Vrs);
    if (this._upajAti_needs_lev) this.evaluate_upajAti(Vrs, false);

    if (success_anuzwuB || success_samavftta_etc || success_jAti
      || Vrs.identificationScore >= meter_scores['ardhasamavṛtta, perfect']) return 1;
    return 0;
  }

  attempt_ardhatraya_identification(Vrs) {
    /**
     * Identification for 6-pāda input (3 ardhas = 1.5 anuṣṭubh verses).
     * Tests each ardha (pāda pair) independently with test_as_anuzwuB_half,
     * then assembles a combined label and score from all three results.
     * Returns 1 if identified, 0 otherwise.
     */
    const w_p = Vrs.syllableWeights.split('\n');
    if (w_p.length < 6) return 0;

    const r1 = this.test_as_anuzwuB_half(w_p[0], w_p[1]);
    const r2 = this.test_as_anuzwuB_half(w_p[2], w_p[3]);
    const r3 = this.test_as_anuzwuB_half(w_p[4], w_p[5]);
    if (r1 === null || r2 === null || r3 === null) return 0;

    const ardha_label = (r) => (r.perfect() ? r.perfectIdLabel : Object.values(r.imperfectLabelSanskrit).join('; '));
    Vrs.meterLabel = `anuṣṭubh (1,2: ${ardha_label(r1)}; 3,4: ${ardha_label(r2)}; 5,6: ${ardha_label(r3)})`;

    const results = [r1, r2, r3];
    const n_perfect = results.filter(r => r.perfect()).length;
    const n_length_error = results.filter(r => r.lengthError()).length;
    const n_imperfect = 3 - n_perfect - n_length_error;

    let key;
    if (n_length_error === 0 && n_imperfect === 0) {
      key = 'anuṣṭubh, 1 or 3 halves, all halves perfect)';
    } else if (n_length_error === 0) {
      if (n_imperfect === 3) key = 'anuṣṭubh, 1 or 3 halves, at least one half imperfect)';
      else if (n_imperfect === 2) key = 'anuṣṭubh, 1 or 3 halves, two imperfect)';
      else key = 'anuṣṭubh, 1 or 3 halves, one imperfect)';
    } else if (n_perfect > 0 && n_imperfect === 0) {
      key = 'anuṣṭubh, 1 or 3 halves, some perfect some length error)';
    } else if (n_imperfect > 0 && n_perfect === 0) {
      key = 'anuṣṭubh, 1 or 3 halves, some imperfect some length error)';
    } else {
      key = 'anuṣṭubh, 1 or 3 halves, some perfect some length error)';
    }
    Vrs.identificationScore = meter_scores[key];
    Vrs.isPerfect = key === 'anuṣṭubh, 1 or 3 halves, all halves perfect)';
    Vrs.diagnostic = { ab: r1, cd: r2, ef: r3 };
    return 1;
  }
}

VerseTester._KRAMA_CLUSTERS = new Set(['pr', 'br', 'kr', 'hr', 'kz']);


function _gana_error_sanskrit(code) {
  if (code.includes('wrong_gana_count')) return 'asamīcīnā, gaṇasaṃkhyā na aṣṭau';
  if (code.includes('general_0_gana')) {
    const n = code.split('_gana')[1].split('_')[0];
    const ordinals = { 1: 'prathama', 2: 'dvitīya', 3: 'tṛtīya', 4: 'caturtha', 5: 'pañcama', 7: 'saptama' };
    return `asamīcīnā, ${ordinals[n] ?? n}gaṇaḥ na caturmātraḥ`;
  }
  if (code.includes('general_1_gana')) return 'asamīcīnā, jaḥ ayuggaṇe';
  if (code.endsWith('_2_gana6_not_ja_kha')) return 'asamīcīnā, ṣaṣṭhagaṇaḥ na jaḥ/khaḥ';
  if (code.endsWith('_2_gana6_not_la')) return 'asamīcīnā, ṣaṣṭhagaṇaḥ na laḥ';
  if (code.endsWith('_3_gana8_not_anceps')) return 'asamīcīnā, aṣṭamagaṇaḥ na ekākṣaraḥ';
  if (code.endsWith('_3_gana8_not_valid_aryagiti')) return 'asamīcīnā, aṣṭamagaṇaḥ na caturmātraḥ (akha)';
  return code;
}

function _gana_error_english(code) {
  if (code.includes('wrong_gana_count')) return 'Ardha does not contain exactly 8 mātrā-gaṇas (Hahn general, definition)';
  if (code.includes('general_0_gana')) {
    const n = code.split('_gana')[1].split('_')[0];
    return `Gaṇa ${n} does not have exactly 4 morae (Hahn general, definition)`;
  }
  if (code.includes('general_1_gana')) return 'Odd gaṇa positions (1, 3, 5, 7) must never be ja-gaṇa (Hahn general rule 1)';
  if (code.endsWith('_2_gana6_not_ja_kha')) return 'The 6th gaṇa must be ja or kha in this meter (Hahn general rule 2)*';
  if (code.endsWith('_2_gana6_not_la')) return 'The 6th gaṇa must be a single laghu in this meter (Hahn special rule 2)';
  if (code.endsWith('_3_gana8_not_anceps')) return 'The last gaṇa of both ardhas must be a single anceps syllable (Hahn general, 8th gaṇa)*';
  if (code.endsWith('_3_gana8_not_valid_aryagiti')) return 'The last gaṇa of both ardhas must be 4 moras long and not kha-gaṇa in āryāgīti (Hahn special rule 4)*';
  return code;
}


export class MeterIdentifier {
  /**
   * User-facing agent-style object.
   *
   * Primary method identify_meter() accepts string.
   *
   * Returns single Verse object, whose attribute meterLabel
   * and method summarize() help in revealing identification results.
   */

  constructor() {
    this.Scanner = null;
    this.VerseTester = null;
    this.Verses_found = []; // list of Verse objects which passed VerseTester
  }

  wiggle_iterator(start_pos, part_len, resplit_option) {
    /**
     * E.g., if len(pāda)==10,
     * then from the breaks between each pāda,
     * wiggle as far as 6 in either direction,
     * first right, then left.
     */
    const iter_list = [start_pos];
    if (resplit_option === 'none') return iter_list;
    let distance_multiplier;
    if (resplit_option === 'resplit_max') distance_multiplier = 0.50; // wiggle as far as 50% of part_len
    else if (resplit_option === 'resplit_lite') distance_multiplier = 0.35; // wiggle as far as 35% of part_len
    const max_wiggle_distance = Math.trunc(part_len * distance_multiplier + 1);
    for (let i = 1; i < max_wiggle_distance; i++) {
      iter_list.push(start_pos + i);
      iter_list.push(start_pos - i);
    }
    return iter_list;
  }

  resplit_Verse(syllable_list, ab_pAda_br, bc_pAda_br, cd_pAda_br) {
    // Input does not have newlines
    syllable_list = [...syllable_list]; // don't mutate caller's list
    _fix_conjunct_pada_boundaries(syllable_list, [ab_pAda_br, cd_pAda_br]);
    const sss = scansion_syllable_separator;
    return [
      syllable_list.slice(0, ab_pAda_br),
      pySlice(syllable_list, ab_pAda_br, bc_pAda_br),
      pySlice(syllable_list, bc_pAda_br, cd_pAda_br),
      pySlice(syllable_list, cd_pAda_br),
    ].map(part => part.join(sss)).join('\n');
  }

  // Score each candidate split with VerseTester and collect the identified ones.
  // Shared by wiggle_identify() and constrained_resplit_identify().
  // Returns [Verse or null, hit_max_score].
  _try_split(Vrs, new_text_syllabified, attempt_func) {
    const S = this._S || (this._S = new Scanner());
    // Neighbouring candidates share most of their pāda lines, and weights,
    // morae and gaṇas depend only on the line, so each line is scanned once.
    const cache = this._line_scan_cache || (this._line_scan_cache = new Map());
    const scanned = new_text_syllabified.split('\n').map(line => {
      let r = cache.get(line);
      if (r === undefined) {
        const weights = S.scanSyllableWeights(line);
        r = { weights, morae: S.countMorae(weights)[0], gaRas: S.gaRaAbbreviate(weights) };
        cache.set(line, r);
      }
      return r;
    });
    const temp_V = copyVerse(Vrs);
    temp_V.textSyllabified = new_text_syllabified;
    temp_V.syllableWeights = scanned.map(r => r.weights).join('\n');
    temp_V.moraePerLine = scanned.map(r => r.morae);
    temp_V.gaRaAbbreviations = scanned.map(r => r.gaRas).join('\n');
    const success = attempt_func(temp_V);
    return [success ? temp_V : null, temp_V.identificationScore === meter_scores['max score']];
  }

  wiggle_identify(Vrs, syllable_list, VrsTster, pAda_brs, quarter_len) {
    // Returns a list for MeterIdentifier.Verses_found
    VrsTster._jAti_ardha_cache = new Map();
    VrsTster._ardha_stash = [];
    VrsTster._vizama_stash = [];
    const pos_iterators = {};
    for (const k of ['ab', 'bc', 'cd']) {
      if (k === 'bc' && VrsTster.resplit_keep_midpoint === true) {
        pos_iterators.bc = [pAda_brs.bc]; // i.e., do not wiggle bc
      } else {
        pos_iterators[k] = this.wiggle_iterator(pAda_brs[k], quarter_len, VrsTster.resplit_option);
      }
    }

    const Verses_found = [];
    const attempt = (V) => VrsTster.attempt_identification(V);

    for (const pos_ab of pos_iterators.ab) {
      for (const pos_bc of pos_iterators.bc) {
        for (const pos_cd of pos_iterators.cd) {
          try {
            const [found, hit_max] = this._try_split(
              Vrs, this.resplit_Verse(syllable_list, pos_ab, pos_bc, pos_cd), attempt);
            if (found) Verses_found.push(found);
            // short-circuit as soon as any perfect result is found
            if (hit_max) return Verses_found;
          } catch (e) {
            if (e instanceof IndexError) continue;
            throw e;
          }
        }
      }
    }

    return Verses_found;
  }

  resplit_Verse_ardhatraya(syllable_list, ab_br, bc_br, cd_br, de_br, ef_br) {
    syllable_list = [...syllable_list];
    _fix_conjunct_pada_boundaries(syllable_list, [ab_br, cd_br, ef_br]);
    const sss = scansion_syllable_separator;
    return [
      syllable_list.slice(0, ab_br),
      pySlice(syllable_list, ab_br, bc_br),
      pySlice(syllable_list, bc_br, cd_br),
      pySlice(syllable_list, cd_br, de_br),
      pySlice(syllable_list, de_br, ef_br),
      pySlice(syllable_list, ef_br),
    ].map(part => part.join(sss)).join('\n');
  }

  constrained_resplit_identify(Vrs, syllable_list, VrsTster,
    n_pAdas, pada_len, resplit_option,
    resplit_func, attempt_func,
    keep_mid_breaks = null, user_seeds = null) {
    /**
     * Constrained resplit enumerator for known-structure meters.
     *
     * Rather than wiggling break positions freely, generates only splits where
     * every pāda length falls within [pada_len - tol, pada_len + tol], where
     * tol = 1 for resplit_lite/none, 2 for resplit_max.
     *
     * n_pAdas: number of pādas expected (e.g. 6 for ardhatraya, 4 for samavṛtta)
     * pada_len: canonical pāda length in syllables
     * resplit_func: (syllable_list, ...break_positions) → textSyllabified
     * attempt_func: (Vrs) → 0 or 1
     * keep_mid_breaks: set of 0-indexed break indices to lock to seed position
     *                  (e.g. {1, 3} for ardhatraya bc/de when resplit_keep_midpoint)
     * user_seeds: list of break positions derived from user-provided punctuation/newlines;
     *             overrides canonical pada_len-based seeds where provided
     *
     * Returns a list for MeterIdentifier.Verses_found.
     */
    const tol = (resplit_option === 'none' || resplit_option === 'resplit_lite') ? 1 : 2;
    keep_mid_breaks = keep_mid_breaks || new Set();
    const n_breaks = n_pAdas - 1;
    const total = syllable_list.length;

    const canonical_seeds = Array.from({ length: n_breaks }, (_, i) => pada_len * (i + 1));
    const seeds = (user_seeds && user_seeds.length) ? [...user_seeds] : canonical_seeds;

    const candidates = (break_idx) => {
      const seed = seeds[break_idx];
      if (keep_mid_breaks.has(break_idx)) return [seed];
      const out = [];
      for (let p = seed - tol; p <= seed + tol; p++) out.push(p);
      return out;
    };

    const Verses_found = [];

    const recurse = (break_idx, chosen) => {
      if (break_idx === n_breaks) {
        try {
          const [found, hit_max] = this._try_split(Vrs, resplit_func(syllable_list, ...chosen), attempt_func);
          if (found) Verses_found.push(found);
          if (hit_max) return true; // signal early exit
        } catch (e) {
          if (!(e instanceof IndexError)) throw e;
        }
        return false;
      }

      const prev = chosen.length ? chosen[chosen.length - 1] : 0;
      for (const pos of candidates(break_idx)) {
        const seg_len = pos - prev;
        if (!(pada_len - tol <= seg_len && seg_len <= pada_len + tol)) continue;
        const remaining = total - pos;
        const remaining_pAdas = n_pAdas - break_idx - 1;
        const min_remaining = remaining_pAdas * (pada_len - tol);
        const max_remaining = remaining_pAdas * (pada_len + tol);
        if (!(min_remaining <= remaining && remaining <= max_remaining)) continue;
        if (recurse(break_idx + 1, [...chosen, pos])) return true; // propagate early exit
      }
      return false;
    };

    recurse(0, []);
    return Verses_found;
  }

  wiggle_identify_ardhatraya(Vrs, syllable_list, VrsTster, newline_indices, text_syllabified) {
    // Constrained resplit for 6-pāda (3-ardha) anuṣṭubh.
    const resplit_option = VrsTster.resplit_option;
    const pada_len = 8;
    const n_breaks = 5;
    const breakAt = (idx) => countSeparators(text_syllabified.slice(0, idx));

    let user_seeds = null;
    if (newline_indices.length === n_breaks) {
      if (resplit_option === 'none' || resplit_option === 'resplit_lite') {
        user_seeds = newline_indices.map(breakAt);
      } else if (resplit_option === 'resplit_max' && VrsTster.resplit_keep_midpoint) {
        const canonical = Array.from({ length: n_breaks }, (_, i) => pada_len * (i + 1));
        canonical[1] = breakAt(newline_indices[1]);
        canonical[3] = breakAt(newline_indices[3]);
        user_seeds = canonical;
      }
    }

    const keep_mid = VrsTster.resplit_keep_midpoint ? new Set([1, 3]) : new Set();

    return this.constrained_resplit_identify(
      Vrs, syllable_list, VrsTster,
      6, pada_len, resplit_option,
      (...args) => this.resplit_Verse_ardhatraya(...args),
      (V) => VrsTster.attempt_ardhatraya_identification(V),
      keep_mid, user_seeds,
    );
  }

  find_meter(rw_str, from_scheme = null) {
    this.Scanner = new Scanner();
    const tmp_V = this.Scanner.scan(rw_str, from_scheme);
    const all_weights_one_line = tmp_V.syllableWeights.replace(/\n/g, '');
    const all_syllables_one_line = tmp_V.textSyllabified.replace(/\n/g, '');

    // Build a regex matching one pathyā half-verse (16 syllables) to slide across
    // the flattened weight string and locate candidate anuṣṭubh verses.
    const pathyA_odd = Object.keys(meter_patterns.anuzwuB_pAda.odd)[0].slice(1, -1);
    const even = meter_patterns.anuzwuB_pAda.even.slice(1, -1);
    const regex = new RegExp(pathyA_odd + even, 'g');

    const syllables = all_syllables_one_line.split(' ');
    const verses_found = [];
    for (const m of all_weights_one_line.matchAll(regex)) {
      const ms = syllables.slice(m.index, m.index + m[0].length).join('');
      verses_found.push(this.identify_meter(ms, 'resplit_max', default_resplit_keep_midpoint, 'SLP'));
    }
    return verses_found;
  }

  identify_meter(rw_str,
    resplit_option = default_resplit_option,
    resplit_keep_midpoint = default_resplit_keep_midpoint,
    from_scheme = null) {
    /**
     * User-facing method, manages overall identification procedure:
     *   accepts raw string
     *   sends string to Scanner.scan, receives back scansion.Verse object
     *   then, according to segmentation mode
     *     makes and passes series of Verse objects to internal VerseTester
     *     receives back tested Verses (as internally available list)
     *   returns single Verse object with best identification result
     *
     * four segmentation modes:
     *   1) none: uses three newlines exactly as provided in input
     *   2) resplit_max: discards input newlines, resplits based on overall length
     *   3) resplit_lite: initializes length-based resplit with input newlines
     *   4) single_pAda: evaluates input as single pāda (verse quarter)
     */
    if (resplit_option === undefined) resplit_option = default_resplit_option;
    if (resplit_keep_midpoint === undefined) resplit_keep_midpoint = default_resplit_keep_midpoint;

    this.Scanner = new Scanner();
    this._S = new Scanner();
    this._line_scan_cache = new Map();

    // gets back mostly populated Verse object
    let V = this.Scanner.scan(rw_str, from_scheme);

    const VT = this.VerseTester = new VerseTester();
    VT.resplit_option = resplit_option;
    VT.resplit_keep_midpoint = resplit_keep_midpoint;

    if (resplit_option === 'single_pAda' || V.textCleaned === '') {
      // No resplitting: test the verse exactly as scanned.
      VT._ardha_stash = [];
      VT._vizama_stash = [];
      VT.attempt_identification(V);
      // Post-identification: deferred imperfect ardhasamavṛtta pass over stash.
      if (VT._ardha_stash.length && meter_scores['ardhasamavṛtta, imperfect'] > V.identificationScore) {
        VT.evaluate_ardhasamavftta(V);
      }
      // Post-identification: deferred imperfect viṣamavṛtta pass over stash.
      if (VT._vizama_stash.length && meter_scores['viṣamavṛtta, imperfect'] > V.identificationScore) {
        VT.is_vizamavftta(V);
      }
    } else if (['none', 'resplit_max', 'resplit_lite'].includes(resplit_option)) {
      // Capture any user-provided pāda breaks (newlines surviving scansion cleaning).
      const newline_indices = [...V.textSyllabified.matchAll(/\n/g)].map(m => m.index);
      const breakAt = (idx) => countSeparators(V.textSyllabified.slice(0, idx));

      // Flatten to a pure syllable list for wiggle_identify.
      const syllable_list = V.textSyllabified.replace(/\n/g, '').split(scansion_syllable_separator);
      while (syllable_list.length && syllable_list[syllable_list.length - 1] === '') syllable_list.pop();

      // Seed pāda break positions from quarter-length, then override with
      // user-provided newlines according to resplit mode.
      const total_syll_count = syllable_list.length;
      const quarter_len = Math.trunc(total_syll_count / 4);
      const pAda_brs = { ab: quarter_len, bc: quarter_len * 2, cd: quarter_len * 3 };

      if (newline_indices.length === 3) {
        if (resplit_option === 'none' || resplit_option === 'resplit_lite') {
          // all three breaks provided — override all three
          [pAda_brs.ab, pAda_brs.bc, pAda_brs.cd] = newline_indices.map(breakAt);
        } else if (resplit_option === 'resplit_max' && VT.resplit_keep_midpoint) {
          // all three breaks provided — override bc only, wiggle the rest
          pAda_brs.bc = breakAt(newline_indices[1]);
        }
      } else if (newline_indices.length === 1) {
        if (resplit_option === 'none' || resplit_option === 'resplit_lite'
          || (resplit_option === 'resplit_max' && VT.resplit_keep_midpoint)) {
          // single break provided — treat as bc, wiggle the rest
          pAda_brs.bc = breakAt(newline_indices[0]);
        }
      }
      // else: unusable number of user-provided pāda breaks — use length-based seeds

      // Generate all wiggle candidates and collect identified ones.
      this.Verses_found = this.wiggle_identify(V, syllable_list, VT, pAda_brs, quarter_len);

      // --- ardhatraya pass (6-pāda / 3-ardha anuṣṭubh) ---
      const bestScore = () => (this.Verses_found.length
        ? Math.max(...this.Verses_found.map(v => v.identificationScore)) : 0);
      if (bestScore() < meter_scores['max score'] && total_syll_count >= 44 && total_syll_count <= 52) {
        this.Verses_found.push(...this.wiggle_identify_ardhatraya(
          V, syllable_list, VT, newline_indices, V.textSyllabified));
      }

      // Post-wiggle: deferred imperfect ardhasamavṛtta pass over accumulated stash.
      if (VT._ardha_stash.length) {
        const best_current_score = bestScore();
        if (meter_scores['ardhasamavṛtta, imperfect'] > best_current_score) {
          const canonicalFor = (e, i) => ([0, 2].includes(i) ? e.odd : e.even);
          const [best_total_dist, best] = VerseTester._best_stash_entry(
            VT._ardha_stash, ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD, e => e.wbp, canonicalFor);
          if (best !== null) {
            const ardha_score = meter_scores['ardhasamavṛtta, imperfect']
              - (best_total_dist - meter_scores['levenshtein distance penalty']);
            if (ardha_score > best_current_score) {
              this.Verses_found.push(this._stash_result_Verse(
                V, VT, best, i => canonicalFor(best, i), ardha_score));
            }
          }
        }
      }

      // Post-wiggle: deferred imperfect viṣamavṛtta pass over accumulated stash.
      if (VT._vizama_stash.length) {
        const best_current_score = bestScore();
        if (meter_scores['viṣamavṛtta, imperfect'] > best_current_score) {
          const [best_total_dist, best] = VerseTester._best_stash_entry(
            VT._vizama_stash, VIZAMAVFTTA_EDIT_DISTANCE_THRESHOLD, e => e.wbp, (e, i) => e.canonicals[i]);
          if (best !== null) {
            const vizama_score = meter_scores['viṣamavṛtta, imperfect']
              - (best_total_dist - meter_scores['levenshtein distance penalty']);
            if (vizama_score > best_current_score) {
              this.Verses_found.push(this._stash_result_Verse(
                V, VT, best, i => best.canonicals[i], vizama_score));
            }
          }
        }
      }

      // Pick the candidate with the highest identification score
      // (sort is stable, so ties keep the order they were found in).
      if (this.Verses_found.length > 0) {
        this.Verses_found.sort((a, b) => b.identificationScore - a.identificationScore);
        V = this.Verses_found[0];
      }
    }

    if (V.meterLabel === null) {
      // No identification succeeded; return a legible failure label.
      V.meterLabel = 'na kiṃcid adhyavasitam';
      V.identificationScore = meter_scores['none found'];
    }

    return V;
  }

  // A new Verse for an imperfect ardhasamavṛtta or viṣamavṛtta found in the
  // stash after all resplits, with its label, score and diagnostic.
  _stash_result_Verse(V, VT, best, canonical_for, score) {
    const res_Vrs = copyVerse(this.Verses_found.length ? this.Verses_found[0] : V);
    res_Vrs.textSyllabified = best.tsyl;
    res_Vrs.textSLP = best.tslp;
    res_Vrs.syllableWeights = best.wbp.join('\n');
    const a = VT._annotate_stash_entry(res_Vrs, best.wbp, canonical_for, best.label);
    res_Vrs.gaRaAbbreviations = best.gaRa;
    res_Vrs.moraePerLine = best.morae;
    res_Vrs.meterLabel = a.label;
    res_Vrs.identificationScore = score;
    res_Vrs.diagnostic = VerseTester._stash_diagnostic(a);
    return res_Vrs;
  }
}

// Python's list[start:end] for break positions, which may be negative
// (counting from the end) or past the end; Array.slice() treats both the same way.
function pySlice(list, start, end = undefined) {
  return list.slice(start, end);
}

// Python's text.count(scansion_syllable_separator).
function countSeparators(text) {
  return text.split(scansion_syllable_separator).length - 1;
}
