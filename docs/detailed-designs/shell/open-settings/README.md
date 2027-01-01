# Open the settings

## Overview

Quinntyne Run is a browser app in which the racer runs a race driven by a smart band. The settings screen holds the difficulty, the daily goal, height, weight and goal weight. This feature is the way into that screen and the way back.

A **screen** is one full view of the app, an object with an `element` and a `leave` method (`Screen`). The settings sit beside the race flow of band, course, race and result, and are never part of it: the race screen offers no way in.

## Description

- [`main.ts`](../../../../src/main.ts) builds the Settings button once and owns the screen flow.
- `show` calls `leave` on the current screen, applies the kept height to both bands as a new stride, makes the next screen and remembers its factory in `shown`.
- `show` puts the corner tools on every screen that has no `.corner__row`. Only the race screen has that row, so the race screen gets Full screen there and no Settings button.
- `show` hides the Settings button on the settings screen itself.
- `toSettings` keeps the current factory as `back` and shows `settingsScreen`. “Done” runs `show(back)`, which builds the earlier screen again from the kept data.
- The goal card (`goalCard`) and the trophy case (`trophyScreen`) also call `toSettings`.
- The `.tools` rule in [`styles.css`](../../../../src/styles.css) fixes the buttons to the top right corner, so they stay while a page scrolls.

### Mocks

- [Band screen](../../../mocks/pages/connect-band/default.html), [course screen](../../../mocks/pages/choose-course/default.html) and [result](../../../mocks/pages/race-over/default.html) show the corner buttons.
- [Settings](../../../mocks/pages/settings/default.html) shows “Done” and no Settings button.
- [Race](../../../mocks/pages/race/default.html) shows no Settings button.

### Differences from the built app

None known in how the settings are reached. The layout of the settings screen itself differs, as [Fit every screen](../fit-every-screen/README.md) records.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-033`](../../../specs/L2.md#l2-033-reach-the-settings) | `L1-008` | The settings are beside the race and never in its way. |

## Diagrams

### System context

The racer uses one app. No other system takes part.

![System context for Open the settings](diagrams/c4-context.png)

### Containers

The web app shows the settings and keeps them in local storage.

![Containers for Open the settings](diagrams/c4-container.png)

### Components

`main.ts` is the only component that changes screens.

![Components for Open the settings](diagrams/c4-component.png)

### Class structure

The way back is a factory for the earlier screen, not the screen object itself.

![Class structure for Open the settings](diagrams/class-structure.png)

### Behaviour — open and return

The earlier screen is built again, so a changed height or goal counts at once.

![Behaviour — open and return for Open the settings](diagrams/sequence-open-and-return.png)
