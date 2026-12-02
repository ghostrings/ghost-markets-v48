#!/usr/bin/env bash
# Optional additive source installer, not an acceptance runner.
set -euo pipefail
[[ $# == 1 ]] || { echo 'Usage: apply-local.sh /absolute/path/to/validated/application' >&2; exit 2; }
KIT=$(cd -- "$(dirname -- "$0")" && pwd -P)
(cd "$KIT" && sha256sum -c SHA256SUMS)
python3 -I -B - "$KIT" "$1" <<'PY'
import hashlib,json,os,sys
from pathlib import Path
kit=Path(sys.argv[1]).resolve(strict=True);app=Path(sys.argv[2]).resolve(strict=True)
def need(ok,msg):
 if not ok: raise SystemExit(msg)
def sha(p):
 need(p.is_file() and not p.is_symlink(),'missing or symlinked file: '+str(p))
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
need(app.is_dir() and (app/'GHOST-V45-SHA256SUMS').is_file(),'validated V45 workspace required')
for n,h in json.loads((kit/'application-source-pins.json').read_text()).items():
 p=app/n;need(p.resolve().is_relative_to(app) and sha(p)==h,'baseline differs: '+n)
for spec in json.loads((kit/'sdk-content-pins.json').read_text()):
 a=app/'vendor/ghost-v4-sdk'/spec['archive'];need(a.resolve().is_relative_to(app) and sha(a)==spec['archiveSha256'],'SDK archive differs: '+spec['name'])
 root=app/'node_modules'/spec['name'];need(root.resolve().is_relative_to(app),'SDK outside app: '+spec['name'])
 for n,h in spec['files'].items():
  p=root/n;need(p.resolve().is_relative_to(root.resolve()) and sha(p)==h,'SDK installed content differs: '+spec['name']+'/'+n)
changes=[]
for src in sorted((kit/'overlay').rglob('*')):
 if not src.is_file():continue
 n=src.relative_to(kit/'overlay');dst=app/n
 need(dst.parent.resolve().is_relative_to(app) and not dst.is_symlink(),'unsafe overlay target: '+str(n))
 if dst.exists():need(sha(src)==sha(dst),'different overlay already present: '+str(n))
 else:changes.append((src,dst))
for src,dst in changes:
 dst.parent.mkdir(parents=True,exist_ok=True)
 with dst.open('xb') as f:f.write(src.read_bytes())
print('GHOST_V48_SDK_CUSTODY_SOURCE_INSTALLED_NOT_RUNTIME_VERIFIED')
print('Production: BLOCKED. No legacy UI activation.')
PY
