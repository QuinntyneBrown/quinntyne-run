import type { Band } from '../band/band';
import type { Course } from '../course/course';
import { COURSES } from '../course/courses';
import { clock } from '../format';
import { best } from '../progress/history';
import { keptLevel } from '../race/difficulty';
import { keepLaps, keptLaps, LAPS, lapsWords } from '../race/laps';
import { RIVALS } from '../race/rivals';
import { backdrop } from './backdrop';
import { goalCard } from './goal-card';
import { leaderboard } from './leaderboard';
import { html, part, type Screen } from './screen';

/** Step 2: pick the laps and the course. */
export function courseScreen({ simulated, kind }: Pick<Band, 'simulated' | 'kind'>, back: () => void, pick: (course: Course) => void, settings: () => void): Screen {
  const element = html(`
    <main class="courses-page">
      <p class="step">2 of 3</p>
      <h1>Choose your course</h1>
      <div data-id="goal"></div>
      <fieldset class="laps"><legend>Laps</legend><div>${LAPS.map(
        (n) => `<label><input type="radio" name="laps" value="${n}" aria-label="${lapsWords(n)}" ${n === keptLaps() ? 'checked' : ''}><span>${n}</span></label>`,
      ).join('')}</div></fieldset>
      <div class="courses" data-id="list"></div>
      <button class="quiet" data-id="back">Back to your ${kind}</button>
    </main>`);
  const updates: (() => void)[] = [];
  for (const course of COURSES) {
    const card = html(`
      <button class="course">
        <span class="course__map" role="img" aria-label="Map of ${course.name}">${backdrop('atoll')}</span>
        <span class="course__text">
          <strong>${course.name}</strong>
          <span class="course__blurb">${course.blurb}</span>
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
    card.onclick = () => pick(course);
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
  return { element, leave: () => undefined };
}
