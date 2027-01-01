import { type PerspectiveCamera, Vector3 } from 'three/webgpu';
import type { Runner } from '../race/race';
import { html } from '../screens/screen';

const TALL = 2.12;

/** A name over each runner's head. It is the same size at any distance, so runners far up the road can be told apart. */
export class Tags {
  readonly element = html('<div class="tags" aria-hidden="true"></div>');
  private readonly tags: HTMLElement[];
  private readonly at = new Vector3();

  constructor(runners: Runner[]) {
    this.tags = runners.map((r) => html(`<span class="tag${r.you ? ' is-you' : ''}" style="--own:${r.color}">${r.you ? 'You' : r.name}</span>`));
    this.element.append(...this.tags);
  }

  /** Nearer runners' names lie over those behind them, and yours over all. */
  place(feet: { position: Vector3 }[], camera: PerspectiveCamera, width: number, height: number): void {
    feet.forEach(({ position }, i) => {
      const { style, classList } = this.tags[i];
      this.at.copy(position).setY(position.y + TALL).project(camera);
      const shown = this.at.z < 1 && Math.abs(this.at.x) < 1.1 && Math.abs(this.at.y) < 1.1;
      style.visibility = shown ? '' : 'hidden';
      if (!shown) return;
      style.transform = `translate(${(((this.at.x + 1) / 2) * width).toFixed(1)}px, ${(((1 - this.at.y) / 2) * height).toFixed(1)}px) translate(-50%, ${classList.contains('is-you') ? '-170%' : '-100%'})`;
      style.zIndex = classList.contains('is-you') ? '9999' : String(Math.round((1 - this.at.z) * 9000));
    });
  }
}
