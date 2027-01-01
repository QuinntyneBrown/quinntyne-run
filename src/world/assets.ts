import { type BufferGeometry, type InterleavedBufferAttribute, Float32BufferAttribute, type Matrix4, type Mesh, type Object3D, type SkinnedMesh, SRGBColorSpace, type Texture, TextureLoader, RepeatWrapping } from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import skyFile from './assets/sky.webp';
import runnerFile from './assets/runner.glb?url';
import worldFile from './assets/world.glb?url';
import layout from './assets/world.json';

/** Where things stand: x, y, z, turn, size, and a colour for some. What is outside the loop can be in a camera's way. */
export type Place = [x: number, y: number, z: number, turn: number, size: number, color?: string];
export interface Layout {
  depths: { x: number[]; z: number[]; wide: number; heights: number[] };
  places: Record<string, { in: Place[]; out: Place[] }>;
}
export const LAYOUT = layout as unknown as Layout;

/** One mesh made in Blender: what it is, and what it is made of. */
export interface Part {
  thing: string;
  material: string;
  geometry: BufferGeometry;
}

/** The world as it was built in Blender by `tools/blender`. Each race reads it afresh, and lets go of it after. */
export async function loadParts(): Promise<Part[]> {
  const { scene } = await new GLTFLoader().loadAsync(worldFile);
  const parts: Part[] = [];
  scene.traverse((object: Object3D) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;
    // The loader drops the dot from a name, so the name in the file is read.
    const [thing, material] = (mesh.userData.name as string | undefined ?? mesh.name).split('.');
    unpack(mesh.geometry);
    parts.push({ thing, material, geometry: mesh.geometry });
  });
  return parts;
}

/** `fine` is you, `plain` the others, and `far` anyone far off. */
export type Finish = 'fine' | 'plain' | 'far';
export interface RunnerShape {
  forms: Record<Finish, Record<string, BufferGeometry>>;
  joints: { name: string; parent: number; at: number[] }[];
  inverses: Matrix4[];
  dispose: () => void;
}

/** The runner as it was sculpted in Blender, which everyone in the race is drawn from. */
export async function loadRunner(): Promise<RunnerShape> {
  const { scene } = await new GLTFLoader().loadAsync(runnerFile);
  const forms: RunnerShape['forms'] = { fine: {}, plain: {}, far: {} };
  let skin: SkinnedMesh['skeleton'] | undefined;
  scene.traverse((object) => {
    const mesh = object as SkinnedMesh;
    if (!mesh.isSkinnedMesh) return;
    const [finish, part] = (mesh.userData.name as string).split('.');
    unpack(mesh.geometry, SPAN);
    forms[finish as Finish][part] = mesh.geometry;
    skin = mesh.skeleton;
  });
  if (!skin) throw new Error('The runner has no skeleton.');
  const { bones, boneInverses } = skin;
  return {
    forms,
    joints: bones.map((bone) => ({ name: bone.name, parent: bones.indexOf(bone.parent as never), at: bone.position.toArray() })),
    inverses: boneInverses,
    dispose: () => Object.values(forms).forEach((form) => Object.values(form).forEach((geometry) => geometry.dispose())),
  };
}
/** The runner's places are kept as shares of this many metres. */
const SPAN = 2;

/** `tools/blender/pack.py` keeps numbers small in the file. The graphics card wants places and directions in full. */
function unpack(geometry: BufferGeometry, span = 1): void {
  for (const [name, by] of [['position', span], ['normal', 1]] as const) {
    const from = geometry.attributes[name];
    const full = new Float32Array(from.count * 3);
    for (let i = 0; i < from.count; i++) for (let k = 0; k < 3; k++) full[i * 3 + k] = from.getComponent(i, k) * by;
    geometry.setAttribute(name, new Float32BufferAttribute(full, 3));
  }
  geometry.boundingBox = geometry.boundingSphere = null;
  // glTF counts a picture from its top. Blender and the app's own pictures count from the foot.
  const uv = geometry.attributes.uv as InterleavedBufferAttribute | undefined;
  if (uv) for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
}

export async function loadSky(): Promise<Texture> {
  const sky = await new TextureLoader().loadAsync(skyFile);
  sky.colorSpace = SRGBColorSpace;
  sky.wrapS = RepeatWrapping;
  sky.generateMipmaps = false;
  return sky;
}
