// Prints one line saying how many shared test cases the JS still gets wrong,
// grouped by kind, e.g.
//   JS: 205 shared cases still behind Python (172 transliterate, 5 scan, 28 identify_meter)
//
// jest runs those cases (listed in tests/shared_cases_known_gaps.json) as
// expected failures, so a green `npm test` says nothing about how far behind
// the JS is. `make test-js` runs this after the tests so the count is visible.
// Run from js/.

import { readFileSync } from 'node:fs';

const gapsFile = new URL('../tests/shared_cases_known_gaps.json', import.meta.url);
const ids = JSON.parse(readFileSync(gapsFile, 'utf8')).gaps;

// Case ids start with their kind: "transliterate/IAST-DEV/gita_1_1".
const byKind = {};
for (const id of ids) {
  const kind = id.split('/')[0];
  byKind[kind] = (byKind[kind] || 0) + 1;
}
const parts = Object.entries(byKind).map(([kind, n]) => `${n} ${kind}`).join(', ');

if (ids.length === 0) {
  console.log('JS: all shared cases match Python');
} else {
  console.log(`JS: ${ids.length} shared cases still behind Python (${parts})`);
}
