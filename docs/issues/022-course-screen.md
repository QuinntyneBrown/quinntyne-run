# 022 — Course screen in the new look

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 1 days

## Goal

The course fills half the screen, seen from above, beside the laps, your times and today's goal.

## Requirements

- [L2-034](../specs/L2.md) — Every screen size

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
- The map on the card is named "Map of Meadow Loop", as no runners are on it.
- Also J07 and J09.
- Checked on 1 January 2027: every state against its mock, and the 12 sizes of L2-034. The level shown after a change in Settings is checked with 024.
