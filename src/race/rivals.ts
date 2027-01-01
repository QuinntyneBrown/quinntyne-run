/** The field you race. Each rival has a fixed ability, so getting faster really moves you up. */
export interface Rival {
  name: string;
  color: string;
  /** Average speed in metres a second. */
  pace: number;
  /** How much faster the last 150 metres are. */
  kick: number;
}

/** What the fastest rival takes for Meadow Loop at level 0. */
export const WINNER_SECONDS = 480;

/** Level 0. Set around the owner's 9:34 on Meadow Loop: about 8:00, 8:19, 8:42, 9:01, 9:17, 9:34 and 9:58. */
export const RIVALS: Rival[] = [
  { name: 'Zara', color: '#a855f7', pace: 2.064, kick: 0.05 },
  { name: 'Malik', color: '#2563eb', pace: 1.994, kick: 0.02 },
  { name: 'Ines', color: '#06b6d4', pace: 1.884, kick: 0.1 },
  { name: 'Theo', color: '#16a34a', pace: 1.832, kick: 0.04 },
  { name: 'Priya', color: '#eab308', pace: 1.773, kick: 0.08 },
  { name: 'Sam', color: '#64748b', pace: 1.73, kick: 0.03 },
  { name: 'Otto', color: '#92400e', pace: 1.654, kick: 0.06 },
];

export const YOU_COLOR = '#ff3b1f';
