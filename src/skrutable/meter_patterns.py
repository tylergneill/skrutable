"""
Meter patterns, loaded from definitions/meter_patterns.json, which the JS
library reads too. Edit the data there; this module only puts it into the
shapes the Python code uses (tuple keys, int family keys) and adds helpers.
"""
from skrutable.utils import load_definitions

_defs = load_definitions('meter_patterns.json')

# traditional trisyllabic gaṇas, e.g. 'lgg' -> 'y'
gaRas_by_weights = _defs['gaRas_by_weights']
weights_by_gaRa = {v: k for k, v in gaRas_by_weights.items()}

def expand_gaRa_pattern(gaRa_str):
	"""Expand a gaṇa string (no regex) to an lg weight string, e.g. 'yg' -> 'lggg'.
	A trailing single g or l (the final anceps) passes through unchanged."""
	return ''.join(weights_by_gaRa.get(ch, ch) for ch in gaRa_str)

def choose_heavy_gaRa_pattern(gaRa_pattern):
	"""Pick the heavy form of the final anceps, e.g. '...(g|l)' -> '...g', '...(r|B)' -> '...r'."""
	return gaRa_pattern[:-5] + gaRa_pattern[-4]

# anuṣṭubh: {'even': regex, 'odd': {regex: label}}
anuzwuB_pAda = _defs['anuzwuB_pAda']

# faulty anuṣṭubh pādas: {'odd'|'even': {regex: (label, problem_syllables, rule)}}
anuzwuB_pAda_asamIcIna = {
	side: {pattern: (d['label'], d['problem_syllables'], d['rule']) for pattern, d in by_pattern.items()}
	for side, by_pattern in _defs['anuzwuB_pAda_asamIcIna'].items()
}

# {syllables per pāda: family name}
samavftta_family_names = {int(k): v for k, v in _defs['samavftta_family_names'].items()}

# {syllables per pāda: {gaṇa regex: meter name}}, with an empty dict for every
# length from 0 to 70, so that lookups by pāda length never fail
_samavfttas = {int(k): v for k, v in _defs['samavfttas_by_family_and_gaRa'].items()}
samavfttas_by_family_and_gaRa = {n: _samavfttas.get(n, {}) for n in range(71)}

all_known_samavRttas = [name for family in samavfttas_by_family_and_gaRa.values() for name in family.values()]

# {(odd-pāda weights, even-pāda weights): label}
ardhasamavftta_by_odd_even_weights = {(a['odd'], a['even']): a['label'] for a in _defs['ardhasamavfttas']}

# {(gaṇas of pāda 1, 2, 3, 4): label}
vizamavftta_by_4_tuple = {tuple(v['pAdas']): v['label'] for v in _defs['vizamavfttas']}

# [[std_ardha_morae, name, gaṇa 6 morae in ardha 1, in ardha 2, quarter label, quarter morae], ...]
jAtis_by_ardha_morae = [
	[j['std_ardha_morae'], j['name'], j['gaRa_6_morae'][0], j['gaRa_6_morae'][1], j['quarter_label'], j['quarter_morae']]
	for j in _defs['jAtis']
]

mAtragaNa_names = _defs['mAtragaNa_names']
meter_melodies = _defs['meter_melodies']
