import type { Course } from '../course/course';
import { clock, kmh, ordinal, pace, signed } from '../format';
import type { Awards } from '../progress/awards';
import { results, type Result } from '../progress/history';
import { lapsWords } from '../race/laps';
import { lapTimes, type Runner } from '../race/race';
import { backdrop } from './backdrop';
import { goalCard } from './goal-card';
import { leaderboard } from './leaderboard';
import { medal } from './medal';
import { html, part, type Screen } from './screen';

/** What the race won, straight after it. */
function prizes({ badges, records }: Awards): string {
  if (!badges.length && !records.length) return '';
  return `
    <section class="won">
      <h2>${badges.length ? `You earned ${badges.length === 1 ? 'a badge' : `${badges.length} badges`}!` : 'New records!'}</h2>
      ${records.length ? `<p>${badges.length ? 'New records: ' : ''}${records.join(', ')}.</p>` : ''}
      ${badges.length ? `<ul>${badges.map((b) => `<li>${medal(b, true)}<div><strong>${b.name}</strong><p>${b.how}</p></div></li>`).join('')}</ul>` : ''}
    </section>`;
}

/** The race is over: your place, whether you got better, and who to chase next time. */
export function resultScreen(
  course: Course,
  result: Result,
  standings: Runner[],
  before: Result | null,
  awards: Awards | null,
  again: () => void,
  courses: () => void,
  settings: () => void,
): Screen {
  const laps = result.laps ?? 1;
  const gain = before ? result.time - before.time : null;
  const ahead = standings[result.rank - 2];
  const verdict =
    gain === null
      ? `${laps === 1 ? 'Your first time on this course.' : `Your first time over ${laps} laps.`} That is the time to beat.`
      : gain < 0
        ? `New best! ${Math.abs(gain).toFixed(1)} s faster than before.`
        : `${gain.toFixed(1)} s off your best of ${clock(before!.time, true)}.`;
  const target = ahead
    ? `Next target: ${ahead.name}, ${(result.time - ahead.time!).toFixed(1)} s ahead of you.`
    : 'You won. Next target: your own time.';
  const each = laps > 1 ? lapTimes(result.splits, course.length) : [];
  const quickest = Math.min(...each);
  const past = results(course.id, laps, result.simulated).slice(-6).reverse();
  const average = (course.length * laps) / result.time;

  const element = html(`
    <main class="result">
      <div class="result__hero">
        <div class="result__words">
          <p class="step">Race over · ${course.name} · ${lapsWords(laps)} · Level ${result.level ?? 0}${result.simulated ? ' · Simulated band' : ''}</p>
          <h1 class="finish"><b>${ordinal(result.rank)}</b> <span>${clock(result.time, true)}</span></h1>
          <p class="lead ${gain === null || gain < 0 ? 'is-good' : ''}"><span>${verdict}</span><br>${target}</p>
          <div class="actions"><button class="main" data-id="again">Race again</button><button class="quiet" data-id="courses">Choose a course</button></div>
        </div>
        <div class="result__scene">${backdrop('finish')}</div>
      </div>
      <div class="result__prizes">
        ${awards ? `${prizes(awards)}<div data-id="goal"></div>` : '<p class="private">Races with the simulated band do not count towards your goal and badges.</p>'}
      </div>
      <div class="columns">
        <section class="card"><h2>Result</h2><ol class="rows">${standings
          .map((r, i) => `<li class="${r.you ? 'is-you' : ''}"><span>${i + 1}</span><i style="background:${r.color}"></i><span>${r.name}</span><b>${clock(r.time!, true)}</b><small>${r.you ? '' : signed(r.time! - result.time)}</small></li>`)
          .join('')}</ol></section>
        <section class="card"><h2>Your run</h2><dl class="numbers run">
          <div><dt>Average speed</dt><dd><b>${kmh(average)}</b> km/h</dd></div>
          <div><dt>Average pace</dt><dd><b>${pace(average)}</b> /km</dd></div>
          <div><dt>Top speed</dt><dd><b>${kmh(result.topSpeed)}</b> km/h</dd></div>
          <div><dt>Average heart rate</dt><dd><b>${result.averageHeart ?? '–'}</b> bpm</dd></div>
          <div><dt>Top heart rate</dt><dd><b>${result.topHeart ?? '–'}</b> bpm</dd></div>
          <div><dt>Steps</dt><dd><b>${result.steps}</b></dd></div>
          <div><dt>Calories</dt><dd><b>${result.calories}</b> kcal</dd></div>
        </dl></section>
        ${each.length ? `<section class="card"><h2>Your laps</h2><ol class="rows">${each
          .map((time, i) => `<li class="${time === quickest ? 'is-you' : ''}"><span>${i + 1}</span><span>${time === quickest ? 'Fastest' : ''}</span><b>${clock(time, true)}</b></li>`)
          .join('')}</ol></section>` : ''}
        <section class="card"><h2>Your last races</h2><ol class="rows">${past
          .map((r, i) => `<li class="${i ? '' : 'is-you'}"><span>${ordinal(r.rank)}</span><span>${i ? new Date(r.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : 'This race'}</span><b>${clock(r.time, true)}</b></li>`)
          .join('')}</ol></section>
      </div>
    </main>`);
  element.querySelector('.columns')!.append(leaderboard(course, laps, result.simulated, result.date));
  if (awards) part(element, 'goal').replaceWith(goalCard(settings, true));
  part(element, 'again').onclick = again;
  part(element, 'courses').onclick = courses;
  return { element, leave: () => undefined };
}
