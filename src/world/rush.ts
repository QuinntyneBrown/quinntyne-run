/** How many times faster than the racer the picture runs. Only the picture: speed, distance and times stay the band's. */
export const RUSH = 5;

/** Legs follow the ground up to a sprint. No legs keep up with a faster one, so they only quicken a little from there. */
const SPRINT = 8;
const ALL_OUT = 10;

/** Where a runner is drawn. The place goes by five times as fast, and every gap to you stays as many metres as it is. */
export const drawn = (distance: number, yours: number, rush = RUSH): number => yours * rush + (distance - yours);

/** How fast a runner's legs are drawn, in metres a second. */
export function legs(speed: number, yours: number, rush = RUSH): number {
  const ground = Math.max(drawn(speed, yours, rush), 0);
  const over = ALL_OUT - SPRINT;
  return ground <= SPRINT ? ground : ALL_OUT - over * Math.exp((SPRINT - ground) / over / 3);
}

/** The place goes round several times in one lap, so the line is there only when you are about to cross it, or just did. */
export const atTheLine = (yours: number, lap: number): boolean => {
  const from = (((yours % lap) + lap) % lap) / lap;
  return Math.min(from, 1 - from) < 0.5 / RUSH;
};
