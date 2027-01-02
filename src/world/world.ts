import { ACESFilmicToneMapping, DirectionalLight, Fog, HemisphereLight, Mesh, PCFShadowMap, PMREMGenerator, type RenderTarget, RenderPipeline, Scene, SphereGeometry, type Vector3, WebGPURenderer, type Object3D, type PerspectiveCamera, type Material } from 'three/webgpu';
import { pass, renderOutput, saturation, vec4 } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import type { Race } from '../race/race';
import { loadRunner, type RunnerShape } from './assets';
import { CameraRig } from './cameras';
import { Figure } from './figure';
import { HAZE, SUN } from './light';
import { DRY } from './materials';
import { atTheLine, drawn, legs, RUSH } from './rush';
import { openScenery, type Scenery, skyMaterial } from './scenery';
import { Tags } from './tags';
import type { View } from './views';

const MOST_PIXELS = 3840 * 2160;
/**
 * How the world is drawn, the cheapest first: the share of the screen's pixels, the share of those in the wet road's
 * mirror, and whether bright things glow. Slow frames step it down, so that the race itself never slows.
 */
const LEVELS = [
  { sharp: 0.5, mirror: 0, glow: false },
  { sharp: 0.7, mirror: 0, glow: true },
  { sharp: 0.85, mirror: 0.3, glow: true },
  { sharp: 1, mirror: 0.45, glow: true },
] as const;
const JUDGED_FRAMES = 60;
const SLOW_MS = 24;

/** Draws a race in 3D. It reads the race and never changes it. */
export class World {
  private readonly rig = new CameraRig();
  private readonly figures: Figure[];
  private readonly tags: Tags;
  private readonly resize: ResizeObserver;
  private readonly sun = new DirectionalLight('#ffa956', 6.2);
  private readonly pipeline: RenderPipeline;
  private readonly plain: RenderPipeline;
  private level = LEVELS.length - 1;
  private frames = 0;
  private slow = 0;
  private last = 0;
  private rush = RUSH;

  /** Loads the world and gets it ready to draw. Fails where the browser has no 3D. */
  static async open(host: HTMLElement, race: Race, gone: () => boolean): Promise<World | null> {
    const scene = new Scene();
    const [scenery, shape, renderer] = await Promise.all([
      openScenery(race.course),
      loadRunner(),
      (async () => {
        const made = new WebGPURenderer({ antialias: true, powerPreference: 'high-performance' });
        await made.init();
        return made;
      })(),
    ]);
    if (gone()) {
      scenery.dispose();
      shape.dispose();
      renderer.dispose();
      return null;
    }
    const world = new World(host, race, renderer, scene, scenery, shape);
    await world.ready();
    if (!gone()) return world;
    world.dispose();
    return null;
  }

  private constructor(
    private readonly host: HTMLElement,
    private readonly race: Race,
    private readonly renderer: WebGPURenderer,
    private readonly scene: Scene,
    private readonly scenery: Scenery,
    private readonly shape: RunnerShape,
  ) {
    this.tags = new Tags(race.runners);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    scene.fog = new Fog(HAZE, 110, 2100);
    this.surroundings = this.mirrorSky();
    scene.environment = this.surroundings.texture;
    scene.environmentIntensity = 0.55;
    scene.add(new HemisphereLight('#b59ae2', '#b87468', 1.6), this.sun, this.sun.target, scenery.group);
    this.figures = race.runners.map((r, i) => new Figure(shape, r.name, r.color, r.you, i));
    scene.add(...this.figures.map((f) => f.group));

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    const wide = 34;
    Object.assign(this.sun.shadow.camera, { left: -wide, right: wide, top: wide, bottom: -wide, near: 10, far: 700 });
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.camera.layers.enable(DRY);

    const { camera } = this.rig;
    camera.layers.enable(DRY);
    // The wet road shows all but the crowd.
    scenery.materials.mirror.reflector.getVirtualCamera(camera).layers.disable(DRY);
    const picture = pass(scene, camera);
    const finish = (color: ReturnType<typeof vec4>) => renderOutput(vec4(saturation(color.rgb, 1.07), 1));
    this.pipeline = new RenderPipeline(renderer);
    this.pipeline.outputColorTransform = false;
    this.pipeline.outputNode = finish(picture.add(bloom(picture, 0.26, 0.55, 1.3)) as ReturnType<typeof vec4>);
    this.plain = new RenderPipeline(renderer);
    this.plain.outputColorTransform = false;
    this.plain.outputNode = finish(picture as unknown as ReturnType<typeof vec4>);

    this.resize = new ResizeObserver(() => this.fit());
    this.fit();
  }

  private readonly surroundings: RenderTarget;

  /** The sky as light, which shiny things give back. */
  private mirrorSky(): RenderTarget {
    const scene = new Scene();
    const dome = new Mesh(new SphereGeometry(50, 32, 24), skyMaterial(this.scenery.sky, false));
    scene.add(dome);
    const maker = new PMREMGenerator(this.renderer);
    const made = maker.fromScene(scene, 0, 0.1, 100);
    maker.dispose();
    dome.geometry.dispose();
    (dome.material as Material).dispose();
    return made;
  }

  /** Everything is compiled before it is shown, so that the first strides are as smooth as the rest. */
  private async ready(): Promise<void> {
    this.place(0);
    await this.renderer.compileAsync(this.scene, this.rig.camera);
    // Drawn once all together, so that no part of the loop has to be sent to the graphics card in the middle of a race.
    const culled: Object3D[] = [];
    this.scenery.group.traverse((object) => {
      object.visible = true;
      if (object.frustumCulled) culled.push(object);
      object.frustumCulled = false;
    });
    this.pipeline.render();
    for (const object of culled) object.frustumCulled = true;
    this.scenery.cull(this.rig.camera);
    this.host.append(this.renderer.domElement, this.tags.element);
    this.resize.observe(this.host);
    this.fit();
  }

  get camera(): PerspectiveCamera {
    return this.rig.camera;
  }

  show(view: View): void {
    this.rig.show(view);
    this.scenery.outer.visible = view !== 'Side';
  }

  draw(seconds: number): void {
    this.place(seconds);
    this.judge();
    (LEVELS[this.level].glow ? this.pipeline : this.plain).render();
  }

  /** One still picture, from a place of its own. The tool in tools/backdrops takes the pictures behind the other screens with it. */
  still(aim: (camera: PerspectiveCamera) => Vector3, wide: number): HTMLCanvasElement {
    this.rush = 1; // a still picture has everyone where its maker put them
    this.place(0.001);
    this.tags.element.hidden = true;
    const at = aim(this.camera);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    this.light(at.x, at.z);
    // From high over the island, the haze would lie on all of it alike.
    if (this.camera.position.y > 100) this.scene.fog = null;
    Object.assign(this.sun.shadow.camera, { left: -wide, right: wide, top: wide, bottom: -wide }).updateProjectionMatrix();
    this.scenery.group.traverse((object) => (object.visible = true));
    for (const figure of this.figures) figure.near(0);
    this.pipeline.render();
    return this.renderer.domElement;
  }

  private light(x: number, z: number): void {
    this.sun.target.position.set(x, 0, z);
    this.sun.position.set(x, 0, z).addScaledVector(SUN, 320);
  }

  private place(seconds: number): void {
    const { course, runners, you } = this.race;
    runners.forEach((runner, i) => {
      const { x, z, dx, dz } = course.at(drawn(runner.distance, you.distance, this.rush));
      const { group } = this.figures[i];
      group.position.set(x - dz * runner.lane, 0.02, z + dx * runner.lane);
      group.rotation.y = Math.atan2(dx, dz);
      this.figures[i].animate(seconds, legs(runner.speed, you.speed, this.rush));
    });
    const at = this.figures[runners.indexOf(you)].group.position;
    const yours = drawn(you.distance, you.distance, this.rush);
    this.scenery.line.visible = atTheLine(you.distance, course.length);
    this.rig.follow(course, yours, at, seconds);
    const { dx, dz } = course.at(yours);
    const [x, z] = [at.x + dx * 14, at.z + dz * 14];
    this.light(x, z);
    this.scenery.around(x, z);
    this.scenery.tick(seconds, this.rig.camera);
    this.rig.camera.updateMatrixWorld();
    for (const figure of this.figures) figure.near(figure.group.position.distanceTo(this.rig.camera.position));
    this.tags.place(this.figures.map((f) => f.group), this.rig.camera, this.host.clientWidth, this.host.clientHeight);
  }

  /** A machine that can't keep up gets a softer picture, one step at a time. */
  private judge(): void {
    const now = performance.now();
    const took = now - this.last;
    this.last = now;
    // Out of focus the browser itself asks for fewer pictures, which is no sign of a slow machine.
    if (took > 400 || !document.hasFocus()) return;
    if (took > SLOW_MS) this.slow++;
    if (++this.frames < JUDGED_FRAMES) return;
    if (this.slow > JUDGED_FRAMES / 2 && this.level > 0) {
      this.level--;
      this.fit();
    }
    this.frames = this.slow = 0;
  }

  dispose(): void {
    this.resize.disconnect();
    for (const figure of this.figures) figure.dispose();
    this.tags.element.remove();
    this.shape.dispose();
    this.scenery.dispose();
    this.sun.shadow.map?.dispose();
    this.surroundings.dispose();
    this.pipeline.dispose();
    this.plain.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  private fit(): void {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return;
    const { sharp, mirror } = LEVELS[this.level];
    // Sharp on any screen, but never more than a 4K picture, so that big displays stay smooth.
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(MOST_PIXELS / (w * h))) * sharp);
    this.renderer.setSize(w, h);
    this.rig.fit(w / h);
    const { materials, group } = this.scenery;
    if (mirror) materials.mirror.reflector.resolutionScale = mirror;
    const [wet, dry] = [materials.of('road'), materials.of('dry-road')];
    group.traverse((o) => {
      if (o instanceof Mesh && (o.material === wet || o.material === dry)) o.material = mirror ? wet : dry;
    });
  }
}
