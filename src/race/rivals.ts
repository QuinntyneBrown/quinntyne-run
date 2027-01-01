/** The field you race. Each rival has a fixed ability, so getting faster really moves you up. */
export interface Rival {
  name: string;
  color: string;
  /** Average speed in metres a second. */
  pace: number;
  /** How much faster the last 150 metres are. */
  kick: number;
}

export const RIVALS: Rival[] = [
  { name: 'Zara', color: '#a855f7', pace: 4.5, kick: 0.05 },
  { name: 'Malik', color: '#2563eb', pace: 4.1, kick: 0.02 },
  { name: 'Ines', color: '#06b6d4', pace: 3.75, kick: 0.1 },
  { name: 'Theo', color: '#16a34a', pace: 3.4, kick: 0.04 },
  { name: 'Priya', color: '#eab308', pace: 3.05, kick: 0.08 },
  { name: 'Sam', color: '#64748b', pace: 2.7, kick: 0.03 },
  { name: 'Otto', color: '#92400e', pace: 2.3, kick: 0.06 },
];

export const YOU_COLOR = '#ff3b1f';
