import type { Motion } from './band';
import { BluetoothBand } from './bluetooth-band';
import { PaceTracker } from './pace-tracker';
import { readHeartRate, readRunning } from './running-sensor';
import { stepMetres } from './step-tracker';
import { chooseWatch, type WatchLink } from './web-bluetooth';

/** What the racer is taken to weigh until they say. Only the calories need it. */
export const DEFAULT_WEIGHT_KG = 70;

/** One leg takes no more steps a minute than this, so a watch that tells more counts both. */
const MOST_OF_ONE_LEG = 115;

/**
 * A Garmin watch in its Virtual Run activity, in place of the band. Made for the Forerunner 165. It tells speed,
 * step rate and heart rate about once a second, over Bluetooth's own running and heart rate services.
 */
export class GarminWatch extends BluetoothBand<WatchLink> {
  readonly kind = 'watch';
  protected readonly choose = chooseWatch;
  weightKg = DEFAULT_WEIGHT_KG;

  private pace = new PaceTracker();
  private bothLegs = false;

  get name(): string {
    return this.link?.name ?? 'Your Garmin watch';
  }

  protected get motion(): Motion {
    return this.pace;
  }

  protected reset(): void {
    super.reset();
    this.pace = new PaceTracker();
    this.bothLegs = false;
  }

  protected listen(link: WatchLink, onLost: () => void): Promise<void> {
    return link.connect(
      (data) => this.ran(data),
      (data) => this.beat(data),
      onLost,
    );
  }

  private ran(data: DataView): void {
    const told = readRunning(data);
    if (!told) return;
    const now = performance.now();
    this.heard();
    if (told.cadence > MOST_OF_ONE_LEG) this.bothLegs = true;
    const cadence = this.bothLegs ? told.cadence : told.cadence * 2;
    // The watch may tell of steps and give no speed. Then it comes from the steps, as with the band.
    const speed = told.speed || (cadence / 60) * stepMetres(cadence, this.tracker.stride);
    this.pace.add(now, speed, cadence);
    // A watch sends neither steps nor calories, so they are added up here.
    this.steps = Math.floor(this.pace.steps(now));
    this.calories = Math.round(this.pace.kcal(now, this.weightKg));
  }

  private beat(data: DataView): void {
    this.heard();
    const bpm = readHeartRate(data);
    if (bpm !== null) this.gotHeartRate(bpm);
  }
}
