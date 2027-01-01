import { Band } from './band';
import { speedForCadence } from './gait';

const TOP_CADENCE = 205;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/**
 * A band that exists only in the app. It sends what a real one sends, once a second: a step count,
 * heart rate, calories and battery. It never sends a speed.
 */
export class SimulatedBand extends Band {
  readonly name = 'Simulated band';
  readonly simulated = true;

  /** The steps a minute that the made-up wearer is aiming for. */
  effort = 0;

  private timer = 0;
  private last = 0;
  private actual = 0;
  private counted = 4_210;
  private burned = 168;
  private heart = 72;
  private charge = 84;

  async connect(): Promise<void> {
    await wait(900); // searching
    await wait(700); // pairing
    this.connected = true;
    this.last = performance.now();
    this.timer = window.setInterval(() => this.send(), 1000);
    this.send();
  }

  disconnect(): void {
    clearInterval(this.timer);
    this.connected = false;
    this.announce();
  }

  harder(): void {
    this.effort = Math.min(Math.max(this.effort + 4, 100), TOP_CADENCE);
  }

  easier(): void {
    this.effort = this.effort <= 100 ? 0 : this.effort - 4;
  }

  private send(): void {
    const now = performance.now();
    const seconds = (now - this.last) / 1000;
    this.last = now;

    // A runner changes step rate within a second or two, and never holds it perfectly.
    const target = this.effort ? this.effort + Math.sin(now / 7000) * 1.5 : 0;
    const before = this.actual;
    this.actual += (target - before) * (1 - Math.exp(-seconds / 0.5));
    this.counted += ((before + this.actual) / 2 / 60) * seconds;

    const speed = speedForCadence(this.actual);
    const goal = 72 + 118 * (1 - Math.exp(-speed / 2.6));
    this.heart += (goal - this.heart) * (1 - Math.exp(-seconds / (goal > this.heart ? 30 : 60)));
    this.burned += (speed * 72 * seconds) / 1000; // about 1 kcal for each kg and km
    this.charge -= seconds / 600;

    this.gotTotals(Math.floor(this.counted), Math.floor(this.burned), now);
    this.gotHeartRate(Math.round(this.heart));
    this.gotBattery(Math.ceil(this.charge));
    this.announce();
  }
}
