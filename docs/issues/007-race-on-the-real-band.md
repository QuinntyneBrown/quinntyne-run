# 007 — Race on the real band

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day

## Goal

The racer connects their own smart band, and the steps it counts give the speed that moves them in the race.

## Requirements

- [L2-002](../specs/L2.md) — Connect the real band
- [L2-006](../specs/L2.md) — Get a lost band back
- [L2-008](../specs/L2.md) — Speed from steps
- [L2-010](../specs/L2.md) — Distance matches the steps

## Design

Telo Run's, whose code this is: [its decision on steps and speed](https://github.com/QuinntyneBrown/telo-run/blob/main/docs/adr/0006-steps-move-the-runner.md).

## Definition of done

- [x] 1. L1/L2 requirements updated
- [x] 2. Journeys updated
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, Telo Run's is used and the structure is in [AGENTS.md](../../AGENTS.md)
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). A whole race was run in Chrome on a stand-in for the band instead
- [x] 8. Requirement statuses, journeys and this issue updated; pushed to `main`

## Notes

- Copied from Telo Run at `e753706`: the FitPro messages and the list of allowed writes, the Bluetooth link, the driver, the step tracker and the catching up of distance. Angular and RxJS were taken out.
- Left out: heart rate monitors, which count no steps; remembered bands; recordings for diagnosis; and the setting for stride.
- The stand-in sent the band's messages and hung up every 9 seconds. At 170 steps a minute the speed settled at 10.7 km/h, and the distance matched the steps, also after the signal was lost for 17 seconds.
- **Not yet seen:** a race on the real band. Only the owner can do that.
- Speed is as good as the stride, which is fixed. At 180 steps a minute it is 11.3 km/h, so the fastest rivals are out of reach for now.
