// Writes the Tutti workflow "Prototype Development" to docs/workflows/. The prompts are kept here so that they can be read.
//   node prototype/build-workflow.mjs             write the file
//   npm run workflow:publish                     also save it as a template at https://tutti.local
import { writeFileSync } from 'node:fs';

const TITLE = 'Prototype Development';
const FILE = new URL('../docs/workflows/prototype-development.workflow.json', import.meta.url);

const QUESTIONS = [
  ['idea', undefined, 'What is the game?', 'Say what the player does, how a round goes and how it ends. Everything you write is followed exactly.',
    'The more you say about the round, the closer the result. Leave out what you do not mind.',
    'A kayak race down a river. Lean left and right to dodge rocks, ride the fast water, beat three rivals to the bridge.'],
  ['experience', 'AUTO', 'What must feel exactly right?', 'Keep AUTO to let the workflow decide, or name the moments that matter most.',
    'The third step spends all its time on this.', 'The last ten seconds of the race, and the feeling of catching the fast water.'],
  ['name', 'AUTO', 'What is it called?', 'Keep AUTO for a name made from the idea. It becomes the folder, the GitHub repository and the address.',
    'Use letters, digits and spaces. River Rush opens at https://river-rush.local.', 'River Rush'],
  ['visibility', 'private', 'Who can see the GitHub repository?', 'private or public. Enter none to keep the code on this Mac only.',
    'It is created in the GitHub account that is signed in on this Mac.', 'public'],
];

const SETUP = `Set up a new game prototype on this Mac. A script does the work. Your part is the name and making sure that it finished. This step has 10 minutes and should take 3. Build nothing of the game.

1. Choose the name. The owner gave: {{name}}
   For AUTO, make a short, memorable name of one to three words from the idea. The title has only letters, digits and spaces. The name is the title in lowercase words joined by hyphens.
2. Write the two parts of the idea, word for word, to idea.md in your working directory, with these headings. Use your file tool, never a shell command, because the text may hold quotes.
   ## The game
   {{idea}}

   ## What must feel exactly right
   {{experience}}
3. Run, with the visibility {{visibility}}:
   git clone -q --depth 1 https://github.com/QuinntyneBrown/quinntyne-run.git kit
   node kit/prototype/create.mjs --name <name> --title "<title>" --idea idea.md --visibility <visibility>
   It makes ~/projects/<name> with the skills, the issue tracker and the checks, commits it, creates the GitHub repository, pushes, and installs it at https://<name>.local. If it stops, read the reason. When a name is taken and the owner gave AUTO, choose another name. When the owner gave the name, add a word to it and say so. After any other problem, fix the cause and run the same command again: it goes on where it stopped. Never delete or change a folder, repository or site that this step did not make.
4. Check that https://<name>.local/version.txt is the last commit of ~/projects/<name>, and that GitHub has that commit unless the visibility is none.

End your answer with exactly these lines, because the next steps read them:
PROJECT: <full path of the project folder>
ADDRESS: https://<name>.local
GITHUB: <address of the repository, or none>`;

const step = (end, text) => `You are building a game prototype that the owner will play today, in one hour in total. The project folder is on the PROJECT line in the summary of the step "Set up". Work there, on main, not in your working directory. Nobody else is working in it.

THE CLOCK: run "npm run clock -- ${end}" first and about every five minutes. It says how long you have. When it says WRAP UP, stop adding, get what you have working, and go to the handoff. Something good and working on time beats something better that is late. Spend the time on the game, not on documents. Work alone: start no other agents.

Read AGENTS.md, docs/idea.md and .claude/skills/building-game-prototypes/SKILL.md, and follow them. The game experience matters most.

${text}

HANDOFF, always, and before the time is up:
- The issue, its line in the index, the specs and AGENTS.md are true. Leave nothing ticked that you did not do.
- Run npm run check and npm run play. Say so if something still fails.
- Commit as "NNN: <title>". If there is a GitHub remote, push to main and compare git ls-remote origin refs/heads/main with your commit. Never force a push.
- Run npm run deploy:local and check that the ADDRESS shows your commit in /version.txt.
- Stop every server and browser that you started.
- Repeat the PROJECT, ADDRESS and GITHUB lines, then say in a few plain sentences what the player can do now and what is still weak.`;

const BUILD = step(30, `YOUR STEP: the first playable version. This is issue 001.

Create the issue, with the promise, the round and the input as the skill asks, in a few lines. Add the requirements to docs/specs/L2.md, one line each. Then build the whole journey, from the title to the result and playing again, and everything that the idea asks for. Get a complete round working in the first ten minutes, commit it, and then make it good: the world, the camera, the rivals or obstacles, sound, and a result worth beating. Lay out the screens for phones and large displays from the start. Name every screen in expose(), and write scripts/play.mjs so that it really plays a round.

The idea is the owner's. Do exactly what it says and leave out what it does not need.`);

const FEEL = step(44, `YOUR STEP: get the game experience right. This is issue 002.

The game works. Now make it a pleasure. Play it first, in real Chrome with real input, from the title to the result, twice: once well and once badly. Take pictures every few seconds and look at them. Read what docs/idea.md says must feel exactly right. Check every line of the idea against the game.

Then list the five things that most hurt the experience, in order, in the issue. Look for: not knowing what to do, input that lags or feels weak, dead time, rivals or difficulty that are unfair or too easy, a camera that hides what matters, events without sound or movement, a flat ending, jumps and stutters, unclear words. Fix them from the top. Play again after each one and keep only what made it better. Repair anything of the idea that is missing or wrong before you polish.

Your time is for this, so use it. If the five are fixed and the clock shows more than six minutes left, commit, play again and take the next worst thing.`);

const SCREENS = step(55, `YOUR STEP: every screen size, and the final proof. This is issue 003.

Run npm run check, then look at the pictures in .shots/ for the small phone upright and sideways, the tablet, the laptop and the ultrawide display. Judge each one as a player: can I see my character and what comes next, read everything, and reach every control? Is the space used well, or is it a small game on a large screen? Fix the layout and the camera until the check is clean and the pictures are good. Play a round by touch at 390x844 and at 844x390, and one by keyboard at 1920x1080. Turn the screen in the middle of a round and make sure that it goes on.

Last, play one whole round at the ADDRESS itself after deploying (URL=<ADDRESS> npm run play), because that is what the owner opens. Copy three pictures of the finished game, a phone, a laptop and a large display in the middle of a round, to the folder in $TUTTI_ARTIFACTS_DIR, with names that say what they are.

Start your answer with the address to open. Then say how to play in two sentences, what was checked, what is weak, and how many minutes the whole run took according to the clock.`);

const card = (id, title, prompt, modelTier, minutes) => ({
  id, x: 40 + (id - 1) * 340, y: 160, title, prompt, after: id > 1 ? [id - 1] : [], modelTier, timeLimitSeconds: minutes * 60,
});

// Set up is named by every later step, and a step is told only the results of the steps it runs after.
const after = (c, ids) => ({ ...c, after: ids });
const definition = {
  title: TITLE,
  localOnly: true, // it installs on this Mac
  modelTier: 'deep-work',
  parameters: QUESTIONS.map(([name, defaultValue, question, hint, tooltip, example], i) => ({
    name, ...(defaultValue && { defaultValue }), wizard: { order: i + 1, question, hint, tooltip, example },
  })),
  // No step starts after minute 52. The clock in each step keeps the ones that are running inside the hour.
  unattended: { limits: { elapsedHours: 0.87 } },
  cards: [
    card(1, 'Set up', SETUP, 'balanced', 10),
    card(2, 'Build the first playable', BUILD, 'deep-work', 28),
    after(card(3, 'Get the experience right', FEEL, 'deep-work', 16), [1, 2]),
    after(card(4, 'Fit every screen and prove it', SCREENS, 'deep-work', 13), [1, 2, 3]),
  ],
};
writeFileSync(FILE, `${JSON.stringify({ format: 'tutti.workflow', version: 1, definition }, null, 2)}\n`);
console.log('wrote docs/workflows/prototype-development.workflow.json');

if (process.argv.includes('--publish')) {
  const api = 'https://tutti.local/api';
  const session = await fetch(`${api}/session`);
  const cookies = session.headers.getSetCookie().map((c) => c.split(';')[0]);
  const headers = {
    Cookie: cookies.join('; '),
    'Content-Type': 'application/json',
    'X-CSRF-Token': cookies.find((c) => c.startsWith('__Host-Tutti-CSRF='))?.split('=').slice(1).join('=') ?? '',
  };
  const call = async (path, body) => {
    const answer = await fetch(api + path, { headers, ...(body && { method: 'POST', body: JSON.stringify(body) }) });
    if (!answer.ok) throw new Error(`${path}: ${answer.status} ${(await answer.text()).slice(0, 500)}`);
    return answer.json();
  };
  const saved = (await call('/workflows/templates')).find((t) => t.title === TITLE);
  const id = saved?.id ?? crypto.randomUUID();
  await call('/workflows/templates', { id, revision: saved?.revision ?? 0, definition });
  console.log(`saved at https://tutti.local/workflows/new?template=${id}`);
}
