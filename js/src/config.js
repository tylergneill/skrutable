// Configuration settings, loaded from src/skrutable/definitions/config.json,
// which the Python library reads too. Edit the settings there.
import shared from '../../src/skrutable/definitions/config.json' with { type: 'json' };

// --- Older JS settings, which go once the JS catches up with Python (step 4).
// --- The scores are for names that meter_identification.js still uses and
// --- Python has replaced. The separators keep the JS's old spaces around
// --- / | ।: with Python's, one shared viṣamavṛtta case fails in the JS,
// --- because its verse gets resplit into even pādas.
const jsOnlyMeterScores = {
  "anuṣṭup, full, both halves perfect": 9,
  "anuṣṭup, full, one half perfect, one imperfect": 7,
  "anuṣṭup, half, single half perfect": 9,
  "ardhasamavṛtta, perfect, unknown": 6,
  "upajātiḥ, perfect": 7,
  "upajātiḥ, imperfect": 6,
  "upajātiḥ, non-triṣṭubh, perfect": 5,
  "upajātiḥ, triṣṭubh-jagatī-saṃkara, perfect": 4,
  "upajātiḥ, non-triṣṭubh, imperfect": 3,
};

export const config = {
  ...shared,
  "disable_non_trizwuB_upajAti": true, // Python: allow_only_trizwuB_and_jagatI_upajAti
  "additional_pAda_separators": ["\t", ";", ",", " / ", " | ", " । "],
  "meter_scores": { ...jsOnlyMeterScores, ...shared.meter_scores },
};

export function loadConfig() {
  return config;
}

export function loadConfigDictFromJsonFile() {
  return config;
}
