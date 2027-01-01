import { clock } from '../format';
import { award, earned, markSeen, reached, stats } from '../progress/awards';
import { BADGES, type Badge } from '../progress/badges';
import type { Most, Stats } from '../progress/stats';
import { lapsWords } from '../race/laps';
import { daysWords, goalCard, km } from './goal-card';
import { medal } from './medal';
import { html, part, type Screen } from './screen';

const CUP = `
  <svg class="cup" viewBox="0 0 120 120" aria-hidden="true">
    <path class="cup__handle" d="M34 22H14c0 24 9 36 27 38M86 22h20c0 24-9 36-27 38"/>
    <path class="cup__bowl" d="M30 10h60v28c0 24-13 36-30 36S30 62 30 38z"/>
    <path class="cup__shade" d="M66 10h24v28c0 24-13 36-30 36c10-10 6-40 6-64z"/>
    <path class="cup__shine" d="M38 18h7v20c0 10 2 17 5 23c-8-6-12-14-12-25z"/>
    <path class="cup__bowl" d="M54 72h12l3 20H51z"/>
    <path class="cup__shade" d="M62 72h4l3 20h-6z"/>
    <path class="cup__base" d="M38 90h44v9H38zM30 99h60v15H30z"/>
    <path class="cup__lip" d="M26 7h68v7H26z"/>
  </svg>`;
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
  const bar = (b: Badge) => (b.words ? `<span class="lane"><i style="width:${part01(b) * 100}%"></i></span><small>${progress(b)}</small>` : '');
  // One of each kind, so that the list is not three steps of the same ladder.
  const kinds = new Set<Badge['value']>();
  const next = BADGES.filter((b) => !has(b) && !reached(b, s) && part01(b) > 0)
    .sort((a, b) => part01(b) - part01(a))
    .filter((b) => !kinds.has(b.value) && kinds.add(b.value))
    .slice(0, 3);
  const groups = [...new Set(BADGES.map((b) => b.group))];
  const count = BADGES.filter(has).length;

  const element = html(`
    <main class="trophies">
      <header class="trophies__top">
        <h1>Trophy case</h1>
        <p class="lead">${count ? `${count} of ${BADGES.length} badges earned. Keep going!` : `${BADGES.length} badges to earn. Your first race wins the first one.`}</p>
        <div data-id="goal"></div>
      </header>
      <section class="case"><h2>Trophies</h2><ul>${trophies(s)
        .map((t) => `<li class="${t.value ? 'is-won' : ''}">${CUP}<div class="case__plate"><b>${t.value ?? 'Not yet'}</b><span>${t.name}</span><small>${t.note}</small></div></li>`)
        .join('')}</ul></section>
      <div class="trophies__badges">
        ${next.length ? `<section class="next"><h2>Almost there</h2><ul class="badges">${next.map((b) => `<li>${medal(b, false)}<div><strong>${b.name}</strong><p>${b.how}</p>${bar(b)}</div></li>`).join('')}</ul></section>` : ''}
        ${groups
          .map((group) => {
            const list = BADGES.filter((b) => b.group === group);
            return `<section><h2>${group} <small>${list.filter(has).length} of ${list.length}</small></h2><ul class="badges">${list
              .map((b) => `<li class="${has(b) ? 'is-won' : ''}">${medal(b, has(b))}<div><strong>${b.name}${won[b.id]?.seen === false ? ' <em>New</em>' : ''}</strong><p>${b.how}</p>${has(b) ? `<small>Earned ${full(won[b.id].day)}</small>` : bar(b)}</div></li>`)
              .join('')}</ul></section>`;
          })
          .join('')}
        <div class="ending"><p class="private">Races with the simulated band do not count. A badge, once earned, is yours for good.</p><button class="quiet" data-id="back">Done</button></div>
      </div>
    </main>`);
  markSeen();
  part(element, 'goal').replaceWith(goalCard(settings));
  part(element, 'back').onclick = back;
  return { element, leave: () => undefined };
}
