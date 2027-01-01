/**
 * Lets the checks open any screen directly. Give every screen and overlay that a player can see a name here, with a
 * function that shows it in its fullest state: the longest names, the largest numbers, every button.
 */
export function expose(screens: Record<string, () => void | Promise<void>>): void {
  (window as unknown as { prototype: unknown }).prototype = {
    screens: Object.keys(screens),
    show: (name: string) => screens[name](),
  };
}
