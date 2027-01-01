# 011 — Install at https://run.local on Windows

**Status:** Completed · **Type:** Slice · **Journey:** n/a · **Effort:** 0.25 days

## Goal

`npm run deploy:local` installs the app at https://run.local on the owner's Windows computer, as it does on the Mac.

## Requirements

- [L2-009](../specs/L2.md) — Installed at https://run.local

## Design

See [local hosting](../local-hosting.md).

## Definition of done

- [x] 1. L1 and L2 requirements updated
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 5. Design, mocks and design system: N/A, nothing visible changes
- [x] 6. Detailed design: N/A, what is installed is in [local hosting](../local-hosting.md)
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Installed, redeployed and redeployed by a commit on Windows instead
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- Tutti's gateway on Windows cannot take another site, and an update of Tutti would undo a change to it. So `run.local` has its own server on `127.0.0.2`.
- Not tried yet: `npm run remove:local` on Windows, and a deploy on the Mac through the new `scripts/lib/deploy.mjs`.
