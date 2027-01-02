# Start and finish a race

## Overview

A race runs from a standing start to a finish line. The field is eight runners: the racer and seven rivals. GO is the moment the clock starts. The countdown is the three seconds before it.

This feature covers the start line, the countdown, the running of the racer to the line, the finish and leaving early. How the rivals run and how places show belong to [race the field](../race-the-field/README.md). The racer's speed comes from the band, as [derive speed from steps](../../band/derive-speed-from-steps/README.md) describes.

## Description

- [`Race`](../../../../src/race/race.ts) owns the clock, each runner's distance and the ranking. Its `Phase` is `line`, `countdown`, `racing` or `over`. `startCountdown(now)` sets GO 3 s ahead. `advance(now, yourSpeed)` moves nobody before GO, then steps in slices of at most 0.1 s.
- A runner's speed eases towards the target with a time constant of 0.6 s for the racer. A finish time is interpolated within the slice in which the line is crossed. `finishField` runs the other rivals home.
- [`raceScreen`](../../../../src/screens/race-screen.ts) places eight runners on the line, shows the panel with course, laps, distance and field, and reacts to phase changes: `call` shows 3, 2, 1, GO and “Finish!”, and `beep` from [`sounds.ts`](../../../../src/race/sounds.ts) gives the tones.
- [`WarmUp`](../../../../src/band/warm-up.ts) — made when “I'm ready” is pressed, and asked on every frame and band message. It is `ready` after a speed for `STEADY_MS` (3 s) without a stop, and a heart rate. Then `raceScreen` calls `startCountdown`. After `NO_HEART_MS` (15 s) at a steady speed with no heart rate, “Race without heart rate” shows.
- `finish` builds the `Result`, stores it with `save`, and hands over to the result screen after `FINISH_MOMENT_MS` (4,000).
- The start button is disabled and reads “Looking for your band…” while the band is not connected.
- “Leave race” calls `quit` at once. The screen's `leave` cancels the frame loop and timer, stops the music, releases the wake lock and disposes the 3D world. No result is saved before the finish.

### Mocks

- Before GO: [line](../../../mocks/pages/race/line.html), [looking](../../../mocks/pages/race/looking.html), [warming up](../../../mocks/pages/race/warming-up.html), [no heart rate](../../../mocks/pages/race/no-heart.html), [countdown](../../../mocks/pages/race/countdown.html).
- Running and finishing: [default](../../../mocks/pages/race/default.html), [finish](../../../mocks/pages/race/finish.html), [band-lost](../../../mocks/pages/race/band-lost.html).

### Differences from the built app

- The picture is of the app's own place, which [watch the race](../../world/watch-race/README.md) describes. Nothing else differs.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-015`](../../../specs/L2.md#l2-015-start-line-and-countdown) | `L1-004` | Everybody starts together, from a standstill, when the racer is ready. |
| [`L2-016`](../../../specs/L2.md#l2-016-run-and-finish) | `L1-004` | The race is over when the racer crosses the finish line. |
| [`L2-058`](../../../specs/L2.md#l2-058-the-countdown-waits-for-speed-and-heart-rate) | `L1-004` | The racer is already running, and seen to be, before the countdown. |
| [`L2-020`](../../../specs/L2.md#l2-020-leave-a-race) | `L1-004` | The racer can stop at any time. |

## Diagrams

### System context

The band supplies the speed during the race.

![C4 system context for start and finish a race](diagrams/c4-context.png)

### Containers

Results are stored in the browser at the line.

![C4 container view for start and finish a race](diagrams/c4-container.png)

### Components

`raceScreen` drives `Race` from frames and band messages.

![C4 component view for start and finish a race](diagrams/c4-component.png)

### Class structure

`Race` holds eight `Runner` records and knows nothing of screens or 3D.

![Class diagram for start and finish a race](diagrams/class-structure.png)

### Behaviour — count down to go

The countdown starts by itself once the racer is running with a heart rate, and nobody moves before GO.

![Sequence diagram of count down to go for start and finish a race](diagrams/sequence-count-down-to-go.png)

### Behaviour — cross the line

The finish time is worked out between two steps, then the field is run home.

![Sequence diagram of cross the line for start and finish a race](diagrams/sequence-cross-the-line.png)

### Behaviour — leave a race

Leaving stops everything the screen started.

![Sequence diagram of leave a race for start and finish a race](diagrams/sequence-leave-a-race.png)
