import atoll from '../world/assets/atoll.webp';
import finish from '../world/assets/finish.webp';
import lineTall from '../world/assets/line-tall.webp';
import lineWide from '../world/assets/line-wide.webp';
import shore from '../world/assets/shore.webp';

const WIDE = { line: lineWide, finish, shore, atoll };

/** The place, held still behind a screen. It is decoration: a sea colour shows until the picture is there. */
export const backdrop = (shot: keyof typeof WIDE): string => `
  <div class="backdrop" aria-hidden="true">
    <picture>
      ${shot === 'line' ? `<source media="(min-width: 901px) and (min-aspect-ratio: 4/5) and (max-aspect-ratio: 2/1)" srcset="${lineTall}">` : ''}
      <img src="${WIDE[shot]}" alt="">
    </picture>
  </div>`;
