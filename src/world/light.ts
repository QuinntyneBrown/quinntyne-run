import { Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, type Node, RepeatWrapping, RGBAFormat, type Texture, Vector3 } from 'three/webgpu';
import { atan, float, mix, smoothstep, texture, uniform, vec2, vec3 } from 'three/tsl';

// The last hour of the day: a low golden sun at the end of the strip. These numbers are also in tools/blender/paint_sky.py.
export const SUN = new Vector3(-0.98, 0.185, 0.03).normalize();
export const HAZE = new Color('#e9a58f');
/** What white is worth in the picture of the sky, and how far below the horizon it begins. */
const BRIGHT = 2;
const LOW = -0.06;

export const sun = vec3(SUN.x, SUN.y, SUN.z);
/** Seconds since the world was opened. The water, the crowd and the paper move by it. */
export const time = uniform(0);

/** The colour of the sky in a direction. Water, wet ground and the sky itself all ask here, so they always agree. */
export function skyAt(picture: Texture, direction: Node<'vec3'>): Node<'vec3'> {
  const turn = atan(direction.x, direction.z.negate()).div(Math.PI * 2);
  const up = direction.y.sub(LOW).div(1 - LOW).clamp(0, 1).sqrt();
  // One size of picture, so that the seam at the back has no line down it.
  return texture(picture, vec2(turn, up)).level(float(0)).rgb.mul(BRIGHT);
}

/** The sun's own disc, far brighter than the picture can hold. */
export const disc = (direction: Node<'vec3'>): Node<'vec3'> =>
  vec3(1, 0.8, 0.46).mul(smoothstep(0.99925, 0.9997, direction.dot(sun)).mul(7));

/** Distance fades into the haze over the sea. */
export const hazed = (color: Node<'vec3'>, away: Node<'float'>): Node<'vec3'> =>
  mix(color, vec3(HAZE.r, HAZE.g, HAZE.b), smoothstep(110, 2100, away).mul(0.92)) as Node<'vec3'>;

/** Unevenness of every size, in one picture that repeats: broad in red, finer in green, grain in blue, and broad again in alpha. */
export function unevenness(): DataTexture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const channel = (cells: number, octaves: number, to: number) => {
    const sum = new Float32Array(size * size);
    for (let o = 0, n = cells, a = 0.5; o < octaves; o++, n *= 2, a /= 2) {
      const grid = Float32Array.from({ length: n * n }, random);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const [u, v] = [(x / size) * n, (y / size) * n];
          const [i, j] = [Math.floor(u), Math.floor(v)];
          const [f, g] = [u - i, v - j].map((t) => t * t * (3 - 2 * t));
          const at = (p: number, q: number) => grid[((j + q) % n) * n + ((i + p) % n)];
          sum[y * size + x] += a * ((at(0, 0) * (1 - f) + at(1, 0) * f) * (1 - g) + (at(0, 1) * (1 - f) + at(1, 1) * f) * g);
        }
      }
    }
    for (let i = 0; i < sum.length; i++) data[i * 4 + to] = sum[i] * 255;
  };
  channel(4, 5, 0);
  channel(11, 4, 1);
  channel(64, 2, 2);
  channel(6, 5, 3);
  const map = new DataTexture(data, size, size, RGBAFormat);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.magFilter = LinearFilter;
  map.minFilter = LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 8;
  map.needsUpdate = true;
  return map;
}
