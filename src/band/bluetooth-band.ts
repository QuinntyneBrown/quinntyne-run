import { Band, type ConnectResult } from './band';
import type { DeviceLink } from './web-bluetooth';

const NO_ANSWER_MS = 15_000;
/** The owner's band can be found only part of the time, so the first connection keeps trying this long. */
const KEEP_TRYING_MS = 45_000;
/** A device that tells nothing of a runner on the move for this long, though connected, is connected again. */
const DEAF_MS = 8000;
/** The band hangs up every few seconds. Only when a device has told nothing for this long is its loss shown. */
const QUIET_MS = 10_000;
/** The waits before the second and later attempts to get a lost device back. The last one repeats. */
const RETRY_MS = [1000, 2000, 4000, 8000, 15_000];
/** During a race every second counts, and the band can be found only part of the time. */
const RACE_RETRY_MS = [250, 500, 1000];
const GIVE_UP_MS = 120_000;

export const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** The device is connected, but it gives no speed. Trying again would not help. */
export class NoSpeed extends Error {}

/** A device on the racer's wrist over Web Bluetooth: how it is chosen, connected, and taken up again when it is lost. */
export abstract class BluetoothBand<Link extends DeviceLink> extends Band {
  readonly simulated = false;
  /** List every nearby device in the chooser, for one that shows itself in an unknown way. */
  searchAll = false;

  protected link: Link | null = null;
  /** The link is down and is being taken up again, also while that is not shown yet. */
  protected away = false;
  private timer = 0;
  /** When the device last sent anything. */
  private dataAt = 0;
  private openedAt = 0;
  /** Changes on each connect or disconnect, so a late answer from an old attempt is ignored. */
  private session = 0;

  /** Opens the browser's chooser. */
  protected abstract choose(all: boolean): Promise<Link | null>;
  /** Connects the link and listens to it. */
  protected abstract listen(link: Link, onLost: () => void): Promise<void>;
  /** The device is connected, for the first time or again. */
  protected opened(): void {}
  /** Once a second while the device is there. */
  protected tick(_now: number): void {}
  /** The racer is done with the device. */
  protected release(link: Link): void {
    link.close();
  }

  async connect(): Promise<ConnectResult> {
    this.disconnect();
    const session = ++this.session;
    this.become('connecting');
    const link = await this.choose(this.searchAll);
    if (session !== this.session) return 'cancelled';
    if (!link) {
      this.become('off');
      return 'cancelled';
    }
    this.reset();
    this.link = link;
    this.away = false;
    this.timer = window.setInterval(() => this.second(), 1000);
    const startedAt = performance.now();
    while (performance.now() - startedAt < KEEP_TRYING_MS) {
      const result = await this.open(session);
      if (session !== this.session) return 'cancelled';
      if (result === 'open') return 'connected';
      if (result === 'noSpeed') {
        this.fail();
        return 'noSpeed';
      }
      await wait(1000);
      if (session !== this.session) return 'cancelled';
    }
    this.fail();
    return 'noAnswer';
  }

  disconnect(): void {
    this.session++;
    clearInterval(this.timer);
    if (this.link) this.release(this.link);
    this.link = null;
    this.become('off');
  }

  protected heard(): void {
    this.dataAt = performance.now();
  }

  private fail(): void {
    clearInterval(this.timer);
    this.become('failed');
  }

  /** One attempt, limited to 15 seconds. */
  private async open(session: number): Promise<'open' | 'noSpeed' | 'failed'> {
    const link = this.link;
    if (!link) return 'failed';
    let expired = false;
    const attempt = async () => {
      await this.listen(link, () => void this.lost(session));
      const first = this.state === 'connecting';
      const battery = first ? await link.battery() : null;
      if (expired || session !== this.session || !link.open) return 'failed';
      // Asked for only the first time, because a device that came back should tell of the run at once.
      if (first) this.gotBattery(battery);
      this.ready(first);
      return 'open';
    };
    const late = wait(NO_ANSWER_MS).then(() => {
      expired = true;
      return 'failed' as const;
    });
    const result = await Promise.race([attempt().catch((e) => (e instanceof NoSpeed ? 'noSpeed' : 'failed')), late]);
    if (result !== 'open' && session === this.session) link.close();
    return result;
  }

  private ready(first: boolean): void {
    this.openedAt = performance.now();
    if (first) this.dataAt = this.openedAt;
    this.away = false;
    this.signalBack();
    this.become('connected');
    this.opened();
  }

  private second(): void {
    const now = performance.now();
    const silence = now - this.dataAt;
    if (this.away) {
      if (this.connected && silence >= QUIET_MS) this.become('reconnecting');
    } else if (this.connected) {
      if (Math.min(silence, now - this.openedAt) >= DEAF_MS && this.read(now).speed > 0) void this.lost(this.session);
      else this.tick(now);
    }
    this.announce();
  }

  /**
   * Takes the device up again at once, then again and again: as long as a race lasts, or 2 minutes outside one.
   * The state stays `connected` until it has been silent for a while, because the band hangs up every few seconds.
   */
  private async lost(session: number): Promise<void> {
    if (session !== this.session || this.away || !this.connected) return;
    this.away = true;
    this.signalLost();
    this.link?.close();
    const droppedAt = performance.now();
    for (let attempt = 0; ; attempt++) {
      if ((await this.open(session)) === 'open') return;
      if (session !== this.session) return;
      const waits = this.racing ? RACE_RETRY_MS : RETRY_MS;
      const pause = waits[Math.min(attempt, waits.length - 1)];
      if (!this.racing && performance.now() + pause - droppedAt > GIVE_UP_MS) return this.fail();
      await wait(pause);
      if (session !== this.session) return;
    }
  }
}
