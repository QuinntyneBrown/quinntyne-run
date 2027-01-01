# 020 — Race screen and Sound in the new look

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days

## Goal

Place, order, clock, numbers, gaps and map are read at a glance from a distance, in the new look.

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
- Calls and news keep one live region each, so that a screen reader says them. The regions were replaced before, and could go unsaid.
- Also J04, J10 and J14.
- Checked on 1 January 2027: the states with their mocks, the Sound dialog with YouTube playing and blocked, a whole race on a fast clock, and every panel for overlap at 18 sizes with the longest values. A YouTube failure shows in the dialog and the news.
