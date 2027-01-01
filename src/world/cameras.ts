import * as THREE from 'three';
import type { Course, Spot } from '../course/course';

export const VIEWS = ['Chase', 'Side', 'Sky'] as const;
export type View = (typeof VIEWS)[number];

/** Places for the camera around you, in metres: back from you, to your right, and up. */
const SHOTS: Record<View, { back: number; right: number; up: number; ahead: number; aim: number }> = {
  Chase: { back: 7.5, right: 0, up: 3.6, ahead: 9, aim: 1 },
  Side: { back: -1, right: 12, up: 2.4, ahead: 1, aim: 1.3 },
  Sky: { back: 30, right: 0, up: 48, ahead: 14, aim: 0 },
};

/** The least that the camera sees from left to right, where the screen allows it. */
const SIDEWAYS_DEGREES = 62;

/** Three ways to watch the same race. Changing view never touches the race itself. */
export class CameraRig {
  readonly camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1600);
  private view: View = 'Chase';
  private readonly heading = new THREE.Vector2(0, 1);
  private fresh = true;

  /** On an upright screen the camera opens up, so that the runners beside you stay in the picture. */
  fit(aspect: number): void {
    const widest = Math.tan(THREE.MathUtils.degToRad(SIDEWAYS_DEGREES / 2));
    const needed = THREE.MathUtils.radToDeg(2 * Math.atan(widest / aspect));
    this.camera.fov = THREE.MathUtils.clamp(needed, 55, 78);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  show(view: View): void {
    this.view = view;
  }

  follow(course: Course, distance: number, position: THREE.Vector3, seconds: number): void {
    // Look where the road is going, and turn gently through the bends.
    const ahead: Spot = course.at(distance + 4);
    const k = this.fresh ? 1 : 1 - Math.exp(-seconds / 0.5);
    this.fresh = false;
    this.heading.lerp(new THREE.Vector2(ahead.dx, ahead.dz), k).normalize();
    const { x: dx, y: dz } = this.heading;
    const { back, right, up, ahead: lead, aim } = SHOTS[this.view];
    this.camera.position.set(position.x - dx * back - dz * right, up, position.z - dz * back + dx * right);
    this.camera.lookAt(position.x + dx * lead, aim, position.z + dz * lead);
  }
}
