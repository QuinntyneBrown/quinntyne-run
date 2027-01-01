# Guard the band link

## Overview

A Bluetooth device can say anything and can ask to be answered. This feature limits what the app writes to the band and what it believes from it. It also cleans the device's name before showing it.

A **frame** is one FitPro message: a header byte, a length, a group, a command and a payload. A long frame arrives in several Bluetooth notifications.

## Description

- **`gate`** ([command-gate.ts](../../../../src/band/fitpro/command-gate.ts)) — answers `allowed` only for the write characteristic and for the documented requests or an acknowledgement. `FitProBand.send` drops every `refused` frame.
- **`FITPRO_FACTS`** ([facts.ts](../../../../src/band/fitpro/facts.ts)) — the service, characteristics, groups, commands and limits.
- **`FitProAssembler`** ([assembler.ts](../../../../src/band/fitpro/assembler.ts)) — joins notifications into whole frames by the length field. It drops bytes with no `CD` header and frames that claim more than 512 bytes. A new whole frame drops an incomplete one. `rejected` counts the drops.
- **`decode`** ([frames.ts](../../../../src/band/fitpro/frames.ts)) — reads heart rate and totals. An unknown or malformed frame gives nothing. A requested measurement outside 30 to 230 bpm is ignored.
- **`BandLink.name`** ([web-bluetooth.ts](../../../../src/band/web-bluetooth.ts)) — removes control characters, cuts to 40 characters and reads “Unnamed band” when empty. `bandScreen` sets it as `textContent`, not as markup.
- **`FitProBand.send`** ([fitpro-band.ts](../../../../src/band/fitpro-band.ts)) — writes in pieces of at most 20 bytes, one at a time. A failed write is swallowed and the band stays connected.

### Mocks

- [Unnamed band](../../../mocks/pages/connect-band/unnamed.html). The other guards have no screen.

### Differences from the built app

- The name shown matches. The layout around it differs as described in [connect-band](../connect-band/README.md).

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-042`](../../../specs/L2.md#l2-042-the-band-is-untrusted) | `L1-012` | The app trusts nothing that a device says or asks for. |

## Diagrams

### System context

The band is treated as an untrusted device.

![C4 system context: Guard the band link](diagrams/c4-context.png)

### Containers

The checks sit in the web app, between the browser and the rest of the code.

![C4 container view: Guard the band link](diagrams/c4-container.png)

### Components

Writes pass `gate`; reads pass the assembler and `decode`.

![C4 component view: Guard the band link](diagrams/c4-component.png)

### Class structure

`FitProBand` is the only user of the protocol modules.

![Class diagram: Guard the band link](diagrams/class-structure.png)

### Behaviour — write

Only documented frames leave the app.

![Sequence: guarded write](diagrams/sequence-write.png)

### Behaviour — receive

Bad data is dropped and the connection stays.

![Sequence: guarded receive](diagrams/sequence-receive.png)
