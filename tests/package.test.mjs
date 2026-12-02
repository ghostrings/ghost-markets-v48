import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFile } from 'node:fs/promises';
const stage = process.env.GHOST_V48_TEST_STAGE;
if (!stage) throw new Error('Run npm test to create the isolated test stage');
const load = path => import(pathToFileURL(join(stage,path)).href);
test('test-only sentinel is not presented as a verified SDK constant', async () => {
  const abi = await load('shared/src/ghost-v4/abi.mjs');
  assert.equal(abi.ZERO_KEY_HEX, 'a5'.repeat(32));
  assert.throws(() => abi.bytes('not hex', 32));
});
test('unavailable real market and composition functions fail closed', async () => {
  const {requireMarket} = await load('shared/src/ghost-v4/instructions.mjs');
  const {composeMovement} = await load('server/src/ghost-v4-private/compose.mjs');
  assert.throws(() => requireMarket(), /unavailable/);
  await assert.rejects(composeMovement(), /unavailable/);
});
test('unavailable real normalization functions fail closed', async () => {
  const {normalizePlan,normalizeSelected} = await load('shared/src/ghost-v4/proof-request.mjs');
  assert.throws(() => normalizePlan(), /unavailable/);
  assert.throws(() => normalizeSelected(), /unavailable/);
});
test('production and real SDK execution remain explicitly unverified', async () => {
  const status = JSON.parse(await readFile(new URL('../release-status.json',import.meta.url), 'utf8'));
  assert.equal(status.production, 'BLOCKED');
  assert.equal(status.actualSdkExecution, 'NOT_VERIFIED');
  assert.equal(status.liveLedger, 'NOT_VERIFIED');
  assert.equal(status.browserWallet, 'NOT_VERIFIED');
});
