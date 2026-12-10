// Configuration settings, loaded from src/skrutable/definitions/config.json,
// which the Python library reads too. Edit the settings there.
import shared from '../../src/skrutable/definitions/config.json' with { type: 'json' };

export const config = shared;

export function loadConfig() {
  return config;
}

export function loadConfigDictFromJsonFile() {
  return config;
}
