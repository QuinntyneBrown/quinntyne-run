# Earn badges

## Overview

Badges and records encourage the racer to keep running. A **badge** is a named mark in bronze, silver or gold, earned by reaching a number. There are 92 badges in six groups: daily goal, run streaks, distance, races, getting faster and weight. A **trophy** is a personal record, such as the most kilometres in a day.

The **trophy case** is the screen that holds the records and every badge, earned or not. Only races on the real band count, and an earned badge stays earned.

## Description

- `BADGES` in [`badges.ts`](../../../../src/progress/badges.ts) lists each `Badge`: how it is earned, its `need`, a `value` read from `Stats` and, where progress can be counted, `words`. The helpers `ladder` and `once` build them.
- `statsOf` in [`stats.ts`](../../../../src/progress/stats.ts) derives every number from the days, the real results and the body. `inARow` and `trueInARow` make streaks. `isUnderweight` stops weight badges below a BMI of 18.5. `fiveHundreds` cuts splits into 500 m stretches.
- `award` in [`awards.ts`](../../../../src/progress/awards.ts) gives each badge now reached, with today's date and `seen: false`, under `quinntyne-run.badges`. If the write fails, the badges are worked out again later.
- `award` runs at app start (`main.ts`), when a race ends or is left, when a weight or goal is saved and when the trophy case opens.
- `recordsBroken` names the records that rose. A first record is not a broken one.
- `trophyScreen` in [`trophy-screen.ts`](../../../../src/screens/trophy-screen.ts) shows the shelf from `trophies`, the three closest badges of different kinds under “Almost there”, then every group. It calls `markSeen`.
- `show` in [`main.ts`](../../../../src/main.ts) puts the Trophy case button beside Settings, with a dot and a count in its name from `unseen`.
- `medal` draws a badge. The result screen names the new badges and broken records from `Awards`.

### Mocks

- [Badges under way](../../../mocks/pages/trophy-case/default.html)
- [Nothing yet](../../../mocks/pages/trophy-case/nothing-yet.html)
- [A long streak](../../../mocks/pages/trophy-case/hundred-days.html)
- [New badge and records](../../../mocks/pages/race-over/default.html)
- [First badges](../../../mocks/pages/race-over/first-time.html)
- [A win](../../../mocks/pages/race-over/won.html)
- [Simulated band](../../../mocks/pages/race-over/simulated.html)

### Differences from the built app

- The mock trophy case has a header block and sets each trophy on a plate. The app has a plain title and shelf (`.shelf`).
- The mock goal card draws a running lane where the app draws a bar.
- The mocks set Sofia Sans. The app uses the system font.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-053`](../../../specs/L2.md#l2-053-trophy-case) | `L1-016` | The trophy case holds the racer's records and every badge, earned or not. |
| [`L2-055`](../../../specs/L2.md#l2-055-badges) | `L1-016` | There are 92 badges, in bronze, silver and gold. Only races on the real band count. | Group | Badges | Earned by | | --- | ---: | --- | | Daily goal | 9 | Meeting it 1, 7, 30 and 100 times, and 3, 7, 14 and 30 days in a row. Running twice the goal in a day | | Run streaks | 9 | Running 2, 3, 7, 14, 30, 60 and 100 days in a row. Running on a Saturday and the Sunday after it. Running again 7 days or more after the last run | | Distance | 21 | 3, 5, 10, 15, 21.1 and 42.2 km in a day. 10, 25, 50 and 100 km in a week. 25, 50, 100, 200 and 300 km in a month. 10, 50, 100, 250, 500 and 1000 km in all | | Races | 20 | Finishing 1, 5, 10, 25, 50 and 100 races, or one of 3, 5, 8 and 10 laps. A top three place. 1, 5 and 10 wins. Finishing at difficulty 1, 5 and 10. Winning at 5 or more. Finishing from 4 to 7 in the morning, or from 9 at night to midnight | | Getting faster | 13 | Beating a best time 1, 5 and 10 times, and by 2, 5 and 10%. 2, 4, 8, 16 and 30 fast stretches of 500 m in a row. In a race of 3 laps or more, all laps within 3%, and the last lap the fastest | | Weight | 20 | Weighing in 3, 7, 14 and 30 days in a row. Weighing less than the time before 2, 3 and 5 times in a row. A lower average than the week before 2, 4, 8 and 12 weeks in a row. Weighing less after 3, 7, 14 and 30 days of running in a row. 25, 50, 75 and 100% of the way to the goal weight, and reaching it by its date | |

## Diagrams

### System context

The racer earns badges by running on the band.

![System context for earn badges](diagrams/c4-context.png)

### Containers

Badges are kept beside the data that they are derived from.

![Containers for earn badges](diagrams/c4-container.png)

### Components

`awards.ts` joins the stored data, the statistics and the badge list.

![Components for earn badges](diagrams/c4-component.png)

### Class structure

A `Badge` reads one value from `Stats`; `award` compares it with `need`.

![Class structure for earn badges](diagrams/class-structure.png)

### Behaviour — award badges after a race

The statistics are taken before the race and again after the result is saved.

![Behaviour — award badges after a race for earn badges](diagrams/sequence-award.png)

### Behaviour — open the trophy case

Opening the case awards what is due, shows what is new and then marks it seen.

![Behaviour — open the trophy case for earn badges](diagrams/sequence-open-trophy-case.png)
