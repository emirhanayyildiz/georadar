'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('external earthquake labels are rendered as text, never HTML', () => {
  assert.doesNotMatch(html, /\.innerHTML\s*=/);
  assert.match(html, /place\.textContent\s*=\s*q\.place/);
  assert.match(html, /document\.createTextNode\([^)]*q\.place[^)]*\)/);
});

test('earthquake values are inserted through DOM text nodes', () => {
  assert.match(html, /depth\.textContent\s*=\s*\`Derinlik:/);
  assert.match(html, /time\.textContent\s*=\s*timeAgo\(q\.time\)/);
  assert.match(html, /document\.createTextNode\(\`Derinlik:/);
});
