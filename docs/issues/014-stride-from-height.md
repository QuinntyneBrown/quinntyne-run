# 014 — Stride from height

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.1 days

## Goal

The height in the settings sets the length of the racer's steps, so that their speed fits them.

## Requirements

- [L2-002](../specs/L2.md) — Speed from the band
- [L2-014](../specs/L2.md) — Weight and height

## Design

One line under the height says what it does.

## Definition of done

- [x] 1. L2 requirements updated
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, one function in `src/band/step-tracker.ts`
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Speeds were checked through the app's own code and in Chrome instead
- [x] 8. Requirement statuses and this issue updated; pushed to `main`

## Notes

- The stride is 75 cm walking and 105 cm running for 175 cm, as in Telo Run, and grows and shrinks in proportion to the height. It is still an estimate.
- The owner chose this knowing that earlier times, such as 9:34.3, were run with the stride of 175 cm. They are kept as they were.
- It replaces the note in [013](013-settings-weight-height-and-difficulty.md) that height does not change the speed.
