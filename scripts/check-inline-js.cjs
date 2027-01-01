'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attributes, body]) => !/\bsrc\s*=/i.test(attributes) && body.trim());

if (blocks.length === 0) {
  throw new Error('No inline JavaScript blocks found in index.html');
}

for (let index = 0; index < blocks.length; index += 1) {
  const file = path.join(os.tmpdir(), 'georadar-inline-' + index + '.js');
  fs.writeFileSync(file, blocks[index][2]);
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  fs.rmSync(file, { force: true });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || 'JavaScript syntax check failed.\n');
    process.exit(result.status || 1);
  }
}

console.log('GeoRadar inline JavaScript syntax check passed.');
