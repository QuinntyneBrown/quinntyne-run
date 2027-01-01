import type { Course } from '../course/course';
import { COURSES } from '../course/courses';
import { clock } from '../format';
import { best } from '../progress/history';
import { keptLevel } from '../race/difficulty';
import { keepLaps, keptLaps, LAPS, lapsWords } from '../race/laps';
import { RIVALS } from '../race/rivals';
import { CourseMap } from '../world/course-map';
import { goalCard } from './goal-card';
import { leaderboard } from './leaderboard';
import { html, part, type Screen } from './screen';

/** Step 2: pick the laps and the course. */
export function courseScreen(simulated: boolean, back: () => void, pick: (course: Course) => void, settings: () => void): Screen {
  const element = html(`
    <main class="page">
      <p class="step">2 of 3</p>
      <h1>Choose your course</h1>
      <div data-id="goal"></div>
      <fieldset class="laps"><legend>Laps</legend><div>${LAPS.map(
        (n) => `<label><input type="radio" name="laps" value="${n}" aria-label="${lapsWords(n)}" ${n === keptLaps() ? 'checked' : ''}><span>${n}</span></label>`,
      ).join('')}</div></fieldset>
      <div class="courses" data-id="list"></div>
      <button class="quiet" data-id="back">Back to your band</button>
    </main>`);
  const watching: ResizeObserver[] = [];
  const updates: (() => void)[] = [];
  for (const course of COURSES) {
    const card = html(`
      <button class="card course">
        <span class="course__map"></span>
        <span class="course__text">
          <strong>${course.name}</strong>
          <span>${course.blurb}</span>
          <span class="course__facts"><b data-id="distance"></b><b>${RIVALS.length + 1} runners</b><b>Level ${keptLevel()}</b><b data-id="best"></b></span>
          <span class="main">Race this course</span>
        </span>
      </button>`);
    let board = html('<section></section>');
    const showLaps = () => {
      const laps = keptLaps();
      const top = best(course.id, laps, simulated);
      part(card, 'distance').textContent = `${lapsWords(laps)}, ${(course.length * laps) / 1000} km`;
      part(card, 'best').textContent = top ? `Your best ${clock(top.time, true)}` : 'Not raced yet';
      const fresh = leaderboard(course, laps, simulated);
      board.replaceWith(fresh);
      board = fresh;
    };
    updates.push(showLaps);
    const map = new CourseMap(course, 300, 210);
    card.firstElementChild!.append(map.canvas);
    card.onclick = () => pick(course);
    const resize = new ResizeObserver(() => map.draw());
    resize.observe(map.canvas);
    watching.push(resize);
    part(element, 'list').append(card, board);
    showLaps();
  }
  for (const choice of element.querySelectorAll<HTMLInputElement>('[name=laps]'))
    choice.onchange = () => {
      keepLaps(Number(choice.value));
      updates.forEach((update) => update());
    };
  part(element, 'goal').replaceWith(goalCard(settings));
  part(element, 'back').onclick = back;
  return { element, leave: () => watching.forEach((w) => w.disconnect()) };
}
