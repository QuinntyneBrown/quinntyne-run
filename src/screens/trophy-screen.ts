import { clock } from '../format';
import { award, earned, markSeen, reached, stats } from '../progress/awards';
import { BADGES, type Badge } from '../progress/badges';
import type { Most, Stats } from '../progress/stats';
import { lapsWords } from '../race/laps';
import { daysWords, goalCard, km } from './goal-card';
import { medal } from './medal';
import { html, part, type Screen } from './screen';

const CUP = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h20v12a10 10 0 0 1-20 0z"/><path d="M14 10H7c0 8 3 12 9 12M34 10h7c0 8-3 12-9 12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M21 27h6v7h-6zM15 34h18v6H15z"/></svg>';
const date = (day: string, options: Intl.DateTimeFormatOptions) => new Date(`${day}T12:00`).toLocaleDateString(undefined, options);
const full = (day: string) => date(day, { day: 'numeric', month: 'short', year: 'numeric' });

function trophies(s: Stats): { name: string; value: string | null; note: string }[] {
  const most = (m: Most | null, note: (day: string) => string) => ({ value: m && `${km(m.metres)} km`, note: m ? note(m.day) : '' });
  const streak = (n: number, now: number) => ({ value: n ? daysWords(n) : null, note: now && now === n ? 'And still going' : '' });
  return [
    { name: 'Most in a day', ...most(s.day, full) },
    { name: 'Most in a week', ...most(s.week, (d) => `Week of ${full(d)}`) },
    { name: 'Most in a month', ...most(s.month, (d) => date(d, { month: 'long', year: 'numeric' })) },
    { name: '1st places', value: s.wins ? String(s.wins) : null, note: s.wins ? `Hardest at level ${s.topWin}` : '' },
    { name: 'Longest run streak', ...streak(s.run.longest, s.run.now) },
    { name: 'Longest goal streak', ...streak(s.goal.longest, s.goal.now) },
    { name: 'Most improved', value: s.improved && `${(s.improved.part * 100).toFixed(1)}%`, note: s.improved ? `${s.improved.seconds.toFixed(1)} s faster over ${lapsWords(s.improved.laps)}` : '' },
    { name: 'Fastest 500 m', value: s.fast500 && clock(s.fast500.seconds, true), note: s.fast500 ? full(s.fast500.day) : '' },
  ];
}

/** The trophy case: the records, every badge, and what is closest. */
export function trophyScreen(back: () => void, settings: () => void): Screen {
  const s = stats();
  award(s);
  const won = earned();
  const has = (b: Badge) => b.id in won;
  const part01 = (b: Badge) => Math.min(Math.max(b.value(s) / b.need, 0), 1);
  const progress = (b: Badge) => (b.words ? `${b.words(b.value(s))} of ${b.words(b.need)}` : '');
  const bar = (b: Badge) => (b.words ? `<span class="goal__bar"><i style="width:${part01(b) * 100}%"></i></span><small>${progress(b)}</small>` : '');
  // One of each kind, so that the list is not three steps of the same ladder.
  const kinds = new Set<Badge['value']>();
  const next = BADGES.filter((b) => !has(b) && !reached(b, s) && part01(b) > 0)
    .sort((a, b) => part01(b) - part01(a))
    .filter((b) => !kinds.has(b.value) && kinds.add(b.value))
    .slice(0, 3);
  const groups = [...new Set(BADGES.map((b) => b.group))];
  const count = BADGES.filter(has).length;

  const element = html(`
    <main class="page page--wide trophies">
      <h1>Trophy case</h1>
      <p class="lead">${count ? `${count} of ${BADGES.length} badges earned. Keep going!` : `${BADGES.length} badges to earn. Your first race wins the first one.`}</p>
      <div data-id="goal"></div>
      <section class="case"><h2>Trophies</h2><ul class="shelf">${trophies(s)
        .map((t) => `<li class="${t.value ? 'is-won' : ''}">${CUP}<span>${t.name}</span><b>${t.value ?? 'Not yet'}</b><small>${t.note}</small></li>`)
        .join('')}</ul></section>
      ${next.length ? `<section class="card"><h2>Almost there</h2><ul class="badges">${next.map((b) => `<li>${medal(b, false)}<div><strong>${b.name}</strong><p>${b.how}</p>${bar(b)}</div></li>`).join('')}</ul></section>` : ''}
      ${groups
        .map((group) => {
          const list = BADGES.filter((b) => b.group === group);
          return `<section class="card"><h2>${group} <small>${list.filter(has).length} of ${list.length}</small></h2><ul class="badges">${list
            .map((b) => `<li class="${has(b) ? 'is-won' : ''}">${medal(b, has(b))}<div><strong>${b.name}${won[b.id]?.seen === false ? ' <em>New</em>' : ''}</strong><p>${b.how}</p>${has(b) ? `<small>Earned ${full(won[b.id].day)}</small>` : bar(b)}</div></li>`)
            .join('')}</ul></section>`;
        })
        .join('')}
      <p class="private">Races with the simulated band do not count. A badge, once earned, is yours for good.</p>
      <button class="quiet" data-id="back">Done</button>
    </main>`);
  markSeen();
  part(element, 'goal').replaceWith(goalCard(settings));
  part(element, 'back').onclick = back;
  return { element, leave: () => undefined };
}
