---
name: building-game-prototypes
description: Build or improve a playable browser game prototype in this repository, quickly, with the game experience right and responsive on every screen. Use for any work on the game itself, such as the first playable version, game feel, controls, camera, rivals, sound, screens, layout on phones or large displays, and for "make it fun", "make it feel right" or "make it responsive".
---

# Building game prototypes

The result is something a person opens and enjoys at once. Simple shapes are fine. A dull, confusing or broken round is not.

## Decide before coding

Read `docs/idea.md`. Do exactly what it says; where it is silent, choose what makes the best round and note the choice in the issue. Write down in the issue:

1. **The promise:** one sentence on what the player should feel.
2. **The round:** what the player does every second, what goes wrong, what gets better, how it ends. Aim for 1 to 3 minutes unless the idea says otherwise.
3. **The input:** what the player really uses. If the idea needs hardware or a service that is not here, simulate the signal it sends behind one small interface, and say so on screen. Never fake the result that the game should work out from that signal.

## Structure

TypeScript and Vite, in the browser only. Keep these apart:

- `src/game/`: the rules and state. It advances by a time step and knows nothing of the page, the drawing or the input device.
- `src/input/`: keyboard, pointer, touch or a simulated device, turned into the player's intent.
- `src/view/`: drawing, cameras, effects and sound. It reads the game and never changes it. Use Three.js (`npm install three`, `npm install -D @types/three`) for 3D and canvas for 2D.
- `src/screens/`: one file for each screen. `src/main.ts` is only the flow between them.

Move by elapsed time, never by frame. Cap a long frame at 0.1 s. Pause when the tab is hidden.

## The whole journey, every time

Title → choices, if any → ready → countdown → play → finish → result → play again.

- The player is in a round within two presses and learns the controls by seeing them, in one line.
- A countdown, with sound, before anything that needs timing.
- The result says how it went, compares it with their best (kept in the browser) and gives one reason to go again. **Play again** is the main button.
- Leaving a round is always possible, and never by accident.

## What makes it feel right

- **Response:** input shows on screen in the next frame. Ease speed, camera and numbers; never let them jump.
- **The goal is always visible:** where I am, how far to go, how I am doing against others or my best.
- **Something changes every few seconds:** a pass, a near miss, a new stretch, a harder wave.
- **Rivals are beatable and believable:** different characters, close enough to fight with. Keep the race close through their skill and their mistakes. Any help or hindrance tied to the player's position stays within 10% of their speed and ends before the last stretch, so that effort always counts.
- **Every event is felt:** sound, movement and one clear sign. Sounds are made with Web Audio and start after the first press. There is a mute button.
- **The camera serves the play:** the player is never hidden, and what comes next is in view.
- **The world reads as a place:** ground, horizon, light and things passing by give speed and depth.
- **Words are short and plain.** Tell the player what matters now.
- **Smooth:** 60 frames a second on a laptop. Share geometry, use instances, cap the pixel ratio at 2.

Play it. Then ask of every ten seconds: what am I doing, what do I want, why do I care? Fix the weakest answer first.

## Every screen size

- From 320 px phones to 3440 px displays, upright and sideways. Same game, laid out for the space.
- Size with `clamp()`, grid and container or media queries on **height as well as width**. A phone on its side has about 320 px of height.
- Keep the middle of the picture free for the game. Panels go to the edges, respect `env(safe-area-inset-*)`, and shrink or fold before they overlap.
- On large displays, text and panels grow too. They must read from a few steps away.
- Everything works by touch as well as by keyboard. Controls are at least 44 px. Text is at least 12 px.
- Widen the camera's view on tall screens, so that the player and what comes next stay in the picture.
- On resize or rotation the round goes on.

## Prove it

- Name every screen and overlay in `expose()` from `src/prototype.ts`, each in its fullest state: longest names, largest numbers, every button.
- `npm run check` opens all of them at ten sizes, reports what cannot be seen or pressed, and saves pictures in `.shots/`. **Look at the pictures.** The check cannot see that something is ugly, empty or confusing.
- `npm run play` plays a whole round with real input. Keep it true to the game and under a minute. If a round is longer, let the page take a `?speed=` value that runs the game's own clock faster.
- Fix a problem in the game, not in the check.
