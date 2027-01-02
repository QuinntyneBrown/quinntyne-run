import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three/webgpu';
import type { Course } from '../course/course';

const FACE = '"Sofia Sans Extra Condensed", "Arial Narrow", sans-serif';
const NIGHT = '#211d5c';

/** The lettering is in the app's own face, so that is waited for, but not for long. */
export const lettering = (): Promise<unknown> =>
  Promise.race([document.fonts.load(`900 88px ${FACE}`), new Promise((done) => setTimeout(done, 1500))]).catch(() => undefined);

function print(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext('2d')!;
  g.textBaseline = 'middle';
  draw(g);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 16;
  return map;
}

/** The boards along the road: four panels that repeat. */
export function boardPrint(course: Course): CanvasTexture {
  const name = course.name.toUpperCase();
  const panels = [[NIGHT, '#ffffff', name], ['#ff4a2e', '#ffffff', 'QUINNTYNE RUN'], ['#ffc63d', NIGHT, name], ['#16a6ab', '#ffffff', 'QUINNTYNE RUN']];
  const map = print(2048, 128, (g) =>
    panels.forEach(([back, ink, words], i) => {
      const x = i * 512;
      g.fillStyle = back;
      g.fillRect(x, 0, 512, 128);
      g.fillStyle = 'rgb(255 255 255 / 0.16)';
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.moveTo(x + 400 + k * 36, 128);
        g.lineTo(x + 450 + k * 36, 0);
        g.lineTo(x + 468 + k * 36, 0);
        g.lineTo(x + 418 + k * 36, 128);
        g.fill();
      }
      g.fillStyle = ink;
      g.font = `900 88px ${FACE}`;
      g.fillText(words, x + 34, 70, 372);
      g.fillStyle = 'rgb(255 255 255 / 0.85)';
      g.fillRect(x, 0, 512, 6);
      g.fillStyle = 'rgb(20 10 50 / 0.35)';
      g.fillRect(x + 509, 0, 3, 128);
    }),
  );
  map.wrapS = RepeatWrapping;
  return map;
}

/** The signs beside the road. They give no distances: the place goes by faster than the race is run. */
const SIGNS = ['FASTER', 'EYES UP', 'PUSH', 'STRONG', 'CHASE', 'BREATHE', 'FLY', 'DIG IN', 'GO GO'];
const SHOUTS = [['GO GO', 'GO!', '#ffc63d', NIGHT], ['YOU GOT', 'THIS', '#ffffff', '#ff4a2e'], ['RUN!', '', '#ff5a3c', '#ffffff'], ['ALMOST', 'THERE', '#16a6ab', '#ffffff'], ['FLY!', '', '#7c5cff', '#ffffff']];

/**
 * One sheet for everything else that is printed. From its top: the signs, three in a row, take half of it; the crowd's
 * placards take the next fifth; and the name on the gate takes the rest. `build_world.py` has the same places.
 */
export function sheetPrint(): CanvasTexture {
  const [w, h] = [2048, 2048];
  return print(w, h, (g) => {
    g.textAlign = 'center';
    const [sw, sh] = [w / 3, h / 6];
    SIGNS.forEach((words, k) => {
      const [x, y] = [(k % 3) * sw, Math.floor(k / 3) * sh];
      g.fillStyle = '#ffffff';
      g.fillRect(x, y, sw, sh);
      g.fillStyle = NIGHT;
      g.fillRect(x + 20, y + 20, sw - 40, sh - 40);
      g.fillStyle = '#ffffff';
      g.font = `900 250px ${FACE}`;
      g.fillText(words, x + sw / 2, y + sh / 2 + 16, sw - 70);
    });
    SHOUTS.forEach(([first, second, back, ink], k) => {
      const [pw, ph] = [w / 3, h / 10];
      const [x, y] = [(k % 3) * pw, h / 2 + Math.floor(k / 3) * ph];
      g.fillStyle = back;
      g.fillRect(x, y, pw, ph);
      g.strokeStyle = g.fillStyle = ink;
      g.lineWidth = 10;
      g.strokeRect(x + 16, y + 16, pw - 32, ph - 32);
      // A placard is less wide for its height than its place on the sheet, so its words are drawn wide.
      g.save();
      g.translate(x + pw / 2, y + ph / 2);
      g.scale(1.95, 1);
      g.font = `900 ${second ? 92 : 150}px ${FACE}`;
      g.fillText(first, 0, second ? -38 : 8);
      g.fillText(second, 0, 50);
      g.restore();
    });
    const [top, tall] = [h * 0.7, h * 0.3];
    g.fillStyle = NIGHT;
    g.fillRect(0, top, w, tall);
    const square = w / 84;
    for (let row = 0; row < 4; row++)
      for (let i = 0; i < 84; i++) {
        g.fillStyle = (i + row) % 2 ? '#ffffff' : NIGHT;
        g.fillRect(i * square, row < 2 ? top + row * square * 2 : h - (4 - row) * square * 2, square, square * 2);
      }
    g.fillStyle = '#ffffff';
    g.save();
    g.translate(w / 2, top + tall / 2 + 20);
    g.scale(1, 2.05);
    g.font = `900 205px ${FACE}`;
    g.letterSpacing = '6px';
    g.fillText('START / FINISH', 0, 0);
    g.restore();
  });
}
