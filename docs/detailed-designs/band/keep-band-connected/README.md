# Keep the band connected

## Overview

The owner's band has two habits: it goes quiet unless it is asked for data, and it drops the Bluetooth connection every few seconds. This feature keeps a connected band useful despite both, during a race in particular.

A **real loss** is a drop after which the band has sent nothing for 10 seconds. Only a real loss is shown to the racer. The first connection is covered by [connect-band](../connect-band/README.md).

## Description

Connecting again is in `BluetoothBand` ([bluetooth-band.ts](../../../../src/band/bluetooth-band.ts)), which a [Garmin watch](../use-garmin-watch/README.md) shares. Asking the band is in `FitProBand` ([fitpro-band.ts](../../../../src/band/fitpro-band.ts)).

- **`second`** and **`tick`** — a 1 second timer. Steps are asked for when none came for `STEPS_MS` (4 seconds). Heart rate is asked for when none came for `SILENCE_MS` (30 seconds); the first time, the documented start-up requests from `startUpCommands` go too. A connected band that sends nothing for `DEAF_MS` (8 seconds) while the racer is moving is connected again.
- **`received`** — reads each frame. A reply to a measurement request asks for the next one at once. An activity frame is answered with `acknowledgement`.
- **`lost`** — runs when the link drops. It reopens the band at once, and then again and again. While `Band.racing` is set it waits 0.25, 0.5 and then 1 second between attempts (`RACE_RETRY_MS`) and never gives up. Otherwise it waits 1, 2, 4, 8 and then 15 seconds (`RETRY_MS`), and gives up after `GIVE_UP_MS` (2 minutes).
- **`second`** also shows a real loss: the state stays `connected` while the band is taken up again, and becomes `reconnecting` once the band has sent nothing for `QUIET_MS` (10 seconds).
- **`BandLink`** ([web-bluetooth.ts](../../../../src/band/web-bluetooth.ts)) — an attempt that was given up cannot disturb the next one. The battery level is read only on the first connection, so that a band that came back counts steps at once.
- **`send`** — a write without an answer is given up after `WRITE_MS` (3 seconds), so that it cannot hold up the later ones.
- **`raceScreen`** ([race-screen.ts](../../../../src/screens/race-screen.ts)) — sets `racing`, shows “Band lost. Reconnecting…” during the countdown and race, and disables the start button with “Looking for your band…”.
- **`StepTracker`** ([step-tracker.ts](../../../../src/band/step-tracker.ts)) — kept across a reconnection, so steps taken while away count if a runner could have taken that many. `signalLost` and `signalBack` tell it when the band is away. That time is not taken for standing still: the speed holds, for at most `HOLD_MS` (30 seconds) away since the last step.

### Mocks

- [Signal lost on the band screen](../../../mocks/pages/connect-band/signal-lost.html).
- [Band lost during a race](../../../mocks/pages/race/band-lost.html) and [looking for the band on the start line](../../../mocks/pages/race/looking.html).

### Differences from the built app

- None.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-005`](../../../specs/L2.md#l2-005-keep-the-band-talking) | `L1-001` | The owner's band goes quiet unless it is asked, so the app keeps asking. |
| [`L2-006`](../../../specs/L2.md#l2-006-get-a-lost-band-back) | `L1-001` | The owner's band hangs up every few seconds. Only a real loss is shown, and the runner keeps running. |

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

Reconnection is silent at first; the message appears only after 10 seconds without a word from the band.

![Sequence: reconnect a lost band](diagrams/sequence-reconnect.png)
