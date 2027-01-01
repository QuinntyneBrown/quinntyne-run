# __TITLE__

A playable game prototype. The idea is in [docs/idea.md](docs/idea.md). It is live on the owner's Mac at <https://__HOST__>.

## What matters

1. **The game experience.** Every change makes the round better to play. Use the `building-game-prototypes` skill for all work on the game.
2. **It works on every screen,** from a small phone to a large display.
3. **It always runs.** `main` is playable after every commit.

It is a prototype: no backend, no accounts, no unit tests, no design documents. Simple shapes are fine.

## Working

- Every change has an issue in `docs/issues/`, made from `docs/issues/TEMPLATE.md` and finished through [the definition of done](docs/definition-of-done.md). Don't use GitHub Issues.
- One commit for each issue, `NNN: <title>`, pushed straight to `main`.
- `npm install`, then `npm start` serves the game while you work.
- Before each commit: `npm run check` (every screen at ten sizes) and `npm run play` (a whole round).
- A commit on `main` deploys itself to <https://__HOST__> in the background. `npm run deploy:local` does it at once. See [local hosting](docs/local-hosting.md).

## Structure

| Path | Role |
| --- | --- |
| `src/main.ts` | The flow between screens |
| `src/prototype.ts` | Lets the checks open any screen |
| `scripts/` | The checks, and the install at https://__HOST__ |
| `docs/specs/` | What the game must do |

Keep this table true as the code grows.
