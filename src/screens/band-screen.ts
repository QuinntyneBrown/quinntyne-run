import type { Band } from '../band/band';
import type { FitProBand } from '../band/fitpro-band';
import type { GarminWatch } from '../band/garmin-watch';
import type { SimulatedBand } from '../band/simulated-band';
import { whyNoBluetooth } from '../band/web-bluetooth';
import { kmh } from '../format';
import { backdrop } from './backdrop';
import { html, part, type Screen } from './screen';

const PHONE_APP = 'Disconnect it from the FitPro2 phone app first: a band talks to one device at a time.';

/** What the screen says about each thing that the racer can wear. */
const WORDS = {
  band: {
    title: 'Connect your band',
    lead: 'Your band is how you race. The app works out your speed from your steps, and your runner moves at that speed.',
    steps: 'Steps today',
    other: 'Use a Garmin watch',
    first: `${PHONE_APP} The browser may list it as BROOKSTONE or “Unknown or Unsupported Device”.`,
    notChosen: 'No band was chosen. It may be asleep, out of range or connected elsewhere.',
    noAnswer: `The band did not answer. ${PHONE_APP}`,
    noSpeed: '',
  },
  watch: {
    title: 'Connect your watch',
    lead: 'Your Garmin watch is how you race. It tells the app how fast you run and how fast your heart beats, and your runner moves at that speed.',
    steps: 'Steps',
    other: 'Use your band',
    first: 'On the watch, press START and choose Virtual Run. Leave it on that screen, then press “Connect watch” here.',
    notChosen: 'No watch was chosen. It is listed only while Virtual Run is open on it.',
    noAnswer: 'The watch did not answer. Close Virtual Run on the watch, open it again, then try again.',
    noSpeed: 'The device does not send your speed. Open Virtual Run on the watch, not Broadcast Heart Rate, then try again.',
  },
};

/** Step 1: connect the band, or a watch in its place, and see it working before you race. */
export function bandScreen(
  real: FitProBand,
  watch: GarminWatch,
  simulated: SimulatedBand,
  last: Band,
  next: (band: Band) => void,
): Screen {
  const element = html(`
    <main class="split">
      <div class="split__pane">
        <p class="step">1 of 3</p>
        <h1 data-id="title"></h1>
        <p class="lead" data-id="lead"></p>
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
              <div><dt data-id="counted"></dt><dd><b data-id="steps"></b></dd></div>
            </dl>
          </div>
        </section>
        <button class="main" data-id="go"></button>
        <div class="actions">
          <button class="quiet" data-id="all" hidden>Search every nearby device</button>
          <button class="quiet" data-id="other"></button>
          <button class="quiet" data-id="simulate">Use a simulated band</button>
          <button class="quiet" data-id="off">Disconnect</button>
        </div>
      </div>
      <div class="scene">${backdrop('line')}</div>
    </main>`);
  const $ = (id: string) => part<HTMLButtonElement>(element, id);
  /** The device that "Connect" is for. */
  let worn: FitProBand | GarminWatch = last === watch ? watch : real;
  let band: Band = simulated.connected ? simulated : worn;
  let message = WORDS[worn.kind].first;
  let searchAll = false;

  const show = () => {
    const now = band.read();
    const { state } = band;
    const words = WORDS[band.kind];
    const idle = state === 'off' || state === 'failed';
    element.classList.toggle('is-connected', band.connected);
    element.classList.toggle('is-busy', state === 'connecting' || state === 'reconnecting');
    $('title').textContent = words.title;
    $('lead').textContent = words.lead;
    $('counted').textContent = words.steps;
    $('name').textContent = band.name;
    // A watch tells no speed until its own timer runs.
    const connected = band === watch && !now.steps ? 'Connected. Press START on the watch, then run.' : 'Connected';
    const status = { off: message, failed: message, connecting: 'Connecting… This can take up to 45 seconds.', connected, reconnecting: 'Signal lost. Trying again…' }[state];
    if ($('state').textContent !== status) $('state').textContent = status;
    $('go').textContent = idle ? `Connect ${worn.kind}` : band.connected ? 'Choose a course' : 'Connecting…';
    $('go').disabled = !idle && !band.connected;
    $('all').hidden = !idle || !searchAll;
    $('other').hidden = $('simulate').hidden = !idle;
    $('other').textContent = WORDS[worn.kind].other;
    $('off').hidden = idle;
    $('off').textContent = state === 'connecting' ? 'Cancel' : 'Disconnect';
    $('numbers').hidden = !band.connected;
    $('battery').textContent = band.connected && now.battery !== null ? `${now.battery}% battery` : '';
    $('speed').textContent = kmh(now.speed);
    $('heart').textContent = String(now.heartRate ?? '–');
    $('cadence').textContent = now.cadence.toFixed(0);
    $('steps').textContent = now.steps.toLocaleString('en');
  };
  const stops = [real, watch, simulated].map((b) => b.onMessage(show));
  show();

  const connect = async (chosen: Band, all = false) => {
    band = chosen;
    worn.searchAll = all;
    // Nothing is awaited before this, so that the browser still counts the racer's press.
    const result = navigator.bluetooth || chosen === simulated ? await chosen.connect() : 'cancelled';
    if (result !== 'connected' && chosen === worn) {
      const words = WORDS[worn.kind];
      const cannot = await whyNoBluetooth(worn.kind);
      if (chosen !== worn) return; // the racer went on to the other device
      searchAll = !cannot;
      message = cannot ?? { noAnswer: words.noAnswer, noSpeed: words.noSpeed, cancelled: words.notChosen }[result];
    }
    show();
  };
  $('go').onclick = () => (band.connected ? next(band) : connect(worn));
  $('all').onclick = () => connect(worn, true);
  $('other').onclick = () => {
    band = worn = worn === real ? watch : real;
    message = WORDS[worn.kind].first;
    searchAll = false;
    show();
  };
  $('simulate').onclick = () => connect(simulated);
  $('off').onclick = () => {
    band.disconnect();
    band = worn;
    show();
  };
  return { element, leave: () => stops.forEach((stop) => stop()) };
}
