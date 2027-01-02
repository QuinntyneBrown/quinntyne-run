# Derive speed from steps

## Overview

A smart band measures no distance and no speed. It counts steps. This feature turns the step count into a speed: **step rate** (steps a minute) multiplied by **stride** (the length of one step). With a band, it is the only way the racer's runner gets a speed. A [Garmin watch](../use-garmin-watch/README.md) in its place tells a speed of its own.

The estimate lags a few seconds behind the runner's legs, so during a race the speed is gently corrected until the distance run agrees with the steps taken. Stride is longer when running than when walking, and scales with the racer's height.

## Description

- **`StepTracker`** ([step-tracker.ts](../../../../src/band/step-tracker.ts)) — turns the running step count into step rate, speed and metres. It uses the counts of about the last 20 seconds (`LOOK_BACK_MS`). It uses `runCm` from 140 steps a minute (`RUNNING_STEPS`) and `walkCm` below. With no new step for 12 seconds (`STILL_AFTER_MS`) the speed is 0. Time in which the band was away is left out of the 12 seconds, as [keep-band-connected](../keep-band-connected/README.md) describes. After standing, the first steps are taken as 115 a minute, so the pause does not lower their rate. A falling count, or a leap above 5 steps a second with 4 seconds of grace, adds no distance.
- **`strideFor`** — scales the default `Stride` (75 cm walking, 105 cm running at 175 cm) in proportion to the height.
- **`main.ts`** — sets `stride` on both bands each time a screen is shown, so a changed height counts on the next screen.
- **`Band.read`** ([band.ts](../../../../src/band/band.ts)) — gives `speed`, `metres` and `cadence` from the tracker. There is no other source of speed and no control that enters one.
- **`StepFollower`** ([step-follower.ts](../../../../src/band/step-follower.ts)) — used by `raceScreen` for the racer's speed. It ignores distance made before GO. It then makes up the gap between step distance and race distance over 30 seconds (`CATCH_UP_S`), changing the speed by at most 25% (`MOST_CATCH_UP`).
- **`settingsScreen`** ([settings-screen.ts](../../../../src/screens/settings-screen.ts)) — the height section states the length of the steps, walking and running.

### Mocks

- [Settings with a height](../../../mocks/pages/settings/default.html) and [without one](../../../mocks/pages/settings/empty.html), which show the step lengths.

### Differences from the built app

- None.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-008`](../../../specs/L2.md#l2-008-speed-from-steps) | `L1-002` | Speed is the step rate multiplied by the length of a step. |
| [`L2-009`](../../../specs/L2.md#l2-009-stride-from-height) | `L1-002` | Steps are as long as the racer is tall, in proportion. |
| [`L2-010`](../../../specs/L2.md#l2-010-distance-matches-the-steps) | `L1-002` | The speed of the steps shows a few seconds late, so the race speed is nudged until the distance run matches them. |

## Diagrams

### System context

Steps from the band are the only source of the racer’s speed.

![C4 system context: Derive speed from steps](diagrams/c4-context.png)

### Containers

The height that sets the stride is kept in local storage.

![C4 container view: Derive speed from steps](diagrams/c4-container.png)

### Components

`StepTracker` does the arithmetic; `StepFollower` fits it to the race.

![C4 component view: Derive speed from steps](diagrams/c4-component.png)

### Class structure

`Band` owns a `StepTracker`, which applies a `Stride`.

![Class diagram: Derive speed from steps](diagrams/class-structure.png)

### Behaviour — speed from a count

Each count is checked before it adds distance.

![Sequence: speed from steps](diagrams/sequence-speed.png)

### Behaviour — match the distance

The race speed is nudged, never jumped.

![Sequence: distance matches the steps](diagrams/sequence-follow.png)

### Behaviour — a new height

The stride is set again when a screen is shown.

![Sequence: stride from height](diagrams/sequence-stride.png)
