import type { Band } from '../band/band';
import { kmh } from '../format';
import { html, part, type Screen } from './screen';

/** Step 1: connect the band, and see it working before you race. */
export function bandScreen(band: Band, next: () => void): Screen {
  const element = html(`
    <main class="page">
      <p class="step">1 of 3</p>
      <h1>Connect your band</h1>
      <p class="lead">Your band is how you race. The app works out your speed from your steps, and your runner moves at that speed.</p>
      <section class="card band">
        <div class="band__head">
          <span class="band__light" data-id="light"></span>
          <div><strong>${band.name}</strong><p data-id="state" role="status"></p></div>
          <span class="band__battery" data-id="battery"></span>
        </div>
        <dl class="numbers" data-id="numbers" hidden>
          <div><dt>Speed</dt><dd><b data-id="speed"></b> km/h</dd></div>
          <div><dt>Heart rate</dt><dd><b data-id="heart"></b> bpm</dd></div>
          <div><dt>Step rate</dt><dd><b data-id="cadence"></b> /min</dd></div>
          <div><dt>Steps today</dt><dd><b data-id="steps"></b></dd></div>
        </dl>
      </section>
      <button class="main" data-id="go"></button>
    </main>`);
  const go = part<HTMLButtonElement>(element, 'go');
  const state = part(element, 'state');

  const show = () => {
    const now = band.read();
    element.classList.toggle('is-connected', band.connected);
    state.textContent = band.connected ? 'Connected' : 'Not connected';
    go.textContent = band.connected ? 'Choose a course' : 'Connect band';
    part(element, 'numbers').hidden = !band.connected;
    part(element, 'battery').textContent = band.connected && now.battery !== null ? `${now.battery}% battery` : '';
    part(element, 'speed').textContent = kmh(now.speed);
    part(element, 'heart').textContent = String(now.heartRate ?? '–');
    part(element, 'cadence').textContent = now.cadence.toFixed(0);
    part(element, 'steps').textContent = now.steps.toLocaleString('en');
  };
  const stop = band.onMessage(show);
  show();

  go.onclick = async () => {
    if (band.connected) return next();
    go.disabled = true;
    go.textContent = 'Connecting…';
    state.textContent = 'Looking for your band…';
    try {
      await band.connect();
      show();
    } catch {
      show();
      state.textContent = 'The band did not answer. Try again.';
    }
    go.disabled = false;
    go.focus();
  };
  return { element, leave: stop };
}
