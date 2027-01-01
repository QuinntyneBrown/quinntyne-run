import type { Course } from '../course/course';
import type { Runner } from '../race/race';

const WIDTH = 300;
const HEIGHT = 212;
/** From the sea to the track, each laid over the last: a colour, and how wide it is along the road. */
const OUTSIDE = [['#8df3df', 60], ['#f7e3b6', 50], ['#6cb94e', 36], ['#f7e3b6', 17], ['#ffffff', 11], ['#4b45a6', 7.5]] as const;
/** Inside the loop the beach is narrow and the lagoon comes close. */
const INSIDE = [['#8df3df', 32], ['#f7e3b6', 21], ['#ffffff', 11], ['#4b45a6', 7.5]] as const;

/** The island from above, with a dot for each runner. */
export class CourseMap {
  readonly canvas = document.createElement('canvas');
  private readonly g = this.canvas.getContext('2d')!;
  /** The island, which never changes, so it is drawn once for each size. */
  private readonly island = document.createElement('canvas');
  private readonly road = new Path2D();
  private readonly to: (x: number, z: number) => [number, number];

  constructor(private readonly course: Course) {
    this.canvas.style.aspectRatio = `${WIDTH} / ${HEIGHT}`;
    this.canvas.setAttribute('role', 'img');
    this.canvas.setAttribute('aria-label', `Map of ${course.name} with every runner`);

    const points = Array.from({ length: Math.ceil(course.length / 5) }, (_, i) => course.at(i * 5));
    const xs = points.map((p) => p.x);
    const zs = points.map((p) => p.z);
    const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
    const pad = 32;
    const scale = Math.min((WIDTH - pad * 2) / (x1 - x0), (HEIGHT - pad * 2) / (z1 - z0));
    this.to = (x, z) => [WIDTH / 2 + (x - (x0 + x1) / 2) * scale, HEIGHT / 2 + (z - (z0 + z1) / 2) * scale];
    points.forEach((p, i) => this.road[i ? 'lineTo' : 'moveTo'](...this.to(p.x, p.z)));
    this.road.closePath();
  }

  /** Draws the last runner in the list first, so pass them from first to last. */
  draw(runners: Runner[] = []): void {
    const { g, canvas, island } = this;
    // As many pixels as it covers on screen, at any size of map.
    const pixels = Math.round((canvas.clientWidth || WIDTH) * Math.min(devicePixelRatio, 3));
    if (canvas.width !== pixels || island.width !== pixels) {
      canvas.width = island.width = pixels;
      canvas.height = island.height = Math.round((pixels * HEIGHT) / WIDTH);
      this.paint(island.getContext('2d')!, pixels / WIDTH);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.drawImage(island, 0, 0);
    g.setTransform(pixels / WIDTH, 0, 0, pixels / WIDTH, 0, 0);
    const order = [...runners].reverse().sort((a, b) => Number(a.you) - Number(b.you));
    for (const runner of order) {
      const spot = this.course.at(runner.distance);
      g.beginPath();
      g.arc(...this.to(spot.x, spot.z), runner.you ? 9 : 5.5, 0, Math.PI * 2);
      g.fillStyle = runner.color;
      g.fill();
      g.lineWidth = runner.you ? 3 : 1.5;
      g.strokeStyle = '#ffffff';
      g.stroke();
    }
  }

  private paint(g: CanvasRenderingContext2D, scale: number): void {
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.lineJoin = g.lineCap = 'round';
    const lay = (bands: readonly (readonly [color: string, wide: number])[]) => {
      for (const [color, wide] of bands) {
        g.strokeStyle = color;
        g.lineWidth = wide;
        g.stroke(this.road);
      }
    };
    lay(OUTSIDE);
    g.save();
    g.clip(this.road);
    g.fillStyle = '#14b9bf';
    g.fill(this.road);
    lay(INSIDE);
    g.restore();

    // The one line where every race starts and finishes, named on the inside of the loop.
    const { x, z, dx, dz } = this.course.at(0);
    const [px, py] = this.to(x, z);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 5;
    g.lineCap = 'butt';
    g.beginPath();
    g.moveTo(px - dz * 11, py + dx * 11);
    g.lineTo(px + dz * 11, py - dx * 11);
    g.stroke();
    g.fillStyle = '#17153b';
    g.font = '900 17px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('START / FINISH', px, py - 29);
  }
}
