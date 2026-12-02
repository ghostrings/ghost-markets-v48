import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { root, withOfflineStage } from './stage.mjs';
await withOfflineStage(stage => {
  const result = spawnSync(process.execPath, ['--test', join(stage, 'tests/ghost-v4/v48-custody.test.mjs'), join(root, 'tests/package.test.mjs')], {
    cwd: root, stdio: 'inherit', env: { ...process.env, GHOST_V48_TEST_STAGE: stage }
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
});
