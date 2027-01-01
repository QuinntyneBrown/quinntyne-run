import { Bone, BufferGeometry, Color, Group, type Material, Matrix4, Mesh, MeshBasicNodeMaterial, MeshStandardNodeMaterial, PlaneGeometry, Quaternion, Skeleton, SkinnedMesh, SphereGeometry, type Texture, Vector2, Vector3 } from 'three/webgpu';
import { abs, cameraPosition, float, mix as blend, normalLocal, normalWorld, positionGeometry, positionLocal, positionWorld, sin, smoothstep, texture, uniform, uv, vec3, vertexColor } from 'three/tsl';
import type { Finish, RunnerShape } from './assets';
import { faceMap, shortsMap, vestMap } from './kit';
import { sun } from './light';
import { DRY } from './materials';
import { ankle, cadence, grounded, mix, SHIN, smooth, step, THIGH } from './stride';

// The joints, as tools/blender/build_runner.py names them. A right one comes after its left.
const NAMES = ['hips', 'waist', 'chest', 'neck', 'head', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR', 'thighL', 'thighR', 'shinL', 'shinR', 'footL', 'footR', 'tail'];
const B = { hips: 0, waist: 1, chest: 2, neck: 3, head: 4, arm: 5, fore: 7, hand: 9, thigh: 11, shin: 13, foot: 15, tail: 17 };
/** How far the arms were held out from the sides when the runner was sculpted. */
const SPLAY = 0.5;
const X = new Vector3(1, 0, 0);
const Z = new Vector3(0, 0, 1);

/** What each runner looks like. Their kit keeps the colour that the race gives them. */
const LOOKS: Record<string, { skin: string; hair: string; cut: 'short' | 'combed' | 'tail' | 'bun'; tall: number; broad: number }> = {
  You: { skin: '#8f5a3a', hair: '#17110e', cut: 'short', tall: 1, broad: 1 },
  Zara: { skin: '#70442b', hair: '#140f0d', cut: 'bun', tall: 0.95, broad: 0.9 },
  Malik: { skin: '#5d3825', hair: '#110d0b', cut: 'short', tall: 1.03, broad: 1.02 },
  Ines: { skin: '#c78c62', hair: '#4a2b18', cut: 'tail', tall: 0.94, broad: 0.9 },
  Theo: { skin: '#dba078', hair: '#a8733a', cut: 'combed', tall: 1.02, broad: 0.98 },
  Priya: { skin: '#a96b45', hair: '#16110f', cut: 'tail', tall: 0.92, broad: 0.9 },
  Sam: { skin: '#dfa985', hair: '#5d361d', cut: 'combed', tall: 0.99, broad: 1.03 },
  Otto: { skin: '#e2b08d', hair: '#bb9358', cut: 'combed', tall: 1.04, broad: 1.04 },
}
const NIGHT = '#1b1846';
/** Too small to make out from far off, or in the wet road. */
const SMALL = new Set(['lace', 'trim', 'band', 'brow']);

type Beat = ReturnType<typeof uniform<'vec2', Vector2>>;
/** Cloth, skin and hair in low sun: lit round the edge, and cooler on the side turned away. */
function lit(color: string, roughness: number, { map, rim = 1, loose }: { map?: Texture; rim?: number; loose?: { from: number; hem: number; by: number; beat: Beat } } = {}) {
  const material = new MeshStandardNodeMaterial({ roughness });
  const c = new Color(color);
  const plain = vec3(c.r, c.g, c.b);
  const own = map ? plain.mul(texture(map, uv()).bias(float(-0.8)).rgb) : plain;
  const shut = vertexColor().rgb;
  const toSun = normalWorld.dot(sun);
  const look = cameraPosition.sub(positionWorld).normalize();
  const edge = float(1).sub(abs(normalWorld.dot(look))).clamp(0, 1).pow(2.1);
  const open = smoothstep(0.45, 0.95, shut.g);
  material.colorNode = own.mul(shut).mul(blend(vec3(0.72, 0.69, 0.95), vec3(1.05, 1, 0.95), smoothstep(-0.55, 0.85, toSun)));
  // The open sky behind them lights the edge that the sun misses.
  const cool = smoothstep(0.1, 1, normalWorld.dot(vec3(0.79, 0.61, -0.02)));
  const warm = vec3(1, 0.66, 0.36).mul(own.mul(1.3).add(0.1)).mul(smoothstep(-0.35, 0.75, toSun)).mul(2.4);
  // The bright track throws some light back up at them, so that a face against the sun is still a face.
  const fill = own.mul(shut).mul(blend(vec3(0.34, 0.24, 0.3), vec3(0.05), smoothstep(-0.5, 0.6, toSun)));
  material.emissiveNode = warm.add(vec3(0.3, 0.26, 0.62).mul(own.add(0.25)).mul(cool).mul(0.8)).mul(edge).mul(open).mul(rim).add(fill);
  if (loose) {
    // The stride shakes cloth, more the lower it hangs.
    const { from, hem, by, beat } = loose;
    const at = positionGeometry;
    const free = smoothstep(from, hem, at.y).mul(beat.y).mul(by);
    const ripple = sin(at.y.mul(46).add(at.x.mul(24)).sub(beat.x.mul(2))).mul(0.5).add(sin(at.x.mul(58).add(at.z.mul(31)).add(beat.x)).mul(0.5));
    material.positionNode = positionLocal.add(normalLocal.mul(free).mul(ripple.add(1))).sub(vec3(0, 0, free.mul(sin(beat.x.mul(2).add(at.x.mul(9))).add(1))));
  }
  return material;
}

/** A soft dark patch where a runner stands, which the sun's own shadow is too sharp for. */
function underfoot(): MeshBasicNodeMaterial {
  const material = new MeshBasicNodeMaterial({ color: '#0d0b30', transparent: true, depthWrite: false });
  material.opacityNode = smoothstep(0.5, 0, uv().sub(0.5).length()).pow(1.6).mul(0.36);
  return material;
}

/** A runner, facing +z, whose stride follows their speed. */
export class Figure {
  readonly group = new Group();
  private readonly body = new Group();
  private readonly bones: Bone[];
  private readonly skeleton: Skeleton;
  private readonly kept: { dispose: () => void }[] = [];
  private readonly parts: { mesh: SkinnedMesh; forms: Partial<Record<Finish, BufferGeometry>> }[] = [];
  private finish: Finish;
  private phase: number;
  private clock = 0;
  private readonly tall: number;
  /** Nobody runs quite like anybody else: how quick their steps are, how wide and far their arms go, how much they lean. */
  private readonly style: { quick: number; wide: number; arms: number; lean: number; lead: number; set: number; wave: boolean };
  private readonly beat: Beat = uniform(new Vector2());

  constructor(shape: RunnerShape, name: string, color: string, private readonly you: boolean, seed: number) {
    this.phase = (seed * 0.382) % 1;
    const look = LOOKS[name] ?? LOOKS.You;
    this.finish = you ? 'fine' : 'plain';
    this.tall = look.tall;
    const own = (n: number) => (you ? 0 : ((seed * n) % 1) * 2 - 1);
    this.style = {
      quick: 1 + own(0.618) * 0.05, wide: own(0.414) * 0.07, arms: 1 + own(0.732) * 0.18, lean: 1 + own(0.236) * 0.35,
      lead: seed % 3 === 1 ? 1 : 0, set: you ? 1 : [0.3, 1.3, 0.5, 0.95, 0.1, 0.7, 1.35][seed % 7], wave: !you && seed % 7 === 4,
    };

    const bones = shape.joints.map(({ at }) => {
      const bone = new Bone();
      bone.position.fromArray(at);
      return bone;
    });
    shape.joints.forEach(({ parent }, i) => parent >= 0 && bones[parent].add(bones[i]));
    // The file has an order of its own, which the shapes go by.
    this.bones = NAMES.map((name) => bones[shape.joints.findIndex((joint) => joint.name === name)]);
    this.body.add(this.bones[B.hips]);
    this.skeleton = new Skeleton(bones, shape.inverses);

    const keep = <T extends { dispose: () => void }>(one: T) => {
      this.kept.push(one);
      return one;
    };
    const wear = (part: string, material: Material) => {
      const forms = Object.fromEntries((['fine', 'plain', 'far'] as const).map((f) => [f, shape.forms[f][part]]));
      const mesh = new SkinnedMesh(forms[this.finish], material);
      mesh.bind(this.skeleton, new Matrix4());
      mesh.castShadow = !SMALL.has(part) && part !== 'dark' && part !== 'sole';
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      if (SMALL.has(part)) mesh.layers.set(DRY);
      this.parts.push({ mesh, forms });
      this.body.add(mesh);
    };
    const skin = keep(lit(look.skin, 0.5, { rim: 1.15 }));
    const hair = keep(lit(look.hair, 1, { rim: 0.16 }));
    const white = keep(lit('#f6f5f0', 0.7));
    const sharp = you ? 2048 : 1024;
    const loose = (from: number, hem: number, by: number) => ({ from, hem, by, beat: this.beat });
    wear('body', skin);
    wear('hand', skin);
    wear('head', keep(lit(look.skin, 0.5, { map: keep(faceMap()), rim: 1.15 })));
    wear('vest', keep(lit('#ffffff', 0.88, { map: keep(vestMap(color, seed + 1, sharp)), loose: loose(1.2, 1.06, 0.0035) })));
    wear('shorts', keep(lit('#ffffff', 0.9, { map: keep(shortsMap(color, sharp / 2)), loose: loose(0.9, 0.7, 0.0075) })));
    wear('shoe', keep(lit(color, 0.55)));
    for (const part of ['sock', 'sole', 'lace', 'trim']) wear(part, white);
    wear('dark', keep(lit(NIGHT, 0.6)));
    wear('band', keep(lit('#15132f', 0.35)));
    wear('brow', hair);
    wear(look.cut === 'tail' ? 'swept' : look.cut, hair);
    if (look.cut === 'tail') wear('tail', hair);

    const ball = keep(new SphereGeometry(0.0138, 16, 12).scale(1, 0.72, 1));
    const spot = keep(new SphereGeometry(0.0072, 12, 10).scale(1, 1, 0.5));
    const eye = keep(new MeshStandardNodeMaterial({ color: '#efe9e2', roughness: 0.25 }));
    const iris = keep(new MeshStandardNodeMaterial({ color: '#20130c', roughness: 0.15 }));
    for (const s of [-1, 1]) {
      const white = new Mesh(ball, eye);
      white.position.set(0.0305 * s, 0.096, 0.068);
      const dark = new Mesh(spot, iris);
      dark.position.z = 0.0114;
      this.bones[B.head].add(white.add(dark));
    }
    this.body.scale.set(look.tall * look.broad, look.tall, look.tall);

    const patch = new Mesh(keep(new PlaneGeometry(0.95, 0.95).rotateX(-Math.PI / 2)), keep(underfoot()));
    patch.position.y = 0.03;
    this.group.add(this.body, patch);
    this.pose(0, 0);
  }

  /** From far off, a runner is drawn more plainly. */
  near(metres: number): void {
    const finish: Finish = metres > 26 ? 'far' : this.you ? 'fine' : 'plain';
    if (finish === this.finish) return;
    this.finish = finish;
    for (const { mesh, forms } of this.parts) {
      const form = forms[finish];
      mesh.visible = form !== undefined;
      if (form) mesh.geometry = form;
    }
  }

  animate(seconds: number, speed: number): void {
    this.clock += seconds;
    // They are drawn a little taller or shorter, so their stride is measured in their own size.
    const own = speed / this.tall;
    if (speed > 0.05) this.phase = (this.phase + seconds * cadence(own, this.style.quick)) % 1;
    this.pose(own, this.clock);
  }

  dispose(): void {
    for (const one of this.kept) one.dispose();
    this.skeleton.dispose();
  }

  private pose(speed: number, clock: number) {
    const { bones, style } = this;
    const go = smooth(speed / 0.9);
    const fast = Math.min(speed, 6);
    const beat = Math.cos(2 * Math.PI * this.phase);
    this.beat.value.set(2 * Math.PI * this.phase, go);
    // Waiting, they are set to go: one foot forward, knees soft, arms cocked, rocking a little.
    const still = (1 - go) * style.set;
    const breath = Math.sin(clock * 1.7 + style.quick * 60) * (1 - go);
    const rock = Math.sin(clock * 0.9 + style.arms * 40) * still;
    const loosen = (1 - go) * Math.max(0, 1 - style.set);
    const down = grounded(speed);
    const hips = bones[B.hips];
    hips.position.y = 0.955 - go * (0.034 + 0.026 * Math.cos(4 * Math.PI * (this.phase - down / 2))) + loosen * 0.012 * Math.sin(clock * 5 + style.arms * 30) - (1 - go) * 0.006 - still * 0.05 + breath * 0.003;
    hips.position.z = still * 0.045 + rock * 0.02;
    hips.position.x = rock * 0.012;
    hips.rotation.set(go * (0.05 + 0.012 * fast) + still * 0.12, go * 0.13 * beat + still * (style.lead ? -0.14 : 0.14), go * 0.045 * Math.sin(2 * Math.PI * (this.phase - down / 2) + Math.PI / 2));
    bones[B.waist].rotation.set(go * (0.02 + 0.01 * fast) * style.lean + still * 0.1, go * -0.14 * beat + still * (style.lead ? 0.12 : -0.12), -hips.rotation.z * 0.8);
    bones[B.chest].rotation.set(go * (0.02 + 0.008 * fast) * style.lean + breath * 0.008 + still * 0.06, go * -0.19 * beat + still * (style.lead ? 0.14 : -0.14), -hips.rotation.z * 0.5);
    bones[B.neck].rotation.set(go * -(0.05 + 0.014 * fast) - still * 0.12, go * 0.1 * beat - still * (style.lead ? 0.06 : -0.06), 0);
    // The head stays nearly level: it nods a touch as each foot lands, and looks about now and then.
    const look = Math.sin(clock * 0.43 + style.quick * 90) * Math.sin(clock * 0.19 + 1);
    bones[B.head].rotation.set(go * (-(0.03 + 0.012 * fast) + 0.022 * Math.cos(4 * Math.PI * (this.phase - down / 2) - 0.7)) + breath * 0.01 - still * 0.13, go * 0.1 * beat - still * (style.lead ? 0.06 : -0.06) + look * 0.16, hips.rotation.z * 0.3 + look * 0.03);
    hips.updateMatrix();

    for (const i of [0, 1]) {
      const side = i ? 1 : -1;
      const t = (this.phase + i * 0.5) % 1;
      const s = step(t, speed, style.quick);
      const front = i === style.lead;
      const set = front ? ankle(0.145 + 0.19 * style.set, 0) : ankle(0.145 - 0.26 * style.set, 0.5 * style.set);
      // Running feet land nearly under the middle of the body.
      const foot = new Vector3(side * mix(0.095, 0.052, go), mix(set.y, s.y, go), mix(set.z, s.z, go));
      const pitch = mix(set.pitch, s.pitch, go);
      const hip = new Vector3(0.088 * side, -0.03, 0).applyMatrix4(hips.matrix);
      const d = foot.sub(hip);
      const reach = Math.min(d.length(), (THIGH + SHIN) * 0.998);
      const lean = Math.atan2(d.z, Math.hypot(d.x, d.y));
      const open = Math.acos(Math.min(1, (THIGH ** 2 + reach ** 2 - SHIN ** 2) / (2 * THIGH * reach)));
      const bend = Math.PI - Math.acos(Math.max(-1, (THIGH ** 2 + SHIN ** 2 - reach ** 2) / (2 * THIGH * SHIN)));
      const thigh = new Quaternion().setFromAxisAngle(Z, Math.atan2(d.x, -d.y)).multiply(new Quaternion().setFromAxisAngle(X, -lean - open));
      const shin = new Quaternion().setFromAxisAngle(X, bend);
      bones[B.thigh + i].quaternion.copy(hips.quaternion).invert().multiply(thigh);
      bones[B.shin + i].quaternion.copy(shin);
      bones[B.foot + i].quaternion.copy(thigh.multiply(shin)).invert().multiply(new Quaternion().setFromAxisAngle(X, pitch));

      // Each arm goes with the other side's leg.
      // It is quick going back and slower coming through, and the forearm trails the elbow.
      const turn = 2 * Math.PI * this.phase + (i ? 0 : Math.PI);
      const drive = Math.cos(turn - 0.12 + 0.22 * Math.sin(turn));
      const trail = Math.cos(turn - 0.55);
      // One of them waves to the crowd.
      const hail = style.wave && !i ? 1 - go : 0;
      const far = (0.34 + 0.09 * fast) * style.arms * (i ? 1 : 0.93);
      const swing = (drive * far - 0.16) * go + still * ((front ? -0.62 : 0.3) + breath * 0.02) + hail * 2.75;
      const close = -side * hail * (0.1 + 0.16 * Math.sin(clock * 5)) - side * mix(SPLAY - 0.13, SPLAY - 0.2 - style.wide + 0.05 * drive, go);
      bones[B.arm + i].quaternion.setFromAxisAngle(X, -swing).multiply(new Quaternion().setFromAxisAngle(Z, close));
      const inward = mix(0.24, 0.34 + style.wide + 0.1 * drive, go);
      const hinge = new Vector3(-Math.cos(inward), 0, -side * Math.sin(inward)).applyAxisAngle(Z, -close);
      bones[B.fore + i].quaternion.setFromAxisAngle(hinge, mix(0.22 + still * (front ? 1.0 : 1.25) + loosen * (0.35 + 0.16 * Math.sin(clock * 9 + i * 2 + style.arms * 30)), 1.5 + trail * far * 0.5, go));
      bones[B.hand + i].rotation.set(go * 0.16 * Math.sin(turn - 0.9), 0, side * (0.08 + 0.06 * go * trail));
    }
    const flick = 2 * Math.PI * this.phase;
    bones[B.tail].rotation.set(-go * (0.25 + 0.05 * fast + 0.22 * Math.sin(flick * 2)), 0, go * 0.32 * Math.sin(flick));
  }
}
