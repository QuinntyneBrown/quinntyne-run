# Set the difficulty

## Overview

The difficulty, or level, is a whole number from 0 to 10 that sets how fast the seven rivals run. A rival is a computer runner in the field. Level 0 is the field set around the owner's own time, and each level adds 5% of that speed.

The racer sets the level on the settings screen with a control drawn as a thermometer. The level is kept in the browser, named on the course screen and the result, and fixed for the length of a race.

## Description

- [`difficulty.ts`](../../../../src/race/difficulty.ts) defines `TOP_LEVEL` (10) and `boost(level)`, which returns 1 + level × 0.05. `keptLevel` reads `quinntyne-run.level`, rounds and clamps it, and returns 0 if it cannot. `keepLevel` stores it and reports whether that worked.
- [`settingsScreen`](../../../../src/screens/settings-screen.ts) shows a thermometer over a range input, so that press, drag and arrow keys set it. The − and + buttons step it and are disabled at the ends. Its `aria-valuetext` reads “Level 3 out of 10”.
- The text below says how much faster the rivals are than at level 0. It gives the fastest lap of Meadow Loop as `WINNER_SECONDS` (480) divided by `boost(level)`.
- [`Race`](../../../../src/race/race.ts) takes the level in its constructor as a read-only value. `raceScreen` passes `keptLevel()` once, so a later change does not reach a race under way.

If the level cannot be stored, the settings say so (see [keep data in the browser](../../shell/keep-data-in-browser/README.md)).

### Mocks

- Settings: [default](../../../mocks/pages/settings/default.html), [not-kept](../../../mocks/pages/settings/not-kept.html).
- The level is named on [default](../../../mocks/pages/choose-course/default.html) and on [default](../../../mocks/pages/race-over/default.html).

### Differences from the built app

- The mock puts the thermometer on a dark card with a large “Level 1”, in the left column over a picture of the course. The built screen has a light card in a single column.
- The mock uses the Sofia Sans typefaces.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-014`](../../../specs/L2.md#l2-014-set-the-difficulty) | `L1-003` | The level sets how fast the rivals run. It is kept on this device. |

## Diagrams

### System context

Only the racer takes part.

![C4 system context for set the difficulty](diagrams/c4-context.png)

### Containers

The level lives in local storage.

![C4 container view for set the difficulty](diagrams/c4-container.png)

### Components

The settings write the level; the course screen, result and race read it.

![C4 component view for set the difficulty](diagrams/c4-component.png)

### Class structure

`Race` holds the level it was made with; `boost` turns it into a speed factor.

![Class diagram for set the difficulty](diagrams/class-structure.png)

### Behaviour — set the level

Each change of the control is stored and described at once.

![Sequence diagram of set the level for set the difficulty](diagrams/sequence-set-the-level.png)

### Behaviour — use the level in a race

A race reads the level once, when its screen is made.

![Sequence diagram of use the level in a race for set the difficulty](diagrams/sequence-use-the-level-in-a-race.png)
