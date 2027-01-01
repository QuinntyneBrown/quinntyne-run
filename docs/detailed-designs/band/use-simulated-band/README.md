# Use a simulated band

## Overview

A **simulated band** is a band that exists only inside the app. It lets the app be tried without Bluetooth hardware. It behaves like the real one: it reports a step count and a few extras once a second, and the app works out the speed from the steps.

It is never chosen for the racer, and everything it produces is labelled, so a made-up race is not mistaken for a real one.

## Description

- **`SimulatedBand`** ([simulated-band.ts](../../../../src/band/simulated-band.ts)) — a `Band` named “Simulated band” with `simulated` set. `connect` takes 900 ms. It then sends a step count, calories, heart rate and battery once a second, and no speed. The speed comes from its steps, as for a real band.
- **`effort`** — the step rate that the made-up wearer aims for. `harder` adds 4, from at least 100 up to 205. `easier` takes 4 off, and from 100 or less goes to 0.
- **`bandScreen`** ([band-screen.ts](../../../../src/screens/band-screen.ts)) — “Use a simulated band” is the only way it connects.
- **`raceScreen`** ([race-screen.ts](../../../../src/screens/race-screen.ts)) — sets `effort` to 0 on the line and to `SIMULATED_START` (166) on “I’m ready”. It shows the “Ease off” and “Push harder” buttons and handles the down and up arrow keys. A real band gets no such panel.
- **`resultScreen`** and **`leaderboard`** ([result-screen.ts](../../../../src/screens/result-screen.ts), [leaderboard.ts](../../../../src/screens/leaderboard.ts)) — label the race as simulated. Results carry `simulated`, which keeps them apart from real ones.

### Mocks

- [Band screen](../../../mocks/pages/connect-band/simulated.html), [course screen](../../../mocks/pages/choose-course/simulated.html), [race with simulator buttons](../../../mocks/pages/race/three-laps.html) and [result](../../../mocks/pages/race-over/simulated.html).

### Differences from the built app

- The labels and the simulator panel match. The layout and styling of the band and result screens differ as described in [connect-band](../connect-band/README.md) and [review-result](../../results/review-result/README.md).

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-007`](../../../specs/L2.md#l2-007-simulated-band) | `L1-001` | A made-up band lets the app be tried without a real one. It sends steps, heart rate, calories and battery once a second, and never a speed. |

## Diagrams

### System context

The racer tries the app with no band to hand.

![C4 system context: Use a simulated band](diagrams/c4-context.png)

### Containers

Nothing outside the browser takes part.

![C4 container view: Use a simulated band](diagrams/c4-container.png)

### Components

`SimulatedBand` stands where the real band would.

![C4 component view: Use a simulated band](diagrams/c4-component.png)

### Class structure

`SimulatedBand` is a `Band`, so the race cannot tell how its readings are made.

![Class diagram: Use a simulated band](diagrams/class-structure.png)

### Behaviour — connect

The band is used only after the press.

![Sequence: connect the simulated band](diagrams/sequence-connect.png)

### Behaviour — steer the wearer

The buttons change the step rate, never a speed.

![Sequence: push harder and ease off](diagrams/sequence-steer.png)
