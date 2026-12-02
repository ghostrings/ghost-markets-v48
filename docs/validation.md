# Validation scope

## Reproducible checks

`npm ci --offline` installs no third-party packages. `npm test` runs 26 host checks: 22 original tests plus four repository guard tests. `npm start` validates a fixed supplied synthetic plan; `npm run verify` checks the release manifest, nine preserved original file hashes, and the structure/counts of the external pin records. `npm run check` runs all three commands.

The original test imports four application modules absent from the source archive. The offline runner stages the untouched overlay in a temporary directory, substitutes only those missing imports using files in `test-support/`, and removes the stage after use. The byte helper and zero-key sentinel are synthetic; the sentinel is not a cryptographic constant. The test-only action helper is not the application's action encoder. Market validation, plan normalization and movement composition are intentionally unavailable. The 22 tests exercise source behavior with SDK-shaped doubles, not the real SDK or the full application's ABI.

The repository also contains `evidence/offline-host-checks.log`, recorded during packaging with Node 22.16.0. The CI matrix includes Node 22 and 24; remote CI has not yet run.

## Supplied historical evidence

The original `evidence/` files report 22 V4.8 host tests and 56 V4.5/V4.6 regression tests passed in the prior authoring environment. The 56 regression tests are not included in this archive and have not been rerun. They must not be added to the 26 current offline checks as a fresh test count.

## Integrity, not authenticity

All ten entries in the supplied checksum manifest were verified before packaging. The original README was replaced with public release documentation; nine original files remain byte-for-byte unchanged. `provenance/original-SHA256SUMS` records the original manifest, and the release manifest covers the new checkout. Regenerate the release manifest after intentional source changes. The two vendor archives, 592 package files and 12 application files are only represented by pins; their actual bytes cannot be verified without the external workspace. Hash comparison alone is not a security audit or publisher signature.

## Not verified here

Actual SDK execution, live validator/prover/indexer compatibility, the SDK zero-nullifier constant, cryptographic proofs, finalized transaction execution, real wallet integration, full application typecheck, custody security and recovery remain unverified. Production is blocked.
