/** Weight and height, kept in this browser and sent nowhere. Always in kilograms and centimetres. */
export interface Body {
  units: 'metric' | 'imperial';
  heightCm: number | null;
  /** One for each day, the oldest first. */
  weights: Weight[];
  goal: WeightGoal | null;
}

export interface Weight {
  /** The day in the wearer's own time, as 2027-01-31. */
  day: string;
  kg: number;
}

/** A weight to get down to by a day. */
export interface WeightGoal {
  kg: number;
  by: string;
  /** The weight and the day it was set at, which progress is measured from. */
  fromKg: number;
  fromDay: string;
}

const KEY = 'quinntyne-run.body';
export const KG_PER_LB = 0.45359237;
export const CM_PER_INCH = 2.54;
export const WEIGHT_KG = { least: 25, most: 350 };
export const HEIGHT_CM = { least: 90, most: 250 };

export const within = (value: number, { least, most }: { least: number; most: number }): boolean =>
  value >= least && value <= most;

export function keptBody(): Body {
  let kept: Partial<Body> | null = null;
  try {
    kept = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Body> | null;
  } catch {
    // Storage is blocked or spoiled.
  }
  const weights = Array.isArray(kept?.weights) ? kept.weights : [];
  return {
    units: kept?.units === 'imperial' ? 'imperial' : 'metric',
    heightCm: typeof kept?.heightCm === 'number' ? kept.heightCm : null,
    weights: weights.filter((w) => typeof w?.kg === 'number' && typeof w.day === 'string'),
    goal: kept?.goal && typeof kept.goal.kg === 'number' && kept.goal.kg < kept.goal.fromKg ? kept.goal : null,
  };
}

/** False when the browser could not keep it. */
export function keepBody(body: Body): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(body));
    return true;
  } catch {
    return false;
  }
}

export function today(now = new Date()): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

export const isDay = (text: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(text);

/** Adds the weight of a day. A second one on the same day replaces the first. */
export const weighed = (weights: Weight[], weight: Weight): Weight[] =>
  [...weights.filter((w) => w.day !== weight.day), weight].sort((a, b) => a.day.localeCompare(b.day));

/** Kilograms lost since the first weight: below 0 when gained, null until there are two. */
export const lostKg = (weights: Weight[]): number | null =>
  weights.length < 2 ? null : weights[0].kg - weights[weights.length - 1].kg;
