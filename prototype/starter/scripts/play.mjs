// Plays the game as a person would, from the first screen to the result and into a second round, with real input.
// The step that builds the game replaces the part marked below. Keep it under a minute.
import { open, withGame } from './lib/browser.mjs';

await withGame(async (browser, address) => {
  const { page, errors } = await open(browser, address, { width: 1366, height: 768 });
  // Replace from here: press what a player presses, and throw if what should happen does not.
  throw new Error('scripts/play.mjs does not play the game yet');
  // Replace to here.
  if (errors.length) throw new Error(`errors while playing:\n${errors.join('\n')}`);
  console.log('Played from start to finish without an error.');
});
