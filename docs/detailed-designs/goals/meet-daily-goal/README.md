# Meet the daily goal

## Overview

The daily goal is the distance that the racer wants to run each day, from 0.5 to 100 km. The app counts the metres run on the real band towards today, and shows how far the racer has come.

A **run streak** is the number of days in a row with at least 1 km run. It stands until a whole day is missed. Runs on the simulated band count towards no goal and no streak.

## Description

- [`days.ts`](../../../../src/progress/days.ts) keeps one `Day` (metres and that day's goal) for each date under `quinntyne-run.days`, and the goal under `quinntyne-run.goal`.
- `keepGoal` records the goal from today on, so earlier days keep theirs. `keptGoal` returns it, or null. `GOAL_KM` holds the limits.
- `addMetres` adds distance to today. `met` says whether a day reached its goal.
- `keptDays` builds the record from `realResults` the first time, when there is none, which counts races run before there were goals.
- `logDistance` in [`race-screen.ts`](../../../../src/screens/race-screen.ts) adds whole metres, up to the race length. It runs every 100 m, at the finish, on `pagehide` and when the race is left.
- The race announces “Daily goal met. Well done!” once, with `beep`, when `you.distance` passes what was left of the goal at the start.
- `goalCard` in [`goal-card.ts`](../../../../src/screens/goal-card.ts) shows today's distance, what is left and the run streak from `stats`. Without a goal it offers “Set a daily goal”.
- `settingsScreen` saves the goal, rounded to a tenth. It refuses other input with the limits, marks the field invalid and focuses it. “Remove goal” clears it.

### Mocks

- [Goal under way](../../../mocks/pages/choose-course/default.html)
- [Goal met](../../../mocks/pages/choose-course/goal-met.html)
- [No goal set](../../../mocks/pages/choose-course/no-goal.html)
- [Goal met during a race](../../../mocks/pages/race/goal-met.html)
- [Card on the result](../../../mocks/pages/race-over/default.html)
- [Simulated band](../../../mocks/pages/race-over/simulated.html)
- [Goal field](../../../mocks/pages/settings/default.html)
- [Goal saved](../../../mocks/pages/settings/goal-saved.html)
- [Goal refused](../../../mocks/pages/settings/goal-out-of-range.html)
- [Storage refuses](../../../mocks/pages/settings/not-kept.html)
- [Card in the trophy case](../../../mocks/pages/trophy-case/default.html)

### Differences from the built app

- The mock card draws progress as a running lane. The app draws a plain bar (`.goal__bar`).
- The mock settings screen places the goal card in a second column beside the difficulty. The app stacks the cards in one column.
- The mocks set Sofia Sans. The app uses the system font.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-052`](../../../specs/L2.md#l2-052-daily-goal) | `L1-016` | The racer sets how far to run each day and sees how far they have come. Only the real band counts. |

## Diagrams

### System context

Distance comes from the band while the racer runs.

![System context for meet the daily goal](diagrams/c4-context.png)

### Containers

The days and the goal live in local storage.

![Containers for meet the daily goal](diagrams/c4-container.png)

### Components

The race screen writes distance; the goal card and the settings read it.

![Components for meet the daily goal](diagrams/c4-component.png)

### Class structure

A `Days` record maps a date to a `Day`.

![Class structure for meet the daily goal](diagrams/class-structure.png)

### Behaviour — set or remove the goal

A goal counts from the day that it is saved.

![Behaviour — set or remove the goal for meet the daily goal](diagrams/sequence-set-goal.png)

### Behaviour — count distance during a race

Only a real band counts, and the distance is kept even when the race is left.

![Behaviour — count distance during a race for meet the daily goal](diagrams/sequence-count-distance.png)
