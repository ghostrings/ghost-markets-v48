import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { withOfflineStage } from './stage.mjs';
const k = n => n.toString(16).padStart(2, '0').repeat(32);
const slot = (i, asset, amount) => ({ owner: k(i), nullifierPublicKey: k(i+1), asset, amount });
await withOfflineStage(async stage => {
  const { checkFixedPlan } = await import(pathToFileURL(join(stage, 'server/src/ghost-v4-private/v48-local-plan.mjs')).href);
  const asset = k(4), sol = k(0), treeId = 9;
  const inputs = [slot(5, asset, '1000000000000000'), slot(7, sol, '100000000')];
  const outputs = [slot(5, asset, '996776345306117'), slot(5, sol, '100000000'), slot(7, asset, '3223654693883')];
  const preview = { kind: 'preview', state: { version: '1', quote: '97000000', creatorDue: '900000', platformDue: '2100000' }, receipt: ['0','3223654693883','0','0','0','0','3000000'], inputs, outputs };
  const plan = { outputTreeId: treeId, outputs: outputs.map((n,i) => ({ ...n, treeId, anchor: k(i+1) })), transactionHash: k(20), privateTxHash: k(20) };
  const selected = inputs.map((n,i) => ({ note: { ...n, treeId }, nullifier: k(i+11) }));
  console.log(JSON.stringify({ mode: 'OFFLINE_SYNTHETIC_PLAN_CHECK', inputLamports: '100000000', feeBps: 300, ...checkFixedPlan({preview,plan,selected,treeId}), actualSdkExecuted: false, proofGenerated: false, ledgerContacted: false }, null, 2));
});
