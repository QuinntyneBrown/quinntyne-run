import type { Course } from '../course/course';
import { COURSES } from '../course/courses';
import { clock } from '../format';
import { best } from '../progress/history';
import { keptLevel } from '../race/difficulty';
import { RIVALS } from '../race/rivals';
import { CourseMap } from '../world/course-map';
import { html, part, type Screen } from './screen';

/** Step 2: pick the course. */
export function courseScreen(simulated: boolean, back: () => void, pick: (course: Course) => void): Screen {
  const element = html(`
    <main class="page">
      <p class="step">2 of 3</p>
      <h1>Choose your course</h1>
      <div class="courses" data-id="list"></div>
      <button class="quiet" data-id="back">Back to your band</button>
    </main>`);
  const watching: ResizeObserver[] = [];
  for (const course of COURSES) {
    const top = best(course.id, simulated);
    const card = html(`
      <button class="card course">
        <span class="course__map"></span>
        <span class="course__text">
          <strong>${course.name}</strong>
          <span>${course.blurb}</span>
          <span class="course__facts"><b>${course.length / 1000} km</b><b>${RIVALS.length + 1} runners</b><b>Level ${keptLevel()}</b><b>${
            top ? `Your best ${clock(top.time, true)}` : 'Not raced yet'
          }</b></span>
          <span class="main">Race this course</span>
        </span>
      </button>`);
    const map = new CourseMap(course, 300, 210);
    card.firstElementChild!.append(map.canvas);
    card.onclick = () => pick(course);
    const resize = new ResizeObserver(() => map.draw());
    resize.observe(map.canvas);
    watching.push(resize);
    part(element, 'list').append(card);
  }
  part(element, 'back').onclick = back;
  return { element, leave: () => watching.forEach((w) => w.disconnect()) };
}
