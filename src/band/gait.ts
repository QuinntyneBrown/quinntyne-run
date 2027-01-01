/** Steps a minute at each speed in km/h: the table Telo Run uses for a 175 cm runner. */
const TABLE = [
  { kmh: 0, steps: 0 },
  { kmh: 3, steps: 95 },
  { kmh: 5, steps: 112 },
  { kmh: 6.5, steps: 126 },
  { kmh: 8, steps: 150 },
  { kmh: 10, steps: 162 },
  { kmh: 16, steps: 182 },
  { kmh: 25, steps: 205 },
];

/** Speed in metres a second for a step rate: the table read from steps to speed. */
export function speedForCadence(stepsPerMinute: number): number {
  const last = TABLE[TABLE.length - 1];
  if (stepsPerMinute < 20) return 0;
  if (stepsPerMinute >= last.steps) return last.kmh / 3.6;
  const i = TABLE.findIndex((row) => row.steps > stepsPerMinute);
  const [a, b] = [TABLE[i - 1], TABLE[i]];
  return (a.kmh + ((stepsPerMinute - a.steps) / (b.steps - a.steps)) * (b.kmh - a.kmh)) / 3.6;
}
