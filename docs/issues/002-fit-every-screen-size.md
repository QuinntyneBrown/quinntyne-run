# 002 — Fit every screen size

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days

## Goal

The app fits and reads well from a tablet, upright or sideways, to a large desktop. Phones work too, but are not a priority.

## Requirements

- [L2-034](../specs/L2.md) — A layout for every screen
- [L2-035](../specs/L2.md) — Grow with the screen

## Definition of done

- [x] 1. L1/L2 requirements added
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 6. Design, mocks, design system and detailed design: N/A, the owner waived design in [001](001-race-from-start-line-to-finish.md)
- [x] 7. Acceptance tests: N/A, waived in 001. Whole races were played in a browser at eleven sizes, checking for overlaps, clipping and small buttons
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- Sizes in `src/styles.css` are in rem, and the root size follows the screen. Use rem for anything new.
