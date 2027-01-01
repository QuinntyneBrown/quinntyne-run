# Review a result

## Overview

The result is the screen that follows a finished race. It tells the racer their place and time, how the whole field did, how they ran, and whether they got better.

A **best** is the racer's fastest earlier time for the same kind of race: the same course, number of laps and kind of band, real or simulated. The difficulty level does not separate kinds. A **split** is the clock time at each 100 m, which the race records for the racer.

## Description

- `finish` in [`race-screen.ts`](../../../../src/screens/race-screen.ts) builds the `Result` from the race and the band: rank, time, splits, average and top heart rate, top speed, and the steps and calories counted from GO. It stores it with `save`, then after `FINISH_MOMENT_MS` calls `finished` with the standings that `Race.finishField` returns.
- `resultScreen` in [`result-screen.ts`](../../../../src/screens/result-screen.ts) renders the verdict against `before`, the next target, the field with each gap (`signed`), the numbers under “Your run”, the lap times and the last six races of the kind.
- `lapTimes` in [`race.ts`](../../../../src/race/race.ts) turns the splits into the time of each lap. The fastest is marked.
- `results` in [`history.ts`](../../../../src/progress/history.ts) returns the races of one kind, oldest first. The screen takes the last six and reverses them.
- `leaderboard`, `goalCard` and `medal` add the leaderboard, today's distance and the new badges. [Keep and rank results](../keep-and-rank-results/README.md), [meet the daily goal](../../goals/meet-daily-goal/README.md) and [earn badges](../../goals/earn-badges/README.md) describe them.
- `again` starts the same course through `toRace` in [`main.ts`](../../../../src/main.ts). `courses` returns to the course screen.

The gap to the best at each 100 m (the fourth criterion of `L2-025`) shows during the race: `paint` in `race-screen.ts` compares `race.splits` with `before.splits`.

### Mocks

- [New best](../../../mocks/pages/race-over/default.html)
- [Slower than the best](../../../mocks/pages/race-over/off-best.html)
- [First race of its kind](../../../mocks/pages/race-over/first-time.html)
- [A win](../../../mocks/pages/race-over/won.html)
- [Three laps](../../../mocks/pages/race-over/three-laps.html)
- [Simulated band](../../../mocks/pages/race-over/simulated.html)
- [Race, with the gap to the best](../../../mocks/pages/race/default.html)

### Differences from the built app

- The mocks head the screen with a picture of the scene beside the place and time, and a column for the badges and the goal. The app stacks plain blocks.
- The mock cards flow in newspaper columns. The app uses an equal-width grid (`.columns`).
- Today's distance shows as a running-lane bar in the mocks and a plain bar in the app.
- The mocks set Sofia Sans. The app uses the system font.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-024`](../../../specs/L2.md#l2-024-the-result) | `L1-006` | After the finish the racer sees how everybody did and how they ran. |
| [`L2-025`](../../../specs/L2.md#l2-025-compare-with-your-best) | `L1-006` | Times are compared only between races of the same course, number of laps and kind of band, real or simulated. The level makes no difference. |

## Diagrams

### System context

The racer reads the outcome of a race. The band supplied the numbers during the race.

![System context for review a result](diagrams/c4-context.png)

### Containers

The web app stores the result in local storage and reads earlier ones back.

![Containers for review a result](diagrams/c4-container.png)

### Components

The race screen makes the result and the result screen presents it.

![Components for review a result](diagrams/c4-component.png)

### Class structure

`resultScreen` takes a `Result`, the final `Runner` list, the earlier best and the `Awards`.

![Class structure for review a result](diagrams/class-structure.png)

### Behaviour — finish and show the result

The result is stored at the line, before the four-second finish moment. A race on the simulated band earns no badges.

![Behaviour — finish and show the result for review a result](diagrams/sequence-finish.png)

### Behaviour — race again or choose a course

The two buttons lead back to a start line or to the course screen. Without a band the app shows the band screen.

![Behaviour — race again or choose a course for review a result](diagrams/sequence-next-race.png)
