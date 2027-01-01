export interface Spot {
  x: number;
  z: number;
  /** Direction of running, as a unit vector. */
  dx: number;
  dz: number;
}

/**
 * A closed loop. One line is both the start and the finish, and a race is one lap or more. Every course is a loop:
 * the shape is always joined from its last point back to its first, which is where the line is.
 * Distances run along the centre line, in metres.
 */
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

  /** Where a distance lies. Before the line and past a whole lap, it carries on around the loop. */
  at(distance: number): Spot {
    const i = Math.floor(distance);
    const point = (metre: number) => this.points[((metre % this.length) + this.length) % this.length];
    const a = point(i);
    const b = point(i + 1);
    const before = point(i - 1);
    const after = point(i + 2);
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

/** Draws a smooth closed line through the shape, scales it to the exact length and cuts it into metres. */
function everyMetre(shape: [number, number][], length: number): { x: number; z: number }[] {
  const dense: [number, number][] = [];
  const n = shape.length;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [shape[(i + n - 1) % n], shape[i], shape[(i + 1) % n], shape[(i + 2) % n]];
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
  dense.push(shape[0]);

  const along = [0];
  for (let i = 1; i < dense.length; i++)
    along.push(along[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const total = along[along.length - 1];
  const scale = length / total;

  const points: { x: number; z: number }[] = [];
  let j = 1;
  for (let metre = 0; metre < length; metre++) {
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
