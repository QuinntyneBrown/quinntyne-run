export const ordinal = (n: number): string => {
  const teen = n % 100 >= 11 && n % 100 <= 13;
  return n + (teen ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'));
};

/** 4:05, or 4:05.3 with tenths. */
export function clock(seconds: number, tenths = false): string {
  const units = Math.floor(seconds * (tenths ? 10 : 1) + 1e-6);
  const whole = tenths ? Math.floor(units / 10) : units;
  const text = `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  return tenths ? `${text}.${units % 10}` : text;
}

export const kmh = (speed: number): string => (speed * 3.6).toFixed(1);

/** Minutes and seconds for a kilometre. */
export const pace = (speed: number): string => (speed > 0.5 ? clock(1000 / speed) : '–:––');

export const signed = (seconds: number): string =>
  `${seconds < 0 ? '−' : '+'}${Math.abs(seconds).toFixed(1)} s`;
