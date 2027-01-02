/// <reference types="web-bluetooth" />
import { NoSpeed } from './bluetooth-band';
import { FITPRO_FACTS } from './fitpro/facts';

const BATTERY = 'battery_service';

/** Full-length ids, because some browsers on an iPad refuse the short ones. */
const standard = (id: string) => `0000${id}-0000-1000-8000-00805f9b34fb`;
const RUNNING = { service: standard('1814'), measurement: standard('2a53') };
const HEART = { service: standard('180d'), measurement: standard('2a37') };
/** A watch may offer its speed only a moment after it connects. */
const LOOK_AGAIN_MS = 2000;

/** Why this browser cannot connect a band or a watch, or null if it can. */
export async function whyNoBluetooth(kind: 'band' | 'watch'): Promise<string | null> {
  if (!window.isSecureContext) return 'Connecting needs a secure page: HTTPS or localhost.';
  const bluetooth = navigator.bluetooth as Bluetooth | undefined;
  if (!bluetooth)
    return /iPhone|iPad|iPod/.test(navigator.userAgent)
      ? `An iPhone or iPad cannot connect to a ${kind} from the browser. Use Chrome on a computer or an Android device.`
      : `This browser cannot connect to a ${kind}. Use Chrome or Edge on a computer or an Android device.`;
  const on = (await bluetooth.getAvailability?.().catch(() => false)) ?? true;
  return on ? null : 'Bluetooth is off, or the browser may not use it. Turn it on, then try again.';
}

function choose(
  all: boolean,
  optionalServices: BluetoothServiceUUID[],
  filters: BluetoothLEScanFilter[],
): Promise<BluetoothDevice | null> {
  return navigator.bluetooth
    .requestDevice(all ? { acceptAllDevices: true, optionalServices } : { filters, optionalServices })
    .catch(() => null);
}

/** The browser's own chooser, from the racer's press. `all` lists every device, not only known bands. */
export async function chooseBand(all: boolean): Promise<BandLink | null> {
  const device = await choose(all, [FITPRO_FACTS.service, BATTERY], [
    { services: [FITPRO_FACTS.service] },
    { name: FITPRO_FACTS.advertisedName },
    { manufacturerData: [{ companyIdentifier: FITPRO_FACTS.makerId }] },
  ]);
  return device && new BandLink(device);
}

/** The same for a watch. One that is on its Virtual Run screen offers its speed and heart rate. */
export async function chooseWatch(all: boolean): Promise<WatchLink | null> {
  const device = await choose(all, [RUNNING.service, HEART.service, BATTERY], [
    { services: [RUNNING.service] },
    { services: [HEART.service] },
    { namePrefix: 'Forerunner' },
    { namePrefix: 'Garmin' },
  ]);
  return device && new WatchLink(device);
}

/** Something the device tells by itself once it is asked to. */
interface Channel {
  from: BluetoothRemoteGATTCharacteristic;
  tell: (data: DataView) => void;
}

/** One chosen device. The browser's Bluetooth objects stay behind it. */
export abstract class DeviceLink {
  protected abstract readonly unnamed: string;
  private release: () => void = () => undefined;
  /** Changes on each connect and close, so that an attempt which was given up cannot disturb the next one. */
  private attempt = 0;

  constructor(private readonly device: BluetoothDevice) {}

  get name(): string {
    // A device's name is untrusted: control characters go and it is cut short.
    const clean = (this.device.name ?? '').replace(/\p{Cc}/gu, '').replace(/\s+/g, ' ').trim();
    return clean.slice(0, 40) || this.unnamed;
  }

  get open(): boolean {
    return this.device.gatt?.connected ?? false;
  }

  /** Opens the device and listens to the channels that `find` gives. `onLost` reports a drop that the app did not ask for. */
  protected async listen(find: (server: BluetoothRemoteGATTServer) => Promise<Channel[]>, onLost: () => void): Promise<void> {
    const gatt = this.device.gatt;
    if (!gatt) throw new Error('The device has no GATT server.');
    this.release();
    const attempt = ++this.attempt;
    const current = () => {
      if (attempt !== this.attempt) throw new Error('This attempt was given up.');
    };
    const server = await gatt.connect();
    current();
    const channels = (await find(server)).map(({ from, tell }) => ({
      from,
      told: (event: Event) => {
        const data = (event.target as BluetoothRemoteGATTCharacteristic).value;
        if (data) tell(data);
      },
    }));
    current();
    // The same listeners are removed and added on every connection, so a reading never doubles.
    this.release();
    for (const { from, told } of channels) from.addEventListener('characteristicvaluechanged', told);
    this.device.addEventListener('gattserverdisconnected', onLost);
    this.release = () => {
      for (const { from, told } of channels) from.removeEventListener('characteristicvaluechanged', told);
      this.device.removeEventListener('gattserverdisconnected', onLost);
    };
    for (const { from } of channels) {
      await from.startNotifications();
      current();
    }
    if (!server.connected) throw new Error('The device hung up.');
  }

  /** The battery level in percent, or null if the device does not tell. */
  async battery(): Promise<number | null> {
    try {
      const service = await this.device.gatt!.getPrimaryService(BATTERY);
      const level = await service.getCharacteristic('battery_level');
      return (await level.readValue()).getUint8(0);
    } catch {
      return null;
    }
  }

  close(): void {
    this.attempt++;
    this.release();
    this.device.gatt?.disconnect();
  }
}

export class BandLink extends DeviceLink {
  protected readonly unnamed = 'Unnamed band';
  private writing: BluetoothRemoteGATTCharacteristic | null = null;

  async connect(onData: (data: Uint8Array) => void, onLost: () => void): Promise<void> {
    let writing: BluetoothRemoteGATTCharacteristic | null = null;
    await this.listen(async (server) => {
      const service = await server.getPrimaryService(FITPRO_FACTS.service);
      writing = await service.getCharacteristic(FITPRO_FACTS.writeCharacteristic);
      const from = await service.getCharacteristic(FITPRO_FACTS.notifyCharacteristic);
      return [{ from, tell: (data) => onData(new Uint8Array(data.buffer, data.byteOffset, data.byteLength)) }];
    }, onLost);
    this.writing = writing;
  }

  /** Writes one piece of at most 20 bytes. */
  async write(data: Uint8Array): Promise<void> {
    const to = this.writing;
    // Some bands take writes only without a reply, and refuse the other kind.
    if (to?.properties?.write === false) await to.writeValueWithoutResponse(data as BufferSource);
    else await to?.writeValueWithResponse(data as BufferSource);
  }

  close(): void {
    this.writing = null;
    super.close();
  }
}

/** A watch only tells. Nothing is ever written to it. */
export class WatchLink extends DeviceLink {
  protected readonly unnamed = 'Unnamed watch';

  async connect(onRunning: (data: DataView) => void, onHeart: (data: DataView) => void, onLost: () => void): Promise<void> {
    await this.listen(async (server) => {
      let running = await measurement(server, RUNNING);
      if (!running) {
        await new Promise((done) => setTimeout(done, LOOK_AGAIN_MS));
        running = await measurement(server, RUNNING);
      }
      if (!running) throw new NoSpeed();
      const heart = await measurement(server, HEART);
      return [{ from: running, tell: onRunning }, ...(heart ? [{ from: heart, tell: onHeart }] : [])];
    }, onLost);
  }
}

/** Null when the device does not offer it. Any other trouble is an error. */
async function measurement(
  server: BluetoothRemoteGATTServer,
  { service, measurement }: typeof RUNNING,
): Promise<BluetoothRemoteGATTCharacteristic | null> {
  try {
    return await (await server.getPrimaryService(service)).getCharacteristic(measurement);
  } catch (error) {
    if (error instanceof DOMException && error.name === 'NotFoundError') return null;
    throw error;
  }
}
