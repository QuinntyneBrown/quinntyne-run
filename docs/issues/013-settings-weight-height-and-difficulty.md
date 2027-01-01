# 013 — Settings: weight, height and difficulty

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days

## Goal

A settings screen where the racer keeps their weight and height, sees the weight they have lost, and sets how fast the other runners are on a thermometer from 0 to 10.

## Requirements

- [L2-014](../specs/L2.md) — Set the difficulty
- [L2-031](../specs/L2.md) — Enter weight and height
- [L2-032](../specs/L2.md) — See the weight lost
- [L2-033](../specs/L2.md) — Reach the settings

## Design

One new screen in the style of the others.

## Definition of done

- [x] 1. L1 and L2 requirements added
- [x] 2. Journeys: N/A, the journey does not change. Settings are beside it
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, the structure is in [AGENTS.md](../../AGENTS.md)
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Each criterion was checked in Chrome instead, the layout at 15 sizes, and the field's times at levels 0, 1, 5 and 10
- [x] 8. Requirement statuses and this issue updated; pushed to `main`

## Notes

- Each level makes every rival 5% faster. The fastest takes about 8:00 at level 0, 6:24 at 5 and 5:20 at 10, which is about the speed of 180 running steps a minute.
- Weight lost is the first weight entered less the last. It is not worked out from calories.
- Height gives the BMI and nothing else. It does not change the stride, so it does not change the racer's speed.
- A best time counts at any level, because it is the racer's own time.
