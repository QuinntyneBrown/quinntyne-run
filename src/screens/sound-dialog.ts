import { keepChoice, SONGS, SOUNDS, type Choice, type Sound } from '../sound/choice';
import { html, part } from './screen';

/** Picks what plays during the race. The race goes on behind it, and each choice counts at once. */
export function soundDialog(choice: Choice, changed: (choice: Choice) => void): { element: HTMLDialogElement; problem: (words: string | null) => void } {
  const option = (name: string, value: string, title: string, hint: string, checked: boolean) => `
    <label class="sound__option"><input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''}>
      <span>${title}<small>${hint}</small></span></label>`;
  const element = html(`
    <dialog class="sound" aria-labelledby="sound-title">
      <h2 id="sound-title">Sound</h2>
      <p>Starts on GO and repeats.</p>
      <fieldset><legend>Play</legend>${SOUNDS.map((s) => option('sound', s.sound, s.name, s.hint, s.sound === choice.sound)).join('')}</fieldset>
      <fieldset data-id="songs"><legend>YouTube song</legend>${SONGS.map((s) => option('song', s.id, s.title, s.by, s.id === choice.song)).join('')}</fieldset>
      <p class="sound__problem" data-id="problem" role="status"></p>
      <button class="main" data-id="done">Done</button>
    </dialog>`) as HTMLDialogElement;
  const picked = (name: string) => element.querySelector<HTMLInputElement>(`[name="${name}"]:checked`)!.value;
  const showSongs = (sound: string) => (part(element, 'songs').hidden = !sound.startsWith('youtube'));
  showSongs(choice.sound);

  element.onchange = () => {
    const next: Choice = { sound: picked('sound') as Sound, song: picked('song') };
    showSongs(next.sound);
    keepChoice(next);
    changed(next);
  };
  part(element, 'done').onclick = () => element.close();
  // A press on the race behind it closes it too.
  element.onclick = (event) => {
    if (event.target === element) element.close();
  };
  return {
    element,
    problem: (words) => (part(element, 'problem').textContent = words ? `${words}. The race goes on without it.` : ''),
  };
}
