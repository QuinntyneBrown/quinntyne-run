import { type PerspectiveCamera, Vector3 } from 'three/webgpu';
import '../../src/styles.css';
import { COURSES } from '../../src/course/courses';
import { Race } from '../../src/race/race';
import { World } from '../../src/world/world';

const course = COURSES[0];
/** A place beside the road: so far round the course, to the right of its middle, and up. */
const beside = (distance: number, right: number, up: number) => {
  const { x, z, dx, dz } = course.at(distance);
  return new Vector3(x - dz * right, up, z + dx * right);
};
const from = (camera: PerspectiveCamera, fov: number, at: Vector3, to: Vector3) => {
  camera.fov = fov;
  camera.position.copy(at);
  camera.lookAt(to);
};
const line = (fov: number, up: number) => (camera: PerspectiveCamera) => {
  from(camera, fov, beside(12, 1.2, 1.3), beside(0, 0, up));
  return new Vector3();
};

interface Shot {
  name: string;
  size: [number, number];
  /** How far from its middle the sun's shadows reach. */
  wide: number;
  aim: (camera: PerspectiveCamera) => Vector3;
  /** Where the runners are. Without it, they are out of the picture. */
  runners?: number[];
  /** From high up there is no sun in the picture, so it is made as bright as the rest. */
  grade?: string;
  after?: (g: CanvasRenderingContext2D, camera: PerspectiveCamera) => void;
}
const ON_THE_LINE = [0, 0, 0, 0, 0, 0, 0, 0];
const SHOTS: Shot[] = [
  { name: 'line-tall', size: [1800, 2200], wide: 46, aim: line(64, 2.9), runners: ON_THE_LINE },
  { name: 'line-wide', size: [2400, 1500], wide: 46, aim: line(50, 3.4), runners: ON_THE_LINE },
  {
    name: 'finish', size: [2400, 1700], wide: 46, runners: [2.2, 5.6, 6.4, 4.6, -1.6, -3.6, -6, -9],
    aim: (camera) => {
      from(camera, 46, beside(17, 2.6, 1.6), beside(0, -1.4, 2.7));
      return new Vector3();
    },
  },
  {
    name: 'shore', size: [3200, 1000], wide: 90,
    aim: (camera) => {
      from(camera, 30, beside(345, -66, 11), beside(290, 6, -11));
      return camera.position;
    },
  },
  {
    name: 'atoll', size: [2000, 1700], wide: 260, grade: 'brightness(1.16) saturate(1.06)',
    aim: (camera) => {
      camera.near = 20;
      from(camera, 40, new Vector3(28, 400, 155), new Vector3(28, 0, -100));
      return new Vector3(28, 0, -110);
    },
    after: (g, camera) => {
      const { x, z, dx, dz } = course.at(0);
      const at = new Vector3(x + dz * 31, 1, z - dx * 31).project(camera);
      g.font = '900 92px "Sofia Sans Extra Condensed"';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.fillText('START / FINISH', ((at.x + 1) / 2) * g.canvas.width, ((1 - at.y) / 2) * g.canvas.height);
    },
  },
];

const stage = document.getElementById('stage')!;
for (const shot of SHOTS) {
  const [width, height] = shot.size;
  Object.assign(stage.style, { width: `${width / devicePixelRatio}px`, height: `${height / devicePixelRatio}px` });
  const race = new Race(course);
  race.runners.forEach((runner, i) => {
    runner.distance = shot.runners?.[i] ?? 600;
    runner.speed = shot.name === 'finish' ? 3 : 0;
  });
  const world = await World.open(stage, race, () => false);
  // The renderer draws the world once a frame, and has just done so to get it ready.
  await new Promise((next) => requestAnimationFrame(() => requestAnimationFrame(next)));
  const drawn = world!.still(shot.aim, shot.wide);
  const copy = document.createElement('canvas');
  [copy.width, copy.height] = shot.size;
  const g = copy.getContext('2d')!;
  g.filter = shot.grade ?? 'none';
  g.drawImage(drawn, 0, 0, width, height);
  g.filter = 'none';
  shot.after?.(g, world!.camera);
  world!.dispose();
  const picture = new Image();
  picture.src = copy.toDataURL('image/webp', 0.84);
  const name = document.createElement('a');
  name.href = picture.src;
  name.download = name.textContent = `${shot.name}.webp`;
  const figure = document.createElement('figure');
  figure.append(picture, name);
  document.getElementById('pictures')!.append(figure);
}
document.title = 'Backdrops: done';
