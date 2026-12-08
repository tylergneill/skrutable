// Rebuild tests/shared_cases_known_gaps.json from the shared cases the JS
// library currently fails.
//
// Run with `npm run update-known-gaps` after changing the JS library or
// regenerating the shared cases (make shared-cases at the repo root).
// Review the diff: ids leaving the list are gaps you closed; ids joining it
// are new mismatches, which should be on purpose.

import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const jsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const gapsFile = path.join(jsRoot, 'tests', 'shared_cases_known_gaps.json');
const report = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'gaps-')), 'report.json');

try {
  execFileSync('npx', ['jest', 'tests/shared_cases.test.js', '--json', '--outputFile', report], {
    cwd: jsRoot,
    env: { ...process.env, SHARED_CASES_IGNORE_GAPS: '1' },
    stdio: 'ignore',
  });
} catch {
  // jest exits non-zero whenever a case fails, which is expected here.
}

const results = JSON.parse(fs.readFileSync(report, 'utf8'));
const failed = results.testResults
  .flatMap((file) => file.assertionResults)
  .filter((a) => a.status === 'failed')
  .map((a) => a.title)
  .filter((title) => title !== 'every known gap names an existing case')
  .sort();

const data = {
  about: 'Shared case ids (tests/shared_cases/ at the repo root) where the JS library does not match Python yet. They run as expected failures. Rebuild with: npm run update-known-gaps',
  gaps: failed,
};
fs.writeFileSync(gapsFile, JSON.stringify(data, null, 1) + '\n');
console.log(`${failed.length} known gaps written to ${path.relative(jsRoot, gapsFile)}`);
