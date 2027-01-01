import * as THREE from 'three';
import type { Race } from '../race/race';
import { CameraRig, type View } from './cameras';
import { Figure } from './figure';
import { buildScenery } from './scenery';

const MOST_PIXELS = 3840 * 2160;

/** Draws a race in 3D. It reads the race and never changes it. */
export class World {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly rig = new CameraRig();
  private readonly figures: Figure[];
  private readonly resize: ResizeObserver;

  constructor(private readonly host: HTMLElement, private readonly race: Race) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    host.append(this.renderer.domElement);

    this.scene.background = new THREE.Color('#bfe3f7');
    this.scene.fog = new THREE.Fog('#bfe3f7', 250, 900);
    const sun = new THREE.DirectionalLight('#fff4dd', 2.2);
    sun.position.set(-60, 90, 40);
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#8fae7a', 2), sun, buildScenery(race.course));

    this.figures = race.runners.map((r) => new Figure(r.name, r.color, r.you));
    this.scene.add(...this.figures.map((f) => f.group));

    this.resize = new ResizeObserver(() => this.fit());
    this.resize.observe(host);
    this.fit();
  }

  show(view: View): void {
    this.rig.show(view);
  }

  draw(seconds: number): void {
    const { course, runners, you } = this.race;
    runners.forEach((runner, i) => {
      const { x, z, dx, dz } = course.at(runner.distance);
      const { group } = this.figures[i];
      group.position.set(x - dz * runner.lane, 0, z + dx * runner.lane);
      group.rotation.y = Math.atan2(dx, dz);
      this.figures[i].animate(seconds, runner.speed);
    });
    this.rig.follow(course, you.distance, this.figures[runners.indexOf(you)].group.position, seconds);
    this.renderer.render(this.scene, this.rig.camera);
  }

  dispose(): void {
    this.resize.disconnect();
    this.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh) && !(object instanceof THREE.Sprite)) return;
      object.geometry.dispose();
      for (const material of [object.material].flat()) {
        (material as THREE.MeshBasicMaterial).map?.dispose();
        material.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }

  private fit(): void {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return;
    // Sharp on any screen, but never more than a 4K picture, so that big displays stay smooth.
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(MOST_PIXELS / (w * h))));
    this.renderer.setSize(w, h);
    this.rig.fit(w / h);
  }
}
