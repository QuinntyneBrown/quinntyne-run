import type { Stats } from './stats';

export type Tier = 'bronze' | 'silver' | 'gold';

export interface Badge {
  id: string;
  group: string;
  name: string;
  /** What earns it. */
  how: string;
  /** The few characters on the medal. */
  mark: string;
  tier: Tier;
  need: number;
  /** How far along the racer is. It is earned at `need`. */
  value: (s: Stats) => number;
  /** Puts progress in words. Without it, the badge is earned or not, with nothing between. */
  words?: (value: number) => string;
}

type Step = [need: number, name: string];

/** Badges of one kind, each harder than the last. */
function ladder(
  group: string, id: string, steps: Step[],
  how: (n: number) => string, mark: (n: number) => string,
  value: Badge['value'], words: (v: number) => string = String,
): Badge[] {
  return steps.map(([need, name], i) => ({
    id: `${id}-${need}`, group, name, how: how(need), mark: mark(need), need, value, words,
    tier: i >= steps.length * 0.67 ? 'gold' : i >= steps.length * 0.34 ? 'silver' : 'bronze',
  }));
}

const once = (group: string, id: string, name: string, how: string, mark: string, tier: Tier, value: (s: Stats) => boolean): Badge => ({
  id, group, name, how, mark, tier, need: 1, value: (s) => Number(value(s)),
});

const km = (metres: number) => `${(Math.floor(metres / 100) / 10).toFixed(1)} km`;
const kilometres = (group: string, id: string, steps: Step[], how: (n: number) => string, value: (s: Stats) => number, unit = 'k'): Badge[] =>
  ladder(group, id, steps, how, (n) => `${n}${unit}`, value, km).map((b) => ({ ...b, need: b.need * 1000 }));
const days = (n: number) => `${n}d`;
const percent = (v: number) => `${Math.floor(v * 100)}%`;

export const BADGES: Badge[] = [
  ...ladder('Daily goal', 'goal', [[1, 'Goal getter'], [7, 'Seven up'], [30, 'Dependable'], [100, 'Hundred club']],
    (n) => (n === 1 ? 'Meet your daily goal' : `Meet your daily goal ${n} times`), (n) => `${n}×`, (s) => s.goalsMet),
  ...ladder('Daily goal', 'goal-streak', [[3, 'On a roll'], [7, 'Perfect week'], [14, 'Two perfect weeks'], [30, 'Perfect month']],
    (n) => `Meet your daily goal ${n} days in a row`, days, (s) => s.goal.longest),
  { id: 'goal-double', group: 'Daily goal', name: 'Double up', how: 'Run twice your daily goal in one day', mark: '2×', tier: 'silver', need: 2, value: (s) => s.goalTimes, words: (v) => `${(Math.floor(v * 10) / 10).toFixed(1)}×` },

  ...ladder('Run streaks', 'run-streak', [[2, 'Back for more'], [3, 'Three in a row'], [7, 'Week warrior'], [14, 'Fortnight'], [30, 'Month of miles'], [60, 'Unstoppable'], [100, 'Legend']],
    (n) => `Run at least 1 km ${n} days in a row`, days, (s) => s.run.longest),
  once('Run streaks', 'weekend', 'Weekender', 'Run on a Saturday and the Sunday after it', 'S+S', 'bronze', (s) => s.weekend),
  once('Run streaks', 'comeback', 'Welcome back', 'Run again after a week or more away', '↩', 'silver', (s) => s.comeback),

  ...kilometres('Distance', 'day', [[3, 'Three in a day'], [5, 'High five'], [10, 'Perfect ten'], [15, 'Going long'], [21.1, 'Half marathon day'], [42.2, 'Marathon day']], (n) => `Run ${n} km in one day`, (s) => s.day?.metres ?? 0),
  ...kilometres('Distance', 'week', [[10, 'Good week'], [25, 'Strong week'], [50, 'Big week'], [100, 'Monster week']], (n) => `Run ${n} km in one week`, (s) => s.week?.metres ?? 0, '/wk'),
  ...kilometres('Distance', 'month', [[25, 'Good month'], [50, 'Strong month'], [100, 'Century month'], [200, 'Epic month'], [300, 'Monster month']], (n) => `Run ${n} km in one month`, (s) => s.month?.metres ?? 0, '/mo'),
  ...kilometres('Distance', 'total', [[10, 'First ten'], [50, 'Fifty down'], [100, 'Hundred down'], [250, 'Road runner'], [500, 'Globetrotter'], [1000, 'One thousand']], (n) => `Run ${n} km in all`, (s) => s.metres, ' km'),

  ...ladder('Races', 'races', [[1, 'Off the line'], [5, 'Regular'], [10, 'Ten races'], [25, 'Seasoned'], [50, 'Veteran'], [100, 'Centurion']],
    (n) => (n === 1 ? 'Finish your first race' : `Finish ${n} races`), String, (s) => s.races),
  ...ladder('Races', 'laps', [[3, 'Hat trick'], [5, 'Five laps'], [8, 'Eight laps'], [10, 'The full ten']],
    (n) => `Finish a race of ${n} laps`, (n) => `${n}L`, (s) => s.longestLaps, (v) => `${v} laps`),
  once('Races', 'podium', 'On the podium', 'Finish in the top three', 'Top 3', 'silver', (s) => s.podiums > 0),
  ...ladder('Races', 'wins', [[1, 'First place'], [5, 'Five wins'], [10, 'Champion']],
    (n) => (n === 1 ? 'Win a race' : `Win ${n} races`), (n) => (n === 1 ? '1st' : `${n}W`), (s) => s.wins).map((b): Badge => ({ ...b, tier: 'gold' })),
  ...ladder('Races', 'level', [[1, 'Turning it up'], [5, 'Feeling the heat'], [10, 'Boiling point']],
    (n) => `Finish a race at difficulty ${n} or more`, (n) => `L${n}`, (s) => s.topLevel, (v) => `Level ${v}`),
  once('Races', 'win-5', 'Hot winner', 'Win a race at difficulty 5 or more', '1st L5', 'gold', (s) => s.topWin >= 5),
  once('Races', 'early', 'Early bird', 'Finish a race before 7 in the morning', 'AM', 'bronze', (s) => s.early),
  once('Races', 'late', 'Night owl', 'Finish a race after 9 at night', 'PM', 'bronze', (s) => s.late),

  ...ladder('Getting faster', 'bests', [[1, 'New best'], [5, 'Five bests'], [10, 'Ten bests']],
    (n) => (n === 1 ? 'Beat your best time' : `Beat your best time ${n} times`), (n) => (n === 1 ? 'PB' : `${n}PB`), (s) => s.bests),
  ...ladder('Getting faster', 'improved', [[2, 'Sharper'], [5, 'Big improvement'], [10, 'Breakthrough']],
    (n) => `Beat your best time by ${n}%`, (n) => `${n}%`, (s) => s.improved?.part ?? 0, (v) => `${(Math.floor(v * 1000) / 10).toFixed(1)}%`).map((b) => ({ ...b, need: b.need / 100 })),
  ...ladder('Getting faster', 'fast-500', [[2, 'Quick feet'], [4, 'Flying'], [8, 'On fire'], [16, 'Rocket'], [30, 'Supersonic']],
    (n) => `Run ${n} stretches of 500 m in a row faster than your average`, (n) => `${n}×500`, (s) => s.fastStreak.longest),
  once('Getting faster', 'even', 'Like clockwork', 'Keep every lap of a race of 3 or more within 3%', '±3%', 'silver', (s) => s.evenness !== null && s.evenness <= 0.03),
  once('Getting faster', 'finish', 'Strong finish', 'Make the last lap your fastest, in a race of 3 or more', 'Last', 'silver', (s) => s.strongFinish),

  ...ladder('Weight', 'weigh-ins', [[3, 'Checking in'], [7, 'Week of weigh-ins'], [14, 'Two weeks of weigh-ins'], [30, 'Month of weigh-ins']],
    (n) => `Enter your weight ${n} days in a row`, days, (s) => s.weighIns.longest),
  ...ladder('Weight', 'lighter', [[2, 'Heading down'], [3, 'Three down'], [5, 'Five down']],
    (n) => `Weigh less than the time before, ${n} times in a row`, (n) => `↓${n}`, (s) => s.lighter.longest),
  ...ladder('Weight', 'lighter-weeks', [[2, 'Two lighter weeks'], [4, 'Four lighter weeks'], [8, 'Eight lighter weeks'], [12, 'Twelve lighter weeks']],
    (n) => `Average less than the week before, ${n} weeks in a row`, (n) => `↓${n}w`, (s) => s.lighterWeeks.longest),
  ...ladder('Weight', 'run-and-lose', [[3, 'Double effort'], [7, 'Run it off'], [14, 'Two-week transformation'], [30, 'Total transformation']],
    (n) => `Run ${n} days in a row and weigh less at the end`, (n) => `↓${n}d`, (s) => s.runAndLose),
  ...ladder('Weight', 'weight-goal', [[25, 'A quarter there'], [50, 'Halfway there'], [75, 'Nearly there'], [100, 'Goal weight']],
    (n) => (n === 100 ? 'Reach your goal weight' : `Get ${n}% of the way to your goal weight`), (n) => `${n}%`, (s) => s.weightGoal, percent).map((b) => ({ ...b, need: b.need / 100 })),
  once('Weight', 'weight-on-time', 'Right on time', 'Reach your goal weight by its date', '✓', 'gold', (s) => s.weightGoalOnTime),
];
