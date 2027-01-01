# Keep the band connected

## Overview

The owner's band has two habits: it goes quiet unless it is asked for data, and it drops the Bluetooth connection every few seconds. This feature keeps a connected band useful despite both, during a race in particular.

A **real loss** is a drop that an immediate reconnection does not repair. Only a real loss is shown to the racer. The first connection is covered by [connect-band](../connect-band/README.md).

## Description

All of it is in `FitProBand` ([fitpro-band.ts](../../../../src/band/fitpro-band.ts)).

- **`second`** and **`askAgain`** — a 1 second timer. Steps are asked for when none came for `STEPS_MS` (4 seconds). Heart rate is asked for when none came for `SILENCE_MS` (30 seconds); the first time, the documented start-up requests from `startUpCommands` go too.
- **`received`** — reads each frame. A reply to a measurement request asks for the next one at once. An activity frame is answered with `acknowledgement`.
- **`lost`** — runs when the link drops. A band that had sent data is reopened at once and nothing is shown if that works.
- **`retry`** — the state becomes `reconnecting`. It waits 1, 2, 4, 8 and then 15 seconds (`RETRY_MS`). While `Band.racing` is set it keeps trying; otherwise it gives up after `GIVE_UP_MS` (2 minutes).
- **`raceScreen`** ([race-screen.ts](../../../../src/screens/race-screen.ts)) — sets `racing`, shows “Band lost. Reconnecting…” during the countdown and race, and disables the start button with “Looking for your band…”.
- **`StepTracker`** ([step-tracker.ts](../../../../src/band/step-tracker.ts)) — kept across a reconnection, so steps taken while away count if a runner could have taken that many.

### Mocks

- [Signal lost on the band screen](../../../mocks/pages/connect-band/signal-lost.html).
- [Band lost during a race](../../../mocks/pages/race/band-lost.html) and [looking for the band on the start line](../../../mocks/pages/race/looking.html).

### Differences from the built app

- The messages match. The scene and styling around them differ as described in [connect-band](../connect-band/README.md) and [watch-race](../../world/watch-race/README.md).

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-005`](../../../specs/L2.md#l2-005-keep-the-band-talking) | `L1-001` | The owner's band goes quiet unless it is asked, so the app keeps asking. |
| [`L2-006`](../../../specs/L2.md#l2-006-get-a-lost-band-back) | `L1-001` | The owner's band hangs up every few seconds. Only a real loss is shown. |

## Diagrams

### System context

The band hangs up often; the app takes it up again by itself.

![C4 system context: Keep the band connected](diagrams/c4-context.png)

### Containers

All of this runs in the web app; nothing is stored.

![C4 container view: Keep the band connected](diagrams/c4-container.png)

### Components

`FitProBand` owns the timer and the retries; screens show only a real loss.

![C4 component view: Keep the band connected](diagrams/c4-component.png)

### Class structure

`FitProBand` keeps the times of the last answers.

![Class diagram: Keep the band connected](diagrams/class-structure.png)

### Behaviour — keep it talking

A timer and the incoming frames keep requests going.

![Sequence: keep the band talking](diagrams/sequence-ask-again.png)

### Behaviour — get it back

A silent reconnection comes first; the message appears only after it fails.

![Sequence: reconnect a lost band](diagrams/sequence-reconnect.png)
