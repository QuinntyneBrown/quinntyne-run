import * as THREE from 'three';

const SKIN = new THREE.MeshLambertMaterial({ color: '#d9a47a' });
const DARK = new THREE.MeshLambertMaterial({ color: '#1f2937' });
const SHADOW = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.25, depthWrite: false });
const HEAD = new THREE.SphereGeometry(0.17, 16, 12);
const BODY = new THREE.BoxGeometry(0.46, 0.62, 0.26);
const HIPS = new THREE.BoxGeometry(0.42, 0.22, 0.27);
const LIMB = new THREE.BoxGeometry(0.13, 0.45, 0.14).translate(0, -0.2, 0);
const ARM = new THREE.BoxGeometry(0.1, 0.34, 0.11).translate(0, -0.15, 0);
const SHOE = new THREE.BoxGeometry(0.14, 0.1, 0.28).translate(0, -0.42, 0.06);
const BLOB = new THREE.CircleGeometry(0.45, 20).rotateX(-Math.PI / 2);

interface Limb {
  upper: THREE.Group;
  lower: THREE.Group;
}

/** A runner made of stacked shapes, facing +z, whose legs turn over with their speed. */
export class Figure {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly legs: Limb[];
  private readonly arms: Limb[];
  private phase = Math.random() * Math.PI * 2;
  private marker: THREE.Mesh | null = null;

  constructor(name: string, color: string, you: boolean) {
    const kit = new THREE.MeshLambertMaterial({ color });
    const add = (geometry: THREE.BufferGeometry, material: THREE.Material, y: number) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = y;
      this.body.add(mesh);
    };
    add(HEAD, SKIN, 1.68);
    add(BODY, kit, 1.2);
    add(HIPS, DARK, 0.88);
    this.legs = [-0.12, 0.12].map((x) => this.limb(x, 0.85, LIMB, LIMB, DARK, SKIN, -0.42));
    this.arms = [-0.3, 0.3].map((x) => this.limb(x, 1.45, ARM, ARM, kit, SKIN, -0.3));
    for (const { lower } of this.legs) lower.add(new THREE.Mesh(SHOE, kit));

    const shadow = new THREE.Mesh(BLOB, SHADOW);
    shadow.position.y = 0.04;
    this.group.add(this.body, shadow, label(name, color, you));
    if (you) {
      this.marker = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.26, 4).rotateX(Math.PI),
        new THREE.MeshBasicMaterial({ color }),
      );
      this.group.add(this.marker);
    }
  }

  animate(seconds: number, speed: number): void {
    // Legs turn faster and reach further with speed, as real ones do.
    const going = Math.min(speed / 1.2, 1);
    this.phase += seconds * Math.PI * (speed > 0.05 ? 1.9 + Math.min(speed, 6) * 0.25 : 0);
    const reach = Math.min(0.25 + speed * 0.14, 1) * going;
    this.legs.forEach(({ upper, lower }, i) => {
      const a = this.phase + i * Math.PI;
      upper.rotation.x = -Math.sin(a) * reach;
      lower.rotation.x = Math.max(0, Math.cos(a)) * reach * 1.7 + 0.1 * going;
    });
    this.arms.forEach(({ upper, lower }, i) => {
      upper.rotation.x = Math.sin(this.phase + i * Math.PI) * reach * 0.9;
      lower.rotation.x = -1.5 * going;
    });
    this.body.rotation.x = Math.min(speed * 0.025, 0.14);
    this.body.position.y = Math.abs(Math.cos(this.phase)) * 0.07 * going;
    if (this.marker) this.marker.position.y = 2.8 + Math.sin(performance.now() / 250) * 0.06;
  }

  private limb(
    x: number, y: number,
    upperShape: THREE.BufferGeometry, lowerShape: THREE.BufferGeometry,
    upperLook: THREE.Material, lowerLook: THREE.Material, joint: number,
  ): Limb {
    const upper = new THREE.Group();
    const lower = new THREE.Group();
    upper.position.set(x, y, 0);
    lower.position.y = joint;
    upper.add(new THREE.Mesh(upperShape, upperLook), lower);
    lower.add(new THREE.Mesh(lowerShape, lowerLook));
    this.body.add(upper);
    return { upper, lower };
  }
}

function label(name: string, color: string, you: boolean): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 80;
  const g = canvas.getContext('2d')!;
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(28, 8, 200, 64, 32);
  g.fill();
  g.fillStyle = '#fff';
  g.font = '700 40px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(you ? 'YOU' : name, 128, 42);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  // The same size on screen at any distance, so runners far up the road can still be told apart.
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, sizeAttenuation: false, depthTest: false }));
  sprite.scale.set(0.11, 0.034, 1);
  sprite.position.y = you ? 2.4 : 2.25;
  sprite.renderOrder = you ? 11 : 10;
  return sprite;
}
