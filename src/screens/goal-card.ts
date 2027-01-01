import { today } from '../progress/body';
import { stats } from '../progress/awards';
import { keptDays, keptGoal, met } from '../progress/days';
import { html } from './screen';

export const km = (metres: number): string => (Math.floor(metres / 100) / 10).toFixed(1);
export const daysWords = (n: number): string => `${n} day${n === 1 ? '' : 's'}`;

/** Today against the daily goal, and the streaks that are alive. `set` opens the settings. */
export function goalCard(set: () => void, card = false): HTMLElement {
  const goal = keptGoal();
  const day = keptDays()[today()];
  const metres = day?.metres ?? 0;
  const s = stats();
  const ranToday = metres >= 1000;
  const streak = s.run.now ? `${daysWords(s.run.now)} run streak.${ranToday ? '' : ' Run 1 km today to keep it.'}` : 'Run 1 km today to start a streak.';
  const left = goal ? goal * 1000 - metres : 0;
  const element = html(`
    <section class="goal${card ? ' card' : ''}">
      <div class="goal__head"><h2>Today</h2><b>${km(metres)}${goal ? ` of ${goal}` : ''} km</b></div>
      ${goal ? `<span class="lane ${met(day) ? 'is-met' : ''}" role="progressbar" aria-label="Daily goal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(Math.floor((metres / goal) / 10), 100)}"><i style="width:${Math.min(metres / goal / 10, 100)}%"></i></span>` : ''}
      <p>${goal ? (left > 0 ? `${(Math.ceil(left / 100) / 10).toFixed(1)} km to go. ` : 'Goal met. Well done! ') : ''}${streak}</p>
      ${goal ? '' : '<button class="quiet">Set a daily goal</button>'}
    </section>`);
  const button = element.querySelector('button');
  if (button) button.onclick = set;
  return element;
}
