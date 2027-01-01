/** How a runner's feet go round. A foot stays where it lands until it pushes off, at any speed the band gives. */
export const THIGH = 0.42;
export const SHIN = 0.417;
const HEEL = { y: 0.088, z: -0.163 };
const PUSH = 0.78;
const LAND = -0.2;

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};

/** Strides a second, where a stride is two steps. */
export const cadence = (speed: number, quick = 1) => ((1.9 + Math.min(speed, 6) * 0.25) / 2) * quick;
/** How much of its stride a foot spends on the ground. */
export const grounded = (speed: number) => Math.min(0.62, Math.max(0.24, 0.6 - speed * 0.105));

interface Ankle {
  y: number;
  z: number;
  pitch: number;
}
/** Where an ankle is when its toe is down and its heel is up by `pitch`. */
export const ankle = (toe: number, pitch: number): Ankle => ({
  y: HEEL.y * Math.cos(pitch) - HEEL.z * Math.sin(pitch) + Math.max(0, -Math.sin(pitch)) * 0.225,
  z: toe + HEEL.y * Math.sin(pitch) + HEEL.z * Math.cos(pitch),
  pitch,
});

/** Where an ankle is, `t` of the way through its stride. */
export function step(t: number, speed: number, quick = 1): Ankle {
  const beat = cadence(speed, quick);
  const down = grounded(speed);
  const long = (speed * down) / beat;
  const land = 0.42 * long + 0.1;
  const run = Math.min(1, speed / 1.4);
  if (t < down) {
    const s = t / down;
    return ankle(land - s * long, run * (s < 0.2 ? LAND * (1 - smooth(s / 0.2)) : PUSH * smooth((s - 0.42) / 0.58)));
  }
  const u = (t - down) / (1 - down);
  const from = ankle(land - long, run * PUSH);
  const to = ankle(land, run * LAND);
  const slide = ((-speed * (1 - down)) / beat) * 0.55;
  return {
    y: mix(from.y, to.y, smooth(u)) + run * (0.13 + 0.085 * Math.min(speed, 5)) * Math.sin(Math.PI * u ** 0.8) ** 1.25,
    z: mix(from.z, to.z, smooth(u)) + slide * u * (1 - u) * (1 - 2 * u),
    pitch: mix(from.pitch, to.pitch, smooth(u)) + run * 1.15 * Math.sin(Math.PI * u) * (1 - u),
  };
}
