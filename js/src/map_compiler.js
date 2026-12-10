// Compiles skrutable's ordered replacement lists (scheme_maps.js) into fast
// single-pass replacers, without changing what they produce.
//
// Background
// ----------
// Each scheme map is an ordered list of [from, to] pairs. The original
// mapReplace() applies them as a cascade: pair 1 is replaced everywhere in
// the text, then pair 2 everywhere in the result, and so on. That makes the
// order meaningful (an early pair can "bleed" a later one by consuming its
// input, or "feed" it by producing it), but it also means the whole text is
// scanned once per pair: about 130 scans for IAST -> SLP, 60-75 for the
// Indic maps.
//
// The idea here
// -------------
// Most neighbouring pairs in a list do not interact at all. When a run of
// pairs is "independent" (defined below), applying them as a cascade gives
// exactly the same result as one left-to-right scan that, at each position,
// replaces the longest matching `from` string. So the list is cut into
// stages: each stage is a maximal run of mutually independent pairs, and is
// applied in a single scan. Stages run in order, which keeps every
// feeding/bleeding relationship of the original list intact.
//
// Two pairs i (earlier) and j (later) in the same stage are independent when:
//   1. no feeding: no character of to_i occurs in from_j (so the cascade can
//      never create a new from_j out of i's output), and to_i is not empty
//      unless from_j is a single character (a deletion could glue two
//      neighbours into a new from_j);
//   2. no bleeding by containment: from_j does not contain from_i (otherwise
//      the cascade would destroy every from_j before j runs, while a
//      longest-match scan would let j win);
//   3. no partial overlap: no proper suffix of one equals a prefix of the
//      other (otherwise which one wins depends on position, not order).
// If from_i contains from_j (longer pair earlier, e.g. 'ṭh' before 'ṭ'),
// longest-match already agrees with the cascade, so that is allowed.
//
// These rules are deliberately conservative; a stage break where none was
// needed only costs one extra scan. Equivalence with the old cascade is
// checked by tests/unit_tests/map_compiler.test.js.

/**
 * True if pair i (earlier) and pair j (later) can share a stage.
 * @param {[string, string]} pi
 * @param {[string, string]} pj
 */
function independent([fromI, toI], [fromJ]) {
  // 1. feeding
  for (const ch of toI) {
    if (fromJ.includes(ch)) return false;
  }
  if (toI === '' && fromJ.length > 1) return false;
  // 2. bleeding by containment (includes identical `from` strings)
  if (fromJ.includes(fromI)) return false;
  // 3. partial overlap, in either direction
  if (partialOverlap(fromI, fromJ) || partialOverlap(fromJ, fromI)) return false;
  return true;
}

/** True if a proper suffix of `a` equals a proper prefix of `b`. */
function partialOverlap(a, b) {
  for (let k = 1; k < a.length && k < b.length; k++) {
    if (a.endsWith(b.slice(0, k))) return true;
  }
  return false;
}

/**
 * Cut an ordered pair list into stages of mutually independent pairs.
 * Greedy: a pair joins the current stage if it is independent of every pair
 * already in it; otherwise it opens a new stage.
 * @param {Array<[string, string]>} pairs
 * @returns {Array<Array<[string, string]>>}
 */
export function splitIntoStages(pairs) {
  const stages = [];
  let current = [];
  for (const pair of pairs) {
    if (pair[0] === '') continue; // an empty `from` never matches in split/join
    if (current.every((earlier) => independent(earlier, pair))) {
      current.push(pair);
    } else {
      stages.push(current);
      current = [pair];
    }
  }
  if (current.length) stages.push(current);
  return stages;
}

/** Escape a literal string for use inside a RegExp. */
function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&');
}

/**
 * Build a one-scan replacer for one stage.
 *
 * Two strategies, chosen per stage:
 *
 * - Multi-character `from` strings (e.g. 'ṭh', 'ai'): one regular
 *   expression, an alternation sorted longest first (JavaScript tries
 *   alternatives in order, so the first that matches is the longest). The
 *   regex engine skips quickly over text that cannot start a match, which
 *   matters because most such stages (Unicode normalization, uppercase)
 *   match little or nothing in typical input.
 *
 * - Only single code units (e.g. the Devanagari maps, where nearly every
 *   character of the text matches): a regex callback per character would be
 *   slow, so the text is walked once with a lookup table, copying unchanged
 *   stretches in slices. A quick regex test first skips texts with no match.
 * @param {Array<[string, string]>} stage
 * @returns {(text: string) => string}
 */
function compileStage(stage) {
  const table = new Map(stage); // from -> to (no duplicate `from` within a stage)
  const sources = [...table.keys()].sort((a, b) => b.length - a.length);

  if (!sources.every((src) => src.length === 1)) {
    const regex = new RegExp(sources.map(escapeRegExp).join('|'), 'g');
    const lookup = (match) => table.get(match);
    return (text) => text.replace(regex, lookup);
  }

  const anyMatch = new RegExp('[' + sources.map(escapeRegExp).join('') + ']');
  // Dense lookup array indexed by code unit (null = leave as is). The highest
  // code unit in any map is in the low thousands, so this stays small.
  const maxCode = Math.max(...stage.map(([from]) => from.charCodeAt(0)));
  const byCode = new Array(maxCode + 1).fill(null);
  for (const [from, to] of stage) {
    const code = from.charCodeAt(0);
    if (byCode[code] === null) byCode[code] = to; // keep cascade's first pair
  }
  return function replaceSingles(text) {
    if (!anyMatch.test(text)) return text;
    let out = '';
    let copiedUpTo = 0; // text[copiedUpTo .. i) still has to be copied
    for (let i = 0, n = text.length; i < n; i++) {
      const code = text.charCodeAt(i);
      if (code > maxCode) continue;
      const to = byCode[code];
      if (to === null) continue;
      out += text.slice(copiedUpTo, i) + to;
      copiedUpTo = i + 1;
    }
    return out + text.slice(copiedUpTo);
  };
}

/**
 * Compile an ordered pair list into one function equivalent to applying the
 * pairs as a split/join cascade.
 * @param {Array<[string, string]>} pairs
 * @returns {{replace: (text: string) => string, stageCount: number}}
 */
export function compileMap(pairs) {
  const stages = splitIntoStages(pairs).map(compileStage);
  return {
    stageCount: stages.length,
    replace(text) {
      for (const stage of stages) text = stage(text);
      return text;
    },
  };
}

/**
 * The original cascade, kept as the reference for tests.
 * @param {string} text
 * @param {Array<[string, string]>} pairs
 */
export function cascadeReplace(text, pairs) {
  for (const [from, to] of pairs) text = text.split(from).join(to);
  return text;
}
