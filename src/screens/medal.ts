import type { Badge } from '../progress/badges';

/** A badge as a medal, in its own colour once it is earned. */
export const medal = (badge: Badge, won: boolean): string =>
  `<span class="medal ${won ? `is-${badge.tier}` : ''}" aria-hidden="true"><b style="--size:${badge.mark.length}">${badge.mark}</b></span>`;
