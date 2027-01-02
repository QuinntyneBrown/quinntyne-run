import { BluetoothBand, wait } from './bluetooth-band';
import { FitProAssembler } from './fitpro/assembler';
import { gate } from './fitpro/command-gate';
import { FITPRO_FACTS } from './fitpro/facts';
import { acknowledgement, decode, heartRateCommand, pieces, startUpCommands, stepsCommand } from './fitpro/frames';
import { chooseBand, type BandLink } from './web-bluetooth';

const SILENCE_MS = 30_000;
/** Steps move the racer, so they are asked for whenever the band has not told them for this long. */
const STEPS_MS = 4000;
/** A write that gets no answer would hold up all later ones. */
const WRITE_MS = 3000;

/** The owner's Brookstone band, which speaks FitPro, over Web Bluetooth. Ported from Telo Run. */
export class FitProBand extends BluetoothBand<BandLink> {
  readonly kind = 'band';
  protected readonly choose = chooseBand;

  private assembler = new FitProAssembler();
  private writing: Promise<void> = Promise.resolve();
  private heardAt = 0;
  private askedAt = 0;
  private countedAt = 0;
  private startUpSent = false;

  get name(): string {
    return this.link?.name ?? 'Your band';
  }

  protected listen(link: BandLink, onLost: () => void): Promise<void> {
    return link.connect((data) => this.received(data), onLost);
  }

  protected release(link: BandLink): void {
    // A failed "off" does not stop the disconnection.
    if (this.connected) void this.send(heartRateCommand(false)).finally(() => link.close());
    else link.close();
  }

  protected opened(): void {
    this.assembler = new FitProAssembler();
    this.startUpSent = false;
    this.writing = Promise.resolve();
    this.heardAt = this.askedAt = this.countedAt = performance.now();
    void this.send(heartRateCommand(true));
    void this.send(stepsCommand());
  }

  /** The band goes quiet unless it is asked. */
  protected tick(now: number): void {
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
    this.heard();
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
