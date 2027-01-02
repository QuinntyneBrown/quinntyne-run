# Connect a band

## Overview

Quinntyne Run is a browser app in which a runner on screen moves at the pace of the person wearing a smart band. The **smart band** is a wrist device that counts steps and heart beats; the owner's is a Brookstone that speaks **FitPro**, a protocol carried over **Web Bluetooth**, the browser's interface to nearby Bluetooth devices.

This feature is the first step of the app: connect the band, say why when that fails, and show live readings so the racer can see that it works. No race starts without a band. Keeping a connected band talking is covered by [keep-band-connected](../keep-band-connected/README.md), and the made-up band by [use-simulated-band](../use-simulated-band/README.md).

## Description

- **`bandScreen`** ([band-screen.ts](../../../../src/screens/band-screen.ts)) — the first screen, step “1 of 3”. It offers “Connect band”, “Use a simulated band”, “Disconnect” or “Cancel”, and “Search every nearby device”. It redraws on every band message.
- **`Band`** ([band.ts](../../../../src/band/band.ts)) — abstract base of every band. It holds the `BandState` (`off`, `connecting`, `connected`, `reconnecting`, `failed`) and gives a `BandReading` from `read`.
- **`BluetoothBand`** ([bluetooth-band.ts](../../../../src/band/bluetooth-band.ts)) — what the real band and a [Garmin watch](../use-garmin-watch/README.md) share. `connect` opens the chooser once, then calls `open` until the band answers or `KEEP_TRYING_MS` (45 seconds) pass. Each attempt is limited to `NO_ANSWER_MS` (15 seconds), with 1 second between attempts. The `session` counter makes a late answer from a cancelled attempt harmless.
- **`FitProBand`** ([fitpro-band.ts](../../../../src/band/fitpro-band.ts)) — the real band: its requests and its messages.
- **`chooseBand`** and **`BandLink`** ([web-bluetooth.ts](../../../../src/band/web-bluetooth.ts)) — the Web Bluetooth wrapper. `chooseBand` filters on the FitPro service, the name `BROOKSTONE` and maker id `0xAA01`, or lists every device. `BandLink.connect` subscribes to notifications and reads the battery level.
- **`whyNoBluetooth`** — gives the reason a browser cannot connect: no secure page, no Web Bluetooth (with its own text on an iPhone or iPad), or Bluetooth off. `bandScreen` shows “No band was chosen…” or “The band did not answer…” when it gives none.

On connection `FitProBand.opened` turns live heart rate on and asks for the steps. `release` turns heart rate off before the link closes. A heart rate older than 30 seconds reads as “–”.

### Mocks

- [Default](../../../mocks/pages/connect-band/default.html), [connecting](../../../mocks/pages/connect-band/connecting.html), [connected](../../../mocks/pages/connect-band/connected.html) and [unnamed](../../../mocks/pages/connect-band/unnamed.html).
- Errors: [not chosen](../../../mocks/pages/connect-band/not-chosen.html), [no answer](../../../mocks/pages/connect-band/no-answer.html), [Bluetooth off](../../../mocks/pages/connect-band/bluetooth-off.html), [no Bluetooth](../../../mocks/pages/connect-band/no-bluetooth.html), [iPhone](../../../mocks/pages/connect-band/iphone.html) and [not secure](../../../mocks/pages/connect-band/not-secure.html).

### Differences from the built app

- None in layout, words or states. The picture is of the app's own place, which [watch the race](../../world/watch-race/README.md) describes.

The app opens on this screen, and `main.ts` sends the racer back to it when a race is asked for while the band is `off` or `failed`.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-001`](../../../specs/L2.md#l2-001-no-race-without-a-band) | `L1-001` | The app opens on connecting the band and leads from there to the course, the race and the result. |
| [`L2-002`](../../../specs/L2.md#l2-002-connect-the-real-band) | `L1-001` | The real band is a Brookstone that speaks FitPro. It connects over Web Bluetooth. |
| [`L2-003`](../../../specs/L2.md#l2-003-say-why-a-band-cannot-connect) | `L1-001` | When a connection cannot be made, the band screen says why and what to do. |
| [`L2-004`](../../../specs/L2.md#l2-004-see-the-band-working) | `L1-001` | Before a race, the racer sees live readings from the band. |

## Diagrams

### System context

The racer connects a band to the app.

![C4 system context: Connect a band](diagrams/c4-context.png)

### Containers

The web app talks to the band directly from the browser.

![C4 container view: Connect a band](diagrams/c4-container.png)

### Components

The band screen drives `FitProBand`, which uses `BandLink` for Web Bluetooth.

![C4 component view: Connect a band](diagrams/c4-component.png)

### Class structure

`FitProBand` extends `Band`, through `BluetoothBand`, and holds at most one `BandLink`.

![Class diagram: Connect a band](diagrams/class-structure.png)

### Behaviour — connect

The attempts repeat inside 45 seconds; each failure has its own message.

![Sequence: connect a band](diagrams/sequence-connect.png)

### Behaviour — cancel or disconnect

A new session number makes earlier attempts harmless.

![Sequence: disconnect a band](diagrams/sequence-disconnect.png)
