/// <reference types="web-bluetooth" />
import { FITPRO_FACTS } from './fitpro/facts';

const BATTERY = 'battery_service';

/** Why this browser cannot connect a band, or null if it can. */
export async function whyNoBluetooth(): Promise<string | null> {
  if (!window.isSecureContext) return 'Connecting needs a secure page: HTTPS or localhost.';
  const bluetooth = navigator.bluetooth as Bluetooth | undefined;
  if (!bluetooth)
    return /iPhone|iPad|iPod/.test(navigator.userAgent)
      ? 'An iPhone or iPad cannot connect to a band from the browser. Use Chrome on a computer or an Android device.'
      : 'This browser cannot connect to a band. Use Chrome or Edge on a computer or an Android device.';
  const on = (await bluetooth.getAvailability?.().catch(() => false)) ?? true;
  return on ? null : 'Bluetooth is off, or the browser may not use it. Turn it on, then try again.';
}

/** The browser's own chooser, from the racer's press. `all` lists every device, not only known bands. */
export async function chooseBand(all: boolean): Promise<BandLink | null> {
  const optionalServices = [FITPRO_FACTS.service, BATTERY];
  const device = await navigator.bluetooth
    .requestDevice(
      all
        ? { acceptAllDevices: true, optionalServices }
        : {
            filters: [
              { services: [FITPRO_FACTS.service] },
              { name: FITPRO_FACTS.advertisedName },
              { manufacturerData: [{ companyIdentifier: FITPRO_FACTS.makerId }] },
            ],
            optionalServices,
          },
    )
    .catch(() => null);
  return device && new BandLink(device);
}

/** One chosen band. The browser's Bluetooth objects stay behind it. */
export class BandLink {
  private writing: BluetoothRemoteGATTCharacteristic | null = null;
  private release: () => void = () => undefined;
  /** Changes on each connect and close, so that an attempt which was given up cannot disturb the next one. */
  private attempt = 0;

  constructor(private readonly device: BluetoothDevice) {}

  get name(): string {
    // A device's name is untrusted: control characters go and it is cut short.
    const clean = (this.device.name ?? '').replace(/\p{Cc}/gu, '').replace(/\s+/g, ' ').trim();
    return clean.slice(0, 40) || 'Unnamed band';
  }

  get open(): boolean {
    return this.device.gatt?.connected ?? false;
  }

  /** Opens the service and subscribes. `onLost` reports a drop that the app did not ask for. */
  async connect(onData: (data: Uint8Array) => void, onLost: () => void): Promise<void> {
    const gatt = this.device.gatt;
    if (!gatt) throw new Error('The device has no GATT server.');
    this.release();
    const attempt = ++this.attempt;
    const current = () => {
      if (attempt !== this.attempt) throw new Error('This attempt was given up.');
    };
    const server = await gatt.connect();
    current();
    const service = await server.getPrimaryService(FITPRO_FACTS.service);
    const writing = await service.getCharacteristic(FITPRO_FACTS.writeCharacteristic);
    const notify = await service.getCharacteristic(FITPRO_FACTS.notifyCharacteristic);
    const value = (event: Event) => {
      const data = (event.target as BluetoothRemoteGATTCharacteristic).value;
      if (data) onData(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
    };
    current();
    // The same listeners are removed and added on every connection, so a reading never doubles.
    this.release();
    notify.addEventListener('characteristicvaluechanged', value);
    this.device.addEventListener('gattserverdisconnected', onLost);
    this.release = () => {
      notify.removeEventListener('characteristicvaluechanged', value);
      this.device.removeEventListener('gattserverdisconnected', onLost);
    };
    await notify.startNotifications();
    current();
    if (!server.connected) throw new Error('The band hung up.');
    this.writing = writing;
  }

  /** The battery level in percent, or null if the band does not tell. */
  async battery(): Promise<number | null> {
    try {
      const service = await this.device.gatt!.getPrimaryService(BATTERY);
      const level = await service.getCharacteristic('battery_level');
      return (await level.readValue()).getUint8(0);
    } catch {
      return null;
    }
  }

  /** Writes one piece of at most 20 bytes. */
  async write(data: Uint8Array): Promise<void> {
    const to = this.writing;
    // Some bands take writes only without a reply, and refuse the other kind.
    if (to?.properties?.write === false) await to.writeValueWithoutResponse(data as BufferSource);
    else await to?.writeValueWithResponse(data as BufferSource);
  }

  close(): void {
    this.attempt++;
    this.writing = null;
    this.release();
    this.device.gatt?.disconnect();
  }
}
