# 031 — Start once speed and heart rate track

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days

## Goal

The countdown waits until the racer's speed and heart rate are coming in, so the runner is off at GO with no pause.

## Requirements

- [L2-058](../specs/L2.md#l2-058-the-countdown-waits-for-speed-and-heart-rate) — The countdown waits for speed and heart rate
- [L2-015](../specs/L2.md#l2-015-start-line-and-countdown) — Start line and countdown

## Design

- [Start and finish a race](../detailed-designs/race/start-and-finish-race/README.md)

## Definition of done

- [x] 1. L2-015 updated and L2-058 added
- [x] 2. Journeys: J01 stays at 100%. J18 to 100%, since a whole race was run with the watch
- [x] 3. Magic Patterns design: N/A, the start line's own panel with two small cards in the app's colours
- [x] 4. HTML mocks: warming-up and no-heart added to [race](../mocks/pages/race/warming-up.html), and the words of the line changed
- [x] 5. Design system: N/A, there is none
- [x] 6. Detailed design updated
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked by `npm run build` and with stand-ins, see the notes
- [x] 8. Requirements, journeys and this issue updated; pushed to `main`

## Notes

- The owner's words: "app shall establish speed and heart are tracking before the race starts so I don't pause at beginning of race".
- **Cause:** "I'm ready" started the countdown at once, and told the racer to get moving during it. A watch or a band tells of a speed only some seconds after the first steps, so the runner could stand still after GO.
- Speed must hold for 3 seconds, because the watch's first moves gave short bursts with stops between them. A heart rate that does not come would hold up the race for ever, so after 15 seconds at a steady speed the racer may go without it.
- **Checked** with stand-ins for the watch and the band, and with the simulated band: standing still, no heart rate, a signal lost while waiting, the start by itself, full speed 2.5 seconds after GO, and three screen sizes. The whole race, lost signal and band checks of 029 were run again.
- The owner's first whole race with the watch, on 2 January 2027 before this change: 1 km in 7:39, 1,182 steps, 125 bpm. That is 154 steps a minute at 7.8 km/h, which fits a watch that counts one leg, as [030](030-speed-from-the-watchs-steps.md) took it to.
