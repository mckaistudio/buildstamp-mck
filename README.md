# BuildStamp MCK

**Offline build fingerprinting and manual QA records for unpacked Chrome extensions.**

BuildStamp MCK is a single-file HTML utility developed by MCK AI Studio. It compares the bytes and relative paths of builds, separately from human-entered test outcomes. No install, server, paid API, account, or telemetry is required.

## Release status

**v1.0.0-rc1 (preview).** Native Chrome acceptance remains pending. This is not a stable release or independent proof of extension behavior.

## Quick start

1. Download `BuildStamp_MCK.html` from this repository and open it locally in desktop Chrome or Edge.
2. Select **Run offline demo**. Two synthetic builds have version 1.0.0; popup.js changes.
3. Save the JSON report outside your build folder and reopen it.
4. For real testing, scan before QA, record manual outcomes, and scan the same folder after QA.
5. Compare later folders or saved reports, filter changed paths, and print manual evidence as needed.

### What the demo proves

The before and after snapshots match. The later sample changes only `popup.js` while the version stays the same. The example Pass, Fail and Not run labels are synthetic. A matching fingerprint alone cannot tell you whether a popup works.

With Node.js 22+ in a trusted checkout, run `node check-demo.mjs`. It runs the embedded core checks, saves and reopens a report in memory and verifies the changed path and manual labels. Browser file selection and printing still need a human check.

## Features

- SHA-256 per file and deterministic folder fingerprint; relative paths.
- Before/after QA with separate Pass, Fail and Not run outcomes.
- Versioned JSON import/export with strict validation.
- Explicit added, removed and modified paths; batch saved-report comparisons.
- Chunked large-file reads, progress, cancellation, and bounded list rendering.
- Opt-in local archive and raw recovery export; print report.
- Offline synthetic demonstration.

## Limits and privacy

Native directory access and Web Crypto must be available. Files over 2 GiB, root manifests over 1 MiB, folders over 50,000 entries and reports over 32 MiB are rejected. A scan is not a forensic disk snapshot. Empty directories are excluded. Use stable folders; edits restored between observations may be missed. Unsigned reports are editable and cannot authenticate a person or prove live Chrome behavior. Local archive storage is subject to browser support and quota. Raw archive backup is not a directly importable QA report. Never enter credentials or publish confidential QA records.

## Development and tests

Open the HTML to use the built-in synthetic self-checks. With an existing Node.js 22+ installation, run `node test.mjs` from this directory for RC1 storage and static checks. No additional packages are needed. See TESTING.md for evidence boundaries.

## Licensing

Released under the MIT License; see [LICENSE](LICENSE). The third-party projects consulted during research served as design references only; the implementation is original.

