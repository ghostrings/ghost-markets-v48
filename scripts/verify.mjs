import { createHash } from 'node:crypto';
import { readFile, lstat } from 'node:fs/promises';
import { resolve, relative, isAbsolute, sep } from 'node:path';
import { root } from './stage.mjs';
const need = (condition, message) => { if (!condition) throw new Error(message); };
const digest = value => createHash('sha256').update(value).digest('hex');
const sha = /^[a-f0-9]{64}$/;
const validPath = path => typeof path === 'string' && !isAbsolute(path) && !path.includes('\\') && path.split('/').every(part => part && part !== '.' && part !== '..');
async function verifyManifest(name, skip = new Set()) {
  const lines = (await readFile(resolve(root, name), 'utf8')).trim().split(/\r?\n/);
  const paths = new Set();
  for (const line of lines) {
    const match = /^([a-f0-9]{64})  (.+)$/.exec(line);
    need(match, 'Malformed manifest line');
    const path = match[2].replace(/^\.\//, '');
    need(validPath(path) && !paths.has(path), 'Invalid or duplicate manifest path: ' + path);
    paths.add(path);
    if (skip.has(path)) continue;
    const full = resolve(root, path);
    const rel = relative(root, full);
    need(rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel), 'Manifest path escapes repository');
    need((await lstat(full)).isFile(), 'Missing or nonregular file: ' + path);
    need(digest(await readFile(full)) === match[1], 'Checksum mismatch: ' + path);
  }
  return paths.size - skip.size;
}
const original = await verifyManifest('provenance/original-SHA256SUMS', new Set(['README.md']));
const release = await verifyManifest('SHA256SUMS');
const application = JSON.parse(await readFile(resolve(root, 'application-source-pins.json'), 'utf8'));
need(Object.entries(application).every(([path, hash]) => validPath(path) && sha.test(hash)), 'Invalid application pin');
const sdks = JSON.parse(await readFile(resolve(root, 'sdk-content-pins.json'), 'utf8'));
need(Array.isArray(sdks) && sdks.length === 2, 'Expected two SDK specifications');
let count = 0;
for (const sdk of sdks) {
  need(validPath(sdk.archive) && sha.test(sdk.archiveSha256) && /^@[^/]+\/[^/]+$/.test(sdk.name), 'Invalid SDK archive pin');
  for (const [path, hash] of Object.entries(sdk.files)) {
    need(validPath(path) && sha.test(hash), 'Invalid SDK file pin: ' + path);
    count++;
  }
}
need(original === 9 && count === 592 && Object.keys(application).length === 12, 'Unexpected provenance counts');
console.log(`Release files: ${release} checksums verified`);
console.log(`Preserved original files: ${original} checksums verified`);
console.log(`External pin records: ${count} SDK files, ${sdks.length} archives, ${Object.keys(application).length} application files (format checked; external bytes not supplied)`);
