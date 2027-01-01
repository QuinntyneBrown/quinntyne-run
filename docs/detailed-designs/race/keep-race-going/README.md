# Keep the race going

## Overview

A browser stops drawing a page that is hidden, and a phone or computer may switch its screen off during a long race. This feature keeps the race running through both.

The wake lock is the browser's permission to hold the screen awake. A band message is the once-a-second notice from the connected band. The race uses both, and neither is needed for the clock to be right.

## Description

- [`raceScreen`](../../../../src/screens/race-screen.ts) has one `advance(now)` function that the frame loop and `band.onMessage` both call. A hidden page gets no frames, so the band's messages move the race on about once a second.
- [`Race`](../../../../src/race/race.ts) `advance` covers the whole time since the last call in slices of at most 0.1 s, so a long gap changes no time.
- On “I'm ready” the screen calls `navigator.wakeLock.request('screen')`. A refusal is ignored and the race starts. A lock that arrives after the screen has closed is released at once.
- `leave` releases the lock and stops listening to the band.
- The base class [`Band`](../../../../src/band/band.ts) keeps looking for a lost band while `racing` is set, as [keep the band connected](../../band/keep-band-connected/README.md) describes.

Announcements and the map are drawn only by frames, so they catch up when the page shows again.

### Mocks

No mock state shows this behaviour. The screen it acts on is [default](../../../mocks/pages/race/default.html).

### Differences from the built app

- None known for this behaviour.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-039`](../../../specs/L2.md#l2-039-the-race-keeps-going) | `L1-011` | A race does not depend on the page being in view. |

## Diagrams

### System context

The band is the clock of last resort while the page is hidden.

![C4 system context for keep the race going](diagrams/c4-context.png)

### Containers

Nothing is stored for this feature.

![C4 container view for keep the race going](diagrams/c4-container.png)

### Components

Two callers drive one `advance` function.

![C4 component view for keep the race going](diagrams/c4-component.png)

### Class structure

The screen owns the wake lock and the band listener.

![Class diagram for keep the race going](diagrams/class-structure.png)

### Behaviour — run while hidden

Band messages carry the race while no frame is drawn.

![Sequence diagram of run while hidden for keep the race going](diagrams/sequence-run-while-hidden.png)

### Behaviour — keep the screen awake

The lock is asked for at the press and released with the screen.

![Sequence diagram of keep the screen awake for keep the race going](diagrams/sequence-keep-the-screen-awake.png)
