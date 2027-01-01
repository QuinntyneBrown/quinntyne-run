# Reach a goal weight

## Overview

A goal weight is a weight to get down to by a date. The app measures progress from the weight and day on which the goal was set, and says what is left and at what weekly pace.

The goal advises and does not push. It warns when the pace is above 1 kg a week, and it advises talking to a doctor when the goal is below a BMI of 18.5. **BMI** is the body mass index, weight divided by height squared.

## Description

- `WeightGoal` in [`body.ts`](../../../../src/progress/body.ts) holds the goal in kilograms, the date `by`, and `fromKg` and `fromDay`. It is part of `Body`.
- `settingsScreen` in [`settings-screen.ts`](../../../../src/screens/settings-screen.ts) validates the goal form. It refuses a goal without a saved weight, outside `WEIGHT_KG` or not below the latest weight, or a date that is not after today.
- A new date for the same weight keeps `fromKg` and `fromDay`, so the progress so far stays.
- `showTarget` shows the part covered, the weight left and the weekly pace, or that the goal is reached or its date has passed. It adds the advice when the pace is above `MOST_KG_A_WEEK` or the goal is below the healthy range (`isUnderweight`).
- `towardsGoal` in [`stats.ts`](../../../../src/progress/stats.ts) returns the part covered, from 0 to 1. The weight badges use the same value.
- “Remove” clears the goal and keeps the weigh-ins.

### Mocks

- [Goal under way](../../../mocks/pages/settings/default.html)
- [Reached](../../../mocks/pages/settings/goal-reached.html)
- [Date passed](../../../mocks/pages/settings/goal-date-passed.html)
- [Pace too fast](../../../mocks/pages/settings/too-fast.html)
- [Below the healthy range](../../../mocks/pages/settings/goal-too-low.html)
- [No saved weight](../../../mocks/pages/settings/goal-no-weight.html)
- [Goal not below](../../../mocks/pages/settings/goal-not-below.html)
- [No date](../../../mocks/pages/settings/goal-no-date.html)
- [Storage refuses](../../../mocks/pages/settings/not-kept.html)

### Differences from the built app

- The mocks draw progress as a running lane. The app draws a plain bar (`.goal__bar`).
- The mocks put “Goal weight” in the second column above “Weight and height”. The app puts it last.
- The mocks set Sofia Sans. The app uses the system font.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-054`](../../../specs/L2.md#l2-054-goal-weight) | `L1-008` | The racer sets a weight to reach by a date. |

## Diagrams

### System context

The goal is private to the racer.

![System context for reach a goal weight](diagrams/c4-context.png)

### Containers

The goal is stored with the weigh-ins.

![Containers for reach a goal weight](diagrams/c4-container.png)

### Components

The settings screen validates the goal and derives its words.

![Components for reach a goal weight](diagrams/c4-component.png)

### Class structure

A `Body` has at most one goal.

![Class structure for reach a goal weight](diagrams/class-structure.png)

### Behaviour — save or remove a goal weight

A refusal gives its reason and marks the field.

![Behaviour — save or remove a goal weight for reach a goal weight](diagrams/sequence-save-goal.png)

### Behaviour — show the progress

The words depend on the weight left, the date and the pace.

![Behaviour — show the progress for reach a goal weight](diagrams/sequence-show-progress.png)
