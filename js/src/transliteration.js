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

// Nasalized semivowel (y, l, v), e.g. the first l of devān + loke.
// Phonetically the nasalization belongs to the semivowel (strict SLP devAl~loke),
// but IAST, ISO 15919, and Indic scripts all write the sign on the preceding vowel
// (devām̐lloke, देवाँल्लोके). skrutable follows that practice, also internally:
// its SLP ~ means "candrabindu as written", so the parked form is devA~lloke.
// Any sign found on the semivowel itself (l~, l̃, lm̐, ल्ँ, also anusvāra lṃ, ल्ं)
// is therefore moved to before the semivowel.
const NASAL_SIGN_ON_SEMIVOWEL = /([ylv])[~M]/g;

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
     *
     * Detection finds nothing only in empty text, which reads the same in
     * every scheme, so IAST stands in for it there.
     */
    const SD = new SchemeDetector();
    const detected = SD.detectScheme(this.contents);
    this.schemeIn = detected ?? 'IAST';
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
     * Normalizes SLP ~ (anunāsika) to M (anusvāra)
     * when preserveAnunasika is false, and always for IASTREDUCED.
     * Schemes without an anunāsika representation (HK, VH, WX)
     * otherwise just pass SLP ~ through.
     *
     * The sign is always already on the vowel by this point
     * (see NASAL_SIGN_ON_SEMIVOWEL), so this is a plain substitution (A~ → AM).
     */
    if (toScheme === 'IASTREDUCED' || !preserveAnunasika) {
      this.contents = this.contents.split('~').join('M');
    }
  }

  normalizeDandas(toScheme, preserveDandas) {
    /**
     * Internal method.
     *
     * Converts Unicode dandas (। U+0964, ॥ U+0965) to | and ||
     * for non-Indic (roman) output schemes, unless preserveDandas is true.
     */
    if (INDIC_SCHEMES.has(toScheme) || preserveDandas) return;
    this.contents = this.contents.split('\u0965').join('||').split('\u0964').join('|');
  }

  transliterate(
    cntnts,
    fromScheme = null,
    toScheme = null,
    avoidViramaIndicScripts = AVOID_VIRAMA_INDIC_SCRIPTS_DEFAULT,
    avoidViramaNonIndicScripts = AVOID_VIRAMA_NON_INDIC_SCRIPTS_DEFAULT,
    preserveAnunasika = true,
    preserveDandas = false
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
     * Anunāsika (candrabindu): preserved by default,
     * or flattened to anusvāra if preserveAnunasika is false.
     * IAST output uses m̐, which is two codepoints:
     * m (U+006D) + combining candrabindu (U+0310).
     * IAST input also accepts any letter + tilde (ã, l̃),
     * combining (U+0303) or precomposed.
     * The sign is always written after the vowel, as in practice:
     * devān + loke is devām̐lloke / देवाँल्लोके (SLP devA~lloke),
     * and a sign given on the semivowel itself
     * (devāl̃loke, devālm̐loke, strict SLP devAl~loke) is moved there.
     *
     * Dandas: for non-Indic (roman) output, Unicode । and ॥
     * are converted to | and || by default,
     * or left as is if preserveDandas is true.
     * Indic-script output always keeps them as is.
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
    // park any nasal sign written on a semivowel onto the preceding vowel (Al~l → A~ll)
    this.contents = this.contents.replace(NASAL_SIGN_ON_SEMIVOWEL, '~$1');

    // normalize anunāsika (~) to anusvāra (M) unless preserving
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

    // convert Unicode dandas to ASCII pipes for roman output unless preserving
    this.normalizeDandas(this.schemeOut, preserveDandas);

    return this.contents;
  }
}