import { BufferGeometry, Color, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshBasicNodeMaterial, PlaneGeometry, Quaternion, SphereGeometry, type Texture, Vector3, BackSide, type Camera, type Object3D } from 'three/webgpu';
import { attribute, cos, mix, mod, positionGeometry, positionLocal, sin, uniform, vec3 } from 'three/tsl';
import type { Course } from '../course/course';
import { LAYOUT, loadParts, loadSky, type Part, type Place } from './assets';
import { disc, skyAt, time, unevenness } from './light';
import { DRY, makeMaterials, type Materials, sea, WATER_Y } from './materials';
import { boardPrint, lettering, sheetPrint } from './prints';

/** How far away, in metres, each thing is still drawn. Anything not here is drawn at any distance. */
const REACH: [thing: RegExp, metres: number][] = [
  [/^Person/, 150], [/^Placard/, 95], [/^Bush/, 190], [/^Flag/, 220], [/^Sign/, 260], [/^Strings/, 330], [/^Lamp/, 380], [/^Boards/, 420],
];
/** Places are gathered in squares this wide, so that only those near you are drawn. */
const SQUARE = 50;
const SHADOWED = new Set(['paint', 'leaf', 'crowd', 'cloth', 'board', 'print']);

const TOPS = ['#ff5a3c', '#ffc63d', '#16b9bd', '#ffffff', '#ff7fb0', '#7c5cff', '#2f9e5b', '#ff9440', '#3d7bff', '#f4e3c3', '#c8324f', '#ffffff', '#f6f1e4'];
const SKINS = ['#5b3622', '#6f4329', '#8a5636', '#a96b43', '#c68a5e', '#d99c70', '#e7b894'];
const LEGS = ['#27305a', '#3b3b46', '#d8c7a4', '#5a708f', '#7a4a3a', '#e9e4da'];
const HAIRS = ['#120d0b', '#2a1a12', '#4a2b18', '#8a5a2c', '#c9a46a', '#3a3a40', '#17110e'];

export interface Scenery {
  group: Group;
  sky: Texture;
  materials: Materials;
  /** What stands between the road and a camera beside it. */
  outer: Group;
  paper: Object3D;
  /** The gate and the checkered line. */
  line: Group;
  /** Moves the water, the crowd and the paper on, and draws only what is near. */
  tick: (seconds: number, camera: Camera) => void;
  /** Hides what is too far off to matter. */
  cull: (camera: Camera) => void;
  /** Where the paper falls. */
  around: (x: number, z: number) => void;
  dispose: () => void;
}

/** The same numbers in every race, so that the same people stand in the same places. */
function dice(seed: number): () => number {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

export async function openScenery(course: Course): Promise<Scenery> {
  const [parts, sky] = await Promise.all([loadParts(), loadSky(), lettering()]);
  const pictures = { sky, detail: unevenness(), boards: boardPrint(course), sheet: sheetPrint() };
  const materials = makeMaterials(pictures);
  const group = new Group();
  const [inner, outer, line] = [new Group(), new Group(), new Group()];
  const near: { object: Object3D; x: number; z: number; r: number; reach: number }[] = [];
  const random = dice(311);

  const add = (mesh: Mesh, part: Part, out: boolean) => {
    const reach = REACH.find(([thing]) => thing.test(part.thing))?.[1];
    mesh.castShadow = SHADOWED.has(part.material);
    mesh.receiveShadow = part.material !== 'glow' && part.material !== 'beams';
    if (part.material === 'crowd' || /^Placard/.test(part.thing)) mesh.layers.set(DRY);
    if (part.material === 'beams') mesh.renderOrder = 5;
    (/^(Gate|Line)$/.test(part.thing) ? line : out ? outer : inner).add(mesh);
    if (!reach) return;
    const ball = mesh instanceof InstancedMesh ? mesh.boundingSphere! : mesh.geometry.boundingSphere!;
    near.push({ object: mesh, x: ball.center.x, z: ball.center.z, r: ball.radius, reach });
  };

  for (const part of parts) {
    const places = LAYOUT.places[part.thing];
    const material = materials.of(part.material);
    if (!places) {
      const mesh = new Mesh(part.geometry, material);
      part.geometry.computeBoundingSphere();
      add(mesh, part, /Out\d/.test(part.thing));
      continue;
    }
    for (const side of ['in', 'out'] as const)
      for (const some of squares(places[side])) add(stand(part, some, material, random), part, side === 'out');
  }

  const centre = uniform(new Vector3());
  const paper = confetti(centre);
  const water = sea(pictures, LAYOUT);
  const surface = new Mesh(new PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), water.material);
  surface.position.y = WATER_Y;
  surface.renderOrder = 1;
  const dome = new Mesh(new SphereGeometry(2600, 32, 24), skyMaterial(sky, true));
  dome.frustumCulled = false;
  dome.renderOrder = -1;
  group.add(dome, surface, inner, outer, line, paper, materials.plane);

  let frames = 0;
  const cull = (camera: Camera) => {
    for (const { object, x, z, r, reach } of near) object.visible = Math.hypot(camera.position.x - x, camera.position.z - z) - r < reach;
  };
  return {
    cull,
    group, sky, materials, outer, line, paper,
    tick(seconds, camera) {
      time.value += seconds;
      if (frames++ % 10 === 0) cull(camera);
    },
    around: (x, z) => void centre.value.set(x, 0, z),
    dispose() {
      group.traverse((object) => {
        if (object instanceof Mesh) object.geometry.dispose();
        if (object instanceof InstancedMesh) object.dispose();
      });
      materials.dispose();
      for (const one of [paper.material, water.material, dome.material]) (one as MeshBasicNodeMaterial).dispose();
      for (const map of [...Object.values(pictures), water.heights]) map.dispose();
    },
  };
}

export function skyMaterial(sky: Texture, sun: boolean): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial({ side: BackSide, depthWrite: false, fog: false });
  const way = positionGeometry.normalize();
  material.colorNode = sun ? skyAt(sky, way).add(disc(way)) : skyAt(sky, way);
  return material;
}

function squares(places: Place[]): Place[][] {
  const kept = new Map<string, Place[]>();
  for (const place of places) {
    const key = `${Math.floor(place[0] / SQUARE)} ${Math.floor(place[2] / SQUARE)}`;
    kept.get(key)?.push(place) ?? kept.set(key, [place]);
  }
  return [...kept.values()];
}

const UP = new Vector3(0, 1, 0);
/** One thing, stood in each of its places with a single drawing. */
function stand(part: Part, places: Place[], material: Mesh['material'], random: () => number): InstancedMesh {
  const people = part.material === 'crowd';
  let { geometry } = part;
  if (people) {
    // The shape is shared, and each square has colours of its own.
    geometry = new BufferGeometry();
    geometry.setIndex(part.geometry.index);
    for (const [name, values] of Object.entries(part.geometry.attributes)) geometry.setAttribute(name, values);
    const pick = (from: string[]) => new Color(from[Math.floor(random() * from.length)]).toArray();
    for (const [name, from] of [['skin', SKINS], ['legs', LEGS], ['hair', HAIRS]] as const)
      geometry.setAttribute(name, new InstancedBufferAttribute(new Float32Array(places.flatMap(() => pick(from))), 3));
    geometry.setAttribute('top', new InstancedBufferAttribute(new Float32Array(places.flatMap(() => [...pick(TOPS), random()])), 4));
  }
  const mesh = new InstancedMesh(geometry, material, places.length);
  const [matrix, turn, at, size] = [new Matrix4(), new Quaternion(), new Vector3(), new Vector3()];
  places.forEach(([x, y, z, angle, scale, color], i) => {
    mesh.setMatrixAt(i, matrix.compose(at.set(x, y, z), turn.setFromAxisAngle(UP, angle), size.setScalar(scale)));
    if (color) mesh.setColorAt(i, new Color(color));
  });
  mesh.computeBoundingSphere();
  return mesh;
}

/** Paper falling around a place, which can move: each piece keeps its own spot in the world. */
function confetti(centre: { value: Vector3 } & ReturnType<typeof uniform<'vec3', Vector3>>): InstancedMesh {
  const many = 900;
  const random = dice(88);
  const colors = ['#ff5a3c', '#ffd23d', '#26d0d4', '#ffffff', '#ff6fae', '#8f6bff'].map((c) => new Color(c));
  const geometry = new PlaneGeometry(0.11, 0.17) as BufferGeometry;
  geometry.setAttribute('seed', new InstancedBufferAttribute(Float32Array.from({ length: many * 4 }, random), 4));
  geometry.setAttribute('tint', new InstancedBufferAttribute(new Float32Array(Array.from({ length: many }, (_, i) => colors[i % colors.length].toArray()).flat()), 3));
  const material = new MeshBasicNodeMaterial({ side: DoubleSide });
  const seed = attribute<'vec4'>('seed', 'vec4');
  const box = vec3(56, 13, 56);
  const fall = vec3(
    sin(time.mul(0.9).add(seed.w.mul(30))).mul(0.7),
    time.mul(seed.w.mul(0.7).add(0.7)).negate(),
    time.mul(0.5).add(cos(time.mul(0.7).add(seed.w.mul(50))).mul(0.6)),
  );
  const middle = vec3(centre.x, 0, centre.z);
  const halfBox = vec3(28, 0, 28);
  const at = mod(seed.xyz.mul(box).add(fall).sub(middle).add(halfBox), box).sub(halfBox).add(middle);
  const a = time.mul(seed.w.mul(4).add(2)).add(seed.x.mul(40));
  const b = time.mul(seed.y.mul(3).add(1.5)).add(seed.z.mul(40));
  const p = positionLocal;
  const rolled = vec3(p.x, p.y.mul(cos(a)).sub(p.z.mul(sin(a))), p.y.mul(sin(a)).add(p.z.mul(cos(a))));
  material.positionNode = at.add(vec3(rolled.x.mul(cos(b)).sub(rolled.z.mul(sin(b))), rolled.y, rolled.x.mul(sin(b)).add(rolled.z.mul(cos(b)))));
  // A piece catches the sun when its face turns to it.
  material.colorNode = attribute<'vec3'>('tint', 'vec3').mul(mix(0.55, 1.7, cos(a).mul(sin(b)).pow(2))).toVarying();
  const mesh = new InstancedMesh(geometry, material, many);
  const still = new Matrix4();
  for (let i = 0; i < many; i++) mesh.setMatrixAt(i, still);
  mesh.frustumCulled = false;
  return mesh;
}
