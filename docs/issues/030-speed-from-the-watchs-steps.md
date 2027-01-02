# 030 — Speed from the watch's steps

**Status:** Completed · **Type:** Slice · **Journey:** J18 · **Effort:** 0.25 days

## Goal

The runner moves when the Garmin watch tells of steps but gives no speed of its own.

## Requirements

- [L2-057](../specs/L2.md#l2-057-speed-from-the-watch) — Speed from the watch

## Design

- [Use a Garmin watch](../detailed-designs/band/use-garmin-watch/README.md)

## Definition of done

- [x] 1. L2-057 updated
- [x] 2. Journeys: N/A, J18 stays at 95% until a whole race is run with the watch
- [x] 3 to 5. Design, mocks and design system: N/A, nothing new is shown
- [x] 6. Detailed design updated
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked by `npm run build` and with a stand-in that sends what the watch sent
- [x] 8. Requirements and this issue updated; pushed to `main`

## Notes

- The owner's words: "Speed is not coming through to the app!"
- **Seen on the owner's Forerunner 165** on 2 January 2027, in Virtual Run, connected to the app in Chrome: a live heart rate of 71 to 92 bpm, and running messages `0000003c`, `0000004b` and `0000002d`. They are a step rate of 60, 75 and 45 with a speed of 0, over a few seconds of moving.
- The app read a rate of 60 as one leg and 75 as both, seconds apart. One watch counts one way, so now it is one leg until the watch tells a rate that one leg cannot reach.
- A later try gave `0066003c` after two seconds of `0000003c`: a speed of 0.4 m/s. So the watch does give a speed of its own, but late, and only now and then in short moves.
- **Not yet known:** how steady its speed is in a longer run, how near it is to the speed from the steps, and that it counts one leg. A jog of 30 seconds or more shows all three.
