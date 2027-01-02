# Use a Garmin watch

## Overview

A racer can wear a Garmin Forerunner 165 in place of the smart band. The watch has an activity called **Virtual Run**, made for apps like this one: while it is open, the watch sends its speed, step rate and heart rate over Bluetooth about once a second. Everything after the connection is the same as with the band: the same race, results, goals and badges.

Unlike the band, the watch measures its own speed. So its speed is used as it comes. But it may tell of steps with a speed of 0, as the owner's did over a few seconds of moving. Then the speed comes from the steps and the stride, as with the band. The band stays the default, and is covered by [connect-band](../connect-band/README.md).

## Description

- **`bandScreen`** ([band-screen.ts](../../../../src/screens/band-screen.ts)) — “Use a Garmin watch” and “Use your band” change which device “Connect” is for, while nothing is connected. `WORDS` holds what the screen says about each. The choice lasts until the page is closed.
- **`GarminWatch`** ([garmin-watch.ts](../../../../src/band/garmin-watch.ts)) — a `Band` whose `kind` is `watch`. It never writes to the watch. A speed of 0 with steps is replaced by step rate times `stepMetres`. A step rate is one leg's, and doubled, until the watch tells one above `MOST_OF_ONE_LEG` (115). The watch sends neither steps nor calories, so they are added up here, calories at 1 kcal for each kilogram and kilometre with the weight from the settings.
- **`BluetoothBand`** ([bluetooth-band.ts](../../../../src/band/bluetooth-band.ts)) — connecting, cancelling and taking a lost device up again, shared with `FitProBand`. See [keep-band-connected](../keep-band-connected/README.md).
- **`chooseWatch`** and **`WatchLink`** ([web-bluetooth.ts](../../../../src/band/web-bluetooth.ts)) — the chooser lists devices with the running (`0x1814`) or heart rate (`0x180D`) service, or named “Forerunner…” or “Garmin…”. `WatchLink.connect` looks for the running service a second time after 2 seconds, and throws `NoSpeed` if it is still not there. That is what **Broadcast Heart Rate**, another mode of the watch, looks like. A device without heart rate is accepted.
- **`readRunning`** and **`readHeartRate`** ([running-sensor.ts](../../../../src/band/running-sensor.ts)) — read the two standard messages. A short message or a pulse outside 30 to 230 bpm gives nothing.
- **`PaceTracker`** ([pace-tracker.ts](../../../../src/band/pace-tracker.ts)) — the watch's `Motion`, in the place that `StepTracker` has for a band. The last speed counts for `SILENT_MS` (10 seconds), or `HOLD_MS` (30 seconds) if the signal went away. `metres` is always the sum of the speeds it gave, so `StepFollower` has nothing to take back. Speeds above 12.5 m/s are dropped.
- **`raceScreen`** and **`courseScreen`** — say “watch” in place of “band”. The start line says to press START on the watch if it has told of no steps.

### Mocks

- [Before it is chosen](../../../mocks/pages/connect-band/watch.html), [connected](../../../mocks/pages/connect-band/watch-connected.html) and [no speed](../../../mocks/pages/connect-band/watch-no-speed.html).

### Differences from the built app

- None.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-056`](../../../specs/L2.md#l2-056-connect-a-garmin-watch-in-place-of-the-band) | `L1-001` | A Garmin Forerunner 165 can take the place of the band. |
| [`L2-057`](../../../specs/L2.md#l2-057-speed-from-the-watch) | `L1-002` | The watch's own speed is used when it gives one, and its steps when it does not. |

## Diagrams

### System context

The watch sends; the app only listens.

![C4 system context: Use a Garmin watch](diagrams/c4-context.png)

### Containers

The web app talks to the watch directly from the browser.

![C4 container view: Use a Garmin watch](diagrams/c4-container.png)

### Components

`GarminWatch` is a `Band`, so the race does not know the difference.

![C4 component view: Use a Garmin watch](diagrams/c4-component.png)

### Class structure

The band and the watch share `BluetoothBand` and differ in their `Motion`.

![Class diagram: Use a Garmin watch](diagrams/class-structure.png)

### Behaviour — connect

A device that gives no speed is refused.

![Sequence: connect the watch](diagrams/sequence-connect.png)

### Behaviour — speed

A short loss of signal does not stop the runner.

![Sequence: speed from the watch](diagrams/sequence-speed.png)
