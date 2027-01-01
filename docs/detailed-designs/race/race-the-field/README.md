# Race the field

## Overview

The field is the racer and seven rivals: Zara, Malik, Ines, Theo, Priya, Sam and Otto. Each rival has a fixed ability, so a faster racer moves up the order. A place is a position in the running order, and a gap is the distance in metres to another runner. A split is the time at each 100 m.

This feature makes the rivals run, ranks the field live and reports laps. The starting and finishing of the race belong to [start and finish a race](../start-and-finish-race/README.md).

## Description

- [`RIVALS`](../../../../src/race/rivals.ts) gives each `Rival` a `name`, `color`, `pace` in metres a second and `kick`. At level 0 one lap of Meadow Loop takes them about 8:00, 8:19, 8:42, 9:01, 9:17, 9:34 and 9:58.
- `Race.rivalSpeed` multiplies `pace` by `boost(level)`, a `form` between 0.99 and 1.01 drawn for the day, and a shape: a quick start that fades over about 60 m, a wave of stronger and weaker spells, and the `kick` in the last 150 m of the whole race. It reads nothing of the racer and has no tiring term.
- `standings` ranks finishers by time and the rest by distance. `rank` is the racer's place in it.
- [`raceScreen`](../../../../src/screens/race-screen.ts) shows places after `LEVEL_SECONDS` (1.5). It writes the place, the running order with gaps, the gaps ahead and behind, speed, pace, heart rate, step rate, clock, distance to go and the progress bar.
- A pass is announced once the racer is more than `CLEAR_METRES` (0.4) clear of the runners next to them. The first and last places read “You lead the race” and “You are last. Push!”.
- In a race of more than one lap the screen shows the lap, such as “Lap 2/3”. At each new lap, `lapTimes` gives the lap's time, announced with a tone and the laps left or “Last lap!”.

News other than the lost band is held back while the signal is lost. The gap to the best race belongs to [review the result](../../results/review-result/README.md).

### Mocks

- Running order, gaps and numbers: [default](../../../mocks/pages/race/default.html), [finish](../../../mocks/pages/race/finish.html), [band-lost](../../../mocks/pages/race/band-lost.html).
- Laps: [three-laps](../../../mocks/pages/race/three-laps.html).

### Differences from the built app

- Below 1280 px wide the gaps to the runners beside you stand above your numbers, where the mock lets them run into the map. Nothing else differs.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-017`](../../../specs/L2.md#l2-017-a-fair-field) | `L1-004` | Seven rivals have abilities of their own, set around the owner's 9:34 on Meadow Loop. |
| [`L2-018`](../../../specs/L2.md#l2-018-live-place-and-gaps) | `L1-004` | The racer always knows where they are in the field. |
| [`L2-019`](../../../specs/L2.md#l2-019-laps-in-the-race) | `L1-004` | A race of several laps tells the racer how each one went. |

## Diagrams

### System context

The rivals are part of the app; the band moves only the racer.

![C4 system context for race the field](diagrams/c4-context.png)

### Containers

No stored data drives the field.

![C4 container view for race the field](diagrams/c4-container.png)

### Components

`Race` moves and ranks; `raceScreen` reports.

![C4 component view for race the field](diagrams/c4-component.png)

### Class structure

Each rival runner is a `Runner` with a `Rival`, a form and a wave.

![Class diagram for race the field](diagrams/class-structure.png)

### Behaviour — move and rank

Each frame moves the rivals, then the screen reports the order.

![Sequence diagram of move and rank for race the field](diagrams/sequence-move-and-rank.png)

### Behaviour — complete a lap

A finished lap is announced in a race of several laps.

![Sequence diagram of complete a lap for race the field](diagrams/sequence-complete-a-lap.png)
