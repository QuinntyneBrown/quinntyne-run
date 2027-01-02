/** The messages of Bluetooth's own Running Speed and Cadence and Heart Rate services. Bad ones give null. */

const HEART_BPM = { lowest: 30, highest: 230 };

/** Speed in metres a second, and the step rate as the device counts it: some count one leg only. */
export function readRunning(data: DataView): { speed: number; cadence: number } | null {
  if (data.byteLength < 4) return null;
  return { speed: data.getUint16(1, true) / 256, cadence: data.getUint8(3) };
}

export function readHeartRate(data: DataView): number | null {
  if (data.byteLength < 2) return null;
  const wide = (data.getUint8(0) & 1) === 1;
  if (wide && data.byteLength < 3) return null;
  const bpm = wide ? data.getUint16(1, true) : data.getUint8(1);
  return bpm >= HEART_BPM.lowest && bpm <= HEART_BPM.highest ? bpm : null;
}
