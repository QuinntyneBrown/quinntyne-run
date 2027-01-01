import type { Course } from '../course/course';
import type { Runner } from '../race/race';

/** The course from above, with a dot for each runner. */
export class CourseMap {
  readonly canvas = document.createElement('canvas');
  private readonly g = this.canvas.getContext('2d')!;
  private readonly road = new Path2D();
  private readonly to: (x: number, z: number) => [number, number];

  constructor(private readonly course: Course, private readonly width: number, private readonly height: number) {
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.aspectRatio = `${width} / ${height}`;
    this.canvas.setAttribute('role', 'img');
    this.canvas.setAttribute('aria-label', `Map of ${course.name} with every runner`);

    const points = Array.from({ length: Math.ceil(course.length / 5) }, (_, i) => course.at(i * 5));
    const xs = points.map((p) => p.x);
    const zs = points.map((p) => p.z);
    const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
    const pad = 16;
    const scale = Math.min((width - pad * 2) / (x1 - x0), (height - pad * 2) / (z1 - z0));
    this.to = (x, z) => [
      width / 2 + (x - (x0 + x1) / 2) * scale,
      height / 2 + (z - (z0 + z1) / 2) * scale,
    ];
    points.forEach((p, i) => this.road[i ? 'lineTo' : 'moveTo'](...this.to(p.x, p.z)));
    this.road.closePath();
  }

  /** Draws the last runner in the list first, so pass them from first to last. */
  draw(runners: Runner[] = []): void {
    const { g } = this;
    this.sharpen();
    g.clearRect(0, 0, this.width, this.height);
    g.lineJoin = g.lineCap = 'round';
    g.strokeStyle = '#ffffff';
    g.lineWidth = 7;
    g.stroke(this.road);
    g.strokeStyle = '#b5533c';
    g.lineWidth = 4;
    g.stroke(this.road);
    this.line();

    const order = [...runners].reverse().sort((a, b) => Number(a.you) - Number(b.you));
    for (const runner of order) {
      const spot = this.course.at(runner.distance);
      const [x, y] = this.to(spot.x, spot.z);
      g.beginPath();
      g.arc(x, y, runner.you ? 7 : 4.5, 0, Math.PI * 2);
      g.fillStyle = runner.color;
      g.fill();
      g.lineWidth = runner.you ? 2.5 : 1;
      g.strokeStyle = '#ffffff';
      g.stroke();
    }
  }

  /** Gives the canvas as many pixels as it covers on screen, at any size of map. */
  private sharpen(): void {
    const shown = this.canvas.clientWidth || this.width;
    const pixels = Math.round(shown * Math.min(devicePixelRatio, 3));
    if (this.canvas.width !== pixels) {
      this.canvas.width = pixels;
      this.canvas.height = Math.round((pixels * this.height) / this.width);
    }
    const scale = pixels / this.width;
    this.g.setTransform(scale, 0, 0, scale, 0, 0);
  }

  /** The one line where every race starts and finishes, named on the inside of the loop. */
  private line(): void {
    const { g } = this;
    const { x, z, dx, dz } = this.course.at(0);
    const [px, py] = this.to(x, z);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(px - dz * 9, py + dx * 9);
    g.lineTo(px + dz * 9, py - dx * 9);
    g.stroke();
    const [inX, inY] = [this.width / 2 - px, this.height / 2 - py];
    const far = Math.hypot(inX, inY) || 1;
    g.fillStyle = '#ffffff';
    g.font = '700 9px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('START / FINISH', px + (inX / far) * 42 * Math.abs(dz), py + (inY / far) * 17);
  }
}
