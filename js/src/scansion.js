// Scanner class and Verse object for Sanskrit metrical analysis
import { Transliterator } from './transliteration.js';
import { auto_detect_synonyms } from './scheme_detection.js';
import { gaRas_by_weights } from './meter_patterns.js';
import { 
  character_set, 
  SLP_vowels, 
  SLP_long_vowels, 
  SLP_consonants_for_scansion 
} from './phonemes.js';
import { config } from './config.js';

// Load config variables
const scansion_syllable_separator = config.scansion_syllable_separator; // e.g. " "
const additional_pAda_separators = config.additional_pAda_separators; // e.g. ["\t", ";"]
// Every character of every pāda separator; cleanInput() keeps these until it
// has turned the separators into newlines.
const PADA_SEPARATOR_CHARS = new Set(additional_pAda_separators.join(''));

// Stands in for Python's IndexError, so that code ported from Python can
// throw and catch it where Python does (e.g. a resplit candidate whose
// lookups run off the end of a list is skipped rather than identified).
export class IndexError extends Error {}

export class Verse {
  /**
   * User-facing patient-style object, basically a bundle of attributes.
   * 
   * Usually constructed only internally.
   * 
   * Returned by scansion.Scanner.scan()
   * as well as by meter_identification.MeterIdentifier.identify_meter().
   * 
   * Single method summarize() formats key attributes for display
   * whether via command line or graphical user interface.
   */
  
  constructor() {
    this.textRaw = null;           // string, may contain newlines
    this.originalScheme = null;    // string
    this.textCleaned = null;       // string, may contain newlines
    this.textSLP = null;           // string, may contain newlines
    this.textSyllabified = null;   // string, may contain newlines
    this.syllableWeights = null;   // string, may contain newlines
    this.moraePerLine = null;      // list of integers
    this.gaRaAbbreviations = null; // string, may contain newlines
    this.mAtragaNaAbbreviations = null; // string, may contain newlines; set for jāti meters
    this.meterLabel = null;        // string
    this.identificationScore = 0;  // int
    this.diagnostic = null;        // Diagnostic or object of Diagnostics, set by meter_identification
    this.alternatives = [];        // list of { meterLabel, diagnostic } for atha-vā ties
  }

  getWordInitialSyllables() {
    /**
     * Returns a list of absolute syllable indices (0-based, across the whole verse)
     * that are word-initial.
     *
     * Walks through words in textSLP and consumes syllables from textSyllabified,
     * accumulating a character buffer until it matches the current word. If the buffer
     * exactly equals the word, the next word starts a fresh syllable and is word-initial.
     * If the buffer overshoots, the excess characters are leftover — the next word's
     * first syllable is already partially claimed, so it is not word-initial.
     */
    const words = this.textSLP.split(/[ \n]/);
    const syllables = this.textSyllabified.split(/\s+/).filter(s => s !== '');

    const wordInitialSyllableNumbers = [];
    let sylIdx = 0;
    let currWordBuffer = '';
    let leftover = '';

    for (const word of words) {
      if (leftover === '') {
        wordInitialSyllableNumbers.push(sylIdx);
      } else {
        currWordBuffer += leftover;
        leftover = '';
      }

      while (currWordBuffer.length < word.length) {
        // Python raises IndexError here when the syllables run out
        if (sylIdx >= syllables.length) throw new IndexError('syllable index out of range');
        currWordBuffer += syllables[sylIdx];
        sylIdx += 1;
        if (sylIdx === syllables.length) break;

        if (currWordBuffer.length === word.length) {
          currWordBuffer = '';
          break;
        } else if (currWordBuffer.length > word.length) {
          leftover = currWordBuffer.slice(word.length);
          currWordBuffer = '';
          break;
        }
      }
    }

    return wordInitialSyllableNumbers;
  }

  summarize(
    showWeights = true, 
    showMorae = true, 
    showGaRas = true, // part_A
    showAlignment = true, // part_B
    showLabel = true // part_C
  ) {
    /**
     * Returns display-ready formatted string summarizing scansion
     * and (if applicable) meter identification.
     * 
     * Features on-demand combination of:
     *   syllable weights
     *   morae counts
     *   gaṇa abbreviations
     *   right-justified alignment of vowel-final syllables and their weights
     *   meter label (if available)
     */
    let partA = '', partB = '', partC = '';

    // part_A
    if (showWeights || showMorae || showGaRas) {
      const weightsLines = this.syllableWeights.split('\n');
      const maxWeightsLen = Math.max(...weightsLines.map(line => line.length));

      for (let i = 0; i < weightsLines.length; i++) {
        const weights = weightsLines[i];
        let line = '';
        
        if (showWeights) {
          line += weights.padStart(maxWeightsLen);
        }
        // Python pads the format string, not its result (' %10s' % '{m: %s}' % n),
        // so these columns always start four spaces after the last one.
        if (showMorae) {
          line += `    {m: ${this.moraePerLine[i]}}`;
        }
        if (showGaRas) {
          if (this.mAtragaNaAbbreviations) {
            line += ` [${this.mAtragaNaAbbreviations.split('\n')[i]}]`;
          } else {
            const gaRaLine = this.gaRaAbbreviations.split('\n')[i];
            line += `    [${weights.length}: ${gaRaLine}]`;
          }
        }
        if (showWeights || showMorae || showGaRas) {
          line += '\n';
        }
        partA += line;
      }

      if (partA !== '') partA += '\n';
    }

    // part_B
    if (showAlignment) {
      // IAST is standard output for alignment (as well as meter label)
      const T = new Transliterator('SLP', 'IAST');
      const textSyllabifiedIAST = T.transliterate(this.textSyllabified);

      // calculate max syllable length for entire verse
      const lineMax = [];
      for (const line of textSyllabifiedIAST.split('\n')) {
        if (line.trim()) {
          lineMax.push(Math.max(...line.split(' ').map(sw => sw.length)));
        }
      }
      const maxSyllableLen = Math.max(...lineMax);
      const partBCellWidth = maxSyllableLen + 2;

      const syllabifiedLines = textSyllabifiedIAST.split('\n');
      const weightLines = this.syllableWeights.split('\n');

      for (let i = 0; i < syllabifiedLines.length; i++) {
        const line = syllabifiedLines[i];
        if (line === '') continue;

        // display IAST syllables
        for (const syll of line.split(' ')) {
          partB += syll.padStart(partBCellWidth);
        }
        partB += '\n';

        // display corresponding weights aligned underneath each syllable
        for (const sw of weightLines[i]) {
          partB += sw.padStart(partBCellWidth);
        }
        partB += '\n';
      }

      if (partB !== '') partB += '\n';
    }

    // part_C
    if (showLabel) {
      if (this.meterLabel === null) {
        partC += '(vṛttaṃ gaṇyatām...)';
      } else {
        partC += this.meterLabel;
      }

      if (partC !== '') partC += '\n';
    }

    const cumulativeOutput = partA + partB + partC;
    return cumulativeOutput;
  }
}

// Sets for scanSyllableWeights, which runs once per resplit candidate.
const HEAVY_FINALS = new Set([...SLP_long_vowels, 'M', 'H']); // heavy by nature
const CONSONANTS_FOR_SCANSION = new Set(SLP_consonants_for_scansion);

export class Scanner {
  /**
   * User-facing agent-style object, basically a bundle of methods.
   * 
   * Primary method scan() accepts string.
   * 
   * Returns single Verse object populated with scansion results.
   */
  
  constructor() {
    /**
     * Mostly agent-style object.
     * 
     * These attributes record most recent associated objects.
     */
    this.Verse = null;           // will hold Verse object
    this.Transliterator = null;  // will hold Transliterator object
  }

  cleanInput(cntnts, schemeIn) {
    /**
     * Accepts raw text string,
     * filters out characters not relevant to scansion,
     * with exception of whitespace (space, tab, newline).
     *
     * Returns result as string.
     */

    // filter out disallowed characters (numbers, irrelevant punctuation, etc.)
    // pāda separator chars are preserved so they can be converted to \n below
    const schemeChars = character_set[schemeIn];
    if (schemeChars) {
      const allowed = new Set([...schemeChars, ...PADA_SEPARATOR_CHARS]);
      let kept = '';
      for (const c of cntnts) {
        if (allowed.has(c)) kept += c;
      }
      cntnts = kept;
    }

    // replace all pāda separator strings with newline
    for (const sep of additional_pAda_separators) {
      cntnts = cntnts.split(sep).join('\n');
    }

    // strip horizontal whitespace around newlines, dedupe, strip leading/trailing
    cntnts = cntnts.replace(/[ \t]*\n[ \t]*/g, '\n');
    cntnts = cntnts.replace(/\n+/g, '\n');
    cntnts = cntnts.trim();

    return cntnts;
  }

  syllabifyText(txtSLP) {
    /**
     * Accepts (newline-separated) multi-line string of SLP text.
     * 
     * Syllabifies by maximizing number of open (vowel-final) syllables,
     * separating them from one another with scansion_syllable_separator.
     * 
     * Returns new (newline-separated) multi-line string.
     */

    // final cleaning for scansion: irrelevant horizontal white space
    const horizontalWhiteSpace = [' ', '\t'];
    for (const c of horizontalWhiteSpace) {
      txtSLP = txtSLP.split(c).join('');
    }

    // treat lines individually (newlines to be restored upon return)
    const textLines = txtSLP.split('\n');
    const syllablesByLine = [];

    for (const line of textLines) {
      let lineSyllables = '';

      // place scansion_syllable_separator after vowels
      for (const letter of line) {
        // exception: do treat M and H as explicit syllable coda
        if (['M', 'H'].includes(letter)) {
          if (lineSyllables.endsWith(scansion_syllable_separator)) {
            lineSyllables = lineSyllables.slice(0, -1);
          }
        }

        lineSyllables += letter;

        if ([...SLP_vowels, 'M', 'H'].includes(letter)) {
          lineSyllables += scansion_syllable_separator;
        }
      }

      try {
        // remove final scansion_syllable_separator before final consonant(s)
        if (lineSyllables.length > 0 && 
            SLP_consonants_for_scansion.includes(lineSyllables[lineSyllables.length - 1])) {
          
          // final separator is incorrect, remove
          const finalSeparatorIndex = lineSyllables.lastIndexOf(scansion_syllable_separator);
          if (finalSeparatorIndex >= 0) {
            lineSyllables = lineSyllables.slice(0, finalSeparatorIndex) + 
                           lineSyllables.slice(finalSeparatorIndex + 1);
          }
          lineSyllables += scansion_syllable_separator;
        }
      } catch (e) {
        // IndexError equivalent - just continue
      }

      syllablesByLine.push(lineSyllables);
    }

    const textSyllabified = syllablesByLine.join('\n'); // restore newlines
    return textSyllabified;
  }

  scanSyllableWeights(txtSyl) {
    /**
     * Accepts (newline-separated) multi-line string of text
     * which is syllabified with scansion_syllable_separator.
     * 
     * Returns corresponding multi-line string light/heavy (l/g) pattern.
     */

    // treat lines individually (newlines to be restored upon return)
    const textLines = txtSyl.split('\n');
    const weightsByLine = [];

    for (const line of textLines) {
      let lineWeights = '';
      let syllables = line.split(scansion_syllable_separator);

      try {
        while (syllables.length > 0 && syllables[syllables.length - 1] === '') {
          syllables.pop(); // in case of final separator(s)
        }
      } catch (e) {
        // IndexError equivalent
      }

      for (let n = 0; n < syllables.length; n++) {
        const syllable = syllables[n];
        const final = syllable[syllable.length - 1];
        const next = syllables[n + 1];

        if (
          // heavy by nature
          HEAVY_FINALS.has(final)
          ||
          // heavy by position:
          // consonant closes syllable or next syllable begins with a cluster
          CONSONANTS_FOR_SCANSION.has(final)
          ||
          (next !== undefined && next.length > 1 &&
           CONSONANTS_FOR_SCANSION.has(next[0]) &&
           CONSONANTS_FOR_SCANSION.has(next[1]))
        ) {
          lineWeights += 'g';
        } else {
          lineWeights += 'l';
        }
      }

      weightsByLine.push(lineWeights);
    }

    const syllableWeights = weightsByLine.join('\n'); // restore newlines
    return syllableWeights;
  }

  countMorae(sylWts) {
    /**
     * Accepts (newline-separated) multi-line string of text
     * detailing light/heavy (l/g) pattern.
     * 
     * Returns list with length equal to number of lines in argument
     * and containing number of morae found in each line.
     */
    const moraePerLine = [];
    const weightsByLine = sylWts.split('\n');

    for (const line of weightsByLine) {
      const lCount = (line.match(/l/g) || []).length;
      const gCount = (line.match(/g/g) || []).length;
      moraePerLine.push(lCount * 1 + gCount * 2);
    }

    return moraePerLine;
  }

  gaRaAbbreviate(sylWts) {
    /**
     * Accepts one-line string of light/heavy (l/g) pattern, e.g., 'lllgggl'.
     * 
     * Returns string of 'gaRa'-trisyllable abbreviation, e.g. 'nml'.
     */
    for (const c of sylWts) {
      if (!['l', 'g'].includes(c)) {
        return null;
      }
    }

    let weightsOfCurrGaRa = '';
    let overallAbbreviation = '';

    for (const singleWeight of sylWts) {
      weightsOfCurrGaRa += singleWeight;
      if (weightsOfCurrGaRa.length === 3) {
        overallAbbreviation += gaRas_by_weights[weightsOfCurrGaRa];
        weightsOfCurrGaRa = '';
      }
    }

    // leftover lights and heavies (l/g)
    overallAbbreviation += weightsOfCurrGaRa;

    return overallAbbreviation;
  }

  scan(cntnts, fromScheme = null) {
    /**
     * Manages overall scansion procedure:
     *   accept raw text
     *   detect or accept transliteration scheme
     *   clean text for scansion
     *   transliterate text to SLP
     *   perform syllabification
     *   determine syllable weights (i.e., convert to l/g pattern)
     *   count morae per line
     * 
     * Returns results of each of these steps as attributes of single Verse object.
     */
    
    const V = new Verse();
    V.textRaw = cntnts;

    // set up Transliterator and schemes
    const T = new Transliterator(); // default settings
    // setDetectedScheme() below reads T.contents, which starts out null,
    // so the text must be loaded first or auto-detection has nothing to read.
    // (Same as the Python scan().)
    T.contents = cntnts;
    if (fromScheme !== null) {
      fromScheme = fromScheme.toUpperCase();
      T.schemeIn = fromScheme;
    } else if (auto_detect_synonyms.includes(T.schemeIn.toUpperCase())) {
      T.setDetectedScheme();
    }

    V.originalScheme = T.schemeIn;
    T.schemeOut = 'SLP';

    V.textCleaned = this.cleanInput(V.textRaw, V.originalScheme);
    // anunāsika flattened to anusvāra for scansion (A~l → AMl keeps syllable count)
    V.textSLP = T.transliterate(V.textCleaned, null, null, undefined, undefined, false);
    V.textSyllabified = this.syllabifyText(V.textSLP);
    V.syllableWeights = this.scanSyllableWeights(V.textSyllabified);
    V.moraePerLine = this.countMorae(V.syllableWeights);
    V.gaRaAbbreviations = V.syllableWeights.split('\n')
      .map(line => this.gaRaAbbreviate(line))
      .join('\n');

    this.Verse = V;
    this.Transliterator = T;
    return V;
  }
}