# 016 — Goals, badges and a trophy case

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day

## Goal

The racer sets a daily distance and a goal weight, and is encouraged every day: streaks, records and 92 badges, all in a trophy case.

## Requirements

- [L2-052](../specs/L2.md) — Daily goal
- [L2-053](../specs/L2.md) — Trophy case
- [L2-054](../specs/L2.md) — Goal weight
- [L2-055](../specs/L2.md) — Badges

## Design

In the style of the other screens.

## Definition of done

- [x] 1. L1 and L2 requirements added
- [x] 2. Journeys: N/A, the journey does not change. Goals and trophies are beside it
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, the structure is in [AGENTS.md](../../AGENTS.md)
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). The sums were checked by a script, whole races were run in Chrome on a stand-in for the band, and the layout was checked at 15 sizes
- [x] 8. Requirement statuses and this issue updated; pushed to `main`

## Notes

- The owner asked for the weight and fast 500 m streaks, and the goal weight with its badges, while this was being built.
- `src/progress/badges.ts` lists every badge. A new one is a line there, and a number in `stats.ts` if it needs one.
- A fast 500 m is one run faster than the average 500 m of the ten races before. The streak goes on from race to race.
- Weight loss is counted from one weight to the next, and from one week's average to the next, because weight goes up and down by the day.
- No weight loss badge is given below a BMI of 18.5. The goal weight says so when it asks for more than 1 kg a week or for a weight below that BMI.
- The app now keeps the last 1000 races, and not 200, so that badges for many races count right.
