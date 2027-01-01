import type { Band } from './band/band';
import { FitProBand } from './band/fitpro-band';
import { SimulatedBand } from './band/simulated-band';
import { strideFor } from './band/step-tracker';
import type { Course } from './course/course';
import { keptBody } from './progress/body';
import { bandScreen } from './screens/band-screen';
import { courseScreen } from './screens/course-screen';
import { fullscreenButton } from './screens/fullscreen-button';
import { raceScreen } from './screens/race-screen';
import { resultScreen } from './screens/result-screen';
import { html, type Screen } from './screens/screen';
import { settingsScreen } from './screens/settings-screen';

// The whole app: band → course → race → result → race again.
// Every race gets its speed from the connected band: the real one, or a simulated one to try the app without it.
const real = new FitProBand();
const simulated = new SimulatedBand();
let band: Band = real;
const app = document.getElementById('app')!;
const fullscreen = fullscreenButton();
const settings = html(
  '<button class="tool" type="button" aria-label="Settings" title="Settings"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/></svg></button>',
);
const tools = html('<div class="tools"></div>');
let current: Screen | null = null;
/** Makes the screen that is showing again, for the way back from the settings. */
let shown: () => Screen;

function show(screen: () => Screen): void {
  current?.leave();
  real.stride = simulated.stride = strideFor(keptBody().heightCm); // the settings may have changed it
  current = screen();
  shown = screen;
  settings.hidden = false;
  // The race has a place for Full screen among its own buttons, and no settings. Elsewhere both stay in the top right corner.
  const row = current.element.querySelector('.corner__row');
  if (!row) {
    tools.replaceChildren(settings);
    current.element.append(tools);
  }
  if (fullscreen) (row ?? tools).append(fullscreen);
  app.replaceChildren(current.element);
  scrollTo(0, 0);
}

settings.onclick = () => {
  const back = shown;
  show(() => settingsScreen(() => show(back)));
  settings.hidden = true;
};

const toBand = () =>
  show(() =>
    bandScreen(real, simulated, (connected) => {
      band = connected;
      toCourses();
    }),
  );
const toCourses = () => show(() => courseScreen(band.simulated, toBand, toRace));
const toRace = (course: Course): void => {
  if (band.state === 'off' || band.state === 'failed') return toBand(); // no band, no race
  show(() =>
    raceScreen(band, course, toCourses, (result, standings, before) =>
      show(() => resultScreen(course, result, standings, before, () => toRace(course), toCourses)),
    ),
  );
};

toBand();
