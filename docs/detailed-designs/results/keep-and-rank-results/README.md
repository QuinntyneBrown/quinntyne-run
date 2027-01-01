# Keep and rank results

## Overview

Every finished race is kept in the browser, so that the racer can see their times on a later visit. A **leaderboard** is the list of the racer's ten fastest times on one course over one number of laps.

Races on the real band and on the simulated band are separate kinds, with separate leaderboards. A **kind** is the combination of course, number of laps and band. The feature has no server: results stay in local storage at the app's address.

## Description

- `Result` in [`history.ts`](../../../../src/progress/history.ts) is one finished race. `level` and `laps` are optional, and a missing one counts as 0 and 1.
- `save` appends a result under the key `quinntyne-run.results`. A failed write is ignored, so the race still counts on screen.
- `worthKeeping` trims the list beyond `MOST_KEPT` (1000) entries. It keeps the latest 1000 and every result that is on a leaderboard.
- `results`, `fastest`, `best` and `realResults` read the list. Unreadable storage gives an empty list.
- `leaderboard` in [`leaderboard.ts`](../../../../src/screens/leaderboard.ts) renders date, level, place and time, marks the race whose `date` is passed as “This race”, and says when there are no times.
- `courseScreen` in [`course-screen.ts`](../../../../src/screens/course-screen.ts) shows a leaderboard for each course and replaces it when the laps change. `resultScreen` adds one for the race just run.

### Mocks

- [Leaderboard on the course screen](../../../mocks/pages/choose-course/default.html)
- [Three laps](../../../mocks/pages/choose-course/three-laps.html)
- [No times yet](../../../mocks/pages/choose-course/not-raced.html)
- [Simulated band](../../../mocks/pages/choose-course/simulated.html)
- [This race marked](../../../mocks/pages/race-over/default.html)

### Differences from the built app

- The mock rows (`ol.rows`) have a different layout and typeface from the app's `.table` rows.
- The mocks set Sofia Sans. The app uses the system font.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-026`](../../../specs/L2.md#l2-026-leaderboards) | `L1-006` | Each course has a leaderboard for each number of laps, with the racer's own times. |
| [`L2-027`](../../../specs/L2.md#l2-027-keep-the-results) | `L1-006` | Results stay in the browser from one visit to the next. |

## Diagrams

### System context

Only the racer and the app take part: no result leaves the browser.

![System context for keep and rank results](diagrams/c4-context.png)

### Containers

Local storage is the only data store.

![Containers for keep and rank results](diagrams/c4-container.png)

### Components

Three screens use one history module.

![Components for keep and rank results](diagrams/c4-component.png)

### Class structure

The history module works on `Result` records.

![Class structure for keep and rank results](diagrams/class-structure.png)

### Behaviour — keep a result

The list is trimmed as it is written.

![Behaviour — keep a result for keep and rank results](diagrams/sequence-save.png)

### Behaviour — show a leaderboard

Choosing another number of laps redraws the best time and the leaderboard.

![Behaviour — show a leaderboard for keep and rank results](diagrams/sequence-show-leaderboard.png)
