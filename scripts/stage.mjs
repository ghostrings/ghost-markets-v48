import { cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = fileURLToPath(new URL('../', import.meta.url));
export async function withOfflineStage(use) {
  const stage = await mkdtemp(join(tmpdir(), 'ghost-v48-host-'));
  try {
    await cp(join(root, 'overlay'), stage, { recursive: true });
    const shared = join(stage, 'shared', 'src', 'ghost-v4');
    await mkdir(shared, { recursive: true });
    await cp(join(root, 'test-support/shared'), shared, { recursive: true });
    await cp(join(root, 'test-support/server/compose.mjs'), join(stage, 'server/src/ghost-v4-private/compose.mjs'));
    return await use(stage);
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}
