import { Band, type ConnectResult } from './band';
import { FitProAssembler } from './fitpro/assembler';
import { gate } from './fitpro/command-gate';
import { FITPRO_FACTS } from './fitpro/facts';
import { acknowledgement, decode, heartRateCommand, pieces, startUpCommands, stepsCommand } from './fitpro/frames';
import { chooseBand, type BandLink } from './web-bluetooth';

const NO_ANSWER_MS = 15_000;
/** The owner's band can be found only part of the time, so the first connection keeps trying this long. */
const KEEP_TRYING_MS = 45_000;
const SILENCE_MS = 30_000;
/** Steps move the racer, so they are asked for whenever the band has not told them for this long. */
const STEPS_MS = 4000;
/** A band that tells nothing of a runner on the move for this long, though connected, is connected again. */
const DEAF_MS = 8000;
/** The band hangs up every few seconds. Only when it has told nothing for this long is its loss shown. */
const QUIET_MS = 10_000;
/** The waits before the second and later attempts to get a lost band back. The last one repeats. */
const RETRY_MS = [1000, 2000, 4000, 8000, 15_000];
/** During a race every second counts, and the band can be found only part of the time. */
const RACE_RETRY_MS = [250, 500, 1000];
const GIVE_UP_MS = 120_000;
/** A write that gets no answer would hold up all later ones. */
const WRITE_MS = 3000;

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** The owner's Brookstone band, which speaks FitPro, over Web Bluetooth. Ported from Telo Run. */
export class FitProBand extends Band {
  readonly simulated = false;
  /** List every nearby device in the chooser, for a band that shows itself in an unknown way. */
  searchAll = false;

  private link: BandLink | null = null;
  private assembler = new FitProAssembler();
  private writing: Promise<void> = Promise.resolve();
  private timer = 0;
  private heardAt = 0;
  private askedAt = 0;
  private countedAt = 0;
  private startUpSent = false;
  /** When the band last sent anything. */
  private dataAt = 0;
  private openedAt = 0;
  /** The link is down and is being taken up again, also while that is not shown yet. */
  private away = false;
  /** Changes on each connect or disconnect, so a late answer from an old attempt is ignored. */
  private session = 0;

  get name(): string {
    return this.link?.name ?? 'Your band';
  }

  async connect(): Promise<ConnectResult> {
    this.disconnect();
    const session = ++this.session;
    this.become('connecting');
    const link = await chooseBand(this.searchAll);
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
      const opened = await this.open(session);
      if (session !== this.session) return 'cancelled';
      if (opened) return 'connected';
      await wait(1000);
      if (session !== this.session) return 'cancelled';
    }
    this.fail();
    return 'noAnswer';
  }

  disconnect(): void {
    this.session++;
    clearInterval(this.timer);
    const link = this.link;
    if (link && this.connected) {
      // A failed "off" does not stop the disconnection.
      void this.send(heartRateCommand(false)).finally(() => link.close());
    } else link?.close();
    this.link = null;
    this.become('off');
  }

  private fail(): void {
    clearInterval(this.timer);
    this.become('failed');
  }

  /** One attempt, limited to 15 seconds. True when the band is ready. */
  private async open(session: number): Promise<boolean> {
    const link = this.link;
    if (!link) return false;
    let expired = false;
    const attempt = async () => {
      await link.connect(
        (data) => this.received(data),
        () => void this.lost(session),
      );
      const battery = this.state === 'connecting' ? await link.battery() : undefined;
      if (expired || session !== this.session || !link.open) return false;
      this.ready(battery);
      return true;
    };
    const late = wait(NO_ANSWER_MS).then(() => {
      expired = true;
      return false;
    });
    const ready = await Promise.race([attempt().catch(() => false), late]);
    if (!ready && session === this.session) link.close();
    return ready;
  }

  /** `battery` is asked for only the first time, because a band that came back should count steps at once. */
  private ready(battery?: number | null): void {
    this.assembler = new FitProAssembler();
    this.startUpSent = false;
    this.writing = Promise.resolve();
    this.openedAt = this.heardAt = this.askedAt = this.countedAt = performance.now();
    if (battery !== undefined) {
      this.dataAt = this.heardAt;
      this.gotBattery(battery);
    }
    this.away = false;
    this.signalBack();
    this.become('connected');
    void this.send(heartRateCommand(true));
    void this.send(stepsCommand());
  }

  private second(): void {
    const now = performance.now();
    const silence = now - this.dataAt;
    if (this.away) {
      if (this.connected && silence >= QUIET_MS) this.become('reconnecting');
    } else if (this.connected) {
      if (Math.min(silence, now - this.openedAt) >= DEAF_MS && this.read(now).cadence > 0) void this.lost(this.session);
      else this.askAgain(now);
    }
    this.announce();
  }

  private askAgain(now: number): void {
    if (now - this.countedAt >= STEPS_MS) {
      this.countedAt = now;
      void this.send(stepsCommand());
    }
    if (now - this.heardAt < SILENCE_MS || now - this.askedAt < SILENCE_MS) return;
    this.askedAt = now;
    if (!this.startUpSent) {
      this.startUpSent = true;
      for (const request of startUpCommands()) void this.send(request);
    }
    void this.send(heartRateCommand(true));
  }

  private received(data: Uint8Array): void {
    this.dataAt = performance.now();
    for (const frame of this.assembler.push(data)) {
      const message = decode(frame);
      if (message?.kind === 'heartRate') {
        this.heardAt = performance.now();
        this.gotHeartRate(message.bpm);
        // One request gives one measurement on the owner's band, so the next is asked for at once.
        if (frame[5] === FITPRO_FACTS.measurement.command) void this.send(heartRateCommand(true));
      } else if (message?.kind === 'totals') {
        this.countedAt = performance.now();
        this.gotTotals(message.steps, message.calories);
      }
      if (frame[3] === FITPRO_FACTS.group.activity) void this.send(acknowledgement(frame[3], frame.length - 3));
    }
  }

  /**
   * Takes the band up again at once, then again and again: as long as a race lasts, or 2 minutes outside one.
   * The state stays `connected` until the band has been silent for a while, because it hangs up every few seconds.
   */
  private async lost(session: number): Promise<void> {
    if (session !== this.session || this.away || !this.connected) return;
    this.away = true;
    this.signalLost();
    this.link?.close();
    const droppedAt = performance.now();
    for (let attempt = 0; ; attempt++) {
      if (await this.open(session)) return;
      if (session !== this.session) return;
      const waits = this.racing ? RACE_RETRY_MS : RETRY_MS;
      const pause = waits[Math.min(attempt, waits.length - 1)];
      if (!this.racing && performance.now() + pause - droppedAt > GIVE_UP_MS) return this.fail();
      await wait(pause);
      if (session !== this.session) return;
    }
  }

  /** Writes are cut into pieces and sent one at a time. A refused or failed write keeps the band connected. */
  private send(frame: Uint8Array): Promise<void> {
    const link = this.link;
    if (!link || this.away || gate(FITPRO_FACTS.writeCharacteristic, frame) === 'refused') return this.writing;
    this.writing = this.writing
      .then(async () => {
        for (const piece of pieces(frame))
          await Promise.race([link.write(piece), wait(WRITE_MS).then(() => Promise.reject(new Error('No answer.')))]);
      })
      .catch(() => undefined);
    return this.writing;
  }
}
