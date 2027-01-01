import type { Body, WeightGoal } from './body';
import { met, type Day, type Days } from './days';
import type { Result } from './history';

/** A day counts as a run from this far. */
const RUN_METRES = 1000;
const HEALTHY_BMI = 18.5;
/** A race's 500 metres are compared with the average of this many races before it. */
const USUAL_RACES = 10;
const MILLISECONDS = 86_400_000;

/** Days since 1970, so that streaks are simple sums. */
export const dayNumber = (day: string): number => Math.round(Date.parse(`${day}T00:00:00Z`) / MILLISECONDS);
/** Weeks start on Monday. */
const week = (day: string): number => Math.floor((dayNumber(day) + 3) / 7);
const weekday = (day: string): number => (dayNumber(day) + 3) % 7;

export interface Most {
  metres: number;
  /** A day in it. */
  day: string;
}

export interface Streak {
  now: number;
  longest: number;
}

export interface Stats {
  metres: number;
  day: Most | null;
  week: Most | null;
  month: Most | null;
  run: Streak;
  goal: Streak;
  goalsMet: number;
  /** The most of a goal that was run in one day. 2 is twice the goal. */
  goalTimes: number;
  races: number;
  longestLaps: number;
  wins: number;
  podiums: number;
  /** The highest difficulty won, or -1. */
  topWin: number;
  topLevel: number;
  bests: number;
  /** The most that a best time was beaten by, as a part of it. */
  improved: { part: number; seconds: number; laps: number } | null;
  fast500: { seconds: number; day: string } | null;
  fastStreak: Streak;
  /** The best of any race of 3 laps or more: how far apart its laps were, as a part of the fastest. */
  evenness: number | null;
  strongFinish: boolean;
  early: boolean;
  late: boolean;
  weekend: boolean;
  comeback: boolean;
  weighIns: Streak;
  lighter: Streak;
  lighterWeeks: Streak;
  /** The longest run of days run that ended lighter than it began. */
  runAndLose: number;
  /** How much of the way to the goal weight, from 0 to 1. */
  weightGoal: number;
  weightGoalOnTime: boolean;
}

/** Streaks over numbers in order: a streak lives while each follows the one before by 1. `end` is today. */
function inARow(numbers: number[], end: number): Streak {
  let longest = 0;
  let length = 0;
  numbers.forEach((n, i) => {
    length = i && n === numbers[i - 1] + 1 ? length + 1 : 1;
    longest = Math.max(longest, length);
  });
  // Today is not over, so a streak up to yesterday still stands.
  const last = numbers.at(-1);
  return { now: last !== undefined && last >= end - 1 ? length : 0, longest };
}

/** How many true ones in a row, at the end and at most. */
function trueInARow(list: boolean[]): Streak {
  let now = 0;
  let longest = 0;
  for (const yes of list) longest = Math.max(longest, (now = yes ? now + 1 : 0));
  return { now, longest };
}

function most(days: [string, Day][], group: (day: string) => string | number): Most | null {
  const sums = new Map<string | number, Most>();
  for (const [day, { metres }] of days) {
    const sum = sums.get(group(day));
    if (sum) sum.metres += metres;
    else sums.set(group(day), { metres, day });
  }
  return [...sums.values()].reduce<Most | null>((top, m) => (m.metres > (top?.metres ?? 0) ? m : top), null);
}

/** The seconds of each whole 500 metres of a race. */
export function fiveHundreds(splits: number[]): number[] {
  const ends = splits.filter((_, i) => (i + 1) % 5 === 0);
  return ends.map((end, i) => end - (ends[i - 1] ?? 0));
}

/** Part of the way from the weight the goal began at to the goal. */
export function towardsGoal(goal: WeightGoal | null, kg: number | undefined): number {
  if (!goal || kg === undefined) return 0;
  return Math.min(Math.max((goal.fromKg - kg) / (goal.fromKg - goal.kg), 0), 1);
}

export const bmi = (kg: number, heightCm: number): number => kg / (heightCm / 100) ** 2;
export const isUnderweight = (kg: number, heightCm: number | null): boolean => heightCm !== null && bmi(kg, heightCm) < HEALTHY_BMI;

/** Everything that the badges and the trophies are made from. Only the real band counts. */
export function statsOf(allDays: Days, races: Result[], body: Body, today: string, dayOf: (date: string) => string): Stats {
  const days = Object.entries(allDays).sort(([a], [b]) => a.localeCompare(b));
  const ran = days.filter(([, d]) => d.metres >= RUN_METRES).map(([day]) => day);
  const ranNumbers = ran.map(dayNumber);
  const now = dayNumber(today);
  const ranOn = new Set(ranNumbers);

  // --- races, the oldest first ---
  const bestSoFar = new Map<string, number>();
  let bests = 0;
  let improved: Stats['improved'] = null;
  let fast500: Stats['fast500'] = null;
  const fast: boolean[] = [];
  const averages: number[] = [];
  let evenness: number | null = null;
  let strongFinish = false;
  for (const r of races) {
    const laps = r.laps ?? 1;
    const board = `${r.courseId} ${laps}`;
    const before = bestSoFar.get(board);
    if (before !== undefined && r.time < before) {
      bests++;
      const part = (before - r.time) / before;
      if (part > (improved?.part ?? 0)) improved = { part, seconds: before - r.time, laps };
    }
    bestSoFar.set(board, Math.min(before ?? Infinity, r.time));

    const pieces = fiveHundreds(r.splits);
    const usual = averages.slice(-USUAL_RACES);
    const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;
    for (const seconds of pieces) {
      if (!fast500 || seconds < fast500.seconds) fast500 = { seconds, day: dayOf(r.date) };
      if (usual.length) fast.push(seconds < mean(usual));
    }
    if (pieces.length) averages.push(mean(pieces));

    if (laps >= 3) {
      const each = r.splits.length / laps;
      const ends = r.splits.filter((_, i) => (i + 1) % each === 0);
      const times = ends.map((end, i) => end - (ends[i - 1] ?? 0));
      const least = Math.min(...times);
      const apart = (Math.max(...times) - least) / least;
      if (times.length === laps) {
        evenness = Math.min(evenness ?? Infinity, apart);
        strongFinish ||= times[laps - 1] === least;
      }
    }
  }
  const won = races.filter((r) => r.rank === 1);
  const hours = races.map((r) => new Date(r.date).getHours());

  // --- weight. Nothing here praises losing more once the racer is underweight. ---
  const { weights, goal, heightCm } = body;
  const healthy = (kg: number) => !isUnderweight(kg, heightCm);
  const weekly = new Map<number, number[]>();
  for (const w of weights) weekly.set(week(w.day), [...(weekly.get(week(w.day)) ?? []), w.kg]);
  const averagesByWeek = [...weekly].map(([n, kgs]) => ({ n, kg: kgs.reduce((a, b) => a + b, 0) / kgs.length }));
  let runAndLose = 0;
  for (const [i, from] of weights.entries()) {
    const start = dayNumber(from.day);
    if (!ranOn.has(start)) continue;
    let end = start;
    while (ranOn.has(end + 1)) end++;
    for (const to of weights.slice(i + 1)) {
      const day = dayNumber(to.day);
      if (day <= end && to.kg < from.kg && healthy(to.kg)) runAndLose = Math.max(runAndLose, day - start + 1);
    }
  }
  const last = weights.at(-1);
  const sinceGoal = goal ? weights.filter((w) => w.day >= goal.fromDay && healthy(w.kg)) : [];

  return {
    metres: days.reduce((sum, [, d]) => sum + d.metres, 0),
    day: most(days, (d) => d),
    week: most(days, week),
    month: most(days, (d) => d.slice(0, 7)),
    run: inARow(ranNumbers, now),
    goal: inARow(days.filter(([, d]) => met(d)).map(([day]) => dayNumber(day)), now),
    goalsMet: days.filter(([, d]) => met(d)).length,
    goalTimes: Math.max(0, ...days.map(([, d]) => (d.goalKm ? d.metres / (d.goalKm * 1000) : 0))),
    races: races.length,
    longestLaps: Math.max(0, ...races.map((r) => r.laps ?? 1)),
    wins: won.length,
    podiums: races.filter((r) => r.rank <= 3).length,
    topWin: Math.max(-1, ...won.map((r) => r.level ?? 0)),
    topLevel: Math.max(0, ...races.map((r) => r.level ?? 0)),
    bests,
    improved,
    fast500,
    fastStreak: trueInARow(fast),
    evenness,
    strongFinish,
    early: hours.some((h) => h >= 4 && h < 7),
    late: hours.some((h) => h >= 21),
    weekend: ran.some((day) => weekday(day) === 5 && ranOn.has(dayNumber(day) + 1)),
    comeback: ranNumbers.some((n, i) => i > 0 && n - ranNumbers[i - 1] >= 7),
    weighIns: inARow(weights.map((w) => dayNumber(w.day)), now),
    lighter: trueInARow(weights.slice(1).map((w, i) => w.kg < weights[i].kg && healthy(w.kg))),
    lighterWeeks: trueInARow(averagesByWeek.slice(1).map((w, i) => w.n === averagesByWeek[i].n + 1 && w.kg < averagesByWeek[i].kg && healthy(w.kg))),
    runAndLose,
    weightGoal: last && healthy(last.kg) ? towardsGoal(goal, last.kg) : 0,
    weightGoalOnTime: !!goal && sinceGoal.some((w) => w.day <= goal.by && w.kg <= goal.kg),
  };
}
