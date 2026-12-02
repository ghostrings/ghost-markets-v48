# Integration prerequisites

V4.8 is additive source for the existing V4.5/FIX1 + V4.6 + FIX9 application. It does not replace the original UI or automatically activate the new library. The V4.8 archive supplies only two application modules, one host test file, manifests, an installer and evidence.

The following are external requirements, not contents of this repository:

- The exact existing application with `GHOST-V45-SHA256SUMS` and all 12 application source pins.
- The two SDK archives and their installed distributions matching `sdk-content-pins.json`: `@heliuslabs/spr` 0.9.0-alpha and `@heliuslabs/zolana-custom-rings` 0.1.0-alpha. Node >=24 is required by the custom-rings SDK. No substitute SDK release is verified.
- A fresh synthetic local fixture retaining the actual in-process reserve ShieldedAddress and matching ViewingKey, creator/platform/trader ShieldedAddresses, selected actual ProofInputUtxo and matching NullifierKey, and authenticated AssetRegistry.
- Matching encrypted genesis checkpoint, canonical market PDAs, deployment, fee payer, FIX9 worker, vault, and compatible local validator, prover and indexers.

The prior Rust fixture retains its keys in Rust; the overlay does not export them. A fresh bootstrap owning the actual SDK custody objects inside the private process is still missing. Previously settled notes are not reusable. Public market bytes alone do not contain the required viewing-key identities.

## Installation boundary

The optional `apply-local.sh` is unchanged. It validates existing files and adds the three files under `overlay/`, without overwriting differing existing files. The test-only modules under `test-support/` are not copied. The installer cannot recreate the external workspace, and it has not been exercised against a real matching workspace in this release.

## Runtime boundary

The local plan path is intended to prepare summary metadata. The candidate path is intended for private operator-side proof preparation. Neither is an HTTP/browser endpoint or an authorization to sign or submit. Do not expose private candidates, keys, note openings or checkpoints to a browser or public service. Real SDK planning/proving, service compatibility, full application typechecking, compatible localnet v1 extension signing, browser settlement and recovery require further verification. No mainnet fallback or production activation.
