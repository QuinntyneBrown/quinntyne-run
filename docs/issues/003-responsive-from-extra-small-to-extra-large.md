# 003 — Responsive from extra small to extra large

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days

## Goal

The app works on any screen, from the smallest phone to the largest display. This widens [002](002-fit-every-screen-size.md), which covered 390 pixels to 4K.

## Requirements

- [L2-034](../specs/L2.md) — A layout for every screen
- [L2-035](../specs/L2.md) — Grow with the screen

## Definition of done

- [x] 1. L1/L2 requirements updated
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 6. Design, mocks, design system and detailed design: N/A, the owner waived design in [001](001-race-from-start-line-to-finish.md)
- [x] 7. Acceptance tests: N/A, waived in 001. Six screens were checked in a browser at 24 sizes, with the longest text in every race panel
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- Sizes checked: 280×653 up to 7680×4320, including phones on their side and 5120×1440.
- There are three layouts: upright phone, short and wide, and everything larger. Upright tablets adjust the last one.
