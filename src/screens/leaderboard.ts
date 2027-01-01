import type { Course } from '../course/course';
import { clock, ordinal } from '../format';
import { fastest } from '../progress/history';
import { lapsWords } from '../race/laps';
import { html } from './screen';

/** The racer's fastest times on one course over one number of laps. `date` marks the race that has just been run. */
export function leaderboard(course: Course, laps: number, simulated: boolean, date?: string): HTMLElement {
  const rows = fastest(course.id, laps, simulated).map((r, i) => {
    const day = new Date(r.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    return `<li class="${r.date === date ? 'is-you' : ''}"><span>${i + 1}</span><span>${r.date === date ? 'This race' : day}<small>Level ${r.level ?? 0}, ${ordinal(r.rank)} place</small></span><b>${clock(r.time, true)}</b></li>`;
  });
  return html(`
    <section class="leaderboard${date ? ' card' : ''}">
      <h2>Leaderboard</h2>
      <p>${course.name}, ${lapsWords(laps)}${simulated ? ', simulated band' : ''}</p>
      ${rows.length ? `<ol class="rows">${rows.join('')}</ol>` : '<p>No times yet. Yours will be the first.</p>'}
    </section>`);
}
