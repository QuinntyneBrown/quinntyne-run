import type { Band } from './band/band';
import { FitProBand } from './band/fitpro-band';
import { SimulatedBand } from './band/simulated-band';
import type { Course } from './course/course';
import { bandScreen } from './screens/band-screen';
import { courseScreen } from './screens/course-screen';
import { fullscreenButton } from './screens/fullscreen-button';
import { raceScreen } from './screens/race-screen';
import { resultScreen } from './screens/result-screen';
import type { Screen } from './screens/screen';

// The whole app: band → course → race → result → race again.
// Every race gets its speed from the connected band: the real one, or a simulated one to try the app without it.
const real = new FitProBand();
const simulated = new SimulatedBand();
let band: Band = real;
const app = document.getElementById('app')!;
const fullscreen = fullscreenButton();
let current: Screen | null = null;

function show(screen: () => Screen): void {
  current?.leave();
  current = screen();
  // The race has a place for it among its own buttons. Elsewhere it stays in the top right corner.
  if (fullscreen) (current.element.querySelector('.corner__row') ?? current.element).append(fullscreen);
  app.replaceChildren(current.element);
  scrollTo(0, 0);
}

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
