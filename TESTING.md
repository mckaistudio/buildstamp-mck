# Testing and release gate

RC1 historically passed 9 targeted checks: six behavioral archive/storage checks and three static source checks. Earlier releases reported 66 passing checks across separate test runs. Those counts are historical and may overlap; they are not a fresh full suite result.

The recovered RC1 source and private archive passed file integrity checks. No native browser acceptance has been completed. The following gates remain:

- Local HTML offline demo and download/reopen JSON.
- Native read-only folder picker, before/after QA, added/removed/modified paths and fail-closed cancellation.
- Keyboard focus and accessibility, local storage and raw archive export.
- Search/filter, saved-report batch comparison, and actual print preview.
- Physical-device responsiveness. Full 2 GiB boundary is not benchmarked.

Use disposable synthetic folders for testing. Do not change production extension files. Record failures and not-run checks honestly. Do not tag stable v1.0.0 until acceptance is supported by evidence.
