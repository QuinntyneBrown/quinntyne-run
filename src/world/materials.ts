import { AdditiveBlending, type Blending, Color, DataTexture, DoubleSide, FrontSide, HalfFloatType, LinearFilter, type Material, MeshBasicNodeMaterial, MeshLambertNodeMaterial, type Node, type Object3D, RedFormat, type Texture, DataUtils, Vector2 } from 'three/webgpu';
import {
  abs, attribute, cameraPosition, cos, float, fract, mix, normalWorld, positionGeometry, positionLocal, positionViewDirection, normalView,
  positionWorld, reflect, reflector, sin, smoothstep, step, texture, uv, vec2, vec3, vertexColor,
} from 'three/tsl';
import type { Layout } from './assets';
import { hazed, skyAt, sun, time } from './light';

export const WATER_Y = -0.55;
/** The crowd is in the picture but not in the wet road, which keeps the second drawing light. */
export const DRY = 2;

type Pictures = { sky: Texture; detail: Texture; boards: Texture; sheet: Texture };
const away = positionWorld.sub(cameraPosition).length();
const look = cameraPosition.sub(positionWorld).normalize();

/** Everything that is coloured by its corners and lit by the sun. */
function painted(more: { detail?: Texture; both?: boolean } = {}): MeshLambertNodeMaterial {
  const material = new MeshLambertNodeMaterial({ vertexColors: true, side: more.both ? DoubleSide : FrontSide });
  if (more.detail) {
    // Plaster: streaks that the rain left, and a trowel's marks.
    const wall = vec2(positionWorld.x.add(positionWorld.z), positionWorld.y);
    const stain = texture(more.detail, wall.mul(vec2(0.21, 0.035))).r;
    const rough = texture(more.detail, wall.mul(0.43)).g;
    material.colorNode = vertexColor().rgb.mul(stain.mul(0.34).add(rough.mul(0.16)).add(0.77));
  }
  return material;
}

/** Leaves let the sun through, so those between you and it light up. */
function leaves(): MeshLambertNodeMaterial {
  const material = painted({ both: true });
  const through = look.negate().dot(sun).max(0).pow(3).mul(0.85).add(0.1);
  material.emissiveNode = vertexColor().rgb.mul(vec3(1.0, 0.72, 0.2)).mul(through);
  return material;
}

function glowing(): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial();
  // The file keeps a third of each light, so that those brighter than white fit in it.
  material.colorNode = vertexColor().rgb.mul(3);
  return material;
}

function printed(map: Texture, light: number): MeshLambertNodeMaterial {
  const material = new MeshLambertNodeMaterial({ map, side: DoubleSide });
  material.emissiveNode = texture(map, uv()).rgb.mul(light);
  return material;
}

function beams(): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending as Blending, fog: false });
  const face = abs(normalView.dot(positionViewDirection));
  material.colorNode = vec3(1, 0.62, 0.4).mul(face.pow(2).mul(float(1).sub(uv().y).pow(1.7)).mul(0.3));
  return material;
}

/** Sand, grass and paving, with the unevenness that corners are too far apart to hold. */
function land(detail: Texture): MeshLambertNodeMaterial {
  const material = painted();
  const at = positionWorld.xz;
  const broad = texture(detail, at.mul(0.031)).g;
  const fine = texture(detail, at.mul(0.37)).r;
  const grain = texture(detail, at.mul(1.9)).b;
  const near = float(1).sub(smoothstep(8, 60, away));
  material.colorNode = vertexColor().rgb.mul(broad.mul(0.5).add(fine.mul(0.42)).add(0.55)).mul(grain.sub(0.5).mul(near).mul(0.55).add(1));
  return material;
}

/**
 * The track after rain: dry and worn where feet have been, dark where the water has soaked in, and pools that give
 * back the sky, the lamps and the runners. Without the mirror, only the sky is in them.
 */
function road({ sky, detail }: Pictures, mirror: ReturnType<typeof reflector> | null): MeshLambertNodeMaterial {
  // Its shine is worked out below, so the material has none of its own.
  const material = new MeshLambertNodeMaterial({ side: DoubleSide });
  const at = positionWorld.xz;
  const across = uv().x.sub(0.5).mul(11.2);
  const along = uv().y.mul(20);
  const wide = across.fwidth();
  const pool = texture(detail, at.mul(0.033)).r.mul(0.62).add(texture(detail, at.mul(0.11)).r.mul(0.38));
  const damp = smoothstep(0.5, 0.63, pool);
  const rub = texture(detail, at.mul(0.17).add(0.4)).g;
  const grain = texture(detail, at.mul(1.3)).b.mul(0.6).add(texture(detail, at.mul(3.1)).b.mul(0.4));
  const near = float(1).sub(smoothstep(5, 30, away));

  // Every other 10 metres is a shade lighter, which makes speed visible.
  const shade = mix(linear('#5a4699'), linear('#6a52ab'), step(0.5, fract(uv().y)));
  let color: Node<'vec3'> = mix(shade, vec3(0.34, 0.25, 0.44), smoothstep(0.46, 0.72, rub).mul(0.45)) as Node<'vec3'>;
  // Nine lines for eight lanes, and a broad one at each edge.
  const lane = abs(fract(across.div(1.15).add(0.5)).sub(0.5)).mul(1.15);
  const thin = smoothstep(wide.add(0.035), float(0.035).sub(wide.mul(0.5)), lane).mul(step(abs(across), 4.75));
  const edge = smoothstep(float(5.3).sub(wide), 5.3, abs(across));
  const worn = texture(detail, vec2(along.mul(0.2), across.mul(0.7))).g;
  color = mix(color, vec3(0.9, 0.88, 0.92), thin.max(edge).mul(smoothstep(0.22, 0.45, worn).mul(0.3).add(0.62))) as Node<'vec3'>;
  color = color.mul(rub.mul(0.36).add(0.78)).mul(grain.sub(0.5).mul(near).mul(0.9).add(1));
  material.colorNode = color.mul(mix(1, 0.5, damp));

  const ripple = texture(detail, at.mul(0.29)).rg.sub(0.5);
  const bump = vec2(grain.sub(0.5), texture(detail, at.mul(1.3).add(0.5)).b.sub(0.5)).mul(near).mul(float(1).sub(damp));
  const tilt = ripple.mul(0.05).add(bump.mul(0.06));
  const up = vec3(tilt.x, 1, tilt.y).normalize();
  const mirrored = reflect(look.negate(), up);
  const open = skyAt(sky, vec3(mirrored.x, mirrored.y.max(0.02), mirrored.z).normalize());
  let seen: Node<'vec3'> = open;
  if (mirror) {
    mirror.uvNode = mirror.uvNode!.add(tilt.mul(0.28));
    mirror.levelNode = mix(3.6, 0.4, damp);
    seen = mirror.rgb.min(vec3(2.4)) as Node<'vec3'>;
  }
  const low = float(1).sub(look.y.max(0));
  const sheen = mix(low.pow(5).mul(0.3).add(0.03), low.pow(2.4).mul(0.64).add(0.24), damp);
  // The sun lays a road of light down the wet track.
  const glint = mirrored.dot(sun).max(0);
  const path = vec3(1, 0.6, 0.26).mul(glint.pow(220).mul(3.2).mul(damp).add(glint.pow(24).mul(0.3).mul(damp.mul(0.7).add(0.3))));
  material.emissiveNode = seen.mul(sheen).add(path);
  return material;
}

const linear = (color: string) => {
  const c = new Color(color);
  return vec3(c.r, c.g, c.b);
};

/** The sea: clear over the sand, teal in the lagoon and deep blue far out, with the sky in it at a low angle. */
export function sea({ sky, detail }: Pictures, { depths }: Layout): { material: MeshBasicNodeMaterial; heights: DataTexture } {
  const tall = depths.heights.length / depths.wide;
  const heights = new DataTexture(Uint16Array.from(depths.heights, (h) => DataUtils.toHalfFloat(h)), depths.wide, tall, RedFormat, HalfFloatType);
  heights.magFilter = heights.minFilter = LinearFilter;
  heights.needsUpdate = true;
  const [low, high] = [new Vector2(depths.x[0], depths.z[0]), new Vector2(depths.x[1], depths.z[1])];
  const at = positionWorld.xz;
  const place = at.sub(vec2(low.x, low.y)).div(vec2(high.x - low.x, high.y - low.y));
  const inside = step(abs(place.x.sub(0.5)), 0.5).mul(step(abs(place.y.sub(0.5)), 0.5));
  const depth = mix(18, float(WATER_Y).sub(texture(heights, place.clamp(0, 1)).level(float(0)).r), inside);

  const a = texture(detail, at.mul(0.043).add(vec2(time.mul(0.012), time.mul(0.007))));
  const b = texture(detail, at.mul(0.117).sub(vec2(time.mul(0.016), time.mul(0.026))));
  const c = texture(detail, at.mul(0.31).add(time.mul(0.03)));
  const calm = float(1).div(away.mul(0.012).add(1));
  const tip = vec2(a.r.add(b.g).add(c.r.mul(0.6)).sub(1.3), a.g.add(b.r).add(c.g.mul(0.6)).sub(1.3)).mul(calm).mul(0.3);
  const up = vec3(tip.x, 1, tip.y).normalize();
  const mirrored = reflect(look.negate(), up);
  const ray = vec3(mirrored.x, abs(mirrored.y).max(0.015), mirrored.z).normalize();

  let body: Node<'vec3'> = mix(linear('#6fc9bd'), linear('#157f97'), smoothstep(0.1, 2.9, depth)) as Node<'vec3'>;
  body = mix(body, linear('#1b3474'), smoothstep(4, 13, depth)).mul(a.r.mul(0.3).add(0.84)) as Node<'vec3'>;
  const glance = float(1).sub(up.dot(look).max(0)).pow(3.2).mul(0.85).add(0.05);
  const glint = ray.dot(sun).max(0);
  const broken = smoothstep(0.5, 0.62, b.r.mul(0.5).add(c.g.mul(0.5)));
  let color: Node<'vec3'> = mix(body.mul(0.8), skyAt(sky, ray), glance).add(vec3(1, 0.62, 0.26).mul(glint.pow(260).mul(3).add(glint.pow(30).mul(0.6).mul(broken)))) as Node<'vec3'>;
  const lap = b.r.mul(0.3).add(sin(time.mul(0.9).add(at.x.mul(0.08))).mul(0.07));
  const foam = smoothstep(0.36, 0.2, depth.add(lap.mul(0.5))).mul(step(0, depth)).mul(smoothstep(0.3, 0.55, c.r).mul(0.5).add(0.5));
  color = mix(color, vec3(1, 0.94, 0.9), foam.mul(0.8)) as Node<'vec3'>;
  const material = new MeshBasicNodeMaterial({ transparent: true, fog: false });
  material.colorNode = hazed(color, away);
  material.opacityNode = mix(0.3, 1, smoothstep(0, 2.4, depth)).max(foam.mul(0.8));
  return { material, heights };
}

/** People with their own colours and their own beat, and faces that are drawn and not modelled. */
function crowd(): MeshLambertNodeMaterial {
  const material = new MeshLambertNodeMaterial();
  const top = attribute<'vec4'>('top', 'vec4');
  const own = top.w;
  const [skin, legs, hair] = ['skin', 'legs', 'hair'].map((name) => attribute<'vec3'>(name, 'vec3'));
  const part = uv().x.toVarying();
  const beat = time.mul(own.mul(2.5).add(5)).add(own.mul(40));
  const reach = positionGeometry.y.sub(1.36).max(0);
  const sway = uv().y.mul(sin(beat)).mul(0.4).mul(reach);
  const hop = abs(sin(beat.mul(0.5))).pow(1.6).mul(0.15).mul(step(0.35, own));
  const turn = own.mul(77);
  // A person's turn is already in their place, so the sway goes its own way for each.
  material.positionNode = positionLocal.add(vec3(sway.mul(cos(turn)), hop, sway.mul(sin(turn)).mul(0.6)).add(vec3(sin(beat.mul(0.25)).mul(0.03).mul(positionGeometry.y), 0, 0)));

  const at = positionGeometry;
  const mine = own.toVarying();
  const kind = fract(mine.mul(7));
  const stripes = step(0.5, fract(at.y.mul(11))).mul(step(kind, 0.25));
  const band = step(abs(at.y.sub(1.2)), 0.06).mul(step(0.25, kind)).mul(step(kind, 0.45));
  const shirt = mix(top.rgb, vec3(0.95, 0.9, 0.85), stripes.max(band).mul(0.8)).mul(float(1).sub(smoothstep(0.03, 0, abs(at.y.sub(0.87))).mul(0.4)));
  const side = vec2(abs(at.x), at.y);
  const face = step(0.03, at.z).mul(step(1.52, at.y));
  const white = smoothstep(0.02, 0.015, side.sub(vec2(0.036, 1.645)).mul(vec2(1, 1.35)).length());
  const pupil = smoothstep(0.012, 0.008, side.sub(vec2(0.036, 1.645)).length());
  const open = fract(mine.mul(5)).mul(0.018).add(0.012);
  const mouth = smoothstep(1, 0.8, vec2(at.x.div(0.034), at.y.sub(1.578).div(open)).length());
  let head: Node<'vec3'> = mix(skin, vec3(0.9), white.mul(face)) as Node<'vec3'>;
  head = mix(head, vec3(0.03, 0.02, 0.03), pupil.mul(face)) as Node<'vec3'>;
  head = mix(head, vec3(0.25, 0.04, 0.05), mouth.mul(face)) as Node<'vec3'>;
  const color = part.lessThan(0.5).select(shirt, part.lessThan(1.5).select(head, part.lessThan(2.5).select(legs, hair)));
  material.colorNode = color.mul(vertexColor().rgb).mul(smoothstep(0, 1.1, at.y).mul(0.5).add(0.5));
  // The sun behind them edges their heads and shoulders.
  const rim = float(1).sub(abs(normalWorld.dot(look))).pow(2.5).mul(normalWorld.dot(sun).add(0.4).max(0));
  material.emissiveNode = vec3(1, 0.55, 0.26).mul(rim).mul(0.5);
  return material;
}

export interface Materials {
  of: (name: string) => Material;
  /** Gives the road a mirror or takes it away. */
  mirror: ReturnType<typeof reflector>;
  /** Lies in the road and says where the mirror is. */
  plane: Object3D;
  dispose: () => void;
}

export function makeMaterials(pictures: Pictures): Materials {
  const mirror = reflector({ resolutionScale: 0.4, generateMipmaps: true, bounces: false });
  mirror.target.rotateX(-Math.PI / 2);
  mirror.target.position.y = 0.02;
  const made: Record<string, Material> = {
    paint: painted({ detail: pictures.detail }),
    line: painted(),
    cloth: painted({ both: true }),
    far: painted(),
    leaf: leaves(),
    glow: glowing(),
    beams: beams(),
    board: printed(pictures.boards, 0.2),
    print: printed(pictures.sheet, 0.5),
    land: land(pictures.detail),
    road: road(pictures, mirror),
    'dry-road': road(pictures, null),
    crowd: crowd(),
  };
  // The sun shines through thin cloth, so it is lit from behind as well.
  (made.cloth as MeshLambertNodeMaterial).emissiveNode = vertexColor().rgb.mul(vec3(0.42, 0.22, 0.14));
  return {
    of: (name) => made[name],
    mirror,
    plane: mirror.target,
    dispose: () => {
      for (const material of Object.values(made)) material.dispose();
      mirror.dispose();
    },
  };
}
