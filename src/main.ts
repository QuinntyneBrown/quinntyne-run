import { SimulatedBand } from './band/simulated-band';
import type { Band } from './band/band';
import type { Course } from './course/course';
import { bandScreen } from './screens/band-screen';
import { courseScreen } from './screens/course-screen';
import { raceScreen } from './screens/race-screen';
import { resultScreen } from './screens/result-screen';
import type { Screen } from './screens/screen';

// The whole app: band → course → race → result → race again.
// Every race gets its speed from this band. A real one only has to take this line's place.
const band: Band = new SimulatedBand();
const app = document.getElementById('app')!;
let current: Screen | null = null;

function show(screen: () => Screen): void {
  current?.leave();
  current = screen();
  app.replaceChildren(current.element);
  scrollTo(0, 0);
}

const toBand = () => show(() => bandScreen(band, toCourses));
const toCourses = () => show(() => courseScreen(band.simulated, toBand, toRace));
const toRace = (course: Course) =>
  show(() =>
    raceScreen(band, course, toCourses, (result, standings, before) =>
      show(() => resultScreen(course, result, standings, before, () => toRace(course), toCourses)),
    ),
  );

toBand();
