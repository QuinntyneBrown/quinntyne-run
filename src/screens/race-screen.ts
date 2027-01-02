import type { Band, BandReading } from '../band/band';
import { SimulatedBand } from '../band/simulated-band';
import { StepFollower } from '../band/step-follower';
import { WarmUp } from '../band/warm-up';
import type { Course } from '../course/course';
import { clock, kmh, ordinal, pace, signed } from '../format';
import { award, recordsBroken, stats, type Awards } from '../progress/awards';
import { today } from '../progress/body';
import { addMetres, keptDays, keptGoal } from '../progress/days';
import { best, save, type Result } from '../progress/history';
import { keptLevel } from '../race/difficulty';
import { keptLaps, lapsWords } from '../race/laps';
import { lapTimes, Race, type Runner } from '../race/race';
import { beep, wakeSound } from '../race/sounds';
import { keptChoice } from '../sound/choice';
import { RaceMusic } from '../sound/race-music';
import { CourseMap } from '../world/course-map';
import { VIEWS, type View } from '../world/views';
import type { World } from '../world/world';
import { html, part, type Screen } from './screen';
import { soundDialog } from './sound-dialog';

const SIMULATED_START = 166;
const FINISH_MOMENT_MS = 4000;
const LEVEL_SECONDS = 1.5;
const CLEAR_METRES = 0.4;

/** Step 3: the start line, the countdown, the race and the finish, all in one place. */
export function raceScreen(
  band: Band,
  course: Course,
  quit: () => void,
  finished: (result: Result, standings: Runner[], before: Result | null, awards: Awards | null) => void,
): Screen {
  const race = new Race(course, keptLevel(), keptLaps());
  const follower = new StepFollower();
  band.racing = true;
  const before = best(course.id, race.laps, band.simulated);
  // Every real metre counts towards the day, also in a race that is left. Made-up ones never do.
  const counts = !band.simulated;
  const statsBefore = counts ? stats() : null;
  const goalAt = counts ? (keptGoal() ?? 0) * 1000 - (keptDays()[today()]?.metres ?? 0) : 0;
  let goalMet = goalAt <= 0;
  let logged = 0;
  const logDistance = () => {
    const total = Math.floor(Math.min(race.you.distance, race.length));
    if (!counts || total <= logged) return;
    addMetres(total - logged);
    logged = total;
  };
  addEventListener('pagehide', logDistance);
  const element = html(`
    <main class="race" data-phase="line">
      <h1 class="visually-hidden" data-id="title" hidden>Race</h1>
      <div class="race__view" data-id="view"></div>

      <section class="place" aria-label="Your place"><b data-id="rank">–</b><span>of ${race.runners.length}</span></section>
      <section class="timing">
        <span class="timing__clock"><b data-id="clock">0:00</b><span data-id="lap"></span></span>
        <span data-id="left"></span>
        <div class="timing__bar"><i data-id="bar"></i></div>
        <span class="timing__best" data-id="best"></span>
      </section>
      <div class="corner">
        <div class="cameras" role="group" aria-label="Camera">
          ${VIEWS.map((v, i) => `<button data-view="${v}" title="Key ${i + 1}">${v}</button>`).join('')}
        </div>
        <div class="corner__row">
          <button class="leave leave--sound" data-id="sound" aria-label="Sound" aria-haspopup="dialog">♫<span>&nbsp;Sound</span></button>
          <button class="leave leave--quit" data-id="quit" aria-label="Leave race">Leave<span>&nbsp;race</span></button>
        </div>
      </div>
      <ol class="board" data-id="board" aria-label="Running order"></ol>

      <section class="effort">
        <div class="effort__speed"><b data-id="speed">0.0</b><span>km/h</span></div>
        <dl>
          <div><dt>Pace</dt><dd><b data-id="pace">–</b> <small>/km</small></dd></div>
          <div><dt>Heart</dt><dd><b data-id="heart">–</b> <small>bpm</small></dd></div>
          <div><dt>Steps</dt><dd><b data-id="cadence">0</b> <small>/min</small></dd></div>
        </dl>
      </section>
      <p class="gaps" data-id="gaps"><span data-id="ahead"></span><span data-id="behind"></span></p>
      <div class="map" data-id="map"></div>
      <div class="video" data-id="video"></div>
      <div class="simulator" data-id="simulator" hidden>
        <span>Simulated band</span>
        <button data-id="easier" title="Down arrow">Ease off</button>
        <button data-id="harder" title="Up arrow">Push harder</button>
      </div>

      <div class="call" data-id="call" aria-live="assertive"></div>
      <div class="news" data-id="news" role="status"></div>
      <section class="line" data-id="line">
        <h1 data-id="line-title">On the start line</h1>
        <p data-id="line-words" role="status">${course.name}, ${lapsWords(race.laps)}, ${race.length / 1000} km, ${race.runners.length} runners. Press the button, then start running. The countdown waits until your speed and heart rate are coming in.</p>
        <ul class="checks" data-id="checks" hidden>
          <li data-id="speed-check"><span>Speed</span><b></b></li>
          <li data-id="heart-check"><span>Heart rate</span><b></b></li>
        </ul>
        <button class="main" data-id="start">I’m ready</button>
        <button class="main" data-id="no-heart" hidden>Race without heart rate</button>
      </section>
    </main>`);
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => part<T>(element, id);
  const text = (id: string, value: string) => {
    const at = $(id);
    if (at.textContent !== value) at.textContent = value;
  };

  // The world is large and the browser may have no 3D. The race is run on the numbers, so it waits for neither.
  let gone = false;
  let world: World | null = null;
  let view: View = 'Chase';
  void import('../world/world')
    .then((m) => m.World.open($('view'), race, () => gone))
    .then((opened) => {
      world = opened;
      world?.show(view);
    })
    .catch((error: unknown) => console.warn('The race has no 3D view.', error));
  const map = new CourseMap(course);
  $('map').append(map.canvas);

  // --- cameras: the same race from three places ---
  const look = (to: View) => {
    view = to;
    world?.show(view);
    for (const b of element.querySelectorAll<HTMLElement>('[data-view]'))
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
  };
  for (const b of element.querySelectorAll<HTMLElement>('[data-view]')) b.onclick = () => look(b.dataset.view as View);
  look('Chase');

  // --- the running order ---
  const rows = new Map(
    race.runners.map((r) => {
      const row = html(`<li><em></em><i style="background:${r.color}"></i><span>${r.name}</span><b></b></li>`);
      if (r.you) row.classList.add('is-you');
      $('board').append(row);
      return [r, row];
    }),
  );

  // --- the simulated band's wearer: stands on the line, runs from the countdown ---
  const simulated = band instanceof SimulatedBand ? band : null;
  if (simulated) {
    simulated.effort = 0;
    $('simulator').hidden = false;
    $('harder').onclick = () => simulated.harder();
    $('easier').onclick = () => simulated.easier();
  }

  const hearts: number[] = [];
  let topSpeed = 0;
  let firstSteps = 0;
  let firstCalories = 0;
  let rank = 0;
  let count = 0;
  let splits = 0;
  let lap = 1;
  /** From "I'm ready" on. */
  let warmUp: WarmUp | null = null;
  let wake: WakeLockSentinel | null = null;
  let timer = 0;

  /** Shows words in a place that is read out. The place itself stays, or a screen reader would not hear of them. */
  const announce = (at: HTMLElement, look: string, words: string) => {
    at.className = '';
    void at.offsetWidth; // the animation plays again
    at.className = look;
    at.textContent = words;
  };
  const call = (word: string, kind = '') => {
    announce($('call'), `call is-on ${kind}`, word);
  };
  let lost = false;
  const news = (words: string, kind: 'is-good' | 'is-bad' | 'is-lap' | 'is-lost' | '') => {
    if (lost && kind !== 'is-lost' && kind) return; // a lost band is the only news that matters
    announce($('news'), words ? `news is-on ${kind}` : 'news', words);
  };

  // --- the music: from GO until the race is left ---
  const choice = keptChoice();
  const music = new RaceMusic($('video'), (words) => {
    sound.problem(words);
    if (words && race.phase === 'racing') news(words, 'is-bad');
  });
  const sound = soundDialog(choice, (next) => music.choose(next));
  element.append(sound.element);
  music.choose(choice);
  $('sound').onclick = () => sound.element.showModal();

  $('start').onclick = () => {
    wakeSound();
    if (simulated) simulated.effort = SIMULATED_START;
    void navigator.wakeLock?.request('screen').then(
      (lock) => (gone ? void lock.release() : (wake = lock)),
      () => undefined,
    );
    warmUp = new WarmUp();
    $('start').hidden = true;
    $('checks').hidden = false;
    text('line-title', 'Start running');
  };
  $('no-heart').onclick = () => race.startCountdown(performance.now());
  $('quit').onclick = quit;

  const go = () => {
    call('GO!', 'is-go');
    beep(1046, 0.7);
    music.start();
    firstSteps = band.read().steps;
    firstCalories = band.read().calories;
  };

  const finish = () => {
    const place = race.rank();
    call(`Finish! ${ordinal(place)}`, 'is-finish');
    beep(784, 0.25);
    setTimeout(() => beep(1046, 0.8), 220);
    const now = band.read();
    const result: Result = {
      courseId: course.id,
      date: new Date().toISOString(),
      time: race.you.time!,
      rank: place,
      field: race.runners.length,
      splits: [...race.splits],
      averageHeart: hearts.length ? Math.round(hearts.reduce((a, b) => a + b, 0) / hearts.length) : null,
      topHeart: hearts.length ? Math.max(...hearts) : null,
      topSpeed,
      steps: Math.max(now.steps - firstSteps, 0),
      calories: Math.max(now.calories - firstCalories, 0),
      simulated: band.simulated,
      level: race.level,
      laps: race.laps,
    };
    logDistance();
    save(result);
    let awards: Awards | null = null;
    if (statsBefore) {
      const now = stats();
      awards = { badges: award(now), records: recordsBroken(statsBefore, now) };
    }
    if (simulated) simulated.effort = 0;
    timer = window.setTimeout(() => finished(result, race.finishField(), before, awards), FINISH_MOMENT_MS);
  };

  /** Moves the race to now and reacts to what happened. Runs on every frame and every band message. */
  const advance = (now: number) => {
    const was = race.phase;
    const reading = band.read(now);
    if (warmUp && race.phase === 'line') {
      warmUp.check(reading, band.connected, now);
      if (warmUp.ready) race.startCountdown(now);
    }
    race.advance(now, follower.speed(reading, race.phase === 'racing' ? race.you.distance : null));
    if (race.phase === 'countdown' && race.count(now) !== count) {
      count = race.count(now);
      call(String(count));
      beep(523, 0.25);
    }
    if (was === 'countdown' && race.phase !== 'countdown') go();
    if (was !== 'over' && race.phase === 'over') finish();
    if (element.dataset.phase !== race.phase) {
      element.dataset.phase = race.phase;
      $('title').hidden = race.phase === 'line';
    }
  };

  const metres = (gap: number) => `${Math.max(gap, 0).toFixed(gap < 10 ? 1 : 0)} m`;
  /** Says so while the band's signal is lost. Nobody starts a race without it. */
  const showSignal = () => {
    const start = $<HTMLButtonElement>('start');
    start.disabled = !band.connected;
    text('start', band.connected ? 'I’m ready' : `Looking for your ${band.kind}…`);
    const gone = !band.connected && race.phase !== 'line' && race.phase !== 'over';
    if (gone === lost) return;
    lost = gone;
    news(lost ? `${band.kind === 'watch' ? 'Watch' : 'Band'} lost. Reconnecting…` : '', lost ? 'is-lost' : '');
  };

  /** What the countdown is waiting for. */
  const showWarmUp = ({ speed, heartRate, steps }: BandReading, { speed: moving, heart, heartIsLate }: WarmUp) => {
    const checks = [
      ['speed-check', moving, speed ? `${kmh(speed)} km/h` : 'Waiting…'],
      ['heart-check', heart, heart ? `${heartRate} bpm` : 'Waiting…'],
    ] as const;
    for (const [id, good, words] of checks) {
      $(id).classList.toggle('is-good', good);
      const value = $(id).lastElementChild!;
      if (value.textContent !== words) value.textContent = words;
    }
    $('no-heart').hidden = !heartIsLate;
    const start = band.kind === 'watch' && !steps ? 'Press START on your watch and run. ' : 'Keep running. ';
    text(
      'line-words',
      !band.connected
        ? `Looking for your ${band.kind}…`
        : heartIsLate
          ? 'Your speed is coming in, but your heart rate is not. Keep running, or race without it.'
          : `${start}The countdown starts by itself once your speed and heart rate are coming in.`,
    );
  };

  const paint = (now: number) => {
    showSignal();
    const reading = band.read(now);
    const { speed, cadence, heartRate } = reading;
    if (warmUp && race.phase === 'line') showWarmUp(reading, warmUp);
    const { you } = race;
    const order = race.standings();
    const started = race.phase === 'racing' || race.phase === 'over';

    text('speed', kmh(started ? you.speed : speed));
    text('pace', pace(started ? you.speed : speed));
    text('heart', String(heartRate ?? '–'));
    text('cadence', cadence.toFixed(0));
    text('clock', clock(race.clock, race.phase === 'over'));
    const left = Math.max(race.length - you.distance, 0);
    text('left', race.phase === 'over' ? 'Finished' : left > course.length ? `${(left / 1000).toFixed(2)} km to go` : `${Math.ceil(left)} m to go`);
    if (race.laps > 1) text('lap', `Lap ${race.lap}/${race.laps}`);
    $('bar').style.width = `${Math.min(you.distance / race.length, 1) * 100}%`;
    map.draw(order);
    // Everyone is level for the first strides, so there are no places yet.
    if (!started || race.clock < LEVEL_SECONDS) return;
    element.classList.add('has-places');

    const place = order.indexOf(you) + 1;
    text('rank', ordinal(place));
    // Two runners side by side swap places with every stride. It is news once one is clear.
    const clear = [order[place - 2], order[place]].every((r) => !r || Math.abs(r.distance - you.distance) > CLEAR_METRES);
    if (race.phase === 'racing' && clear && rank && place !== rank) {
      const other = order[place < rank ? place : place - 2];
      news(place < rank ? `You passed ${other.name}. Up to ${ordinal(place)}!` : `${other.name} passed you. Down to ${ordinal(place)}.`, place < rank ? 'is-good' : 'is-bad');
      $('rank').animate([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], 450);
    }
    if (clear || !rank) rank = place;

    order.forEach((runner, i) => {
      const row = rows.get(runner)!;
      row.style.top = `${i * 2.25}rem`;
      const gap = runner.distance - you.distance;
      const words = runner.time !== null ? clock(runner.time, true) : runner.you ? 'You' : `${gap < 0 ? '−' : '+'}${Math.abs(gap).toFixed(0)} m`;
      const at = row.lastElementChild!;
      if (at.textContent !== words) at.textContent = words;
      const number = row.firstElementChild!;
      if (number.textContent !== String(i + 1)) number.textContent = String(i + 1);
    });

    const ahead = order[place - 2];
    const behind = order[place];
    $('gaps').hidden = race.phase === 'over';
    text('ahead', !ahead ? 'You lead the race' : ahead.time !== null ? `${ahead.name} has finished` : `${ahead.name} ${metres(ahead.distance - you.distance)} ahead`);
    text('behind', behind ? `${behind.name} ${metres(you.distance - behind.distance)} behind` : 'You are last. Push!');

    if (race.lap !== lap) {
      lap = race.lap;
      const took = clock(lapTimes(race.splits, course.length).at(-1)!);
      news(`Lap ${lap - 1} in ${took}. ${lap === race.laps ? 'Last lap!' : `${race.laps - lap + 1} to go`}`, 'is-lap');
      beep(784, 0.25);
    }

    if (!goalMet && you.distance >= goalAt) {
      goalMet = true;
      news('Daily goal met. Well done!', 'is-good');
      beep(1046, 0.5);
    }

    if (before && race.splits.length !== splits) {
      splits = race.splits.length;
      const gap = race.splits[splits - 1] - before.splits[splits - 1];
      text('best', `${signed(gap)} vs your best`);
      $('best').dataset.good = String(gap < 0);
    }
  };

  // A hidden tab stops drawing, but the band still speaks once a second and keeps the race going.
  const stopListening = band.onMessage(() => {
    advance(performance.now());
    if (race.phase !== 'racing') return;
    if (race.you.distance - logged >= 100) logDistance();
    const { heartRate } = band.read();
    if (heartRate !== null) hearts.push(heartRate);
    topSpeed = Math.max(topSpeed, race.you.speed);
  });

  const keys = (event: KeyboardEvent) => {
    if (sound.element.open) return; // the arrow keys move between its choices
    const view = VIEWS[Number(event.key) - 1];
    if (view) look(view);
    else if (simulated && race.phase !== 'line' && event.key === 'ArrowUp') simulated.harder();
    else if (simulated && race.phase !== 'line' && event.key === 'ArrowDown') simulated.easier();
    else return;
    event.preventDefault();
  };
  addEventListener('keydown', keys);

  let last = performance.now();
  let frame = requestAnimationFrame(function draw() {
    const now = performance.now();
    advance(now);
    world?.draw(Math.min((now - last) / 1000, 0.1));
    paint(now);
    last = now;
    frame = requestAnimationFrame(draw);
  });

  return {
    element,
    leave() {
      gone = true;
      removeEventListener('pagehide', logDistance);
      logDistance();
      if (counts) award();
      band.racing = false;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      removeEventListener('keydown', keys);
      stopListening();
      music.stop();
      if (simulated) simulated.effort = 0;
      void wake?.release();
      world?.dispose();
    },
  };
}
