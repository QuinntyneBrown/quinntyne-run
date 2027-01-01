import type { Badge } from '../progress/badges';

const turn = (n: number, at: (i: number) => number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return `${(32 + at(i) * Math.cos(a)).toFixed(2)} ${(32 + at(i) * Math.sin(a)).toFixed(2)}`;
  }).join('L');

/** Each group has its own shape, so a badge says what it is for before it is read. */
const SHAPES: Record<string, string> = {
  'Daily goal': 'M32 2a30 30 0 1 1 0 60a30 30 0 1 1 0-60z',
  'Run streaks': `M${turn(24, (i) => (i % 2 ? 26.5 : 31))}z`,
  Distance: 'M8 5h48q4 0 4 4v25q0 17-28 28q-28-11-28-28V9q0-4 4-4z',
  Races: 'M12 4h40q8 0 8 8v40q0 8-8 8H12q-8 0-8-8V12q0-8 8-8z',
  'Getting faster': `M${turn(6, () => 31)}z`,
  Weight: `M${turn(8, () => 31)}z`,
};

/** A badge as a medal, in its own metal once it is earned. */
export function medal({ group, mark, tier }: Badge, won: boolean): string {
  const shape = SHAPES[group];
  const size = Math.min(25, (group === 'Distance' ? 37 : 39) / (0.4 * mark.length));
  const middle = group === 'Distance' ? 30 : 32.5;
  return `
    <svg class="medal ${won ? `is-${tier}` : ''}" viewBox="0 0 64 64" aria-hidden="true">
      <path class="medal__rim" d="${shape}"/>
      <g transform="translate(4.8 4.8) scale(0.85)">
        <path class="medal__face" d="${shape}"/>
        <path class="medal__shade" d="M64 0V64H0z" style="clip-path:path('${shape}')"/>
      </g>
      <text x="32" y="${middle + size * 0.34}" text-anchor="middle" font-size="${size}">${mark}</text>
    </svg>`;
}
