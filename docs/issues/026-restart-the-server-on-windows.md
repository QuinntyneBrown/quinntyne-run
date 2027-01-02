# 026 — A deploy on Windows replaces the running server

**Status:** Completed · **Type:** Slice · **Journey:** J15 · **Effort:** 0.25 days

## Goal

After a deploy, https://run.local serves every file of the new version, so the race shows its runners.

## Requirements

- [L2-044](../specs/L2.md) — Install at https://run.local
- [L2-045](../specs/L2.md) — Deploy exactly a commit

## Design

- [Deploy a commit](../detailed-designs/hosting/deploy-commit/README.md) and [local hosting](../local-hosting.md)

## Definition of done

- [x] 1. L2-045 has a new criterion
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 5. Design, mocks and design system: N/A, nothing in the app changes
- [x] 6. Detailed design: N/A, the steps of a deploy are the same. [Local hosting](../local-hosting.md) says what is checked
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked on Windows, see the notes
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- The owner's words: "I DON'T SEE ANY RUNNERS!!!!"
- Stopping the scheduled task ended `conhost.exe` but not the `node.exe` under it. The server from 7:38 kept its old list of file types and answered 404 for every `.glb`, `.webp` and `.woff2`, so there was no 3D world, no pictures and no fonts. The deploy looked only at `version.txt`, and called it good.
- Checked on 1 January 2027: with an outdated route installed, a deploy replaced the server. With nothing to do, it left it alone. Every file of the build answered 200, and a race in Chrome on the owner's tablet showed its runners.
- Not checked: `npm run remove:local` on Windows, which now stops the server in the same way. The Mac's deploy is not changed.
