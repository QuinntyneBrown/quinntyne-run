# Race to music

## Overview

The racer picks what plays while they run: a YouTube video with its picture, the same song without the picture, or no music. Two songs are offered. The music starts on GO, repeats, and stops when the race screen closes.

Music is an extra. A song that cannot load or play is mentioned, and the race goes on. With no music chosen, nothing is fetched from YouTube.

## Description

- [`choice.ts`](../../../../src/sound/choice.ts) defines `Sound` (`youtube-video`, `youtube-audio`, `none`), the `SOUNDS` and the `SONGS`: Soca 2027 Mix (`uxzgYztkaB4`) and Soca 2026 Mix (`xfgZRgPkoME`). `keptChoice` returns the first of each when nothing valid is kept. `keepChoice` stores it under `quinntyne-run.sound`.
- [`soundDialog`](../../../../src/screens/sound-dialog.ts) is a modal dialog of radio buttons. A change is kept and applied at once. No music hides the songs. It closes by “Done”, Esc or a press beside it, and the race goes on behind it.
- [`RaceMusic`](../../../../src/sound/race-music.ts) owns the player of one race. `choose` shows or hides the picture without a new player for the same song, and `start` is called at GO. A song that has not begun in 10 s counts as failed.
- [`YouTubePlayer`](../../../../src/sound/youtube-player.ts) loads `https://www.youtube.com/iframe_api` once and embeds from `www.youtube-nocookie.com`. It takes the frame out of the tab order, restarts the song when it ends, and reports `playing` or `failed`.
- [`raceScreen`](../../../../src/screens/race-screen.ts) shows the problem in the dialog, and as news if the race is on. CSS hides the picture before GO.

### Mocks

- Sound dialog: [default](../../../mocks/dialogs/sound/default.html), [problem](../../../mocks/dialogs/sound/problem.html).
- Picture in the race: [default](../../../mocks/pages/race/default.html). The mocks use a labelled panel in place of the video.

### Differences from the built app

- The mock dialog draws each choice as a full-width row, with the chosen row filled dark, and a red “Done”. `.sound` in `styles.css` styles them otherwise.
- The mock uses the Sofia Sans typefaces.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-028`](../../../specs/L2.md#l2-028-choose-the-music) | `L1-007` | The Sound dialog, on the race screen, picks what plays and which song. |
| [`L2-029`](../../../specs/L2.md#l2-029-play-from-go) | `L1-007` | The music belongs to the race: it starts on GO and ends with it. |
| [`L2-030`](../../../specs/L2.md#l2-030-the-race-goes-on-without-music) | `L1-007` | Music that fails is mentioned and never stops a race. |

## Diagrams

### System context

YouTube supplies the player and the songs.

![C4 system context for race to music](diagrams/c4-context.png)

### Containers

The choice is kept in local storage.

![C4 container view for race to music](diagrams/c4-container.png)

### Components

The dialog sets the choice; `RaceMusic` acts on it.

![C4 component view for race to music](diagrams/c4-component.png)

### Class structure

`RaceMusic` holds at most one `YouTubePlayer`.

![Class diagram for race to music](diagrams/class-structure.png)

### Behaviour — play from go

The player is made with the screen and starts at GO.

![Sequence diagram of play from go for race to music](diagrams/sequence-play-from-go.png)

### Behaviour — change the choice

A choice counts at once, also during a race.

![Sequence diagram of change the choice for race to music](diagrams/sequence-change-the-choice.png)
