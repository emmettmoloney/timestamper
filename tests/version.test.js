import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const versionIn = path => readFileSync(new URL(path, import.meta.url), 'utf8').match(/^const VERSION = '([^']+)';/m)?.[1];

test('the version shown in Settings matches the offline cache version', () => {
  assert.ok(versionIn('../sw.js'));
  assert.equal(versionIn('../js/app.js'), versionIn('../sw.js'));
});
