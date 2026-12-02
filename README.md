# GHOST Markets V4.8

SDK custody and private candidate preparation for the GHOST Markets Solana Privacy Rings research project.

**Status: source integration with reproducible offline host tests. Production blocked.** This is an additive integration for the V4.5/FIX1 + V4.6 + FIX9 application, not the complete application, an independently verified SDK implementation, a live AMM, or a deployable custody service.

## Quick start

Requirements: Node.js 22.16.0 or later and npm. Node.js 24 LTS is recommended; the real custom-rings SDK requires Node >=24. No npm dependencies, wallet, RPC, validator, prover, or API key are needed for the offline commands.

```sh
git clone https://github.com/ghostrings/ghost-markets-v48.git
cd ghost-markets-v48
npm ci --offline
npm start
npm test
npm run verify
```

Run the complete offline check in one command:

```sh
npm run check
```

`npm test` runs the 22 supplied host tests and four packaging/guard tests. It copies the original overlay into a disposable temporary directory and fills only the missing import interfaces with explicitly synthetic test modules. The real application functions are unavailable and fail closed. No SDK distribution is installed, no proof is generated, and no transaction is signed or submitted. The demo calls the original `checkFixedPlan` against a fixed synthetic plan; it does not calculate an independent market quote or call the real SDK planner.

The GitHub Actions workflow runs the same offline checks on Node 22 and 24. A green check is not a security audit or native runtime acceptance result.

## What V4.8 adds

- **Scoped reserve custody:** source adapter combining `LocalKeys` and `LocalRingKeys` with caller-held reserve viewing material, identity checks and cleanup after an awaited callback.
- **Fixed first-buy plan preparation:** source entry point for a fresh local synthetic genesis fixture; checks the checkpoint, finalized market and deployment, then compares planned slots to the existing economic preview.
- **Private proof-candidate preparation:** source integration with the existing application proof pipeline and SDK client, intended to keep one plan commitment across application and native proof preparation. No signing or submission is performed by these entry points.
- **Local transport policy:** finalized account reads, restricted local RPC requests, and routing for the pinned ring-indexer reads. The host tests exercise representative allowed and refused requests with synthetic transports.
- **Dependency provenance:** pins for two SDK archives, 592 SDK package files and 12 existing application files. The archive and application bytes themselves are not included.

## Synthetic demo

The supplied fixed reference is a 0.1 SOL first buy at a 3% fee tier. `npm start` checks the preview and plan shape and reports metadata only.

| Field | Reference |
| --- | ---: |
| Input | 100,000,000 lamports |
| Principal | 97,000,000 lamports |
| Fee | 3,000,000 lamports |
| Creator fee due | 900,000 lamports |
| Platform fee due | 2,100,000 lamports |
| Token output | 3,223,654,693,883 raw units |
| Inputs / outputs | 2 / 3 |
| Successor version | 1 |

These are supplied synthetic reference values, not a live quote, verified proof or market execution.

## Repository map

| Path | Purpose |
| --- | --- |
| `overlay/` | Unchanged V4.8 custody and plan/candidate source plus original host tests. |
| `scripts/` | Offline staging, test runner, plan-check demo and SHA-256 verification. |
| `test-support/` | Test-only substitutes for missing application imports; never deployed or installed into the real application. |
| `tests/` | Packaging and fail-closed checks. |
| `application-source-pins.json` | 12 pinned application source file identities. |
| `sdk-content-pins.json` | Two SDK archive identities and 592 package file hashes. |
| `apply-local.sh` | Original optional additive installer for the exact existing application. |
| `evidence/` | Supplied historical logs and separately recorded offline checks. |
| `provenance/` | Original archive identity and preserved source checksum manifest. |
| `docs/` | Integration prerequisites and validation boundaries. |

## Optional integration into an existing workspace

Only use this command with the exact existing application and both pinned SDK distributions already installed. Bash, Python 3.11+ and GNU sha256sum are required for the installer.

```sh
npm run install:overlay -- /absolute/path/to/validated/application
```

The installer checks package integrity, existing application pins, SDK archive hashes and installed file hashes before adding the three overlay files. It refuses differing existing overlay files. It does not install dependencies, activate the UI, generate proofs, start a validator or execute ledger transactions. It is not needed for npm tests. See [integration prerequisites](docs/integration.md).

## Validation and release scope

See [validation](docs/validation.md), [security](SECURITY.md), and [release status](release-status.json). The full application, real SDK, native proof execution, live ledger, browser wallet and interrupted-ledger recovery have not been independently verified by the offline harness. A fresh local fixture with in-process SDK custody remains required. Do not deploy or use real funds.

Source distribution terms have not been selected for this package; see [license notice](LICENSE-NOTICE.md).
