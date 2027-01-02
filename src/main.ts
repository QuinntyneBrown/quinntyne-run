import type { Band } from './band/band';
import { FitProBand } from './band/fitpro-band';
import { DEFAULT_WEIGHT_KG, GarminWatch } from './band/garmin-watch';
import { SimulatedBand } from './band/simulated-band';
import { strideFor } from './band/step-tracker';
import type { Course } from './course/course';
import { award, unseen } from './progress/awards';
import { keptBody } from './progress/body';
import { bandScreen } from './screens/band-screen';
import { courseScreen } from './screens/course-screen';
import { fullscreenButton } from './screens/fullscreen-button';
import { raceScreen } from './screens/race-screen';
import { resultScreen } from './screens/result-screen';
import { html, type Screen } from './screens/screen';
import { settingsScreen } from './screens/settings-screen';
import { trophyScreen } from './screens/trophy-screen';

// The whole app: band → course → race → result → race again.
// Every race gets its speed from what is connected: the real band, a Garmin watch in its place, or a simulated band
// to try the app without either.
const real = new FitProBand();
const watch = new GarminWatch();
const simulated = new SimulatedBand();
let band: Band = real;
const app = document.getElementById('app')!;
const fullscreen = fullscreenButton();
const settings = html(
  '<button class="tool" type="button" aria-label="Settings" title="Settings"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/></svg></button>',
);
const trophies = html(
  '<button class="tool" type="button" title="Trophy case"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3.5c0 4 1.5 6 4.5 6M17 6h3.5c0 4-1.5 6-4.5 6M12 15v5M8 20h8"/></svg></button>',
);
const tools = html('<div class="tools"></div>');
let current: Screen | null = null;
/** Makes the screen that is showing again, for the way back from the settings. */
let shown: () => Screen;

function show(screen: () => Screen): void {
  current?.leave();
  const body = keptBody(); // the settings may have changed it
  real.stride = watch.stride = simulated.stride = strideFor(body.heightCm);
  watch.weightKg = body.weights.at(-1)?.kg ?? DEFAULT_WEIGHT_KG;
  current = screen();
  shown = screen;
  settings.hidden = current.element.matches('.settings');
  trophies.hidden = current.element.matches('.settings, .trophies');
  // The race has a place for Full screen among its own buttons, and no settings. Elsewhere both stay in the top right corner.
  const row = current.element.querySelector('.corner__row');
  if (!row) {
    const fresh = unseen();
    trophies.classList.toggle('has-news', fresh > 0);
    trophies.setAttribute('aria-label', fresh ? `Trophy case, ${fresh} new` : 'Trophy case');
    tools.replaceChildren(trophies, settings);
    current.element.append(tools);
  }
  if (fullscreen) (row ?? tools).append(fullscreen);
  app.replaceChildren(current.element);
  scrollTo(0, 0);
}

const toSettings = (): void => {
  const back = shown;
  show(() => settingsScreen(() => show(back)));
};
settings.onclick = toSettings;
trophies.onclick = () => {
  const back = shown;
  show(() => trophyScreen(() => show(back), toSettings));
};

const toBand = () =>
  show(() =>
    bandScreen(real, watch, simulated, band, (connected) => {
      band = connected;
      toCourses();
    }),
  );
const toCourses = () => show(() => courseScreen(band, toBand, toRace, toSettings));
const toRace = (course: Course): void => {
  if (band.state === 'off' || band.state === 'failed') return toBand(); // no band, no race
  show(() =>
    raceScreen(band, course, toCourses, (result, standings, before, awards) =>
      show(() => resultScreen(course, result, standings, before, awards, () => toRace(course), toCourses, toSettings)),
    ),
  );
};

award(); // for races from before there were badges
toBand();
