import * as THREE from 'three';
import type { Course } from '../course/course';

export const ROAD_WIDTH = 10.5;
const RUN_OFF = 40;

/** The place: grass, the road with its start, finish and distance signs, trees and hills. */
export function buildScenery(course: Course): THREE.Group {
  const group = new THREE.Group();
  const box = new THREE.Box3();
  for (let d = 0; d <= course.length; d += 10) {
    const { x, z } = course.at(d);
    box.expandByPoint(new THREE.Vector3(x, 0, z));
  }
  const middle = box.getCenter(new THREE.Vector3());

  const grass = new THREE.Mesh(
    new THREE.CircleGeometry(900, 48).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: '#7cb865' }),
  );
  grass.position.copy(middle);
  group.add(grass);

  group.add(ribbon(course, -RUN_OFF, course.length + RUN_OFF, -ROAD_WIDTH / 2 - 0.35, ROAD_WIDTH / 2 + 0.35, 0.01, '#f8fafc'));
  group.add(ribbon(course, -RUN_OFF, course.length + RUN_OFF, -ROAD_WIDTH / 2, ROAD_WIDTH / 2, 0.02, '#b5533c'));
  // Dashes across the road make speed visible.
  for (let d = 10; d < course.length; d += 10)
    group.add(ribbon(course, d, d + 2.5, -0.08, 0.08, 0.03, '#f8fafc'));

  group.add(ribbon(course, -0.4, 0, -ROAD_WIDTH / 2, ROAD_WIDTH / 2, 0.035, '#ffffff'));
  checkers(course, group);
  group.add(gate(course, 0, 'START', '#16a34a'), gate(course, course.length, 'FINISH', '#111827'));
  for (let d = 100; d < course.length; d += 100) group.add(sign(course, d));

  scatter(course, box, group);
  hills(middle, group);
  return group;
}

function ribbon(course: Course, from: number, to: number, left: number, right: number, y: number, color: string): THREE.Mesh {
  const positions: number[] = [];
  const index: number[] = [];
  const steps = Math.max(Math.ceil((to - from) / 2), 1);
  for (let i = 0; i <= steps; i++) {
    const { x, z, dx, dz } = course.at(from + ((to - from) * i) / steps);
    positions.push(x - dz * left, y, z + dx * left, x - dz * right, y, z + dx * right);
    if (i < steps) {
      const a = i * 2;
      index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  // Each layer is pulled a little nearer so that flat layers never flicker through each other.
  const pull = -Math.round(y * 200);
  return new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: pull, polygonOffsetUnits: pull }),
  );
}

function checkers(course: Course, group: THREE.Group): void {
  const size = ROAD_WIDTH / 14;
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < 14; i++) {
      const left = -ROAD_WIDTH / 2 + i * size;
      const d = course.length + row * size;
      group.add(ribbon(course, d, d + size, left, left + size, 0.035, (i + row) % 2 ? '#111827' : '#ffffff'));
    }
}

function place(object: THREE.Object3D, course: Course, distance: number, side = 0): void {
  const { x, z, dx, dz } = course.at(distance);
  object.position.set(x - dz * side, 0, z + dx * side);
  object.rotation.y = Math.atan2(dx, dz);
}

function textBoard(text: string, color: string, width: number, height: number): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.height = 128;
  canvas.width = Math.round((128 * width) / height);
  const g = canvas.getContext('2d')!;
  g.fillStyle = color;
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = '#fff';
  g.font = '800 88px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, canvas.width / 2, 70);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  // Faces the runners coming towards it.
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height).rotateY(Math.PI), new THREE.MeshBasicMaterial({ map }));
}

function gate(course: Course, distance: number, text: string, color: string): THREE.Group {
  const group = new THREE.Group();
  const look = new THREE.MeshLambertMaterial({ color });
  for (const x of [-ROAD_WIDTH / 2 - 0.8, ROAD_WIDTH / 2 + 0.8]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 6, 0.5), look);
    post.position.set(x, 3, 0);
    group.add(post);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 2.1, 1.5, 0.5), look);
  beam.position.y = 5.9;
  const board = textBoard(text, color, 8, 1.3);
  board.position.set(0, 5.9, -0.27);
  group.add(beam, board);
  place(group, course, distance);
  return group;
}

function sign(course: Course, distance: number): THREE.Group {
  const group = new THREE.Group();
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2, 0.15), new THREE.MeshLambertMaterial({ color: '#f8fafc' }));
  post.position.y = 1;
  const board = textBoard(`${distance} m`, '#1d4ed8', 2.2, 0.8);
  board.position.set(0, 2.2, -0.1);
  group.add(post, board);
  place(group, course, distance, ROAD_WIDTH / 2 + 1.8);
  return group;
}

function scatter(course: Course, box: THREE.Box3, group: THREE.Group): void {
  const road = Array.from({ length: Math.ceil((course.length + 2 * RUN_OFF) / 5) }, (_, i) => course.at(i * 5 - RUN_OFF));
  const spots: THREE.Vector3[] = [];
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let tries = 0; spots.length < 420 && tries < 5000; tries++) {
    const x = box.min.x - 90 + random() * (box.max.x - box.min.x + 180);
    const z = box.min.z - 90 + random() * (box.max.z - box.min.z + 180);
    // Far enough away that no tree ever stands between a camera and the runners.
    if (road.every((r) => Math.hypot(r.x - x, r.z - z) > 17)) spots.push(new THREE.Vector3(x, 0.8 + random() * 0.9, z));
  }
  const trunks = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.3, 0.4, 2, 6).translate(0, 1, 0),
    new THREE.MeshLambertMaterial({ color: '#7c5a3a' }),
    spots.length,
  );
  const crowns = new THREE.InstancedMesh(
    new THREE.ConeGeometry(2.2, 6, 7).translate(0, 4.6, 0),
    new THREE.MeshLambertMaterial({ color: '#2f7d4a', flatShading: true }),
    spots.length,
  );
  const matrix = new THREE.Matrix4();
  spots.forEach(({ x, y: size, z }, i) => {
    matrix.makeScale(size, size, size).setPosition(x, 0, z);
    trunks.setMatrixAt(i, matrix);
    crowns.setMatrixAt(i, matrix);
  });
  trunks.computeBoundingSphere();
  crowns.computeBoundingSphere();
  group.add(trunks, crowns);
}

function hills(middle: THREE.Vector3, group: THREE.Group): void {
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const height = 60 + ((i * 37) % 50);
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(130, height, 5),
      new THREE.MeshLambertMaterial({ color: i % 2 ? '#6d9f83' : '#5f9179', flatShading: true }),
    );
    hill.position.set(middle.x + Math.cos(angle) * 560, height / 2 - 4, middle.z + Math.sin(angle) * 560);
    hill.rotation.y = i;
    group.add(hill);
  }
}
