// Builds the 3D world and the runner in Blender: npm run world
// BLENDER names the program, if it is not on the path.
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const assets = resolve(here, '../../src/world/assets');
const temporary = mkdtempSync(join(tmpdir(), 'world-'));
const course = join(temporary, 'course.json');

const blender = (script, ...args) =>
  new Promise((done, failed) => {
    spawn(process.env.BLENDER ?? 'blender', ['-b', '--factory-startup', '--python-exit-code', '1', '-P', join(here, script), '--', ...args], { stdio: 'inherit' })
      .on('error', failed)
      .on('exit', (code) => (code ? failed(new Error(`${script} stopped with ${code}`)) : done()));
  });

try {
  execFileSync(process.execPath, [join(here, 'course.mjs'), course], { stdio: 'inherit' });
  await Promise.all([
    blender('build_world.py', course, assets),
    blender('build_runner.py', join(assets, 'runner.glb')),
    blender('paint_sky.py', join(assets, 'sky.webp')),
  ]);
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
