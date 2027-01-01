# 010 — Full screen button

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.25 days

## Goal

A button that enters and leaves full screen is always in view, on every screen, as in Ride One.

## Requirements

- [L2-036](../specs/L2.md) — Full screen
- [L2-034](../specs/L2.md) — A layout for every screen

## Design

Ride One's Full screen button: the same icons, names and behaviour.

## Definition of done

- [x] 1. L2 requirement added
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, one button in `src/screens/fullscreen-button.ts`
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Each criterion was checked in Chrome instead, and the layout at 15 sizes from 280 × 653 to 3840 × 2160
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- One button serves every screen, so full screen carries on from the band to the result.
- In the race it sits beside Sound and Leave. To make room, "Leave race" reads "Leave" up to 1100 pixels wide and on short screens.
- While the Sound dialog is open, the button waits behind it like the rest of the race.
- Safari on iPhone has no full screen for pages, so the button is not shown there.
- At 800 × 600 the gaps overlap the map. They did before this change.
