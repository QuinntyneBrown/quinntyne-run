# Keep data in the browser

## Overview

Quinntyne Run has no backend and no accounts. Everything it knows about the racer is kept by the browser, and the app keeps working when the browser cannot keep anything.

**Local storage** is the browser's store of text values for one web address. It is **blocked** when reading or writing it fails, and **spoiled** when what it holds cannot be understood.

## Description

Each kind of data has its own key and its own read and write functions, which catch storage errors.

| Data | Functions | Key | When it cannot be kept |
| --- | --- | --- | --- |
| Results | `results`, `realResults`, `save` | `quinntyne-run.results` | The result still shows |
| Day distances and goal | `keptDays`, `addMetres`, `keptGoal`, `keepGoal` | `quinntyne-run.days`, `quinntyne-run.goal` | The settings say so for the goal |
| Badges | `earned`, `award`, `markSeen` | `quinntyne-run.badges` | Worked out again next time |
| Weight, height, goal weight | `keptBody`, `keepBody` | `quinntyne-run.body` | The settings say so |
| Difficulty | `keptLevel`, `keepLevel` | `quinntyne-run.level` | The settings say so |
| Laps | `keptLaps`, `keepLaps` | `quinntyne-run.laps` | 1 lap next time |
| Sound | `keptChoice`, `keepChoice` | `quinntyne-run.sound` | The choice lasts for the race |

- The functions are in [`progress/`](../../../../src/progress/history.ts), [`difficulty.ts`](../../../../src/race/difficulty.ts), [`laps.ts`](../../../../src/race/laps.ts) and [`choice.ts`](../../../../src/sound/choice.ts).
- A read that fails returns a default. `keepBody`, `keepGoal` and `keepLevel` return false so that `settingsScreen` can show “This browser could not keep it.”
- The only requests to other sites come from `YouTubePlayer`, which loads `https://www.youtube.com/iframe_api` and frames the player from `www.youtube-nocookie.com`. The installed site's security policy enforces this ([Serve the site securely](../../hosting/serve-site-securely/README.md)).
- `settingsScreen` states “Your weight and height stay in this browser.”

### Mocks

- [Settings](../../../mocks/pages/settings/default.html) and [settings not kept](../../../mocks/pages/settings/not-kept.html).

### Differences from the built app

- The design behind the mocks loads Sofia Sans from Google Fonts. L2-041 forbids that, so the app would have to carry the font files itself, as the mocks do (SIL Open Font License). The app uses the system font today.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-040`](../../../specs/L2.md#l2-040-storage-can-fail) | `L1-011` | The app works without browser storage. |
| [`L2-041`](../../../specs/L2.md#l2-041-data-stays-in-the-browser) | `L1-012` | There is no backend and there are no accounts, so there is nobody to sign in and no session to protect. |

## Diagrams

### System context

YouTube is the only outside system, and it receives nothing that the app keeps.

![System context for Keep data in the browser](diagrams/c4-context.png)

### Containers

Data moves only between the web app and local storage.

![Containers for Keep data in the browser](diagrams/c4-container.png)

### Components

Screens never touch storage for another kind of data than through these modules.

![Components for Keep data in the browser](diagrams/c4-component.png)

### Class structure

Each module owns one or two keys.

![Class structure for Keep data in the browser](diagrams/class-structure.png)

### Behaviour — read

A failed read gives a default, so every screen still works.

![Behaviour — read for Keep data in the browser](diagrams/sequence-read.png)

### Behaviour — write

The settings report a failed write. The same shape serves the level and the goal.

![Behaviour — write for Keep data in the browser](diagrams/sequence-write.png)
