# Prototype Development

A saved workflow at <https://tutti.local/workflows>. It repeats what made Quinntyne Run, for any game idea.

| Step | Ends by minute | Result |
| --- | ---: | --- |
| 1. Set up | 5 | A repository with skills, issue tracker and checks, on GitHub and live at `https://<name>.local` |
| 2. Build the first playable | 30 | The whole game, from title to result. Usable from here on |
| 3. Get the experience right | 44 | The game is played and its five worst moments are fixed |
| 4. Fit every screen and prove it | 55 | It works from 320 px to 3440 px, and a whole round is played at its address |

**Run it:** open the template, choose **Run workflow with wizard** and describe the game. Everything else has a default. The repository is private unless you enter `public`, and `none` keeps the code on this Mac.

**How it keeps to the hour:** every step checks one clock that started with the project, and wraps up when its time is over. Steps also have time limits, and no step starts after minute 52. Work is committed and deployed at the end of each step, so a run that is cut short still leaves a game to play.

**What it changes on this Mac:** a folder in `~/projects` and a [local address](local-hosting.md), which restarts the shared gateway for about a second. To undo, run `npm run remove:local` in the project, then delete the folder and the GitHub repository.

**To change it:** edit the prompts in `prototype/build-workflow.mjs` or the files in `prototype/starter/`, run `node prototype/build-workflow.mjs --publish`, commit and push. Runs take the starter from `main` on GitHub.
