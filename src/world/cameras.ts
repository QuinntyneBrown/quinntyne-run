import { MathUtils, PerspectiveCamera, Vector2, type Vector3 } from 'three/webgpu';
import type { Course, Spot } from '../course/course';

import type { View } from './views';

/** Places for the camera around you, in metres: back from you, to your right, and up. It looks ahead of you, and beside. */
const SHOTS: Record<View, { back: number; right: number; up: number; ahead: number; aim: number; beside: number }> = {
  // Close behind your shoulder: you fill nearly half the height, left of the middle, with the road open beside you.
  Chase: { back: 3.5, right: 0.5, up: 1.75, ahead: 9, aim: -0.12, beside: 0.7 },
  Side: { back: -0.4, right: 5.7, up: 1.65, ahead: 0.5, aim: 0.95, beside: 0 },
  Sky: { back: 30, right: 0, up: 48, ahead: 14, aim: 0, beside: 0 },
};

/** The least that the camera sees from left to right, where the screen allows it. */
const SIDEWAYS_DEGREES = 62;

/** Three ways to watch the same race. Changing view never touches the race itself. */
export class CameraRig {
  readonly camera = new PerspectiveCamera(55, 1, 0.3, 5200);
  private view: View = 'Chase';
  private readonly heading = new Vector2(0, 1);
  private fresh = true;

  /** On an upright screen the camera opens up, so that the runners beside you stay in the picture. */
  fit(aspect: number): void {
    const widest = Math.tan(MathUtils.degToRad(SIDEWAYS_DEGREES / 2));
    const needed = MathUtils.radToDeg(2 * Math.atan(widest / aspect));
    this.camera.fov = MathUtils.clamp(needed, 55, 78);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  show(view: View): void {
    this.view = view;
  }

  follow(course: Course, distance: number, position: Vector3, seconds: number): void {
    // Look where the road is going, and turn gently through the bends.
    const ahead: Spot = course.at(distance + 4);
    const k = this.fresh ? 1 : 1 - Math.exp(-seconds / 0.5);
    this.fresh = false;
    this.heading.lerp(new Vector2(ahead.dx, ahead.dz), k).normalize();
    const { x: dx, y: dz } = this.heading;
    const { back, right, up, ahead: lead, aim, beside } = SHOTS[this.view];
    // An upright screen has a wider lens, so the camera comes closer and the runner stays as tall in the picture.
    const wide = Math.tan(MathUtils.degToRad(27.5)) / Math.tan(MathUtils.degToRad(this.camera.fov / 2));
    const near = this.view === 'Chase' ? wide ** 1.05 : 1;
    this.camera.position.set(position.x - dx * back * near - dz * right * near, up, position.z - dz * back * near + dx * right * near);
    this.camera.lookAt(position.x + dx * lead - dz * beside, aim, position.z + dz * lead + dx * beside);
  }
}
