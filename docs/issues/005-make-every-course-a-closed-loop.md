# 005 — Make every course a closed loop

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.25 days

## Goal

Every course is a closed loop: the race starts and finishes at the same line.

## Requirements

- [L2-011](../specs/L2.md) — Every course is a closed loop

## Definition of done

- [x] 1. L1/L2 requirements updated
- [x] 2. Journeys: N/A, the steps of the journey do not change
- [x] 3 to 6. Design, mocks, design system and detailed design: N/A, the owner waived design in [001](001-race-from-start-line-to-finish.md)
- [x] 7. Acceptance tests: N/A, waived in 001. The loop's shape was measured and a whole lap was raced in a browser
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- `Course` in `src/course/course.ts` joins every shape from its last point back to its first, so a course cannot be added that is not a loop.
- Meadow Loop is still 1 km and flat, so earlier best times still count.
