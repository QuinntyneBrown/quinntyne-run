/** One full screen of the app. `leave` stops everything that it started. */
export interface Screen {
  element: HTMLElement;
  leave(): void;
}

export function html(markup: string): HTMLElement {
  const holder = document.createElement('template');
  holder.innerHTML = markup.trim();
  return holder.content.firstElementChild as HTMLElement;
}

/** Finds a part of a screen by its data-id. */
export const part = <T extends HTMLElement>(root: HTMLElement, id: string): T =>
  root.querySelector<T>(`[data-id="${id}"]`)!;
