(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.Skrutable = {}));
})(this, (function (exports) { 'use strict';

  var SLP_short_vowels$1 = [
  	"a",
  	"i",
  	"u",
  	"f",
  	"x",
  	"ĕ",
  	"ŏ"
  ];
  var SLP_long_vowels$1 = [
  	"A",
  	"I",
  	"U",
  	"F",
  	"X",
  	"e",
  	"E",
  	"o",
  	"O"
  ];
  var vowel_mAtrAs = {
  	DEV: [
  		"ि",
  		"ु",
  		"ृ",
  		"ॢ",
  		"े",
  		"ो",
  		"ा",
  		"ी",
  		"ू",
  		"ॄ",
  		"ॣ",
  		"े",
  		"ै",
  		"ो",
  		"ौ"
  	],
  	BENGALI: [
  		"ি",
  		"ু",
  		"ৃ",
  		"ৢ",
  		"ে",
  		"ো",
  		"া",
  		"ী",
  		"ূ",
  		"ৄ",
  		"ৣ",
  		"ে",
  		"ৈ",
  		"ো",
  		"ৌ"
  	],
  	GUJARATI: [
  		"િ",
  		"ુ",
  		"ૃ",
  		"ૢ",
  		"ે",
  		"ો",
  		"ા",
  		"ી",
  		"ૂ",
  		"ૄ",
  		"ૣ",
  		"ે",
  		"ૈ",
  		"ો",
  		"ૌ"
  	]
  };
  var SLP_unvoiced_consonants$1 = [
  	"k",
  	"K",
  	"c",
  	"C",
  	"w",
  	"W",
  	"t",
  	"T",
  	"p",
  	"P",
  	"z",
  	"S",
  	"s"
  ];
  var SLP_voiced_consonants$1 = [
  	"g",
  	"G",
  	"N",
  	"j",
  	"J",
  	"Y",
  	"q",
  	"Q",
  	"R",
  	"d",
  	"D",
  	"n",
  	"b",
  	"B",
  	"m",
  	"y",
  	"r",
  	"l",
  	"v",
  	"L",
  	"h"
  ];
  var indic_consonants = {
  	DEV: [
  		"क",
  		"ख",
  		"ग",
  		"घ",
  		"ङ",
  		"च",
  		"छ",
  		"ज",
  		"झ",
  		"ञ",
  		"ट",
  		"ठ",
  		"ड",
  		"ढ",
  		"ण",
  		"त",
  		"थ",
  		"द",
  		"ध",
  		"न",
  		"प",
  		"फ",
  		"ब",
  		"भ",
  		"म",
  		"य",
  		"र",
  		"ल",
  		"व",
  		"ळ",
  		"श",
  		"ष",
  		"स",
  		"ह"
  	],
  	BENGALI: [
  		"ক",
  		"খ",
  		"গ",
  		"ঘ",
  		"ঙ",
  		"চ",
  		"ছ",
  		"জ",
  		"ঝ",
  		"ঞ",
  		"ট",
  		"ঠ",
  		"ড",
  		"ঢ",
  		"ণ",
  		"ত",
  		"থ",
  		"দ",
  		"ধ",
  		"ন",
  		"প",
  		"ফ",
  		"ব",
  		"ভ",
  		"ম",
  		"য",
  		"র",
  		"ল",
  		"ল়",
  		"ব",
  		"শ",
  		"ষ",
  		"স",
  		"হ"
  	],
  	GUJARATI: [
  		"ક",
  		"ખ",
  		"ગ",
  		"ઘ",
  		"ઙ",
  		"ચ",
  		"છ",
  		"જ",
  		"ઝ",
  		"ઞ",
  		"ટ",
  		"ઠ",
  		"ડ",
  		"ઢ",
  		"ણ",
  		"ત",
  		"થ",
  		"દ",
  		"ધ",
  		"ન",
  		"પ",
  		"ફ",
  		"બ",
  		"ભ",
  		"મ",
  		"ય",
  		"ર",
  		"લ",
  		"ળ",
  		"વ",
  		"શ",
  		"ષ",
  		"સ",
  		"હ"
  	]
  };
  var virAmas$1 = {
  	DEV: "्",
  	BENGALI: "্",
  	GUJARATI: "્"
  };
  var indic_numerals = {
  	DEV: [
  		"१",
  		"२",
  		"३",
  		"४",
  		"५",
  		"६",
  		"७",
  		"८",
  		"९",
  		"०"
  	],
  	BENGALI: [
  		"১",
  		"২",
  		"৩",
  		"৪",
  		"৫",
  		"৬",
  		"৭",
  		"৮",
  		"৯",
  		"০"
  	],
  	GUJARATI: [
  		"૧",
  		"૨",
  		"૩",
  		"૪",
  		"૫",
  		"૬",
  		"૭",
  		"૮",
  		"૯",
  		"૦"
  	]
  };
  var character_sets = {
  	SLP: "ABCDEFGHIJKLMNOPQRSTUWXYabcdefghijklmnopqrstuvwxyz~",
  	IAST: "abcdeghijklmnoprstuvyñāīśūḍḥḷḹḻṃṅṇṛṝṣṭẖḫïüĕọ̥̱̮̱̆̄́̇ṁēō̃̐",
  	HK: "ADGHIJLMNRSTUabcdeghijklmnoprstuvyz",
  	VH: "BCDGJKLPRT\".~abcdeghijklmnoprstuvy",
  	ITRANS: "CDEILNORSTY.^~abcdeghijklmnoprstuwy",
  	WX: "ABCDEFGHIJKLMNOPQRSTUWXYabcdefghijklmnopqrstuvwxyz"
  };
  var definitions$2 = {
  	SLP_short_vowels: SLP_short_vowels$1,
  	SLP_long_vowels: SLP_long_vowels$1,
  	vowel_mAtrAs: vowel_mAtrAs,
  	SLP_unvoiced_consonants: SLP_unvoiced_consonants$1,
  	SLP_voiced_consonants: SLP_voiced_consonants$1,
  	indic_consonants: indic_consonants,
  	virAmas: virAmas$1,
  	indic_numerals: indic_numerals,
  	character_sets: character_sets
  };

  var schemes = {
  	indic: [
  		"DEV",
  		"BENGALI",
  		"GUJARATI"
  	]};
  var maps = {
  	IAST_SLP: [
  		{
  			note: "Anunāsika, part 1. The standard IAST form is m̐ (m + combining candrabindu U+0310); a combining tilde (U+0303) on any letter is also accepted. Decomposed ñ (n + tilde) is the palatal nasal, not a nasalized n, so it is settled first.",
  			pairs: [
  				[
  					"ñ",
  					"ñ"
  				],
  				[
  					"Ñ",
  					"ñ"
  				]
  			]
  		},
  		{
  			note: "Anunāsika, part 2: precomposed tilde letters become base letter + combining tilde.",
  			pairs: [
  				[
  					"ã",
  					"ã"
  				],
  				[
  					"Ã",
  					"ã"
  				],
  				[
  					"ĩ",
  					"ĩ"
  				],
  				[
  					"Ĩ",
  					"ĩ"
  				],
  				[
  					"ũ",
  					"ũ"
  				],
  				[
  					"Ũ",
  					"ũ"
  				],
  				[
  					"ẽ",
  					"ẽ"
  				],
  				[
  					"Ẽ",
  					"ẽ"
  				],
  				[
  					"õ",
  					"õ"
  				],
  				[
  					"Õ",
  					"õ"
  				],
  				[
  					"ỹ",
  					"ỹ"
  				],
  				[
  					"Ỹ",
  					"ỹ"
  				],
  				[
  					"ṽ",
  					"ṽ"
  				],
  				[
  					"Ṽ",
  					"ṽ"
  				]
  			]
  		},
  		{
  			note: "Anunāsika, part 3: a tilde typed before a macron is moved after it, so the long vowel can merge in the next steps.",
  			pairs: [
  				[
  					"̃̄",
  					"̄̃"
  				]
  			]
  		},
  		{
  			note: "Anunāsika, part 4: the anunāsika signs become SLP ~. Its position is kept as written; Transliterator.transliterate() later moves a mark on a semivowel (l̃, lm̐) onto the preceding vowel.",
  			pairs: [
  				[
  					"m̐",
  					"~"
  				],
  				[
  					"M̐",
  					"~"
  				],
  				[
  					"̃",
  					"~"
  				]
  			]
  		},
  		{
  			note: "ISO under-circles become under-dots.",
  			pairs: [
  				[
  					"r̥",
  					"ṛ"
  				],
  				[
  					"R̥",
  					"ṛ"
  				],
  				[
  					"l̥",
  					"ḷ"
  				],
  				[
  					"L̥",
  					"ḷ"
  				]
  			]
  		},
  		{
  			note: "ISO ṁ, ē and ō become IAST ṃ, e and o.",
  			pairs: [
  				[
  					"ṁ",
  					"ṃ"
  				],
  				[
  					"ṁ",
  					"ṃ"
  				],
  				[
  					"ē",
  					"e"
  				],
  				[
  					"ē",
  					"e"
  				],
  				[
  					"ĕ",
  					"ĕ"
  				],
  				[
  					"ō",
  					"o"
  				],
  				[
  					"ō",
  					"o"
  				],
  				[
  					"ŏ",
  					"ŏ"
  				]
  			]
  		},
  		{
  			note: "Letters typed as base + combining marks are merged into the precomposed letter.",
  			pairs: [
  				[
  					"ā",
  					"ā"
  				],
  				[
  					"Ā",
  					"Ā"
  				],
  				[
  					"ī",
  					"ī"
  				],
  				[
  					"Ī",
  					"Ī"
  				],
  				[
  					"ū",
  					"ū"
  				],
  				[
  					"Ū",
  					"Ū"
  				],
  				[
  					"ï",
  					"ï",
  					"Prakrit"
  				],
  				[
  					"ü",
  					"ü",
  					"Prakrit"
  				],
  				[
  					"ṛ",
  					"ṛ"
  				],
  				[
  					"Ṛ",
  					"Ṛ"
  				],
  				[
  					"ṝ",
  					"ṝ"
  				],
  				[
  					"Ṝ",
  					"Ṝ"
  				],
  				[
  					"ṝ",
  					"ṝ"
  				],
  				[
  					"Ṝ",
  					"Ṝ"
  				],
  				[
  					"ṝ",
  					"ṝ"
  				],
  				[
  					"Ṝ",
  					"Ṝ"
  				],
  				[
  					"ḷ",
  					"ḷ"
  				],
  				[
  					"Ḷ",
  					"Ḷ"
  				],
  				[
  					"ḹ",
  					"ḹ"
  				],
  				[
  					"Ḹ",
  					"Ḹ"
  				],
  				[
  					"ḹ",
  					"ḹ"
  				],
  				[
  					"Ḹ",
  					"Ḹ"
  				],
  				[
  					"ḹ",
  					"ḹ"
  				],
  				[
  					"Ḹ",
  					"Ḹ"
  				],
  				[
  					"ṅ",
  					"ṅ"
  				],
  				[
  					"Ṅ",
  					"Ṅ"
  				],
  				[
  					"ñ",
  					"ñ"
  				],
  				[
  					"Ñ",
  					"Ñ"
  				],
  				[
  					"ṭ",
  					"ṭ"
  				],
  				[
  					"Ṭ",
  					"Ṭ"
  				],
  				[
  					"ḍ",
  					"ḍ"
  				],
  				[
  					"Ḍ",
  					"Ḍ"
  				],
  				[
  					"ṇ",
  					"ṇ"
  				],
  				[
  					"Ṇ",
  					"Ṇ"
  				],
  				[
  					"ḻ",
  					"ḻ"
  				],
  				[
  					"Ḻ",
  					"Ḻ"
  				],
  				[
  					"ś",
  					"ś"
  				],
  				[
  					"Ś",
  					"Ś"
  				],
  				[
  					"ṣ",
  					"ṣ"
  				],
  				[
  					"Ṣ",
  					"Ṣ"
  				],
  				[
  					"ḥ",
  					"ḥ"
  				],
  				[
  					"Ḥ",
  					"Ḥ"
  				],
  				[
  					"ẖ",
  					"ẖ"
  				],
  				[
  					"H̱",
  					"H"
  				],
  				[
  					"ḫ",
  					"ḫ"
  				],
  				[
  					"Ḫ",
  					"H"
  				],
  				[
  					"ṃ",
  					"ṃ"
  				],
  				[
  					"Ṃ",
  					"Ṃ"
  				]
  			]
  		},
  		{
  			note: "Uppercase is lowered. (Capitalized proper names are not kept.)",
  			pairs: [
  				[
  					"A",
  					"a"
  				],
  				[
  					"B",
  					"b"
  				],
  				[
  					"C",
  					"c"
  				],
  				[
  					"D",
  					"d"
  				],
  				[
  					"E",
  					"e"
  				],
  				[
  					"F",
  					"f"
  				],
  				[
  					"G",
  					"g"
  				],
  				[
  					"H",
  					"h"
  				],
  				[
  					"I",
  					"i"
  				],
  				[
  					"J",
  					"j"
  				],
  				[
  					"K",
  					"k"
  				],
  				[
  					"L",
  					"l"
  				],
  				[
  					"M",
  					"m"
  				],
  				[
  					"N",
  					"n"
  				],
  				[
  					"O",
  					"o"
  				],
  				[
  					"P",
  					"p"
  				],
  				[
  					"Q",
  					"q"
  				],
  				[
  					"R",
  					"r"
  				],
  				[
  					"S",
  					"s"
  				],
  				[
  					"T",
  					"t"
  				],
  				[
  					"U",
  					"u"
  				],
  				[
  					"V",
  					"v"
  				],
  				[
  					"W",
  					"w"
  				],
  				[
  					"X",
  					"x"
  				],
  				[
  					"Y",
  					"y"
  				],
  				[
  					"Z",
  					"z"
  				],
  				[
  					"Ā",
  					"ā"
  				],
  				[
  					"Ī",
  					"ī"
  				],
  				[
  					"Ū",
  					"ū"
  				],
  				[
  					"Ṛ",
  					"ṛ"
  				],
  				[
  					"Ḷ",
  					"ḷ"
  				],
  				[
  					"Ṅ",
  					"ṅ"
  				],
  				[
  					"Ñ",
  					"ñ"
  				],
  				[
  					"Ṭ",
  					"ṭ"
  				],
  				[
  					"Ḍ",
  					"ḍ"
  				],
  				[
  					"Ṇ",
  					"ṇ"
  				],
  				[
  					"Ḻ",
  					"ḻ"
  				],
  				[
  					"Ś",
  					"ś"
  				],
  				[
  					"Ṣ",
  					"ṣ"
  				],
  				[
  					"Ḥ",
  					"ḥ"
  				],
  				[
  					"Ḫ",
  					"h"
  				],
  				[
  					"Ṃ",
  					"ṃ"
  				]
  			]
  		},
  		{
  			note: "Order matters here: each pair must run before a later one could re-map its output.",
  			pairs: [
  				[
  					"ṭh",
  					"W"
  				],
  				[
  					"ṭ",
  					"w"
  				],
  				[
  					"ḍh",
  					"Q"
  				],
  				[
  					"ḍ",
  					"q"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mappings. Unchanged: a, i, u, k, g, c, j, t, d, p, b, s, h.",
  			pairs: [
  				[
  					"ā",
  					"A"
  				],
  				[
  					"ī",
  					"I"
  				],
  				[
  					"ū",
  					"U"
  				],
  				[
  					"ṛ",
  					"f"
  				],
  				[
  					"ṝ",
  					"F"
  				],
  				[
  					"ḷ",
  					"x"
  				],
  				[
  					"ḹ",
  					"X"
  				],
  				[
  					"ai",
  					"E"
  				],
  				[
  					"au",
  					"O"
  				],
  				[
  					"ï",
  					"i",
  					"Prakrit"
  				],
  				[
  					"ü",
  					"u",
  					"Prakrit"
  				],
  				[
  					"kh",
  					"K"
  				],
  				[
  					"gh",
  					"G"
  				],
  				[
  					"ṅ",
  					"N"
  				],
  				[
  					"ch",
  					"C"
  				],
  				[
  					"jh",
  					"J"
  				],
  				[
  					"ñ",
  					"Y"
  				],
  				[
  					"ṇ",
  					"R"
  				],
  				[
  					"th",
  					"T"
  				],
  				[
  					"dh",
  					"D"
  				],
  				[
  					"ph",
  					"P"
  				],
  				[
  					"bh",
  					"B"
  				],
  				[
  					"ḻ",
  					"L"
  				],
  				[
  					"ś",
  					"S"
  				],
  				[
  					"ṣ",
  					"z"
  				],
  				[
  					"ṃ",
  					"M"
  				],
  				[
  					"ḥ",
  					"H",
  					"extended IAST ẖ and ḫ have no SLP letter of their own"
  				],
  				[
  					"ẖ",
  					"H",
  					"extended IAST ẖ and ḫ have no SLP letter of their own"
  				],
  				[
  					"ḫ",
  					"H",
  					"extended IAST ẖ and ḫ have no SLP letter of their own"
  				]
  			]
  		}
  	],
  	HK_SLP: [
  		{
  			note: "Order matters here: each pair must run before a later one could re-map its output.",
  			pairs: [
  				[
  					"lRR",
  					"X"
  				],
  				[
  					"RR",
  					"F"
  				],
  				[
  					"lR",
  					"x"
  				],
  				[
  					"R",
  					"f"
  				],
  				[
  					"N",
  					"R"
  				],
  				[
  					"G",
  					"N"
  				],
  				[
  					"gh",
  					"G"
  				],
  				[
  					"Th",
  					"W"
  				],
  				[
  					"T",
  					"w"
  				],
  				[
  					"Dh",
  					"Q"
  				],
  				[
  					"D",
  					"q"
  				],
  				[
  					"th",
  					"T"
  				],
  				[
  					"dh",
  					"D"
  				],
  				[
  					"J",
  					"Y"
  				],
  				[
  					"jh",
  					"J"
  				]
  			]
  		},
  		{
  			note: "A swap through Z, which neither scheme uses, so z and S can trade places.",
  			pairs: [
  				[
  					"z",
  					"Z"
  				],
  				[
  					"S",
  					"z"
  				],
  				[
  					"Z",
  					"S"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mappings.",
  			pairs: [
  				[
  					"ai",
  					"E"
  				],
  				[
  					"au",
  					"O"
  				],
  				[
  					"kh",
  					"K"
  				],
  				[
  					"ch",
  					"C"
  				],
  				[
  					"ph",
  					"P"
  				],
  				[
  					"bh",
  					"B"
  				],
  				[
  					"’",
  					"'"
  				]
  			]
  		}
  	],
  	DEV_SLP: [
  		{
  			note: "One-to-one mappings.",
  			pairs: [
  				[
  					"अ",
  					"a"
  				],
  				[
  					"आ",
  					"A"
  				],
  				[
  					"इ",
  					"i"
  				],
  				[
  					"ई",
  					"I"
  				],
  				[
  					"उ",
  					"u"
  				],
  				[
  					"ऊ",
  					"U"
  				],
  				[
  					"ऋ",
  					"f"
  				],
  				[
  					"ॠ",
  					"F"
  				],
  				[
  					"ऌ",
  					"x"
  				],
  				[
  					"ॡ",
  					"X"
  				],
  				[
  					"ए",
  					"e"
  				],
  				[
  					"ऐ",
  					"E"
  				],
  				[
  					"ओ",
  					"o"
  				],
  				[
  					"औ",
  					"O"
  				],
  				[
  					"ँ",
  					"~",
  					"candrabindu"
  				],
  				[
  					"ं",
  					"M"
  				],
  				[
  					"ः",
  					"H"
  				],
  				[
  					"क",
  					"k"
  				],
  				[
  					"ख",
  					"K"
  				],
  				[
  					"ग",
  					"g"
  				],
  				[
  					"घ",
  					"G"
  				],
  				[
  					"ङ",
  					"N"
  				],
  				[
  					"च",
  					"c"
  				],
  				[
  					"छ",
  					"C"
  				],
  				[
  					"ज",
  					"j"
  				],
  				[
  					"झ",
  					"J"
  				],
  				[
  					"ञ",
  					"Y"
  				],
  				[
  					"ट",
  					"w"
  				],
  				[
  					"ठ",
  					"W"
  				],
  				[
  					"ड",
  					"q"
  				],
  				[
  					"ढ",
  					"Q"
  				],
  				[
  					"ण",
  					"R"
  				],
  				[
  					"त",
  					"t"
  				],
  				[
  					"थ",
  					"T"
  				],
  				[
  					"द",
  					"d"
  				],
  				[
  					"ध",
  					"D"
  				],
  				[
  					"न",
  					"n"
  				],
  				[
  					"प",
  					"p"
  				],
  				[
  					"फ",
  					"P"
  				],
  				[
  					"ब",
  					"b"
  				],
  				[
  					"भ",
  					"B"
  				],
  				[
  					"म",
  					"m"
  				],
  				[
  					"य",
  					"y"
  				],
  				[
  					"र",
  					"r"
  				],
  				[
  					"ल",
  					"l"
  				],
  				[
  					"ळ",
  					"L"
  				],
  				[
  					"व",
  					"v"
  				],
  				[
  					"श",
  					"S"
  				],
  				[
  					"ष",
  					"z"
  				],
  				[
  					"स",
  					"s"
  				],
  				[
  					"ह",
  					"h"
  				],
  				[
  					"ऽ",
  					"'"
  				],
  				[
  					"ा",
  					"A"
  				],
  				[
  					"ि",
  					"i"
  				],
  				[
  					"ी",
  					"I"
  				],
  				[
  					"ु",
  					"u"
  				],
  				[
  					"ू",
  					"U"
  				],
  				[
  					"ृ",
  					"f"
  				],
  				[
  					"ॄ",
  					"F"
  				],
  				[
  					"ॢ",
  					"x"
  				],
  				[
  					"ॣ",
  					"X"
  				],
  				[
  					"े",
  					"e"
  				],
  				[
  					"ै",
  					"E"
  				],
  				[
  					"ो",
  					"o"
  				],
  				[
  					"ौ",
  					"O"
  				],
  				[
  					"१",
  					"1"
  				],
  				[
  					"२",
  					"2"
  				],
  				[
  					"३",
  					"3"
  				],
  				[
  					"४",
  					"4"
  				],
  				[
  					"५",
  					"5"
  				],
  				[
  					"६",
  					"6"
  				],
  				[
  					"७",
  					"7"
  				],
  				[
  					"८",
  					"8"
  				],
  				[
  					"९",
  					"9"
  				],
  				[
  					"०",
  					"0"
  				]
  			]
  		}
  	],
  	BENGALI_SLP: [
  		{
  			note: "One-to-one mappings.",
  			pairs: [
  				[
  					"অ",
  					"a"
  				],
  				[
  					"আ",
  					"A"
  				],
  				[
  					"ই",
  					"i"
  				],
  				[
  					"ঈ",
  					"I"
  				],
  				[
  					"উ",
  					"u"
  				],
  				[
  					"ঊ",
  					"U"
  				],
  				[
  					"ঋ",
  					"f"
  				],
  				[
  					"ৠ",
  					"F"
  				],
  				[
  					"ঌ",
  					"x"
  				],
  				[
  					"ৡ",
  					"X"
  				],
  				[
  					"এ",
  					"e"
  				],
  				[
  					"ঐ",
  					"E"
  				],
  				[
  					"ও",
  					"o"
  				],
  				[
  					"ঔ",
  					"O"
  				],
  				[
  					"ঁ",
  					"~",
  					"candrabindu"
  				],
  				[
  					"ং",
  					"M"
  				],
  				[
  					"ঃ",
  					"H"
  				],
  				[
  					"ক",
  					"k"
  				],
  				[
  					"খ",
  					"K"
  				],
  				[
  					"গ",
  					"g"
  				],
  				[
  					"ঘ",
  					"G"
  				],
  				[
  					"ঙ",
  					"N"
  				],
  				[
  					"চ",
  					"c"
  				],
  				[
  					"ছ",
  					"C"
  				],
  				[
  					"জ",
  					"j"
  				],
  				[
  					"ঝ",
  					"J"
  				],
  				[
  					"ঞ",
  					"Y"
  				],
  				[
  					"ট",
  					"w"
  				],
  				[
  					"ঠ",
  					"W"
  				],
  				[
  					"ড",
  					"q"
  				],
  				[
  					"ঢ",
  					"Q"
  				],
  				[
  					"ণ",
  					"R"
  				],
  				[
  					"ত",
  					"t"
  				],
  				[
  					"থ",
  					"T"
  				],
  				[
  					"দ",
  					"d"
  				],
  				[
  					"ধ",
  					"D"
  				],
  				[
  					"ন",
  					"n"
  				],
  				[
  					"প",
  					"p"
  				],
  				[
  					"ফ",
  					"P"
  				],
  				[
  					"ব",
  					"b"
  				],
  				[
  					"ভ",
  					"B"
  				],
  				[
  					"ম",
  					"m"
  				],
  				[
  					"য",
  					"y"
  				],
  				[
  					"র",
  					"r"
  				],
  				[
  					"ল",
  					"l"
  				],
  				[
  					"ল়",
  					"L"
  				],
  				[
  					"ব",
  					"v"
  				],
  				[
  					"শ",
  					"S"
  				],
  				[
  					"ষ",
  					"z"
  				],
  				[
  					"স",
  					"s"
  				],
  				[
  					"হ",
  					"h"
  				],
  				[
  					"ঽ",
  					"'"
  				],
  				[
  					"া",
  					"A"
  				],
  				[
  					"ি",
  					"i"
  				],
  				[
  					"ী",
  					"I"
  				],
  				[
  					"ু",
  					"u"
  				],
  				[
  					"ূ",
  					"U"
  				],
  				[
  					"ৃ",
  					"f"
  				],
  				[
  					"ৄ",
  					"F"
  				],
  				[
  					"ৢ",
  					"x"
  				],
  				[
  					"ৣ",
  					"X"
  				],
  				[
  					"ে",
  					"e"
  				],
  				[
  					"ৈ",
  					"E"
  				],
  				[
  					"ো",
  					"o"
  				],
  				[
  					"ৌ",
  					"O"
  				],
  				[
  					"১",
  					"1"
  				],
  				[
  					"২",
  					"2"
  				],
  				[
  					"৩",
  					"3"
  				],
  				[
  					"৪",
  					"4"
  				],
  				[
  					"৫",
  					"5"
  				],
  				[
  					"৬",
  					"6"
  				],
  				[
  					"৭",
  					"7"
  				],
  				[
  					"৮",
  					"8"
  				],
  				[
  					"৯",
  					"9"
  				],
  				[
  					"০",
  					"0"
  				]
  			]
  		}
  	],
  	GUJARATI_SLP: [
  		{
  			note: "One-to-one mappings.",
  			pairs: [
  				[
  					"અ",
  					"a"
  				],
  				[
  					"આ",
  					"A"
  				],
  				[
  					"ઇ",
  					"i"
  				],
  				[
  					"ઈ",
  					"I"
  				],
  				[
  					"ઉ",
  					"u"
  				],
  				[
  					"ઊ",
  					"U"
  				],
  				[
  					"ઋ",
  					"f"
  				],
  				[
  					"ૠ",
  					"F"
  				],
  				[
  					"ઌ",
  					"x"
  				],
  				[
  					"ૡ",
  					"X"
  				],
  				[
  					"એ",
  					"e"
  				],
  				[
  					"ઐ",
  					"E"
  				],
  				[
  					"ઓ",
  					"o"
  				],
  				[
  					"ઔ",
  					"O"
  				],
  				[
  					"ઁ",
  					"~",
  					"candrabindu"
  				],
  				[
  					"ં",
  					"M"
  				],
  				[
  					"ઃ",
  					"H"
  				],
  				[
  					"ક",
  					"k"
  				],
  				[
  					"ખ",
  					"K"
  				],
  				[
  					"ગ",
  					"g"
  				],
  				[
  					"ઘ",
  					"G"
  				],
  				[
  					"ઙ",
  					"N"
  				],
  				[
  					"ચ",
  					"c"
  				],
  				[
  					"છ",
  					"C"
  				],
  				[
  					"જ",
  					"j"
  				],
  				[
  					"ઝ",
  					"J"
  				],
  				[
  					"ઞ",
  					"Y"
  				],
  				[
  					"ટ",
  					"w"
  				],
  				[
  					"ઠ",
  					"W"
  				],
  				[
  					"ડ",
  					"q"
  				],
  				[
  					"ઢ",
  					"Q"
  				],
  				[
  					"ણ",
  					"R"
  				],
  				[
  					"ત",
  					"t"
  				],
  				[
  					"થ",
  					"T"
  				],
  				[
  					"દ",
  					"d"
  				],
  				[
  					"ધ",
  					"D"
  				],
  				[
  					"ન",
  					"n"
  				],
  				[
  					"પ",
  					"p"
  				],
  				[
  					"ફ",
  					"P"
  				],
  				[
  					"બ",
  					"b"
  				],
  				[
  					"ભ",
  					"B"
  				],
  				[
  					"મ",
  					"m"
  				],
  				[
  					"ય",
  					"y"
  				],
  				[
  					"ર",
  					"r"
  				],
  				[
  					"લ",
  					"l"
  				],
  				[
  					"ળ",
  					"L"
  				],
  				[
  					"વ",
  					"v"
  				],
  				[
  					"શ",
  					"S"
  				],
  				[
  					"ષ",
  					"z"
  				],
  				[
  					"સ",
  					"s"
  				],
  				[
  					"હ",
  					"h"
  				],
  				[
  					"ઽ",
  					"'"
  				],
  				[
  					"ા",
  					"A"
  				],
  				[
  					"િ",
  					"i"
  				],
  				[
  					"ી",
  					"I"
  				],
  				[
  					"ુ",
  					"u"
  				],
  				[
  					"ૂ",
  					"U"
  				],
  				[
  					"ૃ",
  					"f"
  				],
  				[
  					"ૄ",
  					"F"
  				],
  				[
  					"ૢ",
  					"x"
  				],
  				[
  					"ૣ",
  					"X"
  				],
  				[
  					"ે",
  					"e"
  				],
  				[
  					"ૈ",
  					"E"
  				],
  				[
  					"ો",
  					"o"
  				],
  				[
  					"ૌ",
  					"O"
  				],
  				[
  					"૧",
  					"1"
  				],
  				[
  					"૨",
  					"2"
  				],
  				[
  					"૩",
  					"3"
  				],
  				[
  					"૪",
  					"4"
  				],
  				[
  					"૫",
  					"5"
  				],
  				[
  					"૬",
  					"6"
  				],
  				[
  					"૭",
  					"7"
  				],
  				[
  					"૮",
  					"8"
  				],
  				[
  					"૯",
  					"9"
  				],
  				[
  					"૦",
  					"0"
  				]
  			]
  		}
  	],
  	VH_SLP: [
  		{
  			note: "Order matters here: each pair must run before a later one could re-map its output.",
  			pairs: [
  				[
  					".a",
  					"'"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mappings.",
  			pairs: [
  				[
  					"aa",
  					"A"
  				],
  				[
  					"ii",
  					"I"
  				],
  				[
  					"uu",
  					"U"
  				],
  				[
  					".rr",
  					"F",
  					"ambiguous: maat.rruupe should be mātṛrūpe, not mātṝūpe, which would need a look at the following vowel"
  				],
  				[
  					".r",
  					"f"
  				],
  				[
  					".ll",
  					"X"
  				],
  				[
  					".l",
  					"x"
  				],
  				[
  					"ai",
  					"E"
  				],
  				[
  					"au",
  					"O"
  				],
  				[
  					".m",
  					"M"
  				],
  				[
  					".h",
  					"H"
  				],
  				[
  					"kh",
  					"K"
  				],
  				[
  					"gh",
  					"G"
  				],
  				[
  					"\"n",
  					"N"
  				],
  				[
  					"ch",
  					"C"
  				],
  				[
  					"jh",
  					"J"
  				],
  				[
  					"~n",
  					"Y"
  				],
  				[
  					".t",
  					"w"
  				],
  				[
  					".th",
  					"W"
  				],
  				[
  					".d",
  					"q"
  				],
  				[
  					".dh",
  					"Q"
  				],
  				[
  					".n",
  					"R"
  				],
  				[
  					"th",
  					"T"
  				],
  				[
  					"dh",
  					"D"
  				],
  				[
  					"ph",
  					"P"
  				],
  				[
  					"bh",
  					"B"
  				],
  				[
  					".l",
  					"L"
  				],
  				[
  					"\"s",
  					"S"
  				],
  				[
  					".s",
  					"z"
  				],
  				[
  					"’",
  					"'"
  				]
  			]
  		}
  	],
  	WX_SLP: [
  		{
  			note: "WX and SLP reuse many of the same letters for different sounds, so the letters are moved in chains. Each chain starts with a letter WX doesn't use (here Y)...",
  			pairs: [
  				[
  					"F",
  					"Y",
  					"ñ"
  				]
  			]
  		},
  		{
  			note: "...and then maps each letter into the one just freed up.",
  			pairs: [
  				[
  					"Q",
  					"F",
  					"ṝ"
  				],
  				[
  					"D",
  					"Q",
  					"ḍh"
  				],
  				[
  					"X",
  					"D",
  					"dh"
  				]
  			]
  		},
  		{
  			note: "A second chain, starting with z, which WX doesn't use...",
  			pairs: [
  				[
  					"R",
  					"z",
  					"ṣ"
  				]
  			]
  		},
  		{
  			note: "...and again mapping each letter into the one just freed up.",
  			pairs: [
  				[
  					"N",
  					"R",
  					"ṇ"
  				],
  				[
  					"f",
  					"N",
  					"ṅ"
  				],
  				[
  					"q",
  					"f",
  					"ṛ"
  				],
  				[
  					"d",
  					"q",
  					"ḍ"
  				],
  				[
  					"x",
  					"d",
  					"d"
  				],
  				[
  					"L",
  					"x",
  					"ḷ"
  				],
  				[
  					"lY",
  					"L",
  					"ḻ"
  				]
  			]
  		},
  		{
  			note: "t/w and T/W trade places through V, which neither scheme uses.",
  			pairs: [
  				[
  					"t",
  					"V",
  					"ṭ"
  				],
  				[
  					"w",
  					"t",
  					"t"
  				],
  				[
  					"V",
  					"w",
  					"ṭ"
  				],
  				[
  					"T",
  					"V",
  					"ṭh"
  				],
  				[
  					"W",
  					"T",
  					"th"
  				],
  				[
  					"V",
  					"W",
  					"ṭh"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mapping.",
  			pairs: [
  				[
  					"Z",
  					"'"
  				]
  			]
  		}
  	],
  	ITRANS_SLP: [
  		{
  			note: "Order matters here: each pair must run before a later one could re-map its output.",
  			pairs: [
  				[
  					"T",
  					"w"
  				],
  				[
  					"Th",
  					"W"
  				],
  				[
  					"D",
  					"q"
  				],
  				[
  					"Dh",
  					"Q"
  				],
  				[
  					"th",
  					"T"
  				],
  				[
  					"dh",
  					"D"
  				]
  			]
  		},
  		{
  			note: "~N (ṅ) and N (ṇ) are swapped through Z, which neither scheme uses.",
  			pairs: [
  				[
  					"~N",
  					"Z"
  				],
  				[
  					"N",
  					"R"
  				],
  				[
  					"Z",
  					"N"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mappings. Unchanged: a, i, u, e, o, k, g, j, t, d, p, b, m, n, y, r, l, v, s, h, H.",
  			pairs: [
  				[
  					"aa",
  					"A"
  				],
  				[
  					"ii",
  					"I"
  				],
  				[
  					"uu",
  					"U"
  				],
  				[
  					"E",
  					"e"
  				],
  				[
  					"ai",
  					"E"
  				],
  				[
  					"O",
  					"o"
  				],
  				[
  					"au",
  					"O"
  				],
  				[
  					"RRi",
  					"f"
  				],
  				[
  					"Ri",
  					"f"
  				],
  				[
  					"R^i",
  					"f"
  				],
  				[
  					"RRI",
  					"F"
  				],
  				[
  					"RI",
  					"F"
  				],
  				[
  					"R^I",
  					"F"
  				],
  				[
  					"LLi",
  					"x"
  				],
  				[
  					"Li",
  					"x"
  				],
  				[
  					"L^i",
  					"x"
  				],
  				[
  					"LLI",
  					"X"
  				],
  				[
  					"LI",
  					"X"
  				],
  				[
  					"L^I",
  					"X"
  				],
  				[
  					"kh",
  					"K"
  				],
  				[
  					"gh",
  					"G"
  				],
  				[
  					"ch",
  					"c"
  				],
  				[
  					"Ch",
  					"C"
  				],
  				[
  					"jh",
  					"J"
  				],
  				[
  					"~n",
  					"Y"
  				],
  				[
  					"ph",
  					"P"
  				],
  				[
  					"bh",
  					"B"
  				],
  				[
  					"sh",
  					"S"
  				],
  				[
  					"Sh",
  					"z"
  				],
  				[
  					".m",
  					"M"
  				],
  				[
  					".a",
  					"'"
  				]
  			]
  		}
  	],
  	SLP_SLP: [
  		{
  			note: "A curly apostrophe typed for the avagraha becomes a straight one.",
  			pairs: [
  				[
  					"’",
  					"'"
  				]
  			]
  		}
  	],
  	SLP_IAST: [
  		{
  			note: "One-to-one mappings.",
  			pairs: [
  				[
  					"~",
  					"m̐",
  					"anunāsika"
  				],
  				[
  					"A",
  					"ā"
  				],
  				[
  					"I",
  					"ī"
  				],
  				[
  					"U",
  					"ū"
  				],
  				[
  					"f",
  					"ṛ"
  				],
  				[
  					"F",
  					"ṝ"
  				],
  				[
  					"x",
  					"ḷ"
  				],
  				[
  					"X",
  					"ḹ"
  				],
  				[
  					"E",
  					"ai"
  				],
  				[
  					"O",
  					"au"
  				],
  				[
  					"M",
  					"ṃ"
  				],
  				[
  					"H",
  					"ḥ"
  				],
  				[
  					"K",
  					"kh"
  				],
  				[
  					"G",
  					"gh"
  				],
  				[
  					"N",
  					"ṅ"
  				],
  				[
  					"C",
  					"ch"
  				],
  				[
  					"J",
  					"jh"
  				],
  				[
  					"Y",
  					"ñ"
  				],
  				[
  					"w",
  					"ṭ"
  				],
  				[
  					"W",
  					"ṭh"
  				],
  				[
  					"q",
  					"ḍ"
  				],
  				[
  					"Q",
  					"ḍh"
  				],
  				[
  					"R",
  					"ṇ"
  				],
  				[
  					"T",
  					"th"
  				],
  				[
  					"D",
  					"dh"
  				],
  				[
  					"P",
  					"ph"
  				],
  				[
  					"B",
  					"bh"
  				],
  				[
  					"L",
  					"ḻ"
  				],
  				[
  					"S",
  					"ś"
  				],
  				[
  					"z",
  					"ṣ"
  				]
  			]
  		}
  	],
  	SLP_HK: [
  		{
  			note: "Order matters here: each pair must run before a later one could re-map its output.",
  			pairs: [
  				[
  					"G",
  					"gh"
  				],
  				[
  					"N",
  					"G"
  				],
  				[
  					"R",
  					"N"
  				],
  				[
  					"f",
  					"R"
  				],
  				[
  					"F",
  					"RR"
  				],
  				[
  					"x",
  					"lR"
  				],
  				[
  					"X",
  					"lRR"
  				],
  				[
  					"T",
  					"th"
  				],
  				[
  					"D",
  					"dh"
  				],
  				[
  					"w",
  					"T"
  				],
  				[
  					"W",
  					"Th"
  				],
  				[
  					"q",
  					"D"
  				],
  				[
  					"Q",
  					"Dh"
  				],
  				[
  					"J",
  					"jh"
  				],
  				[
  					"Y",
  					"J"
  				]
  			]
  		},
  		{
  			note: "A swap through Z, which neither scheme uses, so S and z can trade places.",
  			pairs: [
  				[
  					"S",
  					"Z"
  				],
  				[
  					"z",
  					"S"
  				],
  				[
  					"Z",
  					"z"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mappings.",
  			pairs: [
  				[
  					"E",
  					"ai"
  				],
  				[
  					"O",
  					"au"
  				],
  				[
  					"K",
  					"kh"
  				],
  				[
  					"C",
  					"ch"
  				],
  				[
  					"P",
  					"ph"
  				],
  				[
  					"B",
  					"bh"
  				]
  			]
  		}
  	],
  	SLP_DEV: [
  		{
  			note: "One-to-one mappings. Virāma insertion and vowel signs are handled in code, not here.",
  			pairs: [
  				[
  					"a",
  					"अ"
  				],
  				[
  					"A",
  					"आ"
  				],
  				[
  					"i",
  					"इ"
  				],
  				[
  					"I",
  					"ई"
  				],
  				[
  					"u",
  					"उ"
  				],
  				[
  					"U",
  					"ऊ"
  				],
  				[
  					"f",
  					"ऋ"
  				],
  				[
  					"F",
  					"ॠ"
  				],
  				[
  					"x",
  					"ऌ"
  				],
  				[
  					"X",
  					"ॡ"
  				],
  				[
  					"e",
  					"ए"
  				],
  				[
  					"ĕ",
  					"ए"
  				],
  				[
  					"E",
  					"ऐ"
  				],
  				[
  					"o",
  					"ओ"
  				],
  				[
  					"ŏ",
  					"ओ"
  				],
  				[
  					"O",
  					"औ"
  				],
  				[
  					"~",
  					"ँ",
  					"candrabindu"
  				],
  				[
  					"M",
  					"ं"
  				],
  				[
  					"H",
  					"ः"
  				],
  				[
  					"k",
  					"क"
  				],
  				[
  					"K",
  					"ख"
  				],
  				[
  					"g",
  					"ग"
  				],
  				[
  					"G",
  					"घ"
  				],
  				[
  					"N",
  					"ङ"
  				],
  				[
  					"c",
  					"च"
  				],
  				[
  					"C",
  					"छ"
  				],
  				[
  					"j",
  					"ज"
  				],
  				[
  					"J",
  					"झ"
  				],
  				[
  					"Y",
  					"ञ"
  				],
  				[
  					"w",
  					"ट"
  				],
  				[
  					"W",
  					"ठ"
  				],
  				[
  					"q",
  					"ड"
  				],
  				[
  					"Q",
  					"ढ"
  				],
  				[
  					"R",
  					"ण"
  				],
  				[
  					"t",
  					"त"
  				],
  				[
  					"T",
  					"थ"
  				],
  				[
  					"d",
  					"द"
  				],
  				[
  					"D",
  					"ध"
  				],
  				[
  					"n",
  					"न"
  				],
  				[
  					"p",
  					"प"
  				],
  				[
  					"P",
  					"फ"
  				],
  				[
  					"b",
  					"ब"
  				],
  				[
  					"B",
  					"भ"
  				],
  				[
  					"m",
  					"म"
  				],
  				[
  					"y",
  					"य"
  				],
  				[
  					"r",
  					"र"
  				],
  				[
  					"l",
  					"ल"
  				],
  				[
  					"L",
  					"ळ"
  				],
  				[
  					"v",
  					"व"
  				],
  				[
  					"S",
  					"श"
  				],
  				[
  					"z",
  					"ष"
  				],
  				[
  					"s",
  					"स"
  				],
  				[
  					"h",
  					"ह"
  				],
  				[
  					"'",
  					"ऽ"
  				],
  				[
  					"1",
  					"१"
  				],
  				[
  					"2",
  					"२"
  				],
  				[
  					"3",
  					"३"
  				],
  				[
  					"4",
  					"४"
  				],
  				[
  					"5",
  					"५"
  				],
  				[
  					"6",
  					"६"
  				],
  				[
  					"7",
  					"७"
  				],
  				[
  					"8",
  					"८"
  				],
  				[
  					"9",
  					"९"
  				],
  				[
  					"0",
  					"०"
  				]
  			]
  		}
  	],
  	SLP_BENGALI: [
  		{
  			note: "One-to-one mappings. Virāma insertion and vowel signs are handled in code, not here.",
  			pairs: [
  				[
  					"a",
  					"অ"
  				],
  				[
  					"A",
  					"আ"
  				],
  				[
  					"i",
  					"ই"
  				],
  				[
  					"I",
  					"ঈ"
  				],
  				[
  					"u",
  					"উ"
  				],
  				[
  					"U",
  					"ঊ"
  				],
  				[
  					"f",
  					"ঋ"
  				],
  				[
  					"F",
  					"ৠ"
  				],
  				[
  					"x",
  					"ঌ"
  				],
  				[
  					"X",
  					"ৡ"
  				],
  				[
  					"e",
  					"এ"
  				],
  				[
  					"ĕ",
  					"এ"
  				],
  				[
  					"E",
  					"ঐ"
  				],
  				[
  					"o",
  					"ও"
  				],
  				[
  					"ŏ",
  					"ও"
  				],
  				[
  					"O",
  					"ঔ"
  				],
  				[
  					"~",
  					"ঁ",
  					"candrabindu"
  				],
  				[
  					"M",
  					"ং"
  				],
  				[
  					"H",
  					"ঃ"
  				],
  				[
  					"k",
  					"ক"
  				],
  				[
  					"K",
  					"খ"
  				],
  				[
  					"g",
  					"গ"
  				],
  				[
  					"G",
  					"ঘ"
  				],
  				[
  					"N",
  					"ঙ"
  				],
  				[
  					"c",
  					"চ"
  				],
  				[
  					"C",
  					"ছ"
  				],
  				[
  					"j",
  					"জ"
  				],
  				[
  					"J",
  					"ঝ"
  				],
  				[
  					"Y",
  					"ঞ"
  				],
  				[
  					"w",
  					"ট"
  				],
  				[
  					"W",
  					"ঠ"
  				],
  				[
  					"q",
  					"ড"
  				],
  				[
  					"Q",
  					"ঢ"
  				],
  				[
  					"R",
  					"ণ"
  				],
  				[
  					"t",
  					"ত"
  				],
  				[
  					"T",
  					"থ"
  				],
  				[
  					"d",
  					"দ"
  				],
  				[
  					"D",
  					"ধ"
  				],
  				[
  					"n",
  					"ন"
  				],
  				[
  					"p",
  					"প"
  				],
  				[
  					"P",
  					"ফ"
  				],
  				[
  					"b",
  					"ব"
  				],
  				[
  					"B",
  					"ভ"
  				],
  				[
  					"m",
  					"ম"
  				],
  				[
  					"y",
  					"য"
  				],
  				[
  					"r",
  					"র"
  				],
  				[
  					"l",
  					"ল"
  				],
  				[
  					"L",
  					"ল়"
  				],
  				[
  					"v",
  					"ব"
  				],
  				[
  					"S",
  					"শ"
  				],
  				[
  					"z",
  					"ষ"
  				],
  				[
  					"s",
  					"স"
  				],
  				[
  					"h",
  					"হ"
  				],
  				[
  					"'",
  					"ঽ"
  				],
  				[
  					"1",
  					"১"
  				],
  				[
  					"2",
  					"২"
  				],
  				[
  					"3",
  					"৩"
  				],
  				[
  					"4",
  					"৪"
  				],
  				[
  					"5",
  					"৫"
  				],
  				[
  					"6",
  					"৬"
  				],
  				[
  					"7",
  					"৭"
  				],
  				[
  					"8",
  					"৮"
  				],
  				[
  					"9",
  					"৯"
  				],
  				[
  					"0",
  					"০"
  				]
  			]
  		}
  	],
  	SLP_GUJARATI: [
  		{
  			note: "One-to-one mappings. Virāma insertion and vowel signs are handled in code, not here.",
  			pairs: [
  				[
  					"a",
  					"અ"
  				],
  				[
  					"A",
  					"આ"
  				],
  				[
  					"i",
  					"ઇ"
  				],
  				[
  					"I",
  					"ઈ"
  				],
  				[
  					"u",
  					"ઉ"
  				],
  				[
  					"U",
  					"ઊ"
  				],
  				[
  					"f",
  					"ઋ"
  				],
  				[
  					"F",
  					"ૠ"
  				],
  				[
  					"x",
  					"ઌ"
  				],
  				[
  					"X",
  					"ૡ"
  				],
  				[
  					"e",
  					"એ"
  				],
  				[
  					"ĕ",
  					"એ"
  				],
  				[
  					"E",
  					"ઐ"
  				],
  				[
  					"o",
  					"ઓ"
  				],
  				[
  					"ŏ",
  					"ઓ"
  				],
  				[
  					"O",
  					"ઔ"
  				],
  				[
  					"~",
  					"ઁ",
  					"candrabindu"
  				],
  				[
  					"M",
  					"ં"
  				],
  				[
  					"H",
  					"ઃ"
  				],
  				[
  					"k",
  					"ક"
  				],
  				[
  					"K",
  					"ખ"
  				],
  				[
  					"g",
  					"ગ"
  				],
  				[
  					"G",
  					"ઘ"
  				],
  				[
  					"N",
  					"ઙ"
  				],
  				[
  					"c",
  					"ચ"
  				],
  				[
  					"C",
  					"છ"
  				],
  				[
  					"j",
  					"જ"
  				],
  				[
  					"J",
  					"ઝ"
  				],
  				[
  					"Y",
  					"ઞ"
  				],
  				[
  					"w",
  					"ટ"
  				],
  				[
  					"W",
  					"ઠ"
  				],
  				[
  					"q",
  					"ડ"
  				],
  				[
  					"Q",
  					"ઢ"
  				],
  				[
  					"R",
  					"ણ"
  				],
  				[
  					"t",
  					"ત"
  				],
  				[
  					"T",
  					"થ"
  				],
  				[
  					"d",
  					"દ"
  				],
  				[
  					"D",
  					"ધ"
  				],
  				[
  					"n",
  					"ન"
  				],
  				[
  					"p",
  					"પ"
  				],
  				[
  					"P",
  					"ફ"
  				],
  				[
  					"b",
  					"બ"
  				],
  				[
  					"B",
  					"ભ"
  				],
  				[
  					"m",
  					"મ"
  				],
  				[
  					"y",
  					"ય"
  				],
  				[
  					"r",
  					"ર"
  				],
  				[
  					"l",
  					"લ"
  				],
  				[
  					"L",
  					"ળ"
  				],
  				[
  					"v",
  					"વ"
  				],
  				[
  					"S",
  					"શ"
  				],
  				[
  					"z",
  					"ષ"
  				],
  				[
  					"s",
  					"સ"
  				],
  				[
  					"h",
  					"હ"
  				],
  				[
  					"'",
  					"ઽ"
  				],
  				[
  					"1",
  					"૧"
  				],
  				[
  					"2",
  					"૨"
  				],
  				[
  					"3",
  					"૩"
  				],
  				[
  					"4",
  					"૪"
  				],
  				[
  					"5",
  					"૫"
  				],
  				[
  					"6",
  					"૬"
  				],
  				[
  					"7",
  					"૭"
  				],
  				[
  					"8",
  					"૮"
  				],
  				[
  					"9",
  					"૯"
  				],
  				[
  					"0",
  					"૦"
  				]
  			]
  		}
  	],
  	SLP_VH: [
  		{
  			note: "One-to-one mappings.",
  			pairs: [
  				[
  					"A",
  					"aa"
  				],
  				[
  					"I",
  					"ii"
  				],
  				[
  					"U",
  					"uu"
  				],
  				[
  					"f",
  					".r"
  				],
  				[
  					"F",
  					".rr"
  				],
  				[
  					"x",
  					".l"
  				],
  				[
  					"X",
  					".ll"
  				],
  				[
  					"E",
  					"ai"
  				],
  				[
  					"O",
  					"au"
  				],
  				[
  					"M",
  					".m"
  				],
  				[
  					"H",
  					".h"
  				],
  				[
  					"K",
  					"kh"
  				],
  				[
  					"G",
  					"gh"
  				],
  				[
  					"N",
  					"\"n"
  				],
  				[
  					"C",
  					"ch"
  				],
  				[
  					"J",
  					"jh"
  				],
  				[
  					"Y",
  					"~n"
  				],
  				[
  					"w",
  					".t"
  				],
  				[
  					"W",
  					".th"
  				],
  				[
  					"q",
  					".d"
  				],
  				[
  					"Q",
  					".dh"
  				],
  				[
  					"R",
  					".n"
  				],
  				[
  					"T",
  					"th"
  				],
  				[
  					"D",
  					"dh"
  				],
  				[
  					"P",
  					"ph"
  				],
  				[
  					"B",
  					"bh"
  				],
  				[
  					"L",
  					".l"
  				],
  				[
  					"S",
  					"\"s"
  				],
  				[
  					"z",
  					".s"
  				],
  				[
  					"'",
  					".a"
  				]
  			]
  		}
  	],
  	SLP_WX: [
  		{
  			note: "The reverse of WX_SLP's chains. First ḻ is parked on a Devanagari ळ, freeing L...",
  			pairs: [
  				[
  					"L",
  					"ळ",
  					"ḻ"
  				],
  				[
  					"x",
  					"L",
  					"ḷ"
  				]
  			]
  		},
  		{
  			note: "...then each letter is mapped into the one just freed up.",
  			pairs: [
  				[
  					"d",
  					"x",
  					"d"
  				],
  				[
  					"q",
  					"d",
  					"ḍ"
  				],
  				[
  					"f",
  					"q",
  					"ṛ"
  				],
  				[
  					"N",
  					"f",
  					"ṅ"
  				],
  				[
  					"R",
  					"N",
  					"ṇ"
  				],
  				[
  					"z",
  					"R",
  					"ṣ"
  				]
  			]
  		},
  		{
  			note: "WX seems to have no ḹ, so it is written X here.",
  			pairs: [
  				[
  					"X",
  					"LL"
  				]
  			]
  		},
  		{
  			note: "A second chain, again mapping each letter into the one just freed up.",
  			pairs: [
  				[
  					"D",
  					"X",
  					"dh"
  				],
  				[
  					"Q",
  					"D",
  					"ḍh"
  				],
  				[
  					"F",
  					"Q",
  					"ṝ"
  				],
  				[
  					"Y",
  					"F",
  					"ñ"
  				]
  			]
  		},
  		{
  			note: "w/t and W/T trade places through V, which neither scheme uses.",
  			pairs: [
  				[
  					"w",
  					"V",
  					"ṭ"
  				],
  				[
  					"t",
  					"w",
  					"t"
  				],
  				[
  					"V",
  					"t",
  					"ṭ"
  				],
  				[
  					"W",
  					"V",
  					"ṭh"
  				],
  				[
  					"T",
  					"W",
  					"th"
  				],
  				[
  					"V",
  					"T",
  					"ṭh"
  				]
  			]
  		},
  		{
  			note: "The parked ḻ becomes WX lY.",
  			pairs: [
  				[
  					"ळ",
  					"lY",
  					"ḻ"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mapping.",
  			pairs: [
  				[
  					"'",
  					"Z"
  				]
  			]
  		}
  	],
  	SLP_ITRANS: [
  		{
  			note: "Order matters here: each pair must run before a later one could re-map its output.",
  			pairs: [
  				[
  					"N",
  					"~N",
  					"velar nasal"
  				],
  				[
  					"R",
  					"N",
  					"retroflex nasal"
  				],
  				[
  					"T",
  					"th"
  				],
  				[
  					"w",
  					"T"
  				],
  				[
  					"W",
  					"Th"
  				],
  				[
  					"D",
  					"dh"
  				],
  				[
  					"q",
  					"D"
  				]
  			]
  		},
  		{
  			note: "Simple one-to-one mappings.",
  			pairs: [
  				[
  					"A",
  					"aa"
  				],
  				[
  					"I",
  					"ii"
  				],
  				[
  					"U",
  					"uu"
  				],
  				[
  					"f",
  					"Ri"
  				],
  				[
  					"F",
  					"RI"
  				],
  				[
  					"x",
  					"Li"
  				],
  				[
  					"X",
  					"LI"
  				],
  				[
  					"E",
  					"ai"
  				],
  				[
  					"O",
  					"au"
  				],
  				[
  					"M",
  					".m"
  				],
  				[
  					"H",
  					"H"
  				],
  				[
  					"K",
  					"kh"
  				],
  				[
  					"G",
  					"gh"
  				],
  				[
  					"c",
  					"ch"
  				],
  				[
  					"C",
  					"Ch"
  				],
  				[
  					"J",
  					"jh"
  				],
  				[
  					"Y",
  					"~n"
  				],
  				[
  					"Q",
  					"Dh"
  				],
  				[
  					"P",
  					"ph"
  				],
  				[
  					"B",
  					"bh"
  				],
  				[
  					"S",
  					"sh"
  				],
  				[
  					"z",
  					"Sh"
  				],
  				[
  					"'",
  					".a"
  				]
  			]
  		}
  	],
  	SLP_IASTREDUCED: [
  		{
  			note: "One-to-one mappings: diacritics dropped.",
  			pairs: [
  				[
  					"A",
  					"a"
  				],
  				[
  					"I",
  					"i"
  				],
  				[
  					"U",
  					"u"
  				],
  				[
  					"f",
  					"r"
  				],
  				[
  					"F",
  					"r"
  				],
  				[
  					"x",
  					"l"
  				],
  				[
  					"X",
  					"l"
  				],
  				[
  					"E",
  					"ai"
  				],
  				[
  					"O",
  					"au"
  				],
  				[
  					"M",
  					"m"
  				],
  				[
  					"H",
  					"h"
  				],
  				[
  					"K",
  					"kh"
  				],
  				[
  					"G",
  					"gh"
  				],
  				[
  					"N",
  					"n"
  				],
  				[
  					"C",
  					"ch"
  				],
  				[
  					"J",
  					"jh"
  				],
  				[
  					"Y",
  					"n"
  				],
  				[
  					"w",
  					"t"
  				],
  				[
  					"W",
  					"th"
  				],
  				[
  					"q",
  					"d"
  				],
  				[
  					"Q",
  					"dh"
  				],
  				[
  					"R",
  					"n"
  				],
  				[
  					"T",
  					"th"
  				],
  				[
  					"D",
  					"dh"
  				],
  				[
  					"P",
  					"ph"
  				],
  				[
  					"B",
  					"bh"
  				],
  				[
  					"L",
  					"l"
  				],
  				[
  					"S",
  					"s"
  				],
  				[
  					"z",
  					"s"
  				]
  			]
  		}
  	]
  };
  var definitions$1 = {
  	schemes: schemes,
  	maps: maps
  };

  // Transliteration tables, loaded from the Python package's
  // src/skrutable/definitions/scheme_maps.json, which both libraries share.
  //
  // The JSON file documents the tables. Here each table is flattened to the list
  // of [from, to] pairs that the Transliterator applies in order; the notes and
  // comments in the file are dropped.

  const indic_schemes = definitions$1.schemes.indic;

  // e.g. by_name.IAST_SLP is [['ñ', 'ñ'], ['Ñ', 'ñ'], ...]
  const by_name = Object.fromEntries(
    Object.entries(definitions$1.maps).map(([name, steps]) => [
      name,
      steps.flatMap(step => step.pairs.map(pair => [pair[0], pair[1]])),
    ])
  );

  // Phoneme and character lists, loaded from the Python package's
  // src/skrutable/definitions/phonemes.json, which both libraries share.
  // Everything here that isn't read straight from it is computed from it or from
  // the transliteration tables.


  const SLP_short_vowels = definitions$2.SLP_short_vowels;
  const SLP_long_vowels = definitions$2.SLP_long_vowels;
  const SLP_vowels = [...SLP_short_vowels, ...SLP_long_vowels];
  const SLP_vowels_with_mAtrAs = SLP_vowels.slice(1); // every vowel but 'a' has a vowel sign

  const DEV_vowel_mAtrAs = definitions$2.vowel_mAtrAs.DEV;
  const BENGALI_vowel_mAtrAs = definitions$2.vowel_mAtrAs.BENGALI;
  const GUJARATI_vowel_mAtrAs = definitions$2.vowel_mAtrAs.GUJARATI;

  // e.g. vowel_mAtrA_lookup.DEV.o === 'ो'
  const vowel_mAtrA_lookup = Object.fromEntries(
    Object.entries(definitions$2.vowel_mAtrAs).map(([scheme, signs]) => [
      scheme,
      Object.fromEntries(SLP_vowels_with_mAtrAs.map((vowel, i) => [vowel, signs[i]])),
    ])
  );

  const vowels_that_preempt_virAma = [
    ...SLP_vowels, ...DEV_vowel_mAtrAs, ...BENGALI_vowel_mAtrAs, ...GUJARATI_vowel_mAtrAs,
  ];

  const SLP_unvoiced_consonants = definitions$2.SLP_unvoiced_consonants;
  const SLP_voiced_consonants = definitions$2.SLP_voiced_consonants;
  const SLP_consonants = [...SLP_unvoiced_consonants, ...SLP_voiced_consonants];
  const SLP_consonants_for_scansion = SLP_consonants;

  const DEV_consonants = definitions$2.indic_consonants.DEV;
  const BENGALI_consonants = definitions$2.indic_consonants.BENGALI;
  const GUJARATI_consonants = definitions$2.indic_consonants.GUJARATI;
  const SLP_and_indic_consonants = [
    ...SLP_consonants, ...DEV_consonants, ...BENGALI_consonants, ...GUJARATI_consonants,
  ];

  const virAmas = definitions$2.virAmas;

  // Character sets for cleaning text before scansion, e.g. character_set.HK.
  // Roman schemes (WX included) come from the JSON file; the Indic scripts are built
  // from the letters their transliteration tables read (plus the virāma, minus numerals).
  const character_set = Object.fromEntries(
    Object.entries(definitions$2.character_sets).map(([scheme, chars]) => [scheme, [...chars]])
  );
  for (const scheme of ['DEV', 'BENGALI', 'GUJARATI']) {
    const nums = definitions$2.indic_numerals[scheme];
    character_set[scheme] = [
      virAmas[scheme],
      ...by_name[scheme + '_SLP'].map(pair => pair[0]).filter(c => !nums.includes(c)),
    ];
  }
  for (const chars of Object.values(character_set)) {
    chars.push(' ', '\t', '\n');
  }

  character_set.SLP;
  character_set.IAST;
  character_set.HK;
  character_set.VH;
  character_set.ITRANS;
  character_set.WX;
  character_set.DEV;
  character_set.BENGALI;
  character_set.GUJARATI;

  var feature_index = [
  	"ā",
  	"ī",
  	"ū",
  	"ṛ",
  	"ṝ",
  	"ṭ",
  	"ḍ",
  	"ṇ",
  	"ś",
  	"ṣ",
  	"ṃ",
  	"ḥ",
  	"ñ",
  	"ṅ",
  	"ḷ",
  	"ḹ",
  	"f",
  	"q",
  	"w",
  	"x",
  	"z",
  	"A",
  	"B",
  	"C",
  	"D",
  	"E",
  	"F",
  	"G",
  	"H",
  	"I",
  	"J",
  	"K",
  	"L",
  	"M",
  	"N",
  	"O",
  	"P",
  	"Q",
  	"R",
  	"S",
  	"T",
  	"U",
  	"V",
  	"W",
  	"X",
  	"Y",
  	"Z",
  	"~",
  	"अ",
  	"आ",
  	"इ",
  	"ई",
  	"उ",
  	"ऊ",
  	"क",
  	"ख",
  	"ग",
  	"घ",
  	"च",
  	"छ",
  	"ज",
  	"झ",
  	"ट",
  	"ठ",
  	"ड",
  	"ढ",
  	"त",
  	"थ",
  	"द",
  	"ध",
  	"न",
  	"प",
  	"फ",
  	"ब",
  	"भ",
  	"म",
  	"य",
  	"र",
  	"ल",
  	"व",
  	"श",
  	"ष",
  	"स",
  	"ह",
  	"ा",
  	"ि",
  	"ी",
  	"ु",
  	"ू",
  	"े",
  	"ै",
  	"ो",
  	"ौ",
  	"ं",
  	"ः",
  	"ऽ",
  	"অ",
  	"আ",
  	"ই",
  	"ঈ",
  	"উ",
  	"ঊ",
  	"ক",
  	"খ",
  	"গ",
  	"ঘ",
  	"চ",
  	"ছ",
  	"জ",
  	"ঝ",
  	"ট",
  	"ঠ",
  	"ড",
  	"ঢ",
  	"ত",
  	"থ",
  	"দ",
  	"ধ",
  	"ন",
  	"প",
  	"ফ",
  	"ব",
  	"ভ",
  	"ম",
  	"য",
  	"র",
  	"ল",
  	"শ",
  	"ষ",
  	"স",
  	"হ",
  	"া",
  	"ি",
  	"ী",
  	"ু",
  	"ূ",
  	"ে",
  	"ৈ",
  	"ো",
  	"ৌ",
  	"ং",
  	"ঃ",
  	"ঽ",
  	"અ",
  	"આ",
  	"ઇ",
  	"ઈ",
  	"ઉ",
  	"ઊ",
  	"ક",
  	"ખ",
  	"ગ",
  	"ઘ",
  	"ચ",
  	"છ",
  	"જ",
  	"ઝ",
  	"ટ",
  	"ઠ",
  	"ડ",
  	"ઢ",
  	"ત",
  	"થ",
  	"દ",
  	"ધ",
  	"ન",
  	"પ",
  	"ફ",
  	"બ",
  	"ભ",
  	"મ",
  	"ય",
  	"ર",
  	"લ",
  	"વ",
  	"શ",
  	"ષ",
  	"સ",
  	"હ",
  	"ા",
  	"િ",
  	"ી",
  	"ુ",
  	"ૂ",
  	"ે",
  	"ૈ",
  	"ો",
  	"ૌ",
  	"ં",
  	"ઃ",
  	"ઽ",
  	".t",
  	".T",
  	".d",
  	".D",
  	".n",
  	".r",
  	".R",
  	".l",
  	".L",
  	".m",
  	".h",
  	".s",
  	".a",
  	"\"s",
  	"\"n",
  	"aa",
  	"ii",
  	"uu",
  	"Sh",
  	"sh",
  	"Ch",
  	"Ri",
  	"RI",
  	"Li",
  	"LI",
  	"~n",
  	"~N",
  	"ee",
  	"oo",
  	"lR",
  	"RR",
  	"ST",
  	"kS",
  	"kh",
  	"gh",
  	"ch",
  	"jh",
  	"th",
  	"dh",
  	"ph",
  	"bh",
  	"Th",
  	"Dh",
  	"ai",
  	"au",
  	"kz",
  	"ft",
  	"Ra",
  	"aR",
  	"za",
  	" w",
  	" x",
  	"ax",
  	"xA",
  	"uw",
  	"nw",
  	"Xa",
  	"Na",
  	"kR",
  	"Rt",
  	"RS",
  	"Ba",
  	" B",
  	"S ",
  	"xa",
  	" z",
  	"az",
  	"iz",
  	"zw"
  ];
  var vectors = {
  	IAST: [
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0.0001632701527318065,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.0012058250626101475,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.000008289399515899069,
  		0,
  		0,
  		0,
  		0.0000015092608244186328,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		0.09268488925642,
  		1,
  		0.8535328924469195,
  		0.9797298075483433,
  		1,
  		1,
  		0,
  		0,
  		0.9999822196934676,
  		0.9999147920927062,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0
  	],
  	SLP: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0.20304869903373754,
  		0.03872525037412225,
  		0.00046707385926192065,
  		0.8628804406137119,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.03824515849832306,
  		1,
  		1,
  		1,
  		0.005301309098777453,
  		1,
  		0,
  		1,
  		0.08725570254232674,
  		1,
  		1,
  		1,
  		0.6949144112405189,
  		1,
  		1,
  		1,
  		0,
  		0.17160101133675884,
  		0,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.000008289399515899069,
  		0,
  		0,
  		0,
  		0.0000015092608244186328,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.10983628456503347,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.22913719943422914,
  		0,
  		0.0020914569301666076,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		0.8913810402304431,
  		1,
  		0.7151255641708135,
  		0.000021517870591526262,
  		0.000023868057378809938,
  		0.0003072474245436472,
  		0.0007221954742416948,
  		0.01276595744680851,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		1,
  		0.0005671857275446014,
  		0.01899056462483151,
  		0.07918787435673913,
  		1,
  		1
  	],
  	HK: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		0,
  		0,
  		0.1815039909718222,
  		0,
  		0,
  		0.7433447732121324,
  		1,
  		1,
  		1,
  		0,
  		0,
  		1,
  		0.9127442974576733,
  		0,
  		0,
  		0,
  		0.5709619927881626,
  		0.8628804406137119,
  		0.5227958567816654,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.000008289399515899069,
  		0,
  		0,
  		0,
  		0.0000015092608244186328,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.00007421370578718477,
  		0.0013404825737265416,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.09268488925642,
  		1,
  		0.8535328924469195,
  		0.9797298075483433,
  		1,
  		1,
  		1,
  		1,
  		0.9999822196934676,
  		0.9999147920927062,
  		0.0020914569301666076,
  		0,
  		0.0007767744441207885,
  		0.0003014902231027651,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.6387378498100057,
  		0.5559376107763204,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		0.8036068447027351,
  		0
  	],
  	ITRANS: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0.1815039909718222,
  		0,
  		0,
  		0,
  		1,
  		0.00924581845763532,
  		0,
  		0,
  		1,
  		0,
  		1,
  		0,
  		0,
  		0,
  		0.5643469971401335,
  		0.8628804406137119,
  		0.5227958567816654,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0,
  		0.000008289399515899069,
  		1,
  		0,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.3159070598748883,
  		1,
  		0,
  		1,
  		1,
  		0,
  		0,
  		0.021505376344086023,
  		0,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.8535328924469195,
  		0.9797298075483433,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0.0003014902231027651,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0.5559376107763204,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0
  	],
  	VH: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.6975849056603773,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0,
  		1,
  		0,
  		1,
  		1,
  		0,
  		1,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.9998953906505393,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		0.09268488925642,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0
  	],
  	WX: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.11894972763569976,
  		1,
  		1,
  		1,
  		0,
  		1,
  		1,
  		1,
  		0.020689574100414967,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.005301309098777453,
  		1,
  		1,
  		1,
  		0.9127442974576733,
  		1,
  		1,
  		0.4017045454545455,
  		1,
  		1,
  		0.17160101133675884,
  		1,
  		0,
  		1,
  		1,
  		0,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.000008289399515899069,
  		0,
  		0,
  		0,
  		0.0000015092608244186328,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.1362712065664287,
  		0.8614834673815907,
  		0.054945054945054944,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0.0020914569301666076,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		0.12128520975105521,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0.5781915898641699,
  		1,
  		0.6571015375247374,
  		0,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0
  	],
  	DEV: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0
  	],
  	BENGALI: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0
  	],
  	GUJARATI: [
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		1,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0,
  		0
  	]
  };
  var schemeVectorsData = {
  	feature_index: feature_index,
  	vectors: vectors
  };

  var AB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AC = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AD = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AG = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AH = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AJ = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AN = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var AR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AS = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AT = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var AW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var AY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ab = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ac = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ad = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Af = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ag = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ah = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Aj = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ak = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Al = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Am = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var An = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ap = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Aq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ar = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var As = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var At = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Av = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Aw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ax = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ay = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Az = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var BA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var BE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var BI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var BO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var BU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ba = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Be = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Bf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Bi = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Bo = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Bq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Br = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Bu = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Bv = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var By = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var CA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var CE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var CI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var CO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var CU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ca = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ce = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ch = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var Ci = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cl = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cm = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Co = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Cr = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cu = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cv = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Cy = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var DA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var DD = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var DE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var DF = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var DI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var DO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var DU = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Da = [
  	"IAST"
  ];
  var Db = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Dd = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var De = [
  	"IAST"
  ];
  var Df = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Dg = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Dh = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Di = [
  	"IAST",
  	"WX"
  ];
  var Dj = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Dm = [
  	"IAST",
  	"WX"
  ];
  var Dn = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var Do = [
  	"IAST"
  ];
  var Dr = [
  	"IAST"
  ];
  var Du = [
  	"IAST"
  ];
  var Dv = [
  	"IAST"
  ];
  var Dy = [
  	"IAST"
  ];
  var EB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ED = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var EG = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EH = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EM = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EN = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ER = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ES = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ET = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var EX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Eb = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ec = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ed = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ef = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Eg = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Eh = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ej = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ek = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var El = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Em = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var En = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ep = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Eq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Er = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Es = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Et = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ev = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ew = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ex = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ey = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ez = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var FA = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var FB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var FC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var FE = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var FH = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var FI = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var FM = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var FO = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var FR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var FS = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var FY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Fa = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Fc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Fe = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Fi = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Fj = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Fn = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Fo = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Fr = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Fs = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Fu = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var GA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var GE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var GI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var GO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var GU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ga = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ge = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Gg = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Gi = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gk = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Gm = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Gn = [
  	"IAST",
  	"ITRANS"
  ];
  var Go = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gp = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Gr = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gt = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Gu = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gv = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Gy = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var HK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var HP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var HR = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var HS = [
  	"IAST",
  	"VH"
  ];
  var Hk = [
  	"IAST",
  	"VH"
  ];
  var Hp = [
  	"IAST",
  	"VH"
  ];
  var Hs = [
  	"IAST",
  	"VH"
  ];
  var Hz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var IB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ID = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var IF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var IG = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var IH = [
  	"IAST",
  	"VH"
  ];
  var IJ = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var IK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var IM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var IN = [
  	"IAST",
  	"VH"
  ];
  var IP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var IQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var IR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var IS = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var IT = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var IW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var IX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var IY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ib = [
  	"IAST",
  	"VH"
  ];
  var Ic = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Id = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var If = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ig = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ih = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ij = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ik = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Il = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Im = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var In = [
  	"IAST",
  	"VH"
  ];
  var Ip = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Iq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ir = [
  	"IAST",
  	"VH"
  ];
  var Is = [
  	"IAST",
  	"VH"
  ];
  var It = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Iv = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Iw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ix = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Iy = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Iz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var JA = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var JI = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ja = [
  	"IAST",
  	"ITRANS"
  ];
  var Jc = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Je = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ji = [
  	"IAST",
  	"ITRANS"
  ];
  var Jj = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Jo = [
  	"IAST",
  	"ITRANS"
  ];
  var Ju = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var KA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var KE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var KI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var KO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ka = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ke = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ki = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Kn = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ko = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ku = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Ky = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var LA = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var LE = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var LI = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var La = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Le = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Li = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var Lo = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Lp = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Lu = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ly = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MC = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MD = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var MG = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MR = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var MS = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var MX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Mb = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mc = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Md = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mg = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mh = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mj = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mk = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ml = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mm = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mn = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mp = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Mr = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ms = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mt = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Mv = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Mx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var My = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Mz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var NA = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var ND = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var NE = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var NG = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var NI = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var NK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var NN = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var NO = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var NT = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var NU = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var Na = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var Nd = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ne = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var Ng = [
  	"IAST",
  	"HK",
  	"VH",
  	"WX"
  ];
  var Ni = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var Nk = [
  	"IAST",
  	"HK",
  	"VH",
  	"WX"
  ];
  var Nm = [
  	"IAST",
  	"VH"
  ];
  var Nn = [
  	"IAST",
  	"HK",
  	"VH",
  	"WX"
  ];
  var No = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var Nt = [
  	"IAST",
  	"HK",
  	"VH"
  ];
  var Nu = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var Nv = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var Ny = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var OB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OD = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OG = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OH = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OM = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ON = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var OR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OS = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var OY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ob = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Oc = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Od = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Og = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Oh = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Oj = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ok = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ol = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Om = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var On = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Op = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Oq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Or = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Os = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ot = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ov = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ow = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ox = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Oy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Oz = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var PA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var PE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var PI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var PU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Pa = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Pe = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Pi = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Po = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Pu = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var Py = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var QA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var QB = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var QE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var QF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var QH = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var QI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var QM = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var QN = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var QO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var QS = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Qa = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Qe = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Qn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Qo = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Qr = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Qs = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Qu = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Qv = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Qy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var RD = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var RG = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RH = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RI = [
  	"IAST",
  	"VH"
  ];
  var RJ = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RM = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RN = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var RO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var RP = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var RQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RR = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RS = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var RT = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var RU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var RW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ra = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rb = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rc = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rd = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Re = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rg = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rh = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ri = [
  	"IAST",
  	"VH"
  ];
  var Rj = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rk = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var Rl = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rm = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rn = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ro = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rp = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var Rq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rr = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rs = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Rt = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var Ru = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rv = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ry = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Rz = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var SA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var SC = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var SE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var SI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var SN = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var SO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ST = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var SU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sa = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sc = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Se = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Sh = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var Si = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sk = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sl = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Sm = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sn = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var So = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sp = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Sq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Sr = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Su = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sv = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Sy = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var TA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var TC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var TE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var TI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var TO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var TR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var TS = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var TT = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var TU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ta = [
  	"IAST"
  ];
  var Tc = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Te = [
  	"IAST"
  ];
  var Th = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Ti = [
  	"IAST"
  ];
  var Tk = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Tn = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var To = [
  	"IAST"
  ];
  var Tp = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Tr = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Ts = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Tt = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var Tu = [
  	"IAST"
  ];
  var Tv = [
  	"IAST"
  ];
  var Ty = [
  	"IAST"
  ];
  var Tz = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var UB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var UD = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var UF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var UH = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var UJ = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var UK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var UM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var UN = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH"
  ];
  var UP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var UQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var UR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var US = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var UT = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var UW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var UX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var UY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ub = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uc = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ud = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ug = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uh = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uj = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uk = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ul = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Um = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Un = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Up = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ur = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Us = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Ut = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uv = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Ux = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Uy = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var Uz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var WA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var WE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var WI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var WO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var WU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wa = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var We = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wi = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wo = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wu = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wv = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Wy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var XA = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var XE = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var XI = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var XO = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var XQ = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var XU = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xa = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xe = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xi = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xm = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xo = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xr = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xu = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xv = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Xy = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var YA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var YC = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var YE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var YI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var YO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ya = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Yc = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Ye = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Yi = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Yj = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Yo = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var Yu = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ZB = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZG = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZK = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZM = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZN = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZP = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZR = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZS = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ZZ = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zb = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zf = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zg = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zh = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zj = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zk = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zl = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zm = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zp = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zr = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zs = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zv = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var Zy = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var aA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var aB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var aC = [
  	"IAST",
  	"HK"
  ];
  var aD = [
  	"IAST",
  	"WX"
  ];
  var aF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var aG = [
  	"IAST",
  	"ITRANS"
  ];
  var aH = [
  	"IAST",
  	"VH"
  ];
  var aI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var aJ = [
  	"IAST",
  	"ITRANS"
  ];
  var aK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var aL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var aM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var aN = [
  	"IAST",
  	"VH"
  ];
  var aP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var aR = [
  	"IAST",
  	"VH"
  ];
  var aS = [
  	"IAST",
  	"VH"
  ];
  var aT = [
  	"IAST"
  ];
  var aU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var aW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var aX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var aY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var af = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ai = [
  	"SLP",
  	"WX"
  ];
  var aq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var au = [
  	"SLP",
  	"WX"
  ];
  var aw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ax = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var az = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var bA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var bB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var bD = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var bE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var bI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var bO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var bR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var bU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var bX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var bd = [
  	"WX"
  ];
  var bf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var bh = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var bq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var bx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var cA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var cC = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var cE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var cF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var cI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var cJ = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var cO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var cR = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var cU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var cY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ca = [
  	"ITRANS"
  ];
  var cc = [
  	"ITRANS"
  ];
  var cd = [
  	"ITRANS",
  	"WX"
  ];
  var ce = [
  	"ITRANS"
  ];
  var cf = [
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ch = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var ci = [
  	"ITRANS"
  ];
  var cm = [
  	"ITRANS"
  ];
  var co = [
  	"ITRANS"
  ];
  var cq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var cu = [
  	"ITRANS"
  ];
  var cx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var cy = [
  	"ITRANS"
  ];
  var dA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var dB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var dD = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var dE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var dG = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var dI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var dO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var dR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var dU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var db = [
  	"WX"
  ];
  var df = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var dh = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var dj = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS"
  ];
  var dn = [
  	"WX"
  ];
  var eB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var eD = [
  	"IAST"
  ];
  var eG = [
  	"IAST",
  	"ITRANS"
  ];
  var eH = [
  	"IAST",
  	"VH"
  ];
  var eK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var eL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var eM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var eN = [
  	"IAST",
  	"VH"
  ];
  var eP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var eQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var eR = [
  	"IAST",
  	"VH"
  ];
  var eS = [
  	"IAST",
  	"VH"
  ];
  var eT = [
  	"IAST"
  ];
  var eW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var eX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ef = [
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var eq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ew = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ex = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ez = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fD = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fG = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fK = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fM = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fN = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fS = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fT = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fb = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fc = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fd = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fg = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fh = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fj = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fk = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fl = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fm = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fn = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fp = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fr = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fs = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ft = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fv = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var fy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var fz = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var gA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var gB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var gD = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var gE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var gG = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var gI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var gN = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var gO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var gR = [
  	"IAST",
  	"VH",
  	"WX"
  ];
  var gU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var gX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var gd = [
  	"WX"
  ];
  var gf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var gh = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var gq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var gx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var hA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var hC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var hE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var hI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var hK = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var hN = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var hO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var hP = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var hR = [
  	"IAST",
  	"VH",
  	"WX"
  ];
  var hT = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var hU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var hc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var hd = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var hf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var hk = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var hp = [
  	"SLP",
  	"WX"
  ];
  var hq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var hs = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var iB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var iD = [
  	"IAST",
  	"WX"
  ];
  var iF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var iG = [
  	"IAST",
  	"ITRANS"
  ];
  var iH = [
  	"IAST",
  	"VH"
  ];
  var iJ = [
  	"IAST",
  	"ITRANS"
  ];
  var iK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var iL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var iM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var iN = [
  	"IAST",
  	"VH"
  ];
  var iP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var iR = [
  	"IAST",
  	"VH"
  ];
  var iS = [
  	"IAST",
  	"VH"
  ];
  var iT = [
  	"IAST"
  ];
  var iW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var iX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var iY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ie = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var ii = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var io = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var iq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var iu = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var iw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ix = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var iz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var jA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var jE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var jF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var jI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var jJ = [
  	"IAST",
  	"ITRANS"
  ];
  var jO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var jR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var jU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var jY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var jf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var jh = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var jq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var kA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var kC = [
  	"IAST",
  	"HK"
  ];
  var kE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var kI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var kL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var kO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var kP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var kR = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var kS = [
  	"IAST",
  	"VH"
  ];
  var kT = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var kU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var kW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var kf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var kh = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var kq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var kt = [
  	"WX"
  ];
  var kw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var kx = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var kz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var lA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var lB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var lE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var lI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var lO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var lP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var lR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var lU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var lf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var lq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var mA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var mB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var mC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mD = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var mG = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var mI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var mK = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var mN = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var mO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var mP = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var mR = [
  	"IAST",
  	"VH",
  	"WX"
  ];
  var mS = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var mU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var mc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var md = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var mg = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mh = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mj = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mk = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ms = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var mt = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var nA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var nB = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var nD = [
  	"IAST",
  	"WX"
  ];
  var nE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nF = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var nG = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var nK = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nQ = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nR = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var nS = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var nT = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var nW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var nf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ng = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nj = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var nk = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nr = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var ns = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var nt = [
  	"WX"
  ];
  var nw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var nz = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var oB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var oD = [
  	"IAST"
  ];
  var oF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var oG = [
  	"IAST",
  	"ITRANS"
  ];
  var oH = [
  	"IAST",
  	"VH"
  ];
  var oJ = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var oK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var oL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var oM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var oN = [
  	"IAST",
  	"VH"
  ];
  var oP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var oQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var oR = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var oS = [
  	"IAST",
  	"VH"
  ];
  var oT = [
  	"IAST",
  	"WX"
  ];
  var oW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var oX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var oY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var of = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var oq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ow = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ox = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var oz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var pA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var pE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var pI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var pO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var pR = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var pS = [
  	"IAST",
  	"VH"
  ];
  var pU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var pf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ph = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var pq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var pt = [
  	"WX"
  ];
  var pw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var pz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qB = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qD = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qG = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qM = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qN = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qQ = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qR = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qS = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qa = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qb = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qd = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qe = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qf = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qg = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qh = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qi = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qj = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qk = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ql = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qm = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qo = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qp = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qr = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qs = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qt = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qu = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var qv = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var qy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var rB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var rC = [
  	"IAST",
  	"HK"
  ];
  var rD = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var rE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rG = [
  	"IAST",
  	"ITRANS"
  ];
  var rI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var rJ = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var rK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var rN = [
  	"IAST",
  	"VH"
  ];
  var rO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rR = [
  	"IAST",
  	"VH"
  ];
  var rS = [
  	"IAST",
  	"VH"
  ];
  var rT = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var rU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var rW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rd = [
  	"WX"
  ];
  var rf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rr = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var rs = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var rt = [
  	"WX"
  ];
  var rw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var rz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var sA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var sC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var sE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var sF = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var sI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var sK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var sO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var sP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var sQ = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var sR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var sT = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var sU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var sW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var sc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var sf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var sh = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ];
  var sl = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var sq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var st = [
  	"WX"
  ];
  var sw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var tA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var tC = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS"
  ];
  var tE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var tF = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var tI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var tK = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var tO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var tP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var tQ = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var tR = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var tS = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var tT = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"WX"
  ];
  var tU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var tc = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS"
  ];
  var tf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var th = [
  	"SLP",
  	"VH",
  	"WX"
  ];
  var tm = [
  	"WX"
  ];
  var tn = [
  	"WX"
  ];
  var tq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var tw = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var uB = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var uD = [
  	"IAST",
  	"WX"
  ];
  var uF = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uG = [
  	"IAST",
  	"ITRANS"
  ];
  var uH = [
  	"IAST",
  	"VH"
  ];
  var uJ = [
  	"IAST",
  	"ITRANS"
  ];
  var uK = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var uL = [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ];
  var uM = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var uN = [
  	"IAST",
  	"VH"
  ];
  var uP = [
  	"IAST",
  	"HK",
  	"ITRANS"
  ];
  var uR = [
  	"IAST",
  	"VH"
  ];
  var uS = [
  	"IAST",
  	"VH"
  ];
  var uT = [
  	"IAST"
  ];
  var uW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uY = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ua = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var uf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uq = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uu = [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ];
  var uw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ux = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var uz = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var vA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var vE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var vI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var vN = [
  	"IAST",
  	"SLP",
  	"VH"
  ];
  var vO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var vR = [
  	"IAST",
  	"VH",
  	"WX"
  ];
  var vU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var vf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var vq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wC = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var wE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wF = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var wI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wK = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wP = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wQ = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wS = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var wU = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wW = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wa = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wc = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var we = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var wi = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wk = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wm = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wo = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wp = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wr = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ws = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wt = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var wu = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wv = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var ww = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var wz = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var xA = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xB = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xG = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xI = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xO = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xU = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xX = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xa = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xb = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xe = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xg = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xi = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xm = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xn = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xo = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xp = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var xq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xr = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xu = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xv = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xx = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var xy = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var yA = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var yE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var yI = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var yO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var yR = [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ];
  var yU = [
  	"IAST",
  	"ITRANS",
  	"VH"
  ];
  var yf = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var yq = [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ];
  var zA = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zE = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zI = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zO = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zP = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zR = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zU = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zW = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var za = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zc = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var ze = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zi = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zk = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zl = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zm = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zn = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zo = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zp = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zr = [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zu = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zv = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zw = [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var zy = [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ];
  var impossibleBigramsData = {
  	" \"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	" '": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	" A": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	" B": [
  	"IAST",
  	"HK",
  	"ITRANS"
  ],
  	" C": [
  	"IAST",
  	"HK"
  ],
  	" D": [
  	"IAST",
  	"WX"
  ],
  	" E": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" G": [
  	"IAST",
  	"HK",
  	"ITRANS"
  ],
  	" I": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	" J": [
  	"IAST",
  	"HK",
  	"ITRANS"
  ],
  	" K": [
  	"IAST",
  	"HK",
  	"ITRANS"
  ],
  	" L": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH"
  ],
  	" N": [
  	"IAST",
  	"SLP",
  	"VH"
  ],
  	" O": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" P": [
  	"IAST",
  	"HK",
  	"ITRANS"
  ],
  	" R": [
  	"IAST",
  	"VH"
  ],
  	" S": [
  	"IAST",
  	"VH"
  ],
  	" T": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	" U": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	" X": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" Z": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" f": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	" q": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" w": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" x": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	" z": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"\"n": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"\"s": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"''": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'B": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'D": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'G": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'J": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'K": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'M": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'N": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'P": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'R": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'S": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'T": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'Y": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'b": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'c": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'d": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'g": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'h": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'j": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'k": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'l": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'m": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'n": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'p": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'r": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'s": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'t": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'v": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'y": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"'z": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"('": [
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"(.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"(G": [
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"(R": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	"(Z": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"(f": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"(q": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	")d": [
  	"WX"
  ],
  	")t": [
  	"WX"
  ],
  	")w": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	")x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	".D": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".T": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".a": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	".d": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".h": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".l": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".m": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	".n": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".r": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	".t": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"0d": [
  	"WX"
  ],
  	"0x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"1d": [
  	"WX"
  ],
  	"1x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"2d": [
  	"WX"
  ],
  	"2x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"4R": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	"4d": [
  	"WX"
  ],
  	"4f": [
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"4q": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"4x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"6d": [
  	"WX"
  ],
  	"6x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"7.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"7R": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	"7f": [
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"7q": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"8d": [
  	"WX"
  ],
  	"8x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"9d": [
  	"WX"
  ],
  	"9x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	";.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	";R": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	";S": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	";t": [
  	"WX"
  ],
  	";w": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	";z": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"?d": [
  	"WX"
  ],
  	"?x": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"A ": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"A(": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"A)": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"A.": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"A;": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	AB: AB,
  	AC: AC,
  	AD: AD,
  	AF: AF,
  	AG: AG,
  	AH: AH,
  	AJ: AJ,
  	AK: AK,
  	AL: AL,
  	AM: AM,
  	AN: AN,
  	AP: AP,
  	AQ: AQ,
  	AR: AR,
  	AS: AS,
  	AT: AT,
  	AW: AW,
  	AX: AX,
  	AY: AY,
  	Ab: Ab,
  	Ac: Ac,
  	Ad: Ad,
  	Af: Af,
  	Ag: Ag,
  	Ah: Ah,
  	Aj: Aj,
  	Ak: Ak,
  	Al: Al,
  	Am: Am,
  	An: An,
  	Ap: Ap,
  	Aq: Aq,
  	Ar: Ar,
  	As: As,
  	At: At,
  	Av: Av,
  	Aw: Aw,
  	Ax: Ax,
  	Ay: Ay,
  	Az: Az,
  	"B.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	BA: BA,
  	BE: BE,
  	BI: BI,
  	BO: BO,
  	BU: BU,
  	Ba: Ba,
  	Be: Be,
  	Bf: Bf,
  	Bi: Bi,
  	Bo: Bo,
  	Bq: Bq,
  	Br: Br,
  	Bu: Bu,
  	Bv: Bv,
  	By: By,
  	"C.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	CA: CA,
  	CE: CE,
  	CI: CI,
  	CO: CO,
  	CU: CU,
  	Ca: Ca,
  	Ce: Ce,
  	Cf: Cf,
  	Ch: Ch,
  	Ci: Ci,
  	Cl: Cl,
  	Cm: Cm,
  	Co: Co,
  	Cq: Cq,
  	Cr: Cr,
  	Cu: Cu,
  	Cv: Cv,
  	Cy: Cy,
  	"D ": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	"D.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	DA: DA,
  	DD: DD,
  	DE: DE,
  	DF: DF,
  	DI: DI,
  	DO: DO,
  	DU: DU,
  	Da: Da,
  	Db: Db,
  	Dd: Dd,
  	De: De,
  	Df: Df,
  	Dg: Dg,
  	Dh: Dh,
  	Di: Di,
  	Dj: Dj,
  	Dm: Dm,
  	Dn: Dn,
  	Do: Do,
  	Dr: Dr,
  	Du: Du,
  	Dv: Dv,
  	Dy: Dy,
  	"E ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"E;": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	EB: EB,
  	ED: ED,
  	EG: EG,
  	EH: EH,
  	EK: EK,
  	EM: EM,
  	EN: EN,
  	EP: EP,
  	ER: ER,
  	ES: ES,
  	ET: ET,
  	EW: EW,
  	EX: EX,
  	Eb: Eb,
  	Ec: Ec,
  	Ed: Ed,
  	Ef: Ef,
  	Eg: Eg,
  	Eh: Eh,
  	Ej: Ej,
  	Ek: Ek,
  	El: El,
  	Em: Em,
  	En: En,
  	Ep: Ep,
  	Eq: Eq,
  	Er: Er,
  	Es: Es,
  	Et: Et,
  	Ev: Ev,
  	Ew: Ew,
  	Ex: Ex,
  	Ey: Ey,
  	Ez: Ez,
  	"F ": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"F;": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	FA: FA,
  	FB: FB,
  	FC: FC,
  	FE: FE,
  	FH: FH,
  	FI: FI,
  	FM: FM,
  	FO: FO,
  	FR: FR,
  	FS: FS,
  	FY: FY,
  	Fa: Fa,
  	Fc: Fc,
  	Fe: Fe,
  	Fi: Fi,
  	Fj: Fj,
  	Fn: Fn,
  	Fo: Fo,
  	Fr: Fr,
  	Fs: Fs,
  	Fu: Fu,
  	"G ": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"G.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"G;": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	GA: GA,
  	GE: GE,
  	GI: GI,
  	GO: GO,
  	GU: GU,
  	Ga: Ga,
  	Ge: Ge,
  	Gf: Gf,
  	Gg: Gg,
  	Gi: Gi,
  	Gk: Gk,
  	Gm: Gm,
  	Gn: Gn,
  	Go: Go,
  	Gp: Gp,
  	Gq: Gq,
  	Gr: Gr,
  	Gt: Gt,
  	Gu: Gu,
  	Gv: Gv,
  	Gy: Gy,
  	"H ": [
  	"IAST",
  	"VH"
  ],
  	"H;": [
  	"IAST",
  	"VH"
  ],
  	HK: HK,
  	HP: HP,
  	HR: HR,
  	HS: HS,
  	Hk: Hk,
  	Hp: Hp,
  	Hs: Hs,
  	Hz: Hz,
  	"I ": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"I.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"I;": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	IB: IB,
  	ID: ID,
  	IF: IF,
  	IG: IG,
  	IH: IH,
  	IJ: IJ,
  	IK: IK,
  	IM: IM,
  	IN: IN,
  	IP: IP,
  	IQ: IQ,
  	IR: IR,
  	IS: IS,
  	IT: IT,
  	IW: IW,
  	IX: IX,
  	IY: IY,
  	Ib: Ib,
  	Ic: Ic,
  	Id: Id,
  	If: If,
  	Ig: Ig,
  	Ih: Ih,
  	Ij: Ij,
  	Ik: Ik,
  	Il: Il,
  	Im: Im,
  	In: In,
  	Ip: Ip,
  	Iq: Iq,
  	Ir: Ir,
  	Is: Is,
  	It: It,
  	Iv: Iv,
  	Iw: Iw,
  	Ix: Ix,
  	Iy: Iy,
  	Iz: Iz,
  	"I~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"J ": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"J;": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	JA: JA,
  	JI: JI,
  	Ja: Ja,
  	Jc: Jc,
  	Je: Je,
  	Ji: Ji,
  	Jj: Jj,
  	Jo: Jo,
  	Ju: Ju,
  	KA: KA,
  	KE: KE,
  	KI: KI,
  	KO: KO,
  	Ka: Ka,
  	Ke: Ke,
  	Ki: Ki,
  	Kn: Kn,
  	Ko: Ko,
  	Ku: Ku,
  	Ky: Ky,
  	LA: LA,
  	LE: LE,
  	LI: LI,
  	La: La,
  	Le: Le,
  	Li: Li,
  	Lo: Lo,
  	Lp: Lp,
  	Lu: Lu,
  	Ly: Ly,
  	"M ": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"M(": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"M)": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"M,": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"M.": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"M;": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	MB: MB,
  	MC: MC,
  	MD: MD,
  	MG: MG,
  	MK: MK,
  	MP: MP,
  	MR: MR,
  	MS: MS,
  	MX: MX,
  	Mb: Mb,
  	Mc: Mc,
  	Md: Md,
  	Mg: Mg,
  	Mh: Mh,
  	Mj: Mj,
  	Mk: Mk,
  	Ml: Ml,
  	Mm: Mm,
  	Mn: Mn,
  	Mp: Mp,
  	Mq: Mq,
  	Mr: Mr,
  	Ms: Ms,
  	Mt: Mt,
  	Mv: Mv,
  	Mw: Mw,
  	Mx: Mx,
  	My: My,
  	Mz: Mz,
  	"N ": [
  	"IAST",
  	"VH"
  ],
  	"N;": [
  	"IAST",
  	"HK",
  	"VH",
  	"WX"
  ],
  	NA: NA,
  	ND: ND,
  	NE: NE,
  	NG: NG,
  	NI: NI,
  	NK: NK,
  	NN: NN,
  	NO: NO,
  	NT: NT,
  	NU: NU,
  	Na: Na,
  	Nd: Nd,
  	Ne: Ne,
  	Ng: Ng,
  	Ni: Ni,
  	Nk: Nk,
  	Nm: Nm,
  	Nn: Nn,
  	No: No,
  	Nt: Nt,
  	Nu: Nu,
  	Nv: Nv,
  	Ny: Ny,
  	"O ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"O;": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	OB: OB,
  	OD: OD,
  	OF: OF,
  	OG: OG,
  	OH: OH,
  	OK: OK,
  	OM: OM,
  	ON: ON,
  	OQ: OQ,
  	OR: OR,
  	OS: OS,
  	OX: OX,
  	OY: OY,
  	Ob: Ob,
  	Oc: Oc,
  	Od: Od,
  	Og: Og,
  	Oh: Oh,
  	Oj: Oj,
  	Ok: Ok,
  	Ol: Ol,
  	Om: Om,
  	On: On,
  	Op: Op,
  	Oq: Oq,
  	Or: Or,
  	Os: Os,
  	Ot: Ot,
  	Ov: Ov,
  	Ow: Ow,
  	Ox: Ox,
  	Oy: Oy,
  	Oz: Oz,
  	PA: PA,
  	PE: PE,
  	PI: PI,
  	PU: PU,
  	Pa: Pa,
  	Pe: Pe,
  	Pi: Pi,
  	Po: Po,
  	Pu: Pu,
  	Py: Py,
  	QA: QA,
  	QB: QB,
  	QE: QE,
  	QF: QF,
  	QH: QH,
  	QI: QI,
  	QM: QM,
  	QN: QN,
  	QO: QO,
  	QS: QS,
  	Qa: Qa,
  	Qe: Qe,
  	Qn: Qn,
  	Qo: Qo,
  	Qr: Qr,
  	Qs: Qs,
  	Qu: Qu,
  	Qv: Qv,
  	Qy: Qy,
  	"R ": [
  	"IAST",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"R)": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"R.": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"R;": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	RA: RA,
  	RD: RD,
  	RE: RE,
  	RG: RG,
  	RH: RH,
  	RI: RI,
  	RJ: RJ,
  	RM: RM,
  	RN: RN,
  	RO: RO,
  	RP: RP,
  	RQ: RQ,
  	RR: RR,
  	RS: RS,
  	RT: RT,
  	RU: RU,
  	RW: RW,
  	Ra: Ra,
  	Rb: Rb,
  	Rc: Rc,
  	Rd: Rd,
  	Re: Re,
  	Rg: Rg,
  	Rh: Rh,
  	Ri: Ri,
  	Rj: Rj,
  	Rk: Rk,
  	Rl: Rl,
  	Rm: Rm,
  	Rn: Rn,
  	Ro: Ro,
  	Rp: Rp,
  	Rq: Rq,
  	Rr: Rr,
  	Rs: Rs,
  	Rt: Rt,
  	Ru: Ru,
  	Rv: Rv,
  	Rw: Rw,
  	Ry: Ry,
  	Rz: Rz,
  	"S ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"S;": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	SA: SA,
  	SC: SC,
  	SE: SE,
  	SI: SI,
  	SN: SN,
  	SO: SO,
  	ST: ST,
  	SU: SU,
  	Sa: Sa,
  	Sc: Sc,
  	Se: Se,
  	Sf: Sf,
  	Sh: Sh,
  	Si: Si,
  	Sk: Sk,
  	Sl: Sl,
  	Sm: Sm,
  	Sn: Sn,
  	So: So,
  	Sp: Sp,
  	Sq: Sq,
  	Sr: Sr,
  	Su: Su,
  	Sv: Sv,
  	Sy: Sy,
  	"T ": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	"T;": [
  	"IAST",
  	"SLP",
  	"VH",
  	"WX"
  ],
  	TA: TA,
  	TC: TC,
  	TE: TE,
  	TI: TI,
  	TO: TO,
  	TR: TR,
  	TS: TS,
  	TT: TT,
  	TU: TU,
  	Ta: Ta,
  	Tc: Tc,
  	Te: Te,
  	Th: Th,
  	Ti: Ti,
  	Tk: Tk,
  	Tn: Tn,
  	To: To,
  	Tp: Tp,
  	Tr: Tr,
  	Ts: Ts,
  	Tt: Tt,
  	Tu: Tu,
  	Tv: Tv,
  	Ty: Ty,
  	Tz: Tz,
  	"U ": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	"U;": [
  	"IAST",
  	"ITRANS",
  	"VH"
  ],
  	UB: UB,
  	UD: UD,
  	UF: UF,
  	UH: UH,
  	UJ: UJ,
  	UK: UK,
  	UM: UM,
  	UN: UN,
  	UP: UP,
  	UQ: UQ,
  	UR: UR,
  	US: US,
  	UT: UT,
  	UW: UW,
  	UX: UX,
  	UY: UY,
  	Ub: Ub,
  	Uc: Uc,
  	Ud: Ud,
  	Ug: Ug,
  	Uh: Uh,
  	Uj: Uj,
  	Uk: Uk,
  	Ul: Ul,
  	Um: Um,
  	Un: Un,
  	Up: Up,
  	Uq: Uq,
  	Ur: Ur,
  	Us: Us,
  	Ut: Ut,
  	Uv: Uv,
  	Uw: Uw,
  	Ux: Ux,
  	Uy: Uy,
  	Uz: Uz,
  	WA: WA,
  	WE: WE,
  	WI: WI,
  	WO: WO,
  	WU: WU,
  	Wa: Wa,
  	We: We,
  	Wi: Wi,
  	Wn: Wn,
  	Wo: Wo,
  	Wu: Wu,
  	Wv: Wv,
  	Wy: Wy,
  	XA: XA,
  	XE: XE,
  	XI: XI,
  	XO: XO,
  	XQ: XQ,
  	XU: XU,
  	Xa: Xa,
  	Xe: Xe,
  	Xi: Xi,
  	Xm: Xm,
  	Xn: Xn,
  	Xo: Xo,
  	Xq: Xq,
  	Xr: Xr,
  	Xu: Xu,
  	Xv: Xv,
  	Xx: Xx,
  	Xy: Xy,
  	"Y ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"Y;": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	YA: YA,
  	YC: YC,
  	YE: YE,
  	YI: YI,
  	YO: YO,
  	Ya: Ya,
  	Yc: Yc,
  	Ye: Ye,
  	Yi: Yi,
  	Yj: Yj,
  	Yo: Yo,
  	Yu: Yu,
  	ZB: ZB,
  	ZF: ZF,
  	ZG: ZG,
  	ZK: ZK,
  	ZM: ZM,
  	ZN: ZN,
  	ZP: ZP,
  	ZR: ZR,
  	ZS: ZS,
  	ZW: ZW,
  	ZX: ZX,
  	ZZ: ZZ,
  	Zb: Zb,
  	Zc: Zc,
  	Zf: Zf,
  	Zg: Zg,
  	Zh: Zh,
  	Zj: Zj,
  	Zk: Zk,
  	Zl: Zl,
  	Zm: Zm,
  	Zn: Zn,
  	Zp: Zp,
  	Zr: Zr,
  	Zs: Zs,
  	Zv: Zv,
  	Zw: Zw,
  	Zx: Zx,
  	Zy: Zy,
  	"a\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"a.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	aA: aA,
  	aB: aB,
  	aC: aC,
  	aD: aD,
  	aF: aF,
  	aG: aG,
  	aH: aH,
  	aI: aI,
  	aJ: aJ,
  	aK: aK,
  	aL: aL,
  	aM: aM,
  	aN: aN,
  	aP: aP,
  	aR: aR,
  	aS: aS,
  	aT: aT,
  	aU: aU,
  	aW: aW,
  	aX: aX,
  	aY: aY,
  	af: af,
  	ai: ai,
  	aq: aq,
  	au: au,
  	aw: aw,
  	ax: ax,
  	az: az,
  	"a~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"b.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	bA: bA,
  	bB: bB,
  	bD: bD,
  	bE: bE,
  	bI: bI,
  	bO: bO,
  	bR: bR,
  	bU: bU,
  	bX: bX,
  	bd: bd,
  	bf: bf,
  	bh: bh,
  	bq: bq,
  	bx: bx,
  	"c ": [
  	"ITRANS"
  ],
  	"c)": [
  	"ITRANS"
  ],
  	"c,": [
  	"ITRANS"
  ],
  	"c.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"c;": [
  	"ITRANS"
  ],
  	cA: cA,
  	cC: cC,
  	cE: cE,
  	cF: cF,
  	cI: cI,
  	cJ: cJ,
  	cO: cO,
  	cR: cR,
  	cU: cU,
  	cY: cY,
  	ca: ca,
  	cc: cc,
  	cd: cd,
  	ce: ce,
  	cf: cf,
  	ch: ch,
  	ci: ci,
  	cm: cm,
  	co: co,
  	cq: cq,
  	cu: cu,
  	cx: cx,
  	cy: cy,
  	"c~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"d)": [
  	"WX"
  ],
  	"d.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"d;": [
  	"WX"
  ],
  	dA: dA,
  	dB: dB,
  	dD: dD,
  	dE: dE,
  	dG: dG,
  	dI: dI,
  	dO: dO,
  	dR: dR,
  	dU: dU,
  	db: db,
  	df: df,
  	dh: dh,
  	dj: dj,
  	dn: dn,
  	"e\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"e.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	eB: eB,
  	eD: eD,
  	eG: eG,
  	eH: eH,
  	eK: eK,
  	eL: eL,
  	eM: eM,
  	eN: eN,
  	eP: eP,
  	eQ: eQ,
  	eR: eR,
  	eS: eS,
  	eT: eT,
  	eW: eW,
  	eX: eX,
  	ef: ef,
  	eq: eq,
  	ew: ew,
  	ex: ex,
  	ez: ez,
  	"e~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"f ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"f)": [
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"f.": [
  	"HK",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"f;": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	fB: fB,
  	fD: fD,
  	fG: fG,
  	fK: fK,
  	fM: fM,
  	fN: fN,
  	fQ: fQ,
  	fR: fR,
  	fS: fS,
  	fT: fT,
  	fY: fY,
  	fb: fb,
  	fc: fc,
  	fd: fd,
  	fg: fg,
  	fh: fh,
  	fj: fj,
  	fk: fk,
  	fl: fl,
  	fm: fm,
  	fn: fn,
  	fp: fp,
  	fq: fq,
  	fr: fr,
  	fs: fs,
  	ft: ft,
  	fv: fv,
  	fw: fw,
  	fy: fy,
  	fz: fz,
  	"g.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	gA: gA,
  	gB: gB,
  	gD: gD,
  	gE: gE,
  	gG: gG,
  	gI: gI,
  	gN: gN,
  	gO: gO,
  	gR: gR,
  	gU: gU,
  	gX: gX,
  	gd: gd,
  	gf: gf,
  	gh: gh,
  	gq: gq,
  	gx: gx,
  	"h ": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"h\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"h)": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"h,": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"h.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"h;": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	hA: hA,
  	hC: hC,
  	hE: hE,
  	hI: hI,
  	hK: hK,
  	hN: hN,
  	hO: hO,
  	hP: hP,
  	hR: hR,
  	hT: hT,
  	hU: hU,
  	hc: hc,
  	hd: hd,
  	hf: hf,
  	hk: hk,
  	hp: hp,
  	hq: hq,
  	hs: hs,
  	"h~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"i\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"i.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	iB: iB,
  	iD: iD,
  	iF: iF,
  	iG: iG,
  	iH: iH,
  	iJ: iJ,
  	iK: iK,
  	iL: iL,
  	iM: iM,
  	iN: iN,
  	iP: iP,
  	iR: iR,
  	iS: iS,
  	iT: iT,
  	iW: iW,
  	iX: iX,
  	iY: iY,
  	ie: ie,
  	"if": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	ii: ii,
  	io: io,
  	iq: iq,
  	iu: iu,
  	iw: iw,
  	ix: ix,
  	iz: iz,
  	"i~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"j.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	jA: jA,
  	jE: jE,
  	jF: jF,
  	jI: jI,
  	jJ: jJ,
  	jO: jO,
  	jR: jR,
  	jU: jU,
  	jY: jY,
  	jf: jf,
  	jh: jh,
  	jq: jq,
  	"j~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"k\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"k.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	kA: kA,
  	kC: kC,
  	kE: kE,
  	kI: kI,
  	kL: kL,
  	kO: kO,
  	kP: kP,
  	kR: kR,
  	kS: kS,
  	kT: kT,
  	kU: kU,
  	kW: kW,
  	kf: kf,
  	kh: kh,
  	kq: kq,
  	kt: kt,
  	kw: kw,
  	kx: kx,
  	kz: kz,
  	lA: lA,
  	lB: lB,
  	lE: lE,
  	lI: lI,
  	lO: lO,
  	lP: lP,
  	lR: lR,
  	lU: lU,
  	lf: lf,
  	lq: lq,
  	"m\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"m(": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"m)": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"m,": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"m.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	mA: mA,
  	mB: mB,
  	mC: mC,
  	mD: mD,
  	mE: mE,
  	mG: mG,
  	mI: mI,
  	mK: mK,
  	mN: mN,
  	mO: mO,
  	mP: mP,
  	mR: mR,
  	mS: mS,
  	mU: mU,
  	mc: mc,
  	md: md,
  	mf: mf,
  	mg: mg,
  	mh: mh,
  	mj: mj,
  	mk: mk,
  	mq: mq,
  	ms: ms,
  	mt: mt,
  	"n\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"n.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	nA: nA,
  	nB: nB,
  	nC: nC,
  	nD: nD,
  	nE: nE,
  	nF: nF,
  	nG: nG,
  	nI: nI,
  	nK: nK,
  	nO: nO,
  	nQ: nQ,
  	nR: nR,
  	nS: nS,
  	nT: nT,
  	nU: nU,
  	nW: nW,
  	nX: nX,
  	nc: nc,
  	nf: nf,
  	ng: ng,
  	nj: nj,
  	nk: nk,
  	nq: nq,
  	nr: nr,
  	ns: ns,
  	nt: nt,
  	nw: nw,
  	nx: nx,
  	nz: nz,
  	"n~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"o\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"o.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	oB: oB,
  	oD: oD,
  	oF: oF,
  	oG: oG,
  	oH: oH,
  	oJ: oJ,
  	oK: oK,
  	oL: oL,
  	oM: oM,
  	oN: oN,
  	oP: oP,
  	oQ: oQ,
  	oR: oR,
  	oS: oS,
  	oT: oT,
  	oW: oW,
  	oX: oX,
  	oY: oY,
  	of: of,
  	oq: oq,
  	ow: ow,
  	ox: ox,
  	oz: oz,
  	"o~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"p\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"p.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	pA: pA,
  	pE: pE,
  	pI: pI,
  	pO: pO,
  	pR: pR,
  	pS: pS,
  	pU: pU,
  	pf: pf,
  	ph: ph,
  	pq: pq,
  	pt: pt,
  	pw: pw,
  	pz: pz,
  	"q ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"q)": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"q.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"q;": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	qA: qA,
  	qB: qB,
  	qD: qD,
  	qE: qE,
  	qF: qF,
  	qG: qG,
  	qI: qI,
  	qM: qM,
  	qN: qN,
  	qO: qO,
  	qQ: qQ,
  	qR: qR,
  	qS: qS,
  	qU: qU,
  	qW: qW,
  	qX: qX,
  	qa: qa,
  	qb: qb,
  	qc: qc,
  	qd: qd,
  	qe: qe,
  	qf: qf,
  	qg: qg,
  	qh: qh,
  	qi: qi,
  	qj: qj,
  	qk: qk,
  	ql: ql,
  	qm: qm,
  	qn: qn,
  	qo: qo,
  	qp: qp,
  	qq: qq,
  	qr: qr,
  	qs: qs,
  	qt: qt,
  	qu: qu,
  	qv: qv,
  	qw: qw,
  	qx: qx,
  	qy: qy,
  	"r\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"r)": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"r.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	rA: rA,
  	rB: rB,
  	rC: rC,
  	rD: rD,
  	rE: rE,
  	rG: rG,
  	rI: rI,
  	rJ: rJ,
  	rK: rK,
  	rN: rN,
  	rO: rO,
  	rR: rR,
  	rS: rS,
  	rT: rT,
  	rU: rU,
  	rW: rW,
  	rX: rX,
  	rd: rd,
  	rf: rf,
  	rq: rq,
  	rr: rr,
  	rs: rs,
  	rt: rt,
  	rw: rw,
  	rx: rx,
  	rz: rz,
  	"r~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	"s.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	sA: sA,
  	sC: sC,
  	sE: sE,
  	sF: sF,
  	sI: sI,
  	sK: sK,
  	sO: sO,
  	sP: sP,
  	sQ: sQ,
  	sR: sR,
  	sT: sT,
  	sU: sU,
  	sW: sW,
  	sc: sc,
  	sf: sf,
  	sh: sh,
  	sl: sl,
  	sq: sq,
  	st: st,
  	sw: sw,
  	"t\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"t.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	tA: tA,
  	tC: tC,
  	tE: tE,
  	tF: tF,
  	tI: tI,
  	tK: tK,
  	tO: tO,
  	tP: tP,
  	tQ: tQ,
  	tR: tR,
  	tS: tS,
  	tT: tT,
  	tU: tU,
  	tc: tc,
  	tf: tf,
  	th: th,
  	tm: tm,
  	tn: tn,
  	tq: tq,
  	tw: tw,
  	"u\"": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	"u.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	uA: uA,
  	uB: uB,
  	uD: uD,
  	uF: uF,
  	uG: uG,
  	uH: uH,
  	uJ: uJ,
  	uK: uK,
  	uL: uL,
  	uM: uM,
  	uN: uN,
  	uP: uP,
  	uR: uR,
  	uS: uS,
  	uT: uT,
  	uW: uW,
  	uX: uX,
  	uY: uY,
  	ua: ua,
  	uf: uf,
  	uq: uq,
  	uu: uu,
  	uw: uw,
  	ux: ux,
  	uz: uz,
  	"u~": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ],
  	vA: vA,
  	vE: vE,
  	vI: vI,
  	vN: vN,
  	vO: vO,
  	vR: vR,
  	vU: vU,
  	vf: vf,
  	vq: vq,
  	"w ": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"w;": [
  	"IAST",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	wA: wA,
  	wC: wC,
  	wE: wE,
  	wF: wF,
  	wI: wI,
  	wK: wK,
  	wO: wO,
  	wP: wP,
  	wQ: wQ,
  	wS: wS,
  	wU: wU,
  	wW: wW,
  	wa: wa,
  	wc: wc,
  	we: we,
  	wf: wf,
  	wi: wi,
  	wk: wk,
  	wm: wm,
  	wn: wn,
  	wo: wo,
  	wp: wp,
  	wq: wq,
  	wr: wr,
  	ws: ws,
  	wt: wt,
  	wu: wu,
  	wv: wv,
  	ww: ww,
  	wy: wy,
  	wz: wz,
  	"x ": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"x)": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"x;": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	xA: xA,
  	xB: xB,
  	xE: xE,
  	xG: xG,
  	xI: xI,
  	xO: xO,
  	xU: xU,
  	xX: xX,
  	xa: xa,
  	xb: xb,
  	xe: xe,
  	xg: xg,
  	xi: xi,
  	xm: xm,
  	xn: xn,
  	xo: xo,
  	xp: xp,
  	xq: xq,
  	xr: xr,
  	xu: xu,
  	xv: xv,
  	xx: xx,
  	xy: xy,
  	"y.": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"WX"
  ],
  	yA: yA,
  	yE: yE,
  	yI: yI,
  	yO: yO,
  	yR: yR,
  	yU: yU,
  	yf: yf,
  	yq: yq,
  	"z ": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	"z;": [
  	"IAST",
  	"SLP",
  	"ITRANS",
  	"VH",
  	"WX"
  ],
  	zA: zA,
  	zE: zE,
  	zI: zI,
  	zO: zO,
  	zP: zP,
  	zR: zR,
  	zU: zU,
  	zW: zW,
  	za: za,
  	zc: zc,
  	ze: ze,
  	zi: zi,
  	zk: zk,
  	zl: zl,
  	zm: zm,
  	zn: zn,
  	zo: zo,
  	zp: zp,
  	zr: zr,
  	zu: zu,
  	zv: zv,
  	zw: zw,
  	zy: zy,
  	"|t": [
  	"WX"
  ],
  	"|w": [
  	"IAST",
  	"SLP",
  	"HK",
  	"ITRANS",
  	"VH"
  ],
  	"~N": [
  	"IAST",
  	"SLP",
  	"HK",
  	"VH",
  	"WX"
  ],
  	"~n": [
  	"IAST",
  	"SLP",
  	"HK",
  	"WX"
  ]
  };

  // Scheme detection for Sanskrit text processing
  // Hybrid heuristic + statistical approach using MBH corpus vectors


  const auto_detect_synonyms = [
    'AUTO', 'DETECT', 'AUTO DETECT',
    'AUTO-DETECT', 'AUTO_DETECT', 'AUTODETECT'
  ];

  const _featureIndex = schemeVectorsData['feature_index'];
  const _referenceVectors = schemeVectorsData['vectors'];
  const _impossibleBigrams = impossibleBigramsData;

  const _SCHEME_PRIORITY = [
    'DEV', 'BENGALI', 'GUJARATI',
    'IAST', 'HK', 'ITRANS', 'WX', 'SLP', 'VH',
  ];

  const _ROMAN_SCHEMES = ['IAST', 'HK', 'ITRANS', 'WX', 'SLP', 'VH'];

  // Unicode ranges for quick Indic script detection
  const _INDIC_RANGES = {
    'DEV':      [0x0900, 0x097F],
    'BENGALI':  [0x0980, 0x09FF],
    'GUJARATI': [0x0A80, 0x0AFF],
  };

  // Per impossible-bigram-instance penalty subtracted from cosine scores.
  const _BIGRAM_PENALTY = 0.01;

  // Dandas and similar punctuation fall in the DEV Unicode range but are used
  // across all Sanskrit text regardless of transliteration scheme.
  const _INDIC_PUNCTUATION = new Set(['\u0964', '\u0965']);

  class SchemeDetector {
    constructor() {}

    _countIndic(text) {
      /**
       * Count non-punctuation Indic characters per script.
       * Returns [dominantScript, count], or [null, 0] if none found.
       */
      const counts = {};
      for (const ch of text) {
        if (_INDIC_PUNCTUATION.has(ch)) continue;
        const cp = ch.codePointAt(0);
        for (const [script, [lo, hi]] of Object.entries(_INDIC_RANGES)) {
          if (cp >= lo && cp <= hi) {
            counts[script] = (counts[script] || 0) + 1;
            break;
          }
        }
      }
      if (Object.keys(counts).length === 0) return [null, 0];
      const dominant = Object.entries(counts).reduce((a, b) => b[1] > a[1] ? b : a)[0];
      return [dominant, counts[dominant]];
    }

    _bigramPenalties(text) {
      /**
       * Count impossible-bigram instances in text for each scheme.
       * Returns dict of scheme -> penalty (count * _BIGRAM_PENALTY).
       */
      const counts = {};
      for (let i = 0; i < text.length - 1; i++) {
        const bg = text[i] + text[i + 1];
        const excluded = _impossibleBigrams[bg];
        if (excluded) {
          for (const s of excluded) {
            counts[s] = (counts[s] || 0) + 1;
          }
        }
      }
      const penalties = {};
      for (const s of _ROMAN_SCHEMES) {
        penalties[s] = (counts[s] || 0) * _BIGRAM_PENALTY;
      }
      return penalties;
    }

    fingerprint(text) {
      /**
       * Returns a feature vector with frequency counts for curated
       * characters and bigrams that discriminate between schemes.
       */
      const charCounts = {};
      const bigramCounts = {};
      for (const ch of text) {
        charCounts[ch] = (charCounts[ch] || 0) + 1;
      }
      for (let i = 0; i < text.length - 1; i++) {
        const bg = text[i] + text[i + 1];
        bigramCounts[bg] = (bigramCounts[bg] || 0) + 1;
      }
      return _featureIndex.map(feat =>
        feat.length === 1
          ? (charCounts[feat] || 0)
          : (bigramCounts[feat] || 0)
      );
    }

    cosineSimilarity(a, b) {
      let dot = 0, normA = 0, normB = 0;
      for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
      }
      const denom = Math.sqrt(normA) * Math.sqrt(normB);
      return denom === 0 ? 0 : dot / denom;
    }

    detectScheme(fileData = '') {
      /**
       * Detect the transliteration scheme of the input text.
       *
       * 1. Indic ratio check (fast-path): if ≥40% of sample characters are
       *    non-punctuation Indic letters, return the dominant script immediately.
       *
       * 2a. Cosine similarity: build a character/bigram fingerprint and compute
       *     cosine similarity against MBH corpus reference vectors per scheme.
       *
       * 2b. Impossible-bigram penalty: subtract a small penalty for each bigram
       *     that never occurs in a given scheme's MBH corpus.
       *
       * 3.  Priority tiebreaker: among schemes within tolerance, prefer the more
       *     common one (IAST > HK > ITRANS > WX > SLP > VH).
       */
      if (fileData === '') {
        this.confidence = null;
        return null;
      }

      const MAX_SAMPLE_CHARS = 1000;
      const MIN_INDIC_RATIO = 0.4;
      const sample = fileData.slice(0, MAX_SAMPLE_CHARS);

      // --- Indic script check ---
      const [indicScript, indicCount] = this._countIndic(sample);
      if (indicCount / sample.length >= MIN_INDIC_RATIO) {
        this.confidence = 'high';
        return indicScript;
      }

      // --- Cosine + bigram penalty for Roman schemes ---
      const fileVector = this.fingerprint(sample);
      const penalties = this._bigramPenalties(sample);

      const adjustedScores = {};
      for (const scheme of _ROMAN_SCHEMES) {
        const refVec = _referenceVectors[scheme];
        const raw = this.cosineSimilarity(fileVector, refVec);
        adjustedScores[scheme] = raw - (penalties[scheme] || 0);
      }

      const topScore = Math.max(...Object.values(adjustedScores));
      const tolerance = 0.03;
      const CONFIDENCE_REF_LEN = 80;
      const confidenceThreshold = tolerance * Math.max(1, CONFIDENCE_REF_LEN / sample.length);

      for (const scheme of _SCHEME_PRIORITY) {
        const score = adjustedScores[scheme] !== undefined ? adjustedScores[scheme] : -1;
        if (score > 0 && topScore - score < tolerance) {
          const remaining = _ROMAN_SCHEMES.filter(s => s !== scheme);
          const second = Math.max(...remaining.map(s => adjustedScores[s]));
          const gap = adjustedScores[scheme] - second;
          this.confidence = gap >= confidenceThreshold ? 'high' : 'low';
          return scheme;
        }
      }

      // Fallback: cosine winner
      const best = Object.entries(adjustedScores).reduce((a, b) => b[1] > a[1] ? b : a)[0];
      this.confidence = 'low';
      return best;
    }
  }

  var steps = [
  	{
  		note: "Spaces modern scholars generally dislike, and manuscripts hardly ever have.",
  		patterns: [
  			"(y) ([{vowels}])",
  			"(v) ([{vowels}])",
  			"(r) ([{vowels}])",
  			"(r) ([{voiced_consonants}])"
  		]
  	},
  	{
  		note: "Spaces modern scholars sometimes keep for clarity, rare in manuscripts.",
  		patterns: [
  			"([kwp]) ([{unvoiced_consonants}])",
  			"(c) (c)",
  			"([gqb]) ([{voiced_consonants}])",
  			"(j) (j)",
  			"(Y) ([cCjJ])",
  			"(d) ([{voiced_consonants}])",
  			"(l) (l)",
  			"(S) ([cCS])",
  			"(s) ([tTs])"
  		]
  	},
  	{
  		note: "More common spaces, very much up to the scribe or editor. t is only joined before k, K, t, T, p, P and s, because before ś, for example, it would already have become c.",
  		patterns: [
  			"([gqb]) ([{vowels}])",
  			"(d) ([{vowels}])",
  			"(t) ([kKtTpPs])",
  			"(n) ([{vowels}])",
  			"(n) ([{voiced_consonants}])",
  			"(m) ([{vowels}])"
  		]
  	}
  ];
  var definitions = {
  	steps: steps};

  // Regexes for avoiding virāma, loaded from the Python package's
  // src/skrutable/definitions/virAma_avoidance.json, which both libraries share
  // and which explains the rules. Each pattern is applied to SLP text and
  // replaced by '$1$2', which drops the space between its two groups.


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

  const replacements = definitions.steps.flatMap(step => step.patterns.map(fill));

  // Compiled once, at load time, rather than on every call.
  const compiledReplacements = replacements.map(pattern => new RegExp(pattern, 'g'));

  // Applies every rule in order to SLP text.
  function avoidVirama(text) {
    let result = text;
    for (const regex of compiledReplacements) {
      result = result.replace(regex, '$1$2');
    }
    return result;
  }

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
  function splitIntoStages(pairs) {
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
  function compileMap(pairs) {
    const stages = splitIntoStages(pairs).map(compileStage);
    return {
      stageCount: stages.length,
      replace(text) {
        for (const stage of stages) text = stage(text);
        return text;
      },
    };
  }

  var default_scheme_in = "auto";
  var default_scheme_out = "IAST";
  var avoid_virama_indic_scripts = true;
  var avoid_virama_non_indic_scripts = false;
  var scansion_syllable_separator$2 = " ";
  var additional_pAda_separators$1 = [
  	"\t",
  	";",
  	",",
  	"/",
  	"|",
  	"।"
  ];
  var default_resplit_option$1 = "resplit_lite";
  var default_resplit_keep_midpoint$1 = false;
  var meter_scores$1 = {
  	"max score": 9,
  	"anuṣṭubh, full, both halves perfect)": 9,
  	"anuṣṭubh, full, one half perfect, one imperfect)": 7,
  	"anuṣṭubh, full, both halves imperfect)": 5,
  	"anuṣṭubh, full, one half perfect, one length error)": 6,
  	"anuṣṭubh, full, one half imperfect, one length error)": 4,
  	"anuṣṭubh, 1 or 3 halves, all halves perfect)": 9,
  	"anuṣṭubh, 1 or 3 halves, one imperfect)": 7,
  	"anuṣṭubh, 1 or 3 halves, two imperfect)": 6,
  	"anuṣṭubh, 1 or 3 halves, some perfect some length error)": 6,
  	"anuṣṭubh, 1 or 3 halves, at least one half imperfect)": 5,
  	"anuṣṭubh, 1 or 3 halves, some imperfect some length error)": 4,
  	"samavṛtta, perfect": 9,
  	"samavṛtta, imperfect (3)": 7,
  	"samavṛtta, imperfect (2)": 5,
  	"samavṛtta, quarter, perfect": 8,
  	"ardhasamavṛtta, perfect": 9,
  	"ardhasamavṛtta, imperfect": 7,
  	"viṣamavṛtta, perfect": 9,
  	"viṣamavṛtta, imperfect": 7,
  	"upajāti, perfect": 8,
  	"upajāti, penalty, jagati": 1,
  	"upajāti, penalty, per missing pāda": 2,
  	"upajāti, penalty, per ajñātam pāda": 2,
  	"jāti, perfect": 9,
  	"jāti, imperfect": 6,
  	"jāti, likely": 4,
  	"jāti, penalty, per mora-mismatched pāda": 1,
  	"samavṛtta, penalty, ajñātasamavṛtta": 2,
  	"levenshtein distance penalty": 1,
  	"none found": 1
  };
  var preserve_punctuation_default = true;
  var preserve_compound_hyphens_default = true;
  var shared = {
  	default_scheme_in: default_scheme_in,
  	default_scheme_out: default_scheme_out,
  	avoid_virama_indic_scripts: avoid_virama_indic_scripts,
  	avoid_virama_non_indic_scripts: avoid_virama_non_indic_scripts,
  	scansion_syllable_separator: scansion_syllable_separator$2,
  	additional_pAda_separators: additional_pAda_separators$1,
  	default_resplit_option: default_resplit_option$1,
  	default_resplit_keep_midpoint: default_resplit_keep_midpoint$1,
  	meter_scores: meter_scores$1,
  	preserve_punctuation_default: preserve_punctuation_default,
  	preserve_compound_hyphens_default: preserve_compound_hyphens_default
  };

  // Configuration settings, loaded from src/skrutable/definitions/config.json,
  // which the Python library reads too. Edit the settings there.

  const config = shared;

  // Main Transliterator class for Sanskrit text processing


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

  class Transliterator {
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

  var gaRas_by_weights$1 = {
  	lgg: "y",
  	ggg: "m",
  	ggl: "t",
  	glg: "r",
  	lgl: "j",
  	gll: "B",
  	lll: "n",
  	llg: "s"
  };
  var anuzwuB_pAda$1 = {
  	even: "^(?!.ll.|.glg).{4}lgl.$",
  	odd: {
  		"^(?!.ll.).{4}lgg.$": "pathyā",
  		"^.glgggg.$": "ma-vipulā",
  		"^.glggll.$": "bha-vipulā",
  		"^.ggggll.$": "bha-vipulā (ma-gaṇa-pūrvikā!)",
  		"^(?!.ll).{3}glll.$": "na-vipulā",
  		"^(?!.ll).{3}gglg.$": "ra-vipulā"
  	}
  };
  var anuzwuB_pAda_asamIcIna$1 = {
  	odd: {
  		"^.ll.{5}$": {
  			label: "asamīcīnā, na prathamāt snau",
  			problem_syllables: [
  				1,
  				2
  			],
  			rule: "Syllables 2–3 in any pāda cannot both be light (Piṅgala; Hahn 2014 anuṣṭubh general rule 2)"
  		},
  		"^.{4}ggg.$": {
  			label: "asamīcīnā, ma-vipulāyāḥ pūrvam raḥ syāt",
  			problem_syllables: [
  				1,
  				2,
  				3
  			],
  			rule: "ma-vipulā must be preceded by ra-gaṇa (Hahn 2014 anuṣṭubh vipulā rule 3)"
  		},
  		"^.{4}gll.$": {
  			label: "asamīcīnā, bha-vipulāyāḥ pūrvam raḥ syāt",
  			problem_syllables: [
  				1,
  				2,
  				3
  			],
  			rule: "bha-vipulā must be preceded by ra-gaṇa (Hahn 2014 anuṣṭubh vipulā rule 2)"
  		},
  		"^.{3}llll.$": {
  			label: "asamīcīnā, na-vipulāyāḥ pūrvam guruḥ syāt",
  			problem_syllables: [
  				3
  			],
  			rule: "na-vipulā must be preceded by heavy syllable (Hahn 2014 anuṣṭubh vipulā rule 1)"
  		},
  		"^.{3}lglg.$": {
  			label: "asamīcīnā, ra-vipulāyāḥ pūrvam guruḥ syāt",
  			problem_syllables: [
  				3
  			],
  			rule: "ra-vipulā must be preceded by heavy syllable (Hahn 2014 anuṣṭubh vipulā rule 4)"
  		}
  	},
  	even: {
  		"^.ll.{5}$": {
  			label: "asamīcīnā, na prathamāt snau",
  			problem_syllables: [
  				1,
  				2
  			],
  			rule: "Syllables 2–3 in any pāda cannot both be light (Piṅgala; Hahn 2014 anuṣṭubh general rule 2)"
  		},
  		"^.glg.{4}$": {
  			label: "asamīcīnā, [na ca prathamāt] dvitīyacaturthayo raḥ",
  			problem_syllables: [
  				1,
  				2,
  				3
  			],
  			rule: "Syllables 2–3 in even pāda cannot be ra-gaṇa (Piṅgala; Hahn 2014 anuṣṭubh general rule 3)"
  		}
  	}
  };
  var samavftta_family_names$1 = {
  	"0": "...",
  	"1": "...",
  	"2": "...",
  	"3": "...",
  	"4": "pratiṣṭhā",
  	"5": "supratiṣṭhā",
  	"6": "gāyatrī",
  	"7": "uṣṇik",
  	"8": "anuṣṭubh",
  	"9": "bṛhatī",
  	"10": "paṅkti",
  	"11": "triṣṭubh",
  	"12": "jagatī",
  	"13": "atijagatī",
  	"14": "śakvarī",
  	"15": "atiśakvarī",
  	"16": "aṣṭi",
  	"17": "atyaṣṭi",
  	"18": "dhṛti",
  	"19": "atidhṛti",
  	"20": "kṛti",
  	"21": "prakṛti",
  	"22": "ākṛti",
  	"23": "vikṛti",
  	"24": "saṃkṛti",
  	"25": "atikṛti",
  	"26": "utkṛti"
  };
  var samavfttas_by_family_and_gaRa$1 = {
  	"4": {
  		"m(g|l)": "kanyā"
  	},
  	"5": {
  		"bg(g|l)": "paṅkti"
  	},
  	"6": {
  		"t(y|j)": "tanumadhyamā",
  		"m(m|t)": "vidyullekhā",
  		"n(y|j)": "śaśivadanā",
  		"y(y|j)": "somarājī"
  	},
  	"7": {
  		"js(g|l)": "kumāralalitā",
  		"ms(g|l)": "madalekhā",
  		"nn(g|l)": "madhumatī"
  	},
  	"8": {
  		"nBl(g|l)": "gajagati",
  		"jrl(g|l)": "pramāṇikā",
  		"Btl(g|l)": "māṇavaka",
  		"mmg(g|l)": "vidyumālā"
  	},
  	"9": {
  		"nn(m|t)": "bhujagaśiṣubhṛtā",
  		"sj(r|B)": "bhujaṅgasaṅgatā",
  		"Bm(s|n)": "maṇimadhya"
  	},
  	"10": {
  		"njn(g|l)": "tvaritagati",
  		"mBs(g|l)": "mattā",
  		"Bms(g|l)": "rukmavatī"
  	},
  	"11": {
  		"ttjg(g|l)": "indravajrā",
  		"jtjg(g|l)": "upendravajrā",
  		"BBBg(g|l)": "dodhaka",
  		"mBnl(g|l)": "bhramaravilasita",
  		"rnrl(g|l)": "rathoddhatā",
  		"mBtg(g|l)": "vātormī",
  		"mttg(g|l)": "śālinī",
  		"rnBg(g|l)": "svāgatā"
  	},
  	"12": {
  		"ttj(r|B)": "indravaṃśā",
  		"rnB(s|n)": "candravatma",
  		"mBs(m|t)": "jaladharamālā",
  		"jsj(s|n)": "jaloddhatagati",
  		"njj(y|j)": "tāmarasa",
  		"sss(s|n)": "toṭaka",
  		"nBB(r|B)": "drutavilambita",
  		"nnr(r|B)": "pramuditavadanā",
  		"sjs(s|n)": "pramitākṣarā",
  		"yyy(y|j)": "bhujaṅgaprayāta",
  		"tyt(y|j)": "maṇimālā",
  		"njj(r|B)": "mālatī",
  		"jtj(r|B)": "vaṃśastha",
  		"mmy(y|j)": "vaiśvadevī",
  		"rrr(r|B)": "sragviṇī",
  		"nnm(y|j)": "paṭuvṛtta"
  	},
  	"13": {
  		"sjss(g|l)": "kalahaṃsa",
  		"nntt(g|l)": "kṣamā",
  		"mnjr(g|l)": "praharṣiṇī",
  		"sjsj(g|l)": "mañjubhāṣiṇī",
  		"mtys(g|l)": "mattamayūra",
  		"jBsj(g|l)": "rucirā"
  	},
  	"14": {
  		"nnrsl(g|l)": "aparājitā",
  		"mtnsg(g|l)": "asaṃbādhā",
  		"sjsyl(g|l)": "pathyā",
  		"njBjl(g|l)": "pramadā",
  		"nnBnl(g|l)": "praharaṇakalikā",
  		"mBnyg(g|l)": "madhyakṣāmā",
  		"tBjjg(g|l)": "vasantatilakā",
  		"mtnmg(g|l)": "vāsantī"
  	},
  	"15": {
  		"rjrj(r|B)": "cārucāmara",
  		"nnmy(y|j)": "mālinī",
  		"mmmm(m|t)": "līlākhela",
  		"nnnn(s|n)": "śaśikalā"
  	},
  	"16": {
  		"rjrjr(g|l)": "citra",
  		"jrjrj(g|l)": "pañcacāmara",
  		"njBjr(g|l)": "vāṇinī"
  	},
  	"17": {
  		"ssjBjg(g|l)": "citralekhā",
  		"njBjjl(g|l)": "narkuṭaka",
  		"jsjsyl(g|l)": "pṛthvī",
  		"mBnttg(g|l)": "mandākrāntā",
  		"BrnBnl(g|l)": "vaṃśapatrapatita",
  		"ymnsBl(g|l)": "śikhariṇī",
  		"nsmrsl(g|l)": "hariṇī"
  	},
  	"18": {
  		"mtnyy(y|j)": "kusumitalatāvellitā",
  		"mBnyy(y|j)": "citralekhā",
  		"njBjr(r|B)": "nandana",
  		"nnrrr(r|B)": "nārāca",
  		"msjst(s|n)": "śārdūlalalita",
  		"rsjjB(r|B)": "mallikāmālā"
  	},
  	"19": {
  		"ymnsrr(g|l)": "meghavispūrjitā",
  		"msjstt(g|l)": "śārdūlavikrīḍita",
  		"mrBnmn(g|l)": "sumadhurā",
  		"mrBnyn(g|l)": "surasā"
  	},
  	"20": {
  		"sjjBrsl(g|l)": "gītikā",
  		"mrBnyBl(g|l)": "suvadanā"
  	},
  	"21": {
  		"njBjjj(r|B)": "pañcakāvalī",
  		"mrBnyy(y|j)": "sragdharā"
  	},
  	"22": {
  		"mmtnnns(g|l)": "haṃsī",
  		"tByjsrn(g|l)": "aśvadhāṭī",
  		"Brnrnrn(g|l)": "madraka"
  	},
  	"23": {
  		"njBjBjBl(g|l)": "adritanayā",
  		"njjjjjjl(g|l)": "śravaṇābharaṇam"
  	},
  	"24": {
  		"BtnsBBn(y|j)": "tanvī"
  	},
  	"25": {
  		"BmsBnnnn(g|l)": "krauñcapadā"
  	},
  	"26": {
  		"mmtnnnrsl(g|l)": "bhujaṅgavijṛmbhita",
  		"jsnBjsnBl(g|l)": "śivatāṇḍava"
  	}
  };
  var ardhasamavfttas = [
  	{
  		odd: "llllllglglg",
  		even: "llllgllglglg",
  		label: "aparavaktra = [11: nnrlg] 1,3 + [12: njjr] 2,4"
  	},
  	{
  		odd: "llgllgllglg",
  		even: "gllgllgllgg",
  		label: "upacitra = [11: ssslg] 1,3 + [11: BBBgg] 2,4"
  	},
  	{
  		odd: "llllllglglgg",
  		even: "llllgllglglgg",
  		label: "puṣpitāgrā = [12: nnry] 1,3 + [13: njjrg] 2,4"
  	},
  	{
  		odd: "llgllglglg",
  		even: "llggllglglg",
  		label: "viyoginī = [10: ssjg] 1,3 + [11: sBrlg] 2,4"
  	},
  	{
  		odd: "llgllgllgg",
  		even: "gllgllgllgg",
  		label: "vegavatī = [10: sssg] 1,3 + [11: BBBgg] 2,4"
  	},
  	{
  		odd: "llgllgllglg",
  		even: "lllgllgllglg",
  		label: "hariṇaplutā = [11: ssslg] 1,3 + [12: nBBr] 2,4"
  	},
  	{
  		odd: "llgllglglgg",
  		even: "llggllglglgg",
  		label: "aupacchandasika = [11: ssjgg] 1,3 + [12: sBry] 2,4"
  	}
  ];
  var vizamavfttas = [
  	{
  		pAdas: [
  			"sjsl",
  			"nsjg",
  			"Bnjlg",
  			"sjsjg"
  		],
  		label: "udgatā = [10: sjsl] + [10: nsjg] + [11: Bnjlg] + [13: sjsjg]"
  	},
  	{
  		pAdas: [
  			"sjsl",
  			"nsjg",
  			"BnBg",
  			"sjsjg"
  		],
  		label: "udgatā 2 = [10: sjsl] + [10: nsjg] + [10: BnBg] + [13: sjsjg]"
  	}
  ];
  var jAtis = [
  	{
  		name: "āryā",
  		std_ardha_morae: [
  			30,
  			27
  		],
  		gaRa_6_morae: [
  			4,
  			1
  		],
  		quarter_label: "12, 18, 12, 15",
  		quarter_morae: [
  			12,
  			18,
  			12,
  			15
  		]
  	},
  	{
  		name: "gīti",
  		std_ardha_morae: [
  			30,
  			30
  		],
  		gaRa_6_morae: [
  			4,
  			4
  		],
  		quarter_label: "12, 18, 12, 18",
  		quarter_morae: [
  			12,
  			18,
  			12,
  			18
  		]
  	},
  	{
  		name: "upagīti",
  		std_ardha_morae: [
  			27,
  			27
  		],
  		gaRa_6_morae: [
  			1,
  			1
  		],
  		quarter_label: "12, 15, 12, 15",
  		quarter_morae: [
  			12,
  			15,
  			12,
  			15
  		]
  	},
  	{
  		name: "udgīti",
  		std_ardha_morae: [
  			27,
  			30
  		],
  		gaRa_6_morae: [
  			1,
  			4
  		],
  		quarter_label: "12, 15, 12, 18",
  		quarter_morae: [
  			12,
  			15,
  			12,
  			18
  		]
  	},
  	{
  		name: "āryāgīti",
  		std_ardha_morae: [
  			32,
  			32
  		],
  		gaRa_6_morae: [
  			4,
  			4
  		],
  		quarter_label: "12, 20, 12, 20",
  		quarter_morae: [
  			12,
  			20,
  			12,
  			20
  		]
  	}
  ];
  var mAtragaNa_names$1 = {
  	lgl: "ja",
  	llll: "kha",
  	gll: "bha",
  	llg: "sa",
  	ggg: "ma",
  	lgg: "ya",
  	glg: "ra",
  	ggl: "ta",
  	lll: "na",
  	gg: "gg",
  	gl: "gl",
  	lg: "lg",
  	l: "l",
  	g: "g"
  };
  var meter_melodies$1 = {
  	"anuṣṭubh": [
  		"Madhura Godbole",
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh",
  		"Diwakar Acarya"
  	],
  	aparavaktra: [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"aśvadhāṭī": [
  		"Shatavadhani Ganesh"
  	],
  	"āryā": [
  		"Madhura Godbole",
  		"Shatavadhani Ganesh",
  		"Sadananda Das",
  		"Diwakar Acarya"
  	],
  	"indravajrā": [
  		"Sadananda Das",
  		"Diwakar Acarya"
  	],
  	"indravaṃśa": [
  		"Shatavadhani Ganesh"
  	],
  	"udgatā": [
  		"Shatavadhani Ganesh"
  	],
  	"upagīti": [
  		"Madhura Godbole"
  	],
  	"upajāti": [
  		"Madhura Godbole",
  		"Sadananda Das",
  		"Diwakar Acarya",
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	aupacchandasika: [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	kokilaka: [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"gīti": [
  		"H.V. Nagaraja Rao"
  	],
  	"cārucāmara": [
  		"Shatavadhani Ganesh"
  	],
  	"toṭaka": [
  		"Shatavadhani Ganesh"
  	],
  	drutavilambita: [
  		"Madhura Godbole",
  		"Diwakar Acarya",
  		"Shatavadhani Ganesh"
  	],
  	"pañcacāmara": [
  		"Sadananda Das",
  		"Shatavadhani Ganesh"
  	],
  	"puṣpitāgrā": [
  		"Shatavadhani Ganesh"
  	],
  	"pṛthvī": [
  		"Sadananda Das",
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"pramuditavadanā": [
  		"H.V. Nagaraja Rao"
  	],
  	"pramitākṣara": [
  		"H.V. Nagaraja Rao"
  	],
  	"praharṣiṇī": [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"bhujaṅgaprayāta": [
  		"Shatavadhani Ganesh"
  	],
  	"mañjubhāṣiṇī": [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"mattamayūra": [
  		"H.V. Nagaraja Rao"
  	],
  	"mandākrāntā": [
  		"H.V. Nagaraja Rao",
  		"Diwakar Acarya",
  		"Shatavadhani Ganesh"
  	],
  	"mallikāmālā": [
  		"Shatavadhani Ganesh"
  	],
  	"mālinī": [
  		"Madhura Godbole",
  		"Sadananda Das",
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"rathoddhatā": [
  		"Shatavadhani Ganesh"
  	],
  	"vaṃśastha": [
  		"Shatavadhani Ganesh"
  	],
  	"vasantatilakā": [
  		"Madhura Godbole",
  		"Sadananda Das",
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"viyoginī": [
  		"Shatavadhani Ganesh"
  	],
  	"śārdūlavikrīḍita": [
  		"Madhura Godbole",
  		"Sadananda Das",
  		"H.V. Nagaraja Rao",
  		"Diwakar Acarya",
  		"Shatavadhani Ganesh"
  	],
  	"śālinī": [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"śikhariṇī": [
  		"Madhura Godbole",
  		"Sadananda Das",
  		"H.V. Nagaraja Rao",
  		"Diwakar Acarya",
  		"Shatavadhani Ganesh"
  	],
  	"śivatāṇḍava": [
  		"Shatavadhani Ganesh"
  	],
  	"śravaṇābharaṇa": [
  		"Sadananda Das"
  	],
  	"sragdharā": [
  		"H.V. Nagaraja Rao",
  		"Shatavadhani Ganesh"
  	],
  	"sragviṇī": [
  		"Sadananda Das",
  		"Shatavadhani Ganesh"
  	],
  	"svāgatā": [
  		"Shatavadhani Ganesh"
  	],
  	"hariṇī": [
  		"Shatavadhani Ganesh"
  	]
  };
  var defs = {
  	gaRas_by_weights: gaRas_by_weights$1,
  	anuzwuB_pAda: anuzwuB_pAda$1,
  	anuzwuB_pAda_asamIcIna: anuzwuB_pAda_asamIcIna$1,
  	samavftta_family_names: samavftta_family_names$1,
  	samavfttas_by_family_and_gaRa: samavfttas_by_family_and_gaRa$1,
  	ardhasamavfttas: ardhasamavfttas,
  	vizamavfttas: vizamavfttas,
  	jAtis: jAtis,
  	mAtragaNa_names: mAtragaNa_names$1,
  	meter_melodies: meter_melodies$1
  };

  // Meter patterns, loaded from src/skrutable/definitions/meter_patterns.json,
  // which the Python library reads too. Edit the data there; this module only
  // puts it into the shapes the JS code uses.

  // traditional trisyllabic gaṇas, e.g. 'lgg' -> 'y'
  const gaRas_by_weights = defs.gaRas_by_weights;
  const weights_by_gaRa = Object.fromEntries(
    Object.entries(gaRas_by_weights).map(([weights, gaRa]) => [gaRa, weights])
  );

  // Expand a gaṇa string (no regex) to an lg weight string, e.g. 'yg' -> 'lggg'.
  // A trailing single g or l (the final anceps) passes through unchanged.
  function expand_gaRa_pattern(gaRa_str) {
    return [...gaRa_str].map(ch => weights_by_gaRa[ch] ?? ch).join('');
  }

  // Pick the heavy form of the final anceps, e.g. '...(g|l)' -> '...g', '...(r|B)' -> '...r'.
  function choose_heavy_gaRa_pattern(gaRa_pattern) {
    return gaRa_pattern.slice(0, -5) + gaRa_pattern[gaRa_pattern.length - 4];
  }

  // anuṣṭubh: { even: regex, odd: { regex: label } }
  const anuzwuB_pAda = defs.anuzwuB_pAda;

  // faulty anuṣṭubh pādas: { odd|even: { regex: { label, problem_syllables, rule } } }
  const anuzwuB_pAda_asamIcIna = defs.anuzwuB_pAda_asamIcIna;

  // { syllables per pāda: family name }
  const samavftta_family_names = defs.samavftta_family_names;

  // { syllables per pāda: { gaṇa regex: meter name } }, only for lengths that have
  // meters; look up a pāda length with `?? {}`, since a pāda can be any length
  const samavfttas_by_family_and_gaRa = defs.samavfttas_by_family_and_gaRa;

  Object.values(samavfttas_by_family_and_gaRa)
    .flatMap(family => Object.values(family));

  // { 'odd weights,even weights': label }
  const ardhasamavftta_by_odd_even_weights = Object.fromEntries(
    defs.ardhasamavfttas.map(a => [`${a.odd},${a.even}`, a.label])
  );

  // { 'gaṇas of pāda 1,2,3,4': label }
  const vizamavftta_by_4_tuple = Object.fromEntries(
    defs.vizamavfttas.map(v => [v.pAdas.join(','), v.label])
  );

  // [[std_ardha_morae, name, gaṇa 6 morae in ardha 1, in ardha 2, quarter label, quarter morae], ...]
  const jAtis_by_ardha_morae = defs.jAtis.map(j => [
    j.std_ardha_morae, j.name, j.gaRa_6_morae[0], j.gaRa_6_morae[1], j.quarter_label, j.quarter_morae,
  ]);

  const mAtragaNa_names = defs.mAtragaNa_names;
  const meter_melodies = defs.meter_melodies;

  // Scanner class and Verse object for Sanskrit metrical analysis

  // Load config variables
  const scansion_syllable_separator$1 = config.scansion_syllable_separator; // e.g. " "
  const additional_pAda_separators = config.additional_pAda_separators; // e.g. ["\t", ";"]
  // Every character of every pāda separator; cleanInput() keeps these until it
  // has turned the separators into newlines.
  const PADA_SEPARATOR_CHARS = new Set(additional_pAda_separators.join(''));

  // Stands in for Python's IndexError, so that code ported from Python can
  // throw and catch it where Python does (e.g. a resplit candidate whose
  // lookups run off the end of a list is skipped rather than identified).
  class IndexError extends Error {}

  class Verse {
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

  class Scanner {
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
            if (lineSyllables.endsWith(scansion_syllable_separator$1)) {
              lineSyllables = lineSyllables.slice(0, -1);
            }
          }

          lineSyllables += letter;

          if ([...SLP_vowels, 'M', 'H'].includes(letter)) {
            lineSyllables += scansion_syllable_separator$1;
          }
        }

        try {
          // remove final scansion_syllable_separator before final consonant(s)
          if (lineSyllables.length > 0 && 
              SLP_consonants_for_scansion.includes(lineSyllables[lineSyllables.length - 1])) {
            
            // final separator is incorrect, remove
            const finalSeparatorIndex = lineSyllables.lastIndexOf(scansion_syllable_separator$1);
            if (finalSeparatorIndex >= 0) {
              lineSyllables = lineSyllables.slice(0, finalSeparatorIndex) + 
                             lineSyllables.slice(finalSeparatorIndex + 1);
            }
            lineSyllables += scansion_syllable_separator$1;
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
        let syllables = line.split(scansion_syllable_separator$1);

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

  const KRAMA_LABEL_SKT = 'padādau [puraḥsthita-saṃyogena] syāl laghutā [...] guroḥ (Vṛttaratn. 10)';
  const KRAMA_LABEL_ENG = 'word-initial pr/br/kr/hr/kṣ can count as simple consonant (Vṛttaratn. 10)';

  const SLP_consonants_for_scansion_set = new Set(SLP_consonants_for_scansion);

  // Load config variables
  const scansion_syllable_separator = config.scansion_syllable_separator; // e.g. " "
  const default_resplit_option = config.default_resplit_option; // e.g. "resplit_lite"
  const default_resplit_keep_midpoint = config.default_resplit_keep_midpoint; // e.g. false
  const meter_scores = config.meter_scores; // dict

  const ARDHASAMAVFTTA_EDIT_DISTANCE_THRESHOLD = 2;
  const VIZAMAVFTTA_EDIT_DISTANCE_THRESHOLD = 2;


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


  class Diagnostic {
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
  const _vizamavftta_precomputed = Object.entries(vizamavftta_by_4_tuple).map(
    ([key, label]) => {
      const gaRas = key.split(',');
      return [gaRas, gaRas.map(expand_gaRa_pattern), label];
    }
  );

  // Precomputed upajāti candidate patterns by length:
  // [canonical_gaRa_str, canonical_weights_str, meter_name, gaRa_regex_str]
  const _upajAti_patterns_by_length = {};
  for (const [L, patterns] of Object.entries(samavfttas_by_family_and_gaRa)) {
    if (Object.keys(patterns).length === 0) continue;
    _upajAti_patterns_by_length[L] = Object.entries(patterns).map(([gaRa_pattern, meter_name]) => {
      const canonical_gaRa = choose_heavy_gaRa_pattern(gaRa_pattern);
      return [canonical_gaRa, expand_gaRa_pattern(canonical_gaRa), meter_name, gaRa_pattern];
    });
  }


  function _levenshtein_align(observed, canonical) {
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


  function _decompose_into_mAtragaNas(weights_str, gana_6_morae, gana_8_morae) {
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

  function _validate_jAti_gaNas(ganas, gana_6_morae, jati_name = '', ardha_num = 0) {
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
    const names = mAtragaNa_names;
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

  function _fix_conjunct_pada_boundaries(syllable_list, break_positions) {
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
    return ganas.map(g => mAtragaNa_names[g] ?? g).join(' ');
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


  class VerseTester {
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
      } else if (!reMatch(anuzwuB_pAda.even, even_pAda_weights)) {
        // Both pādas are 8 syllables, but the even pāda fails the general rule:
        // try known asamīcīna patterns before falling back to the generic
        // ja-gaṇa violation label.
        result = null;
        for (const [weights_pattern, d] of Object.entries(anuzwuB_pAda_asamIcIna.even)) {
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
        for (const [weights_pattern, label] of Object.entries(anuzwuB_pAda.odd)) {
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
          for (const [weights_pattern, d] of Object.entries(anuzwuB_pAda_asamIcIna.odd)) {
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
      const family = samavfttas_by_family_and_gaRa[w_to_id.length] ?? {};
      for (const gaRa_pattern of Object.keys(family)) {
        if (reMatch(gaRa_pattern, g_to_id)) {
          canonical_pattern = choose_heavy_gaRa_pattern(gaRa_pattern);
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
        if (w === canonical) ; else if (w.length > canonical.length) {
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
        for (const [key, meter_label] of Object.entries(ardhasamavftta_by_odd_even_weights)) {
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
      const family = samavfttas_by_family_and_gaRa[pada_len] ?? {};
      for (const gaRa_pattern of Object.keys(family)) {
        if (reMatch(gaRa_pattern, gaRa_str)) {
          const meter_label = family[gaRa_pattern]
            + ` [${pada_len}: ${choose_heavy_gaRa_pattern(gaRa_pattern)}]`;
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
      let family = family_len < 27 ? samavftta_family_names[family_len] : 'daṇḍaka';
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
      if (most_freq_pAda_len !== 11 && most_freq_pAda_len !== 12) return;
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
      const fixed_ganas = _decompose_into_mAtragaNas(ardha_w_fixed, g6);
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

      for (const [std_ardha, jAti_name, g6_ardha1, g6_ardha2, , quarter_morae] of jAtis_by_ardha_morae) {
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
                const err1_pre = _validate_jAti_gaNas(_decompose_into_mAtragaNas(ardha1_w, g6_ardha1), g6_ardha1, jAti_name, 1);
                if (err1_pre) {
                  [pre_rescued1, pre_rescue1_notable, ardha1_w_fixed] = this._attempt_jAti_ardha_krama_rescue(
                    Vrs, ardha1_w, err1_pre[1], g6_ardha1, g8_morae, jAti_name, 1, four_line, w_p);
                }
              }
              if (!pre_rescued2 && m2 > std_ardha[1]) {
                const err2_pre = _validate_jAti_gaNas(_decompose_into_mAtragaNas(ardha2_w, g6_ardha2), g6_ardha2, jAti_name, 2);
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
              const gf1 = _decompose_into_mAtragaNas(ardha1_w_fixed, g6_ardha1);
              const gf2 = _decompose_into_mAtragaNas(ardha2_w_fixed, g6_ardha2);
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
              const ardha1_ganas = _decompose_into_mAtragaNas(ardha1_w, g6_ardha1);
              const ardha2_ganas = _decompose_into_mAtragaNas(ardha2_w, g6_ardha2);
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
          ardha1_ganas = _decompose_into_mAtragaNas(ardha1_w, g6_ardha1);
          ardha2_ganas = _decompose_into_mAtragaNas(ardha2_w, g6_ardha2);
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
                _decompose_into_mAtragaNas(ardha1_w_kr, g6_ardha1),
                _decompose_into_mAtragaNas(ardha2_w_kr, g6_ardha2), w_p);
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


  class MeterIdentifier {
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
      const pathyA_odd = Object.keys(anuzwuB_pAda.odd)[0].slice(1, -1);
      const even = anuzwuB_pAda.even.slice(1, -1);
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

  // Splitter class for Sanskrit sandhi/compound splitting
  // Port of splitting.py — uses Dharmamitra and 2018 external APIs via fetch


  const PRESERVE_PUNCTUATION_DEFAULT = config.preserve_punctuation_default;
  const PRESERVE_COMPOUND_HYPHENS_DEFAULT = config.preserve_compound_hyphens_default;

  const SPLITTER_SERVER_URL = 'https://2018emnlp-sanskrit-splitter-server.duckdns.org/api/split/';
  const HEADERS = { 'Content-Type': 'application/json' };
  const RETRY_DELAY_MS = 5000;

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  class Splitter {
    constructor() {
      const sharedItems = String.raw`।॥\|/\\.,—;\?!\[(<\t\r\n"`;
      this.punctuationRegex = new RegExp(` *[${sharedItems}][${sharedItems}\\d\\])> ]*`, 'g');
      this.maxCharLimit = {
        'splitter_2018,no-hyphens':       128,
        'dharmamitra_2024_sept,no-hyphens': 350,
        'dharmamitra_2024_sept,hyphens':    150,
      };
      this.charLimitSplitRegexOptions = [
        /(?:[kgtdnpbmṃḥ]) /g,
        /(?:e[nṇ]a|asya|[ie]va|api) /g,
        / /g,
        /a/g,
      ];
      this.centerSplitRange = 0.8;
    }

    _getSentencesAndPunctuation(text) {
      /**
       * Extract and return lists of sentences and punctuation from text.
       * Also returns list of markers for proper interleaving on restoration.
       */
      const pRe = new RegExp(this.punctuationRegex.source, 'gm');
      const sentences = text.split(pRe).filter(s => s !== '');
      const punctuation = [...text.matchAll(pRe)].map(m => m[0]);

      const splitRe = new RegExp(`(${this.punctuationRegex.source})`, 'gm');
      const tokens = text.split(splitRe).filter(t => t !== '');
      const punctRe = new RegExp(`^${this.punctuationRegex.source}$`, 'm');
      const markers = tokens.map(t => punctRe.test(t) ? 'punctuation' : 'content');

      return { sentences, punctuation, markers };
    }

    _findMidpoint(text, splitRegex) {
      /**
       * Determine position of whitespace of centermost legal split of text.
       * Returns integer index.
       */
      const re = new RegExp(splitRegex.source, splitRegex.flags.replace('g', '') + 'g');
      const spaceIndices = [];
      let m;
      while ((m = re.exec(text)) !== null) {
        spaceIndices.push(m.index + m[0].length - 1);
      }
      if (spaceIndices.length === 0) return 0;
      const mid = text.length / 2;
      const distances = spaceIndices.map(i => Math.abs(i - mid));
      const minDist = Math.min(...distances);
      return spaceIndices[distances.indexOf(minDist)];
    }

    _splitSmartHalf(text, splitRegexOptions, maxLen) {
      /**
       * Recursively split text until all substrings conform to maxLen.
       * Returns array of resulting substrings.
       */
      text = text.replace(/^ *| *$/g, '');
      if (text.length <= maxLen) return [text];

      let midpoint = 0;
      for (const splitRegex of splitRegexOptions) {
        midpoint = this._findMidpoint(text, splitRegex);
        const lo = ((1.0 - this.centerSplitRange) / 2) * text.length;
        const hi = (1.0 - (1.0 - this.centerSplitRange) / 2) * text.length;
        if (midpoint > lo && midpoint < hi) break;
      }

      const partA = this._splitSmartHalf(text.slice(0, midpoint + 1), splitRegexOptions, maxLen);
      const partB = this._splitSmartHalf(text.slice(midpoint + 1), splitRegexOptions, maxLen);
      return [...partA, ...partB];
    }

    _enforceCharLimit(textLines, maxCharLimit = 128) {
      const sentenceCounts = [];
      const newTextLines = [];
      for (const line of textLines) {
        if (line.length <= maxCharLimit) {
          newTextLines.push(line);
          sentenceCounts.push(1);
        } else {
          const parts = this._splitSmartHalf(line, this.charLimitSplitRegexOptions, maxCharLimit);
          newTextLines.push(...parts);
          sentenceCounts.push(parts.length);
        }
      }
      return { newTextLines, sentenceCounts };
    }

    _parseDharmamitraSimpleResult(responseJson) {
      /**Parse response from /api-tagging/tagging/ (flat underscore-delimited strings). */
      return responseJson.results.map(s => s.replace(/_/g, ' ').trim());
    }

    _parseDharmamitraParsedResult(responseJson) {
      /**Parse response from /api-tagging/tagging-parsed/ (structured grammatical analysis). */
      return responseJson.map(sentenceObj => {
        let sentence = sentenceObj.grammatical_analysis
          .map(w => w.unsandhied)
          .join(' ');
        sentence = sentence.replace(/- /g, '-');
        return sentence;
      });
    }

    async _getDharmamitraSplit(textInput, preserveCompoundHyphens = true, batchSize = 2000, retries = 1) {
      /**
       * Two endpoints on the Dharmamitra tagging API:
       * - /api-tagging/tagging/           simple, no compound distinction
       * - /api-tagging/tagging-parsed/    rich, compounds marked with hyphens
       */
      const url = preserveCompoundHyphens
        ? 'https://dharmamitra.org/api-tagging/tagging-parsed/'
        : 'https://dharmamitra.org/api-tagging/tagging/';

      const sentences = textInput.split('\n');
      const results = [];

      for (let i = 0; i < sentences.length; i += batchSize) {
        const batch = sentences.slice(i, i + batchSize);
        const data = preserveCompoundHyphens
          ? { texts: batch, mode: 'unsandhied-lemma-morphosyntax', human_readable_tags: false, grammar_type: 'western' }
          : { texts: batch };
        for (let j = 0; j <= retries; j++) {
          const response = await fetch(url, {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify(data),
          });
          if (response.ok) {
            const json = await response.json();
            const batchResult = preserveCompoundHyphens
              ? this._parseDharmamitraParsedResult(json)
              : this._parseDharmamitraSimpleResult(json);
            results.push(...batchResult);
            break;
          } else if (j < retries) {
            console.warn(`retrying batch in ${RETRY_DELAY_MS / 1000} sec`);
            await sleep(RETRY_DELAY_MS);
          } else {
            throw new Error(`Dharmamitra batch failed (status ${response.status}): ${JSON.stringify(batch)}`);
          }
        }
      }

      return results;
    }

    async _postString2018(inputText, url = SPLITTER_SERVER_URL, batchSize = 10000, retries = 1) {
      const sentences = inputText.split('\n');
      const results = [];

      for (let i = 0; i < sentences.length; i += batchSize) {
        const batch = sentences.slice(i, i + batchSize);
        const batchText = batch.join('\n');
        const data = { input_text: batchText };

        for (let j = 0; j <= retries; j++) {
          const response = await fetch(url, {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify(data),
          });
          if (response.ok) {
            const json = await response.json();
            results.push(json.output_text);
            break;
          } else if (j < retries) {
            console.warn(`retrying batch in ${RETRY_DELAY_MS / 1000} sec`);
            await sleep(RETRY_DELAY_MS);
          } else {
            throw new Error(`2018 splitter batch failed (status ${response.status}): ${JSON.stringify(batch)}`);
          }
        }
      }

      return results.join('\n');
    }

    _cleanUp2018(splitSentencesStr, splitAppearance = ' ') {
      let s = splitSentencesStr;
      s = s.replace(/-\n/g, '\n');                         // remove line-final hyphens
      s = s.replace(/-/g, splitAppearance);                // modify appearance of splits
      s = s.replace(/=/g, '');                             // remove = chars
      s = s.replace(/(^\s*)|(\s*$)/g, '');                 // strip leading/trailing whitespace
      return s.split('\n');
    }

    _restoreSentences(sentences, sentenceCounts) {
      const restored = [];
      let i = 0;
      for (const count of sentenceCounts) {
        restored.push(sentences.slice(i, i + count).join(' '));
        i += count;
      }
      return restored;
    }

    _restorePunctuation(sentences, punctuation, markers) {
      const sentencesCopy = [...sentences];
      const punctuationCopy = [...punctuation];
      const result = [];
      for (const marker of markers) {
        if (marker === 'content') {
          result.push(sentencesCopy.shift());
        } else {
          result.push(punctuationCopy.shift());
        }
      }
      return result.join('');
    }

    async split(
      text,
      fromScheme = null,
      toScheme = null,
      splitterModel = 'dharmamitra_2024_sept',
      preserveCompoundHyphens = PRESERVE_COMPOUND_HYPHENS_DEFAULT,
      preservePunctuation = PRESERVE_PUNCTUATION_DEFAULT,
      preserveDandas = false,
    ) {
      /**
       * Splits sandhi and compounds of multi-line Sanskrit string,
       * passing maximum of maxCharLimit characters to the splitter at a time,
       * and preserving original newlines and punctuation.
       *
       * fromScheme: input transliteration scheme (null = auto-detect).
       * toScheme:   output transliteration scheme (null = IAST, the hub scheme).
       * Processing always happens in IAST; transliteration wraps the call if needed.
       * preserveDandas: passed to the output transliteration when toScheme is set,
       *             so Roman output gets | and || unless true (Indic output keeps । and ॥).
       *             Dandas are always kept through splitting itself,
       *             so with toScheme null the output keeps whatever dandas came in.
       *
       * Returns a Promise<string>.
       */

      // transliterate input to IAST (auto-detects if fromScheme is null)
      // anunāsika flattened to anusvāra, which the splitter model expects
      // dandas kept as is (handled as punctuation below)
      const T = new Transliterator();
      text = T.transliterate(text, fromScheme, 'IAST', undefined, undefined, false, true);

      // save original punctuation
      const { sentences, punctuation, markers } = this._getSentencesAndPunctuation(text);
      if (punctuation.length - sentences.length > 1) {
        throw new Error('Punctuation and sentence count mismatch');
      }

      // split sentences that are too long for the splitter
      const hyphenKey = preserveCompoundHyphens ? 'hyphens' : 'no-hyphens';
      const limitKey = `${splitterModel},${hyphenKey}`;
      const charLimit = this.maxCharLimit[limitKey] || 128;

      const { newTextLines: safeSentences, sentenceCounts } = this._enforceCharLimit(sentences, charLimit);
      const sentencesStr = safeSentences.join('\n');

      let splitSentences;

      if (splitterModel === 'dharmamitra_2024_sept') {
        splitSentences = await this._getDharmamitraSplit(sentencesStr, preserveCompoundHyphens);
      } else if (splitterModel === 'splitter_2018') {
        const splitStr = await this._postString2018(sentencesStr);
        splitSentences = this._cleanUp2018(splitStr);
      } else {
        throw new Error(`Invalid splitter model: ${splitterModel}`);
      }

      // restore sentences split to enforce character limit
      const restoredSentences = this._restoreSentences(splitSentences, sentenceCounts);

      // restore punctuation
      let finalResults;
      if (preservePunctuation && punctuation.length > 0) {
        finalResults = this._restorePunctuation(restoredSentences, punctuation, markers);
      } else {
        finalResults = restoredSentences.join('\n').replace(/_/g, ' ');
      }

      // transliterate output from IAST if requested
      if (toScheme !== null && toScheme.toUpperCase() !== 'IAST') {
        finalResults = T.transliterate(finalResults, 'IAST', toScheme, undefined, undefined, undefined, preserveDandas);
      }

      return finalResults;
    }
  }

  var version$1 = "2.2.1";
  var pkg = {
  	version: version$1};

  // Main entry point for the skrutable JavaScript library
  // Sanskrit text processing toolkit for transliteration, scansion, and meter identification

  // Convenience functions for common use cases
  class Skrutable {
    constructor() {
      this.transliterator = new Transliterator();
      this.scanner = new Scanner();
      this.meterIdentifier = new MeterIdentifier();
      this.splitter = new Splitter();
    }

    /**
     * Transliterate text between schemes
     * @param {string} text - Input text
     * @param {string} fromScheme - Source scheme (IAST, SLP, DEV, etc.)
     * @param {string} toScheme - Target scheme (IAST, SLP, DEV, etc.)
     * @returns {string} Transliterated text
     */
    transliterate(text, fromScheme = null, toScheme = 'IAST') {
      const t = new Transliterator(fromScheme, toScheme);
      return t.transliterate(text);
    }

    /**
     * Perform scansion on Sanskrit text
     * @param {string} text - Sanskrit text to scan
     * @param {string} fromScheme - Input scheme (optional, auto-detected if null)
     * @returns {Verse} Verse object with scansion results
     */
    scan(text, fromScheme = null) {
      return this.scanner.scan(text, fromScheme);
    }

    /**
     * Identify meter of Sanskrit verse
     * @param {string} text - Sanskrit verse text
     * @param {string} fromScheme - Input scheme (optional, auto-detected if null)
     * @param {string} resplitOption - Resplit mode: 'none', 'resplit_max', 'resplit_lite', 'single_pAda'
     * @returns {Verse} Verse object with meter identification
     */
    identifyMeter(text, fromScheme = null, resplitOption = 'resplit_max', resplit_keep_midpoint = false) {
      return this.meterIdentifier.identify_meter(text, resplitOption, resplit_keep_midpoint, fromScheme);
    }

    /**
     * Split sandhi and compounds of Sanskrit text
     * @param {string} text - Sanskrit text to split
     * @param {string} fromScheme - Input scheme (optional, auto-detected if null)
     * @param {string} toScheme - Output scheme (optional, defaults to IAST)
     * @param {string} splitterModel - 'dharmamitra_2024_sept' or 'splitter_2018'
     * @param {boolean} preserveCompoundHyphens - Whether to mark compound boundaries with hyphens
     * @param {boolean} preservePunctuation - Whether to preserve original punctuation
     * @returns {Promise<string>} Split text
     */
    split(text, fromScheme = null, toScheme = null, splitterModel = 'dharmamitra_2024_sept', preserveCompoundHyphens = true, preservePunctuation = true) {
      return this.splitter.split(text, fromScheme, toScheme, splitterModel, preserveCompoundHyphens, preservePunctuation);
    }

    /**
     * Get a formatted summary of scansion and meter identification
     * @param {string} text - Sanskrit verse text
     * @param {string} fromScheme - Input scheme (optional)
     * @param {Object} options - Display options
     * @returns {string} Formatted summary
     */
    analyze(text, fromScheme = null, options = {}) {
      const {
        showWeights = true,
        showMorae = true,
        showGaRas = true,
        showAlignment = true,
        showLabel = true
      } = options;

      const verse = this.identifyMeter(text, fromScheme);
      return verse.summarize(showWeights, showMorae, showGaRas, showAlignment, showLabel);
    }
  }
  const version = pkg.version;

  exports.MeterIdentifier = MeterIdentifier;
  exports.Scanner = Scanner;
  exports.SchemeDetector = SchemeDetector;
  exports.Skrutable = Skrutable;
  exports.Splitter = Splitter;
  exports.Transliterator = Transliterator;
  exports.Verse = Verse;
  exports.meter_melodies = meter_melodies;
  exports.version = version;

}));
