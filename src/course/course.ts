export interface Spot {
  x: number;
  z: number;
  /** Direction of running, as a unit vector. */
  dx: number;
  dz: number;
}

/** A fixed route with one start and one finish. Distances run along its centre line, in metres. */
export class Course {
  private readonly points: { x: number; z: number }[];

  constructor(
    readonly id: string,
    readonly name: string,
    readonly blurb: string,
    readonly length: number,
    shape: [number, number][],
  ) {
    this.points = everyMetre(shape, length);
  }

  /** Where a distance lies. Before the start and after the finish the road runs on straight. */
  at(distance: number): Spot {
    const last = this.points.length - 2;
    const i = Math.min(Math.max(Math.floor(distance), 0), last);
    const a = this.points[i];
    const b = this.points[i + 1];
    const before = this.points[Math.max(i - 1, 0)];
    const after = this.points[Math.min(i + 2, last + 1)];
    const t = distance - i;
    const [dx, dz] = [after.x - before.x, after.z - before.z];
    const size = Math.hypot(dx, dz);
    return {
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      dx: dx / size,
      dz: dz / size,
    };
  }
}

/** Draws a smooth line through the shape, scales it to the exact length and cuts it into metres. */
function everyMetre(shape: [number, number][], length: number): { x: number; z: number }[] {
  const dense: [number, number][] = [];
  for (let i = 0; i < shape.length - 1; i++) {
    const p0 = shape[Math.max(i - 1, 0)];
    const p1 = shape[i];
    const p2 = shape[i + 1];
    const p3 = shape[Math.min(i + 2, shape.length - 1)];
    for (let s = 0; s < 100; s++) {
      const t = s / 100;
      const on = (k: 0 | 1) =>
        0.5 *
        (2 * p1[k] +
          (p2[k] - p0[k]) * t +
          (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
          (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t);
      dense.push([on(0), on(1)]);
    }
  }
  dense.push(shape[shape.length - 1]);

  const along = [0];
  for (let i = 1; i < dense.length; i++)
    along.push(along[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const total = along[along.length - 1];
  const scale = length / total;

  const points: { x: number; z: number }[] = [];
  let j = 1;
  for (let metre = 0; metre <= length; metre++) {
    const want = (metre / length) * total;
    while (j < dense.length - 1 && along[j] < want) j++;
    const t = (want - along[j - 1]) / (along[j] - along[j - 1]);
    points.push({
      x: (dense[j - 1][0] + (dense[j][0] - dense[j - 1][0]) * t) * scale,
      z: (dense[j - 1][1] + (dense[j][1] - dense[j - 1][1]) * t) * scale,
    });
  }
  return points;
}
