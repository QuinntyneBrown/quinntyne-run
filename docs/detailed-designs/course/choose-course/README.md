# Choose a course

## Overview

A course is a closed loop of road with one line that is both start and finish. A lap is one trip around that loop. This feature is the second screen of the app: the racer picks how many laps to run and presses a course card to go to its start line.

The card shows what to expect before the race: the course's map, name and description, the distance, the size of the field, the difficulty level and the racer's best time. The leaderboard beside it belongs to [keep and rank results](../../results/keep-and-rank-results/README.md), and the daily goal card to [meet the daily goal](../../goals/meet-daily-goal/README.md).

## Description

- [`Course`](../../../../src/course/course.ts) holds `id`, `name`, `blurb` and `length`. Its constructor draws a smooth closed line through the shape, scales it to the exact length and cuts it into metres. `at(distance)` returns a `Spot`: a position and a direction of running, wrapping around the loop.
- [`COURSES`](../../../../src/course/courses.ts) lists the courses. It has one: Meadow Loop (`meadow-1k`), flat and 1,000 m long.
- [`LAPS`](../../../../src/race/laps.ts) offers 1, 3, 5, 8 and 10. `keptLaps` returns the kept number, or 1 if none or another is kept. `keepLaps` stores it under `quinntyne-run.laps`. `lapsWords` words it.
- [`courseScreen`](../../../../src/screens/course-screen.ts) builds one card for each course. A change of laps calls `keepLaps` and rewrites the distance, best time and leaderboard of every card. `best` supplies the best time for the course, laps and kind of band.
- [`CourseMap`](../../../../src/world/course-map.ts) draws the card's map and redraws it on a `ResizeObserver` change.

Pressing a card calls `toRace` in [`main.ts`](../../../../src/main.ts), which returns to the band screen if the band is off or failed. “Back to your band” leaves the band connected.

### Mocks

- Course screen: [default](../../../mocks/pages/choose-course/default.html), [not-raced](../../../mocks/pages/choose-course/not-raced.html), [three-laps](../../../mocks/pages/choose-course/three-laps.html), [simulated](../../../mocks/pages/choose-course/simulated.html).
- The goal card states [goal-met](../../../mocks/pages/choose-course/goal-met.html), [no-goal](../../../mocks/pages/choose-course/no-goal.html) belong to the daily goal feature.

### Differences from the built app

- The mock map is a picture of the island course seen from above; `CourseMap` draws a plain road on a canvas.
- The mock places the goal, laps and leaderboard in one column and the course card in another on a wide screen. `.page` in `styles.css` is a single column.
- The mock card has a dark panel under the picture and a red button, and uses the Sofia Sans typefaces.
- The canvas map on a card is named “Map of Meadow Loop with every runner”, although it shows no runner. The mock names it “Map of Meadow Loop”.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-011`](../../../specs/L2.md#l2-011-every-course-is-a-closed-loop) | `L1-003` | A race starts and finishes at the same line. |
| [`L2-012`](../../../specs/L2.md#l2-012-choose-a-course) | `L1-003` | The racer picks a course from cards that say what to expect. |
| [`L2-013`](../../../specs/L2.md#l2-013-choose-the-laps) | `L1-003` | A race is one or more whole laps. |

## Diagrams

### System context

The racer uses this screen with no outside system.

![C4 system context for choose a course](diagrams/c4-context.png)

### Containers

The screen reads and writes the lap choice in local storage.

![C4 container view for choose a course](diagrams/c4-container.png)

### Components

`courseScreen` reads the course list and the lap choice, and draws each card.

![C4 component view for choose a course](diagrams/c4-component.png)

### Class structure

A `Course` answers where any distance lies; the screen combines it with the lap choice.

![Class diagram for choose a course](diagrams/class-structure.png)

### Behaviour — choose laps

A change of laps is kept and redraws the cards at once.

![Sequence diagram of choose laps for choose a course](diagrams/sequence-choose-laps.png)

### Behaviour — open start line

A press on a card opens the start line, unless the band is gone.

![Sequence diagram of open start line for choose a course](diagrams/sequence-open-start-line.png)
