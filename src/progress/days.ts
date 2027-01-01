import { COURSES } from '../course/courses';
import { today } from './body';
import { realResults } from './history';

/** What was run on one day with the real band, and the goal that day had. */
export interface Day {
  metres: number;
  goalKm: number | null;
}
export type Days = Record<string, Day>;

const KEY = 'quinntyne-run.days';
const GOAL_KEY = 'quinntyne-run.goal';
export const GOAL_KM = { least: 0.5, most: 100 };

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** The daily goal in kilometres, or null without one. */
export function keptGoal(): number | null {
  const kept = read<number>(GOAL_KEY);
  return typeof kept === 'number' && kept > 0 ? kept : null;
}

/** Counts from today. Earlier days keep the goal that they had. */
export function keepGoal(goalKm: number | null): boolean {
  const days = keptDays();
  days[today()] = { metres: days[today()]?.metres ?? 0, goalKm };
  return write(GOAL_KEY, goalKm) && write(KEY, days);
}

/** Every day with a run or a goal. The first time, it is made from the races that the app already has. */
export function keptDays(): Days {
  const kept = read<Days>(KEY);
  if (kept && typeof kept === 'object') return kept;
  const days: Days = {};
  for (const r of realResults()) {
    const length = COURSES.find((c) => c.id === r.courseId)?.length ?? 0;
    const day = (days[today(new Date(r.date))] ??= { metres: 0, goalKm: null });
    day.metres += length * (r.laps ?? 1);
  }
  write(KEY, days);
  return days;
}

export function addMetres(metres: number): void {
  if (metres <= 0) return;
  const days = keptDays();
  days[today()] = { metres: (days[today()]?.metres ?? 0) + metres, goalKm: keptGoal() };
  write(KEY, days);
}

export const met = (day: Day | undefined): boolean => !!day?.goalKm && day.metres >= day.goalKm * 1000;
