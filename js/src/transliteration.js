// Main Transliterator class for Sanskrit text processing
import { 
  SLP_and_indic_consonants,
  vowels_that_preempt_virAma,
  SLP_vowels_with_mAtrAs,
  vowel_mAtrA_lookup,
  SLP_consonants,
  virAmas,
} from './phonemes.js';
import { indic_schemes, by_name } from './scheme_maps.js';
import { SchemeDetector, auto_detect_synonyms } from './scheme_detection.js';
import { avoidVirama } from './virAma_avoidance.js';
import { compileMap } from './map_compiler.js';
import { config } from './config.js';


// Character classes for linearPreprocessing(), as bit flags in a table
// indexed by UTF-16 code unit. The old code called Array.includes() on lists
// of ~120 characters for every character of the text; a table lookup is
// constant time. All phoneme characters are in the Basic Multilingual Plane,
// so code units suffice.
const IS_CONSONANT = 1;        // SLP_and_indic_consonants
const IS_SLP_CONSONANT = 2;    // SLP_consonants
const PREEMPTS_VIRAMA = 4;     // vowels_that_preempt_virAma
const HAS_MATRA = 8;           // SLP_vowels_with_mAtrAs
const charClass = new Uint8Array(0x10000);
const addClass = (chars, flag) => { for (const ch of chars) charClass[ch.charCodeAt(0)] |= flag; };
addClass(SLP_and_indic_consonants, IS_CONSONANT);
addClass(SLP_consonants, IS_SLP_CONSONANT);
addClass(vowels_that_preempt_virAma, PREEMPTS_VIRAMA);
addClass(SLP_vowels_with_mAtrAs, HAS_MATRA);
const INDIC_SCHEMES = new Set(indic_schemes);

// Scheme maps compiled on first use (see map_compiler.js), keyed like by_name.
const compiledMaps = new Map();
function getCompiledMap(mapKey) {
  let compiled = compiledMaps.get(mapKey);
  if (compiled === undefined) {
    compiled = compileMap(by_name[mapKey]);
    compiledMaps.set(mapKey, compiled);
  }
  return compiled;
}

// Load config variables
const DEFAULT_SCHEME_IN = config.default_scheme_in; // e.g. "IAST"
const DEFAULT_SCHEME_OUT = config.default_scheme_out; // e.g. "IAST"
const AVOID_VIRAMA_INDIC_SCRIPTS_DEFAULT = config.avoid_virama_indic_scripts; // e.g. true
const AVOID_VIRAMA_NON_INDIC_SCRIPTS_DEFAULT = config.avoid_virama_non_indic_scripts; // e.g. false

export class Transliterator {
  /**
   * User-facing agent-style object.
   * 
   * Can be used with only default settings (see config.js),
   * or with manually passed override settings.
   * 
   * Main method transliterate() accepts and returns string.
   */
  
  constructor(fromScheme = null, toScheme = null) {
    this.contents = null;

    if (fromScheme === null) {
      fromScheme = DEFAULT_SCHEME_IN;
    }
    fromScheme = fromScheme.toUpperCase();
    this.schemeIn = fromScheme;

    if (toScheme === null) {
      toScheme = DEFAULT_SCHEME_OUT;
    }
    toScheme = toScheme.toUpperCase();
    this.schemeOut = toScheme;
  }

  setDetectedScheme() {
    /**
     * Internal method.
     */
    const SD = new SchemeDetector();
    this.schemeIn = SD.detectScheme(this.contents);
  }

  mapReplace(fromScheme, toScheme) {
    /**
     * Internal method.
     * 
     * Performs simple series of global regex replacements for transliteration.
     * 
     * Result returned via updated this.contents.
     */
    const mapKey = fromScheme + '_' + toScheme;
    if (!by_name[mapKey]) {
      throw new Error(`No mapping found for ${fromScheme} to ${toScheme}`);
    }
    
    // Same result as replacing each pair in turn with split/join over the
    // whole text, but done in a few single scans (see map_compiler.js).
    this.contents = getCompiledMap(mapKey).replace(this.contents);
  }

  avoidVirAmas() {
    /**
     * Internal method.
     * 
     * Performs simple series of global regex replacements for avoiding virāma.
     * 
     * Result returned via updated this.contents.
     */
    this.contents = avoidVirama(this.contents);
  }

  linearPreprocessing(fromScheme, toScheme) {
    /**
     * Internal method.
     * 
     * Manages inherent short 'a' vowel and virāma for Indic schemes <<>> SLP,
     * paying special attention to positions immediately after consonants.
     * 
     * Also manages distinction between initial and mātrā vowel forms.
     * 
     * Indic-SLP hybrid result returned via updated this.contents,
     * to be further processed by simple map replacement.
     */

    let charToIgnore, charToAdd;

    if (INDIC_SCHEMES.has(fromScheme) && toScheme === 'SLP') {
      charToIgnore = virAmas[fromScheme];
      charToAdd = 'a';
    } else if (fromScheme === 'SLP' && INDIC_SCHEMES.has(toScheme)) {
      charToIgnore = 'a';
      charToAdd = virAmas[toScheme];
    } else {
      return;
    }

    // undefined when going Indic -> SLP; a vowel needing a mātrā then gets
    // dropped, as before (the old code caught the resulting TypeError).
    const mAtrAs = vowel_mAtrA_lookup[toScheme];

    // Walk the text once. Most characters are copied unchanged, so instead
    // of appending them one by one, unchanged stretches are copied in slices;
    // `copiedUpTo` marks where the next slice starts. Only characters right
    // after a consonant can need action.
    const text = this.contents;
    const n = text.length;
    let out = '';
    let copiedUpTo = 0;
    let prevClass = 0; // class flags of the previous character

    for (let i = 0; i < n; i++) {
      const currChar = text[i];
      const currClass = charClass[text.charCodeAt(i)];

      if (prevClass & IS_CONSONANT) {
        // only need special action after consonants

        if (currChar === charToIgnore) {
          // from DEV: virāma; from SLP: 'a'. Drop it.
          out += text.slice(copiedUpTo, i);
          copiedUpTo = i + 1;
        } else if (!(currClass & PREEMPTS_VIRAMA)) {
          // from Indic: not vowel mātrā, therefore need 'a'
          // from SLP: not vowel, therefore need virāma
          // could also be other things (e.g. vowel, whitespace, punct.)
          out += text.slice(copiedUpTo, i) + charToAdd;
          copiedUpTo = i; // currChar itself is copied with the next slice
        } else if (currClass & HAS_MATRA) {
          // from SLP: any vowel except 'a', therefore need mātrā
          out += text.slice(copiedUpTo, i);
          if (mAtrAs !== undefined) out += mAtrAs[currChar];
          copiedUpTo = i + 1;
        }
        // else: from Indic, a vowel mātrā (only possibility left); keep it.
      }
      prevClass = currClass;
    }
    out += text.slice(copiedUpTo);

    if (fromScheme === 'SLP' && (prevClass & IS_SLP_CONSONANT)) {
      // found line-final SLP consonant when transliterating to Indic script, therefore final virāma needed
      out += virAmas[toScheme];
    } else if (INDIC_SCHEMES.has(fromScheme) && (prevClass & IS_CONSONANT)) {
      // found line-final Indic consonant when transliterating to SLP, therefore final 'a' needed
      out += 'a';
    }

    this.contents = out; // hybrid
  }

  normalizeAnunasika(toScheme, preserveAnunasika) {
    /**
     * Internal method.
     *
     * Normalizes SLP ~ (anunāsika) to M (anusvāra) when required:
     * - Always for HK, VH, WX, IASTREDUCED (no anunāsika representation)
     * - For IAST, ITRANS, SLP, DEV, BENGALI, GUJARATI when preserveAnunasika is false
     */
    const alwaysNormalize = ['HK', 'VH', 'WX', 'IASTREDUCED'];
    const conditionallyNormalize = ['IAST', 'ITRANS', 'SLP', 'DEV', 'BENGALI', 'GUJARATI'];
    if (alwaysNormalize.includes(toScheme) || (conditionallyNormalize.includes(toScheme) && !preserveAnunasika)) {
      this.contents = this.contents.split('~').join('M');
    }
  }

  transliterate(
    cntnts,
    fromScheme = null,
    toScheme = null,
    avoidViramaIndicScripts = AVOID_VIRAMA_INDIC_SCRIPTS_DEFAULT,
    avoidViramaNonIndicScripts = AVOID_VIRAMA_NON_INDIC_SCRIPTS_DEFAULT,
    preserveAnunasika = false
  ) {
    /**
     * User-facing method.
     * 
     * Manual specification of input and output schemes is optional here,
     * as it was when calling the constructor,
     * but this is the last chance to do so,
     * otherwise input scheme is auto-detected
     * and fixed output scheme is chosen by default (see config.js).
     * 
     * Executes transliteration via SLP,
     * including linear preprocessing in case of DEV.
     * 
     * Result returned via updated this.contents
     * and also directly as string.
     */

    if (fromScheme === "IASTREDUCED") {
      return cntnts;
    }

    this.contents = cntnts;

    // uppercase
    if (fromScheme !== null) {
      this.schemeIn = fromScheme.toUpperCase();
    }
    if (toScheme !== null) {
      this.schemeOut = toScheme.toUpperCase();
    }

    // looks for auto-detect keywords
    if (auto_detect_synonyms.includes(this.schemeIn)) {
      this.setDetectedScheme();
    }

    // transliterate first to hub scheme SLP
    this.linearPreprocessing(this.schemeIn, 'SLP');
    this.mapReplace(this.schemeIn, 'SLP');

    // normalize anunāsika (~) to anusvāra (M) when target scheme cannot represent it
    this.normalizeAnunasika(this.schemeOut, preserveAnunasika);

    // avoid undesirable virāmas specified in virAma_avoidance.js
    if (
      (indic_schemes.includes(this.schemeOut) && avoidViramaIndicScripts === true) ||
      (!indic_schemes.includes(this.schemeOut) && avoidViramaNonIndicScripts === true)
    ) {
      this.avoidVirAmas();
    }

    // then transliterate to desired scheme
    this.linearPreprocessing('SLP', this.schemeOut);
    this.mapReplace('SLP', this.schemeOut);

    return this.contents;
  }
}