import { keptBody, today } from './body';
import { BADGES, type Badge } from './badges';
import { keptDays } from './days';
import { realResults } from './history';
import { statsOf, type Stats } from './stats';

interface Earned {
  day: string;
  /** Shown in the trophy case already. */
  seen: boolean;
}

/** What one race won. */
export interface Awards {
  badges: Badge[];
  /** The names of the records it broke. */
  records: string[];
}

const KEY = 'quinntyne-run.badges';
// Sums of parts can fall a hair short of a whole.
const HAIR = 1e-9;

export const stats = (): Stats => statsOf(keptDays(), realResults(), keptBody(), today(), (date) => today(new Date(date)));
export const reached = (badge: Badge, s: Stats): boolean => badge.value(s) >= badge.need - HAIR;

/** A badge is for good: what was earned stays, whatever happens to the numbers later. */
export function earned(): Record<string, Earned> {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? 'null') as Record<string, Earned> | null) ?? {};
  } catch {
    return {};
  }
}

function keep(all: Record<string, Earned>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // Storage is full or blocked. They are worked out again next time.
  }
}

/** Gives every badge that is now deserved. Returns the new ones. */
export function award(s = stats()): Badge[] {
  const all = earned();
  const fresh = BADGES.filter((b) => !all[b.id] && reached(b, s));
  for (const badge of fresh) all[badge.id] = { day: today(), seen: false };
  if (fresh.length) keep(all);
  return fresh;
}

export const unseen = (): number => BADGES.filter((b) => earned()[b.id]?.seen === false).length;

export function markSeen(): void {
  const all = earned();
  for (const one of Object.values(all)) one.seen = true;
  keep(all);
}

/** The records that went up between two moments. A first one is not a record broken. */
export function recordsBroken(before: Stats, after: Stats): string[] {
  const broken: [string, number | undefined, number | undefined][] = [
    ['Most km in a day', before.day?.metres, after.day?.metres],
    ['Most km in a week', before.week?.metres, after.week?.metres],
    ['Most km in a month', before.month?.metres, after.month?.metres],
    ['Longest run streak', before.run.longest, after.run.longest],
    ['Longest goal streak', before.goal.longest, after.goal.longest],
    ['Most improved', before.improved?.part, after.improved?.part],
    ['Fastest 500 m', before.fast500 && 1 / before.fast500.seconds || 0, after.fast500 && 1 / after.fast500.seconds || 0],
    ['Longest fast 500 m streak', before.fastStreak.longest, after.fastStreak.longest],
  ];
  return broken.filter(([, was, is]) => was && is && is > was).map(([name]) => name);
}
