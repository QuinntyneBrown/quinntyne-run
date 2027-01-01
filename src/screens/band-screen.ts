import type { Band } from '../band/band';
import type { FitProBand } from '../band/fitpro-band';
import type { SimulatedBand } from '../band/simulated-band';
import { whyNoBluetooth } from '../band/web-bluetooth';
import { kmh } from '../format';
import { backdrop } from './backdrop';
import { html, part, type Screen } from './screen';

const PHONE_APP = 'Disconnect it from the FitPro2 phone app first: a band talks to one device at a time.';

/** Step 1: connect the band, and see it working before you race. */
export function bandScreen(real: FitProBand, simulated: SimulatedBand, next: (band: Band) => void): Screen {
  const element = html(`
    <main class="split">
      <div class="split__pane">
        <p class="step">1 of 3</p>
        <h1>Connect your band</h1>
        <p class="lead">Your band is how you race. The app works out your speed from your steps, and your runner moves at that speed.</p>
        <section class="band">
          <div class="band__face">
            <div class="band__head">
              <span class="band__light"></span>
              <div><strong data-id="name"></strong><p data-id="state" role="status"></p></div>
              <span class="band__battery" data-id="battery"></span>
            </div>
            <dl class="numbers" data-id="numbers" hidden>
              <div><dt>Speed</dt><dd><b data-id="speed"></b> km/h</dd></div>
              <div><dt>Heart rate</dt><dd><b data-id="heart"></b> bpm</dd></div>
              <div><dt>Step rate</dt><dd><b data-id="cadence"></b> /min</dd></div>
              <div><dt>Steps today</dt><dd><b data-id="steps"></b></dd></div>
            </dl>
          </div>
        </section>
        <button class="main" data-id="go"></button>
        <div class="actions">
          <button class="quiet" data-id="all" hidden>Search every nearby device</button>
          <button class="quiet" data-id="simulate">Use a simulated band</button>
          <button class="quiet" data-id="off">Disconnect</button>
        </div>
      </div>
      <div class="scene">${backdrop('line')}</div>
    </main>`);
  const $ = (id: string) => part<HTMLButtonElement>(element, id);
  let band: Band = simulated.connected ? simulated : real;
  let message = `${PHONE_APP} The browser may list it as BROOKSTONE or “Unknown or Unsupported Device”.`;
  let searchAll = false;

  const show = () => {
    const now = band.read();
    const { state } = band;
    const idle = state === 'off' || state === 'failed';
    element.classList.toggle('is-connected', band.connected);
    element.classList.toggle('is-busy', state === 'connecting' || state === 'reconnecting');
    $('name').textContent = band.name;
    const status = { off: message, failed: message, connecting: 'Connecting… This can take up to 45 seconds.', connected: 'Connected', reconnecting: 'Signal lost. Trying again…' }[state];
    if ($('state').textContent !== status) $('state').textContent = status;
    $('go').textContent = idle ? 'Connect band' : band.connected ? 'Choose a course' : 'Connecting…';
    $('go').disabled = !idle && !band.connected;
    $('all').hidden = !idle || !searchAll;
    $('simulate').hidden = !idle;
    $('off').hidden = idle;
    $('off').textContent = state === 'connecting' ? 'Cancel' : 'Disconnect';
    $('numbers').hidden = !band.connected;
    $('battery').textContent = band.connected && now.battery !== null ? `${now.battery}% battery` : '';
    $('speed').textContent = kmh(now.speed);
    $('heart').textContent = String(now.heartRate ?? '–');
    $('cadence').textContent = now.cadence.toFixed(0);
    $('steps').textContent = now.steps.toLocaleString('en');
  };
  const stops = [real, simulated].map((b) => b.onMessage(show));
  show();

  const connect = async (chosen: Band, all = false) => {
    band = chosen;
    real.searchAll = all;
    // Nothing is awaited before this, so that the browser still counts the racer's press.
    const result = navigator.bluetooth || chosen === simulated ? await chosen.connect() : 'cancelled';
    if (result !== 'connected' && chosen === real) {
      const cannot = await whyNoBluetooth();
      searchAll = !cannot;
      message =
        cannot ??
        (result === 'noAnswer'
          ? `The band did not answer. ${PHONE_APP}`
          : 'No band was chosen. It may be asleep, out of range or connected elsewhere.');
    }
    show();
  };
  $('go').onclick = () => (band.connected ? next(band) : connect(real));
  $('all').onclick = () => connect(real, true);
  $('simulate').onclick = () => connect(simulated);
  $('off').onclick = () => {
    band.disconnect();
    band = real;
    show();
  };
  return { element, leave: () => stops.forEach((stop) => stop()) };
}
