# 015 — Choose the laps, with a leaderboard for each

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days

## Goal

The racer picks a race of 1, 3, 5, 8 or 10 laps. Each course has its own leaderboard for each number of laps.

## Requirements

- [L2-013](../specs/L2.md) — Choose the laps
- [L2-019](../specs/L2.md) — Laps in the race
- [L2-026](../specs/L2.md) — Leaderboards
- [L2-012](../specs/L2.md) — Choose a course

## Design

In the style of the other screens.

## Definition of done

- [x] 1. L2 requirements added and updated
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, the structure is in [AGENTS.md](../../AGENTS.md)
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Whole races of 1, 3 and 10 laps were run in Chrome with time sped up instead, and the layout was checked at 15 sizes
- [x] 8. Requirement statuses and this issue updated; pushed to `main`

## Notes

- The owner asked for the leaderboards while the laps were being built.
- A leaderboard holds the racer's own ten fastest races. The rivals are in the result of each race. Times from before this change are one-lap times.
- The app kept the last 200 races. It now also keeps every race that is on a leaderboard, however old.
- The rivals hold their pace over any distance: they do not tire in a long race.
- After the racer finished, the rest of the field was run home for 33 minutes at most, too little for ten laps. There is now time for everyone.
