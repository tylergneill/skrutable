from skrutable import phonemes
from skrutable import scheme_maps
from skrutable import scheme_detection
from skrutable.scheme_detection import SchemeDetector
from skrutable import virAma_avoidance
from skrutable.config import load_config_dict_from_json_file
import re

# load config variables
config = load_config_dict_from_json_file()
DEFAULT_SCHEME_IN = config["default_scheme_in"] # e.g. "auto"
DEFAULT_SCHEME_OUT = config["default_scheme_out"] # e.g. "IAST"
AVOID_VIRAMA_INDIC_SCRIPTS_DEFAULT = config["avoid_virama_indic_scripts"] # e.g. True
AVOID_VIRAMA_NON_INDIC_SCRIPTS_DEFAULT = config["avoid_virama_non_indic_scripts"] # e.g. False

# Nasalized semivowel (y, l, v), e.g. the first l of devān + loke.
# Phonetically the nasalization belongs to the semivowel (strict SLP devAl~loke),
# but IAST, ISO 15919, and Indic scripts all write the sign on the preceding vowel
# (devām̐lloke, देवाँल्लोके). skrutable follows that practice, also internally:
# its SLP ~ means "candrabindu as written", so the parked form is devA~lloke.
# Any sign found on the semivowel itself (l~, l̃, lm̐, ल्ँ, also anusvāra lṃ, ल्ं)
# is therefore moved to before the semivowel.
_re_nasal_sign_on_semivowel = re.compile(r'([ylv])[~M]')

# Set versions of the phoneme lists, for constant-time membership tests in
# linear_preprocessing(); "x in some_list" walks a list of ~120 characters
# for every character of the text.
_CONSONANTS_SLP_AND_INDIC = frozenset(phonemes.SLP_and_indic_consonants)
_CONSONANTS_SLP = frozenset(phonemes.SLP_consonants)
_PREEMPT_VIRAMA = frozenset(phonemes.vowels_that_preempt_virAma)
_VOWELS_WITH_MATRAS = frozenset(phonemes.SLP_vowels_with_mAtrAs)


class Transliterator():
	"""
	User-facing agent-style object.

	Can be used with only default settings (see config.py),
	or with manually passed override settings.

	Main method transliterate() accepts and returns string.
	"""

	def __init__(self, from_scheme=None, to_scheme=None):

		self.contents = None

		if from_scheme == None:
			from_scheme = DEFAULT_SCHEME_IN  # now auto
		from_scheme = from_scheme.upper()
		self.scheme_in = from_scheme

		if to_scheme == None:
			to_scheme = DEFAULT_SCHEME_OUT
		to_scheme = to_scheme.upper()
		self.scheme_out = to_scheme


	def set_detected_scheme(self):
		"""Internal method.

		Detection finds nothing only in empty text, which reads the same in
		every scheme, so IAST stands in for it there.
		"""
		SD = SchemeDetector()
		detected = SD.detect_scheme(self.contents)
		self.scheme_in = detected if detected is not None else 'IAST'

	def map_replace(self, from_scheme, to_scheme):
		"""
		Internal method.

		Performs simple series of global regex replacements for transliteration.

		Result returned via updated self.contents.
		"""
		map = scheme_maps.by_name[from_scheme + '_' + to_scheme]
		for (char_in, char_out) in map:
			self.contents = self.contents.replace(char_in, char_out)


	def avoid_virAmas(self):
		"""
		Internal method.

		Performs simple series of global regex replacements for avoiding virāma.

		Result returned via updated self.contents.
		"""
		for pattern in virAma_avoidance.replacements:
			self.contents = re.sub(pattern, r'\1\2', self.contents)

	def linear_preprocessing(self, from_scheme, to_scheme):
		"""
		Internal method.

		Manages inherent short 'a' vowel and virāma for Indic schemes <<>> SLP,
		paying special attention to positions immediately after consonants.

		Also manages distinction between initial and mātrā vowel forms.

		Indic-SLP hybrid result returned via updated self.contents,
		to be further processed by simple map replacement.
		"""

		if from_scheme in scheme_maps.indic_schemes and to_scheme == 'SLP':
			char_to_ignore = phonemes.virAmas[from_scheme]
			char_to_add = 'a'
		elif from_scheme == 'SLP' and to_scheme in scheme_maps.indic_schemes:
			char_to_ignore = 'a'
			char_to_add = phonemes.virAmas[to_scheme]
		else: return

		# None when going Indic -> SLP; a vowel needing a mātrā is then dropped,
		# as before (the old code caught the resulting KeyError).
		mAtrAs = phonemes.vowel_mAtrA_lookup.get(to_scheme)

		content_in = self.contents
		pieces = [] # output pieces, joined once at the end (cheaper than +=)
		append = pieces.append
		prev_is_consonant = False
		prev_char = ''
		for curr_char in content_in:

			if prev_is_consonant:
				# only need special action after consonants

				if curr_char == char_to_ignore:
					# from DEV: virāma
					# from SLP: 'a'
					pass

				elif curr_char not in _PREEMPT_VIRAMA:
					# from Indic: not vowel mātrā, therefore need 'a'
					# from SLP: not vowel, therefore need virāma
					# could also be other things (e.g. vowel, whitesp., punct.)
					append(char_to_add)
					append(curr_char)

				elif curr_char in _VOWELS_WITH_MATRAS:
					# from SLP: any vowel except 'a', therefore need mātrā
					if mAtrAs is not None: # being careful of stray characters
						append(mAtrAs[curr_char])

				else:
					# from Indic: vowel mātrā (only possibility left)
					append(curr_char)

			else:
				# whenever preceding is non-consonant (e.g. vowel, whitesp., punct.)
				append(curr_char)

			prev_char = curr_char
			prev_is_consonant = curr_char in _CONSONANTS_SLP_AND_INDIC

		if from_scheme == 'SLP' and prev_char in _CONSONANTS_SLP:
			# found line-final SLP consonant when transliterating to Indic script, therefore final virāma needed
			append(phonemes.virAmas[to_scheme])
		elif from_scheme in scheme_maps.indic_schemes and prev_is_consonant:
			# found line-final Indic consonant when transliterating to SLP, therefore final 'a' needed
			append('a')

		self.contents = ''.join(pieces) # hybrid

	def normalize_anunasika(self, to_scheme, preserve_anunasika):
		"""
		Internal method.

		Normalizes SLP ~ (anunāsika) to M (anusvāra)
		when preserve_anunasika is False, and always for IASTREDUCED.
		Schemes without an anunāsika representation (HK, VH, WX)
		otherwise just pass SLP ~ through.

		The sign is always already on the vowel by this point
		(see _re_nasal_sign_on_semivowel), so this is a plain substitution (A~ → AM).
		"""
		if to_scheme == 'IASTREDUCED' or not preserve_anunasika:
			self.contents = self.contents.replace('~', 'M')

	def normalize_dandas(self, to_scheme, preserve_dandas):
		"""
		Internal method.

		Converts Unicode dandas (। U+0964, ॥ U+0965) to | and ||
		for non-Indic (roman) output schemes, unless preserve_dandas is True.
		"""
		if to_scheme in scheme_maps.indic_schemes or preserve_dandas:
			return
		self.contents = self.contents.replace('\u0965', '||').replace('\u0964', '|')

	def transliterate(
			self,
			cntnts,
			from_scheme=None,
			to_scheme=None,
			avoid_virama_indic_scripts: bool = AVOID_VIRAMA_INDIC_SCRIPTS_DEFAULT,
			avoid_virama_non_indic_scripts: bool = AVOID_VIRAMA_NON_INDIC_SCRIPTS_DEFAULT,
			preserve_anunasika: bool = True,
			preserve_dandas: bool = False,
	):
		"""
		User-facing method.

		Manual specification of input and output schemes is optional here,
		as it was when calling the constructor,
		but this is the last chance to do so,
		otherwise input scheme is auto-detected
		and fixed output scheme is chosen by default (see config.json).

		Executes transliteration via SLP,
		including linear preprocessing in case of DEV.

		Anunāsika (candrabindu): preserved by default,
		or flattened to anusvāra if preserve_anunasika is False.
		IAST output uses m̐, which is two codepoints:
		m (U+006D) + combining candrabindu (U+0310).
		IAST input also accepts any letter + tilde (ã, l̃),
		combining (U+0303) or precomposed.
		The sign is always written after the vowel, as in practice:
		devān + loke is devām̐lloke / देवाँल्लोके (SLP devA~lloke),
		and a sign given on the semivowel itself
		(devāl̃loke, devālm̐loke, strict SLP devAl~loke) is moved there.

		Dandas: for non-Indic (roman) output, Unicode । and ॥
		are converted to | and || by default,
		or left as is if preserve_dandas is True.
		Indic-script output always keeps them as is.

		Result returned via updated self.contents
		and also directly as string.
		"""

		if from_scheme == "IASTREDUCED":
			return cntnts

		self.contents = cntnts

		# uppercase; None means "keep whatever self.scheme_in was set to"
		# (default constructor sets it to 'AUTO' via config, so omitting
		# from_scheme here still triggers auto-detection in the common case)
		if from_scheme is not None:
			self.scheme_in = from_scheme.upper()
		if to_scheme is not None:
			self.scheme_out = to_scheme.upper()

		# looks for auto-detect keywords
		if self.scheme_in in scheme_detection.auto_detect_synonyms:
			self.set_detected_scheme()

		# transliterate first to hub scheme SLP
		self.linear_preprocessing(self.scheme_in, 'SLP')
		self.map_replace(self.scheme_in, 'SLP')
		# park any nasal sign written on a semivowel onto the preceding vowel (Al~l → A~ll)
		self.contents = _re_nasal_sign_on_semivowel.sub(r'~\1', self.contents)

		# normalize anunāsika (~) to anusvāra (M) unless preserving
		self.normalize_anunasika(self.scheme_out, preserve_anunasika)

		# avoid undesirable virāmas specified in virāma_avoidance.py
		if 	(
				self.scheme_out in scheme_maps.indic_schemes
				and avoid_virama_indic_scripts == True
			) or (
				self.scheme_out not in scheme_maps.indic_schemes
				and avoid_virama_non_indic_scripts == True):
			self.avoid_virAmas()

		# then transliterate to desired scheme
		self.linear_preprocessing('SLP', self.scheme_out)
		self.map_replace('SLP', self.scheme_out)

		# convert Unicode dandas to ASCII pipes for roman output unless preserving
		self.normalize_dandas(self.scheme_out, preserve_dandas)

		return self.contents
