# Track weight

## Overview

The racer can keep their weight and height in the app and see how much weight they have lost. Both are entered in the settings and stay in the browser.

A **weigh-in** is the weight of one day. The **weight lost** is the first weigh-in less the last. **BMI** is the body mass index: weight in kilograms divided by the square of the height in metres. Height also sets the length of the racer's steps, which [derive speed from steps](../../band/derive-speed-from-steps/README.md) covers.

## Description

- `Body` in [`body.ts`](../../../../src/progress/body.ts) holds the units, the height, the weigh-ins and the goal weight, always in kilograms and centimetres, under `quinntyne-run.body`.
- `keptBody` reads it and drops spoiled values. `keepBody` returns false when the browser cannot keep it.
- `weighed` adds a weigh-in, replacing one of the same day. `today` gives the local date. `lostKg` returns null until there are two.
- `KG_PER_LB`, `CM_PER_INCH`, `WEIGHT_KG`, `HEIGHT_CM` and `within` handle units and limits.
- `settingsScreen` in [`settings-screen.ts`](../../../../src/screens/settings-screen.ts) reads decimal commas and points, saves either field alone, refuses bad input with the limits in the chosen units, marks and focuses the wrong field, and lists weigh-ins newest first with a “Remove” button each.
- `bmi` in [`stats.ts`](../../../../src/progress/stats.ts) computes the index. `award` runs after every save.

`L2-032` calls the section with one weigh-in the starting weight. The app and the mocks keep the heading “Weight lost” and say “This is your starting weight” below the figure.

### Mocks

- [Weight lost](../../../mocks/pages/settings/default.html)
- [lb, ft and in](../../../mocks/pages/settings/imperial.html)
- [No weight yet](../../../mocks/pages/settings/empty.html)
- [One weigh-in](../../../mocks/pages/settings/starting-weight.html)
- [Weight gained](../../../mocks/pages/settings/gained.html)
- [No change](../../../mocks/pages/settings/no-change.html)
- [Saved](../../../mocks/pages/settings/saved.html)
- [Refused](../../../mocks/pages/settings/out-of-range.html)
- [Storage refuses](../../../mocks/pages/settings/not-kept.html)

### Differences from the built app

- The mocks lay the settings out in two columns over a scene picture, with “Goal weight” above “Weight and height”. The app stacks one column, with “Goal weight” last.
- The mocks set Sofia Sans. The app uses the system font.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-031`](../../../specs/L2.md#l2-031-enter-weight-and-height) | `L1-008` | The settings take today's weight and the racer's height. |
| [`L2-032`](../../../specs/L2.md#l2-032-see-the-weight-lost) | `L1-008` | The change in weight is the first weight less the last. |

## Diagrams

### System context

Weight and height stay between the racer and the browser.

![System context for track weight](diagrams/c4-context.png)

### Containers

One local storage entry holds the body data.

![Containers for track weight](diagrams/c4-container.png)

### Components

The settings screen is the only writer.

![Components for track weight](diagrams/c4-component.png)

### Class structure

`Body` owns its weigh-ins.

![Class structure for track weight](diagrams/class-structure.png)

### Behaviour — save weight and height

Validation happens before anything is kept.

![Behaviour — save weight and height for track weight](diagrams/sequence-save-weight.png)

### Behaviour — remove a weigh-in

Removing an entry updates the change at once.

![Behaviour — remove a weigh-in for track weight](diagrams/sequence-remove-weight.png)
