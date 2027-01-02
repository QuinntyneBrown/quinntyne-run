# quinntyne-run

## Issue tracking

- Issues live in `docs/issues/` as numbered Markdown files. Don't use GitHub Issues.
- Create each one from `docs/issues/TEMPLATE.md`, following the conventions in `docs/issues/README.md`.
- Browse them with `npm run issues` at <http://127.0.0.1:4321>.

## The racing app: what matters

- **Speed comes from the band, and nowhere else.** Telo Run derives speed from the band, and this app uses the same band. The one exception is a Garmin watch that the racer connects in place of the band: then speed comes from the watch.
- **The treadmill does not matter.** It is only what the human is doing. Don't design for it, mention it, or ask for a speed set by hand.
- **Care about the band and getting the race experience right.**

## Running and building

- `npm install`, then `npm start` serves the app at <http://localhost:5173>.
- `npm run deploy:local` installs the last commit at <https://run.local>. After that, every commit on `main` deploys itself in the background. See [local hosting](docs/local-hosting.md).
- `npm run build` checks the types and writes the static site to `dist/`. There are no automated tests.

## Structure

Frontend only: TypeScript, Vite and Three.js, with no backend. The flow is band → course → race → result.

| Path | Role |
| --- | --- |
| `src/main.ts` | The flow between screens, and which band is in use |
| `src/band/` | `Band`, which derives speed from steps (`step-tracker.ts`), the real FitPro band over Web Bluetooth, and the simulated one. Ported from Telo Run. `garmin-watch.ts` is a Garmin Forerunner 165 in place of the band |
| `src/course/` | Route geometry and the list of courses |
| `src/race/` | The race itself: countdown, movement, ranking, finish, rivals and difficulty. Knows nothing of screens, 3D or the band |
| `src/world/` | The 3D view, its three cameras and the map. Reads the race and never changes it. Loaded on its own when a race opens, and the race goes on without it. `assets/` is made by `npm run world` |
| `src/screens/` | One file per screen |
| `src/styles/`, `src/fonts/` | `base.css` holds the colours, type and shared parts, then one file per screen. The app carries its own fonts |
| `src/sound/` | What plays during a race: a YouTube song, with or without its picture, ported from Ride One. `choice.ts` lists the songs |
| `src/progress/` | What is kept in the browser: results, daily distance and goal, weight and height. `stats.ts` makes streaks and records from them, and `badges.ts` lists the badges |
| `prototype/` | What the Tutti workflow Prototype Development starts a new game from. `create.mjs` makes the repository, `starter/` is what goes in it, `build-workflow.mjs` holds the prompts |
| `tools/blender/` | Builds the island, the crowd, the runner and the sky in Blender. Change these scripts, not the files they make |
| `tools/backdrops/` | A page that takes the still pictures behind the other screens. Run `npm start` and open <http://localhost:5173/tools/backdrops/index.html> after a change to the world |
| `scripts/`, `.githooks/` | The install at https://run.local and its automatic redeploy |
