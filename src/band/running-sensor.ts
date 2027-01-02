/** The messages of Bluetooth's own Running Speed and Cadence and Heart Rate services. Bad ones give null. */

/** Nobody takes fewer steps a minute than this, so a device that says so counts one leg only. */
const FEWEST_RUNNING_STEPS = 115;
const FEWEST_WALKING_STEPS = 75;
const RUNNING_SPEED = 2;
const HEART_BPM = { lowest: 30, highest: 230 };

/** Speed in metres a second, and steps a minute of both legs. */
export function readRunning(data: DataView): { speed: number; cadence: number } | null {
  if (data.byteLength < 4) return null;
  const speed = data.getUint16(1, true) / 256;
  const told = data.getUint8(3);
  const oneLeg = told < (speed > RUNNING_SPEED ? FEWEST_RUNNING_STEPS : FEWEST_WALKING_STEPS);
  return { speed, cadence: oneLeg ? told * 2 : told };
}

export function readHeartRate(data: DataView): number | null {
  if (data.byteLength < 2) return null;
  const wide = (data.getUint8(0) & 1) === 1;
  if (wide && data.byteLength < 3) return null;
  const bpm = wide ? data.getUint16(1, true) : data.getUint8(1);
  return bpm >= HEART_BPM.lowest && bpm <= HEART_BPM.highest ? bpm : null;
}
