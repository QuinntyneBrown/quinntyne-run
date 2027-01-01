# 024 — Settings in the new look

**Status:** Completed · **Type:** Slice · **Journey:** J12 · **Effort:** 1.5 days

## Goal

Difficulty, goals and weight are set on one page that fits beside itself on a wide screen.

## Requirements

- [L2-034](../specs/L2.md) — Every screen size
- [L2-054](../specs/L2.md) — Goal weight

## Design

- [Mocks](../mocks/index.html)
- [Detailed designs](../detailed-designs/README.md)

## Definition of done

Deferred or not applicable steps carry their reason.

- [x] 1. L2 requirements updated where the behaviour changes
- [x] 2. Journeys updated as the work lands
- [x] 3 and 4. Magic Patterns design and HTML mocks: N/A, both exist in [docs/mocks](../mocks/index.html)
- [x] 5. Design system: N/A, there is none. The tokens are in `src/styles/base.css`
- [x] 6. Detailed design: its "Differences from the built app" brought up to date
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked by `npm run build` and in a browser against the mocks
- [x] 8. Requirement statuses, journeys and this issue updated; pushed to `main`

## Notes

- Part of [017](017-every-journey-in-the-new-look.md).
- A refused goal weight or date moves the focus to its field, as the other forms do.
- Also J08, J09 and J13.
- Checked on 1 January 2027: all 18 states by script: every text, value and box position within 2 px of the mock. Also the 12 sizes of L2-034, and the focus after each refusal.
