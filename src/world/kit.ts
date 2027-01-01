import { CanvasTexture, Color, SRGBColorSpace } from 'three/webgpu';

// What is printed on a runner's clothes and face. Places are in metres, as the runner was sculpted in tools/blender.
const VEST = { min: [-0.24, 0.95], max: [0.24, 1.53] };
const SHORTS = { min: [-0.26, 0.66], max: [0.26, 1.05] };
const FACE = { min: [-0.1, 1.5], max: [0.1, 1.82] };
const NIGHT = '#1b1846';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
}
function texture(c: HTMLCanvasElement) {
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 16;
  return map;
}
/** Draws on the front and then the back of a garment, in metres, with x to the right as it is seen. */
function bothSides(c: HTMLCanvasElement, g: CanvasRenderingContext2D, box: { min: number[]; max: number[] }, draw: (back: boolean) => void) {
  const w = box.max[0] - box.min[0], h = box.max[1] - box.min[1];
  for (const back of [false, true]) {
    g.save();
    g.beginPath();
    g.rect(back ? c.width / 2 : 0, 0, c.width / 2, c.height);
    g.clip();
    g.translate(c.width * (back ? 0.75 : 0.25), c.height);
    g.scale(c.width / 2 / w, -c.height / h);
    g.translate(0, -box.min[1]);
    draw(back);
    g.restore();
  }
}
const shade = (color: string, by: number) => {
  const c = new Color(color);
  return `#${(by < 0 ? c.lerp(new Color(NIGHT), -by) : c.lerp(new Color('#ffffff'), by)).getHexString()}`;
}
function words(g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, color: string, weight = 900) {
  g.save();
  g.translate(x, y);
  g.scale(size / 100, -size / 100);
  g.font = `${weight} 100px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.fillStyle = color;
  g.fillText(text, 0, 0);
  g.restore();
}
/** The vest: its colour, the event, and a number pinned on. */
export function vestMap(color: string, number: number, size: number) {
  const [c, g] = canvas(size, Math.round(size * 0.604));
  bothSides(c, g, VEST, (back) => {
    const fade = g.createLinearGradient(0, 1.45, 0, 0.98);
    fade.addColorStop(0, shade(color, 0.06));
    fade.addColorStop(0.55, color);
    fade.addColorStop(1, shade(color, -0.45));
    g.fillStyle = fade;
    g.fillRect(-0.3, 0.9, 0.6, 0.7);
    // Fine diagonal stripes, thinning upwards.
    g.fillStyle = shade(color, -0.5);
    for (let i = 0; i < 15; i++) {
      const y = 0.94 + i * 0.019;
      const t = 0.0095 * (1 - i / 15);
      for (const s of [-1, 1]) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(s * 0.3, y + 0.13);
        g.lineTo(s * 0.3, y + 0.13 + t);
        g.lineTo(0, y + t);
        g.fill();
      }
    }
    // Dark sides with a white edge.
    for (const s of [-1, 1]) {
      for (const [edge, fill] of [[0, '#ffffff'], [0.007, NIGHT]] as const) {
        g.fillStyle = fill;
        g.beginPath();
        g.moveTo(s * (0.108 + edge), 0.9);
        g.quadraticCurveTo(s * (0.1 + edge), 1.14, s * (0.15 + edge), 1.36);
        g.lineTo(s * 0.4, 1.36);
        g.lineTo(s * 0.4, 0.9);
        g.fill();
      }
    }
    // The chest band.
    const top = back ? 1.392 : 1.372;
    for (const [y, h, fill] of [[top - 0.01, 0.042, NIGHT], [top - 0.0175, 0.0055, '#ffffff'], [top + 0.034, 0.0055, '#ffffff']] as const) {
      g.fillStyle = fill;
      g.fillRect(-0.4, y, 0.8, h);
    }
    words(g, 'QUINNTYNE RUN', 0, top + 0.001, 0.0295, '#ffffff');
    // The number, pinned at its corners.
    const [x, y, w, h] = [-0.082, back ? 1.165 : 1.14, 0.164, back ? 0.195 : 0.17];
    g.fillStyle = 'rgb(12 10 40 / 0.35)';
    g.fillRect(x - 0.002, y - 0.005, w + 0.005, h + 0.004);
    g.fillStyle = '#fbfaf5';
    g.fillRect(x, y, w, h);
    g.fillStyle = color;
    g.fillRect(x, y + h - 0.034, w, 0.034);
    g.fillStyle = NIGHT;
    g.fillRect(x, y, w, 0.012);
    words(g, 'MEADOW LOOP', 0, y + h - 0.0265, 0.029, '#ffffff');
    words(g, String(number).padStart(2, '0'), 0, y + 0.024, h * 0.84, NIGHT, 1000);
    for (const [px, py] of [[x + 0.008, y + 0.02], [x + w - 0.008, y + 0.02], [x + 0.008, y + h - 0.041], [x + w - 0.008, y + h - 0.041]]) {
      g.fillStyle = '#8d8ba6';
      g.beginPath();
      g.arc(px, py, 0.0026, 0, 7);
      g.fill();
    }
    // Piping round the neck.
    g.strokeStyle = '#ffffff';
    g.lineWidth = 0.008;
    g.beginPath();
    g.ellipse(0, 1.535, 0.088, back ? 0.097 : 0.104, 0, 0, 7);
    g.stroke();
  });
  return texture(c);
}
export function shortsMap(color: string, size: number) {
  const [c, g] = canvas(size, Math.round(size * 0.375));
  bothSides(c, g, SHORTS, (back) => {
    g.fillStyle = NIGHT;
    g.fillRect(-0.3, 0.6, 0.6, 0.5);
    for (const s of [-1, 1]) {
      for (const [a, b, fill] of [[0.138, 0.3, color], [0.131, 0.138, '#ffffff']] as const) {
        g.fillStyle = fill;
        g.beginPath();
        g.moveTo(s * a, 1.1);
        g.quadraticCurveTo(s * (a + 0.004), 0.86, s * (a + 0.042), 0.6);
        g.lineTo(s * (b + 0.042), 0.6);
        g.quadraticCurveTo(s * (b + 0.004), 0.86, s * b, 1.1);
        g.fill();
      }
    }
    g.fillStyle = '#2b2763';
    g.fillRect(-0.3, 0.992, 0.6, 0.004);
    if (!back) words(g, 'QR', -0.085, 0.742, 0.032, '#ffffff');
    g.strokeStyle = '#39347c';
    g.lineWidth = 0.0022;
    g.setLineDash([0.005, 0.003]);
    g.beginPath();
    g.moveTo(-0.3, 0.712);
    g.lineTo(0.3, 0.712);
    g.stroke();
  });
  return texture(c);
}
/** What is drawn on a face, darker than the skin under it. */
export function faceMap() {
  const [c, g] = canvas(1024, 820);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 1024, 820);
  bothSides(c, g, FACE, (back) => {
    if (back) return;
    g.fillStyle = '#d98f86';
    g.beginPath();
    g.moveTo(-0.0235, 1.6185);
    g.bezierCurveTo(-0.012, 1.626, -0.006, 1.6285, 0, 1.626);
    g.bezierCurveTo(0.006, 1.6285, 0.012, 1.626, 0.0235, 1.6185);
    g.bezierCurveTo(0.012, 1.6085, -0.012, 1.6085, -0.0235, 1.6185);
    g.fill();
    g.lineCap = 'round';
    g.strokeStyle = '#5d2f2b';
    g.lineWidth = 0.0016;
    g.beginPath();
    g.moveTo(-0.0245, 1.6192);
    g.quadraticCurveTo(0, 1.6165, 0.0245, 1.6192);
    g.stroke();
    for (const s of [-1, 1]) {
      g.fillStyle = '#4a2620';
      g.beginPath();
      g.ellipse(s * 0.0085, 1.6455, 0.0034, 0.0017, s * 0.3, 0, 7);
      g.fill();
      g.strokeStyle = '#3a211b';
      g.lineWidth = 0.0022;
      g.beginPath();
      g.moveTo(s * 0.0165, 1.684);
      g.quadraticCurveTo(s * 0.03, 1.6945, s * 0.046, 1.683);
      g.stroke();
    }
  });
  return texture(c);
}
