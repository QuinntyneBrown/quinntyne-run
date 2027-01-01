import { html } from './screen';

const ENTER = '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>';
const EXIT = '<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/>';

/** Enters and leaves full screen, as in Ride One. One button serves every screen. Null where the browser has no full screen. */
export function fullscreenButton(): HTMLElement | null {
  if (!document.fullscreenEnabled) return null;
  const button = html(
    '<button class="tool fullscreen" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button>',
  );
  // Follows the browser, which can also leave full screen by itself, as with Esc.
  const show = () => {
    const active = document.fullscreenElement !== null;
    const name = active ? 'Exit full screen' : 'Full screen';
    button.setAttribute('aria-label', name);
    button.title = name;
    button.firstElementChild!.innerHTML = active ? EXIT : ENTER;
  };
  document.addEventListener('fullscreenchange', show);
  button.onclick = () => {
    const change = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    change.catch(() => undefined); // refused: nothing changed, and the button still says so
  };
  show();
  return button;
}
