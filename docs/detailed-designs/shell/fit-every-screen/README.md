# Fit every screen

## Overview

Quinntyne Run runs on phones, tablets, computers and large displays, upright or sideways. This feature gives the race three layouts, grows every size with the screen, and offers full screen.

The **root text size** is the font size of the `html` element. Nearly every length in the app is in `rem`, a multiple of it, so one rule scales text, panels and maps together. **Full screen** is the browser mode that hides the browser's own bars.

## Description

- [`base.css`](../../../../src/styles/base.css) sets the root text size with `clamp(100%, min(1.17vw, 1.95vh), 600%)`, and `clamp(100%, min(2.08vw, 1.56vh), 600%)` for an upright screen. It stays at 100% on smaller screens and stops at 600%.
- Each screen has its own stylesheet beside it, with its layouts as media queries. The band, result, settings and trophy pages put their columns under each other up to 900 px wide and on upright screens. Upright phones (up to 760 px wide) move place, time and map to the top and the racer's numbers to the bottom, and drop the running order. Short landscape screens (up to 560 px high) keep the panels at the edges and drop the running order. Everything larger shows the running order, and upright tablets stretch the numbers across.
- Rules at 1100 px, 430 px, 359 px and 319 px shorten button labels and spacing so that the corner buttons fit.
- `.main`, `.quiet`, `.leave`, `.tool` and the camera and simulator buttons give targets of at least 44 CSS pixels.
- [`fullscreen-button.ts`](../../../../src/screens/fullscreen-button.ts) exports `fullscreenButton`. It returns null when `document.fullscreenEnabled` is false. It follows the `fullscreenchange` event, so Esc also updates the label.
- [`main.ts`](../../../../src/main.ts) makes one button and moves it to each screen. Full screen covers the whole document, so a change of screen keeps it.
- `World` and `CourseMap`, which the race shows, redraw their canvases when their size changes.

L2-034 records known limits at 653 × 280 and, with the longest values, at 568 × 320.

### Mocks

- Race layouts: [default](../../../mocks/pages/race/default.html), [three laps](../../../mocks/pages/race/three-laps.html), [start line](../../../mocks/pages/race/line.html).
- Pages: [band](../../../mocks/pages/connect-band/default.html), [course](../../../mocks/pages/choose-course/default.html), [result](../../../mocks/pages/race-over/default.html), [settings](../../../mocks/pages/settings/default.html), [trophy case](../../../mocks/pages/trophy-case/default.html).

### Differences from the built app

- On tablets and narrow phones the race panels are a little smaller than in the mocks, so that the longest times and lap counts do not lie over each other.
- Between 761 and 1279 px wide the gaps to the runners beside you stand above your numbers, where the mocks let them run into the map.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-034`](../../../specs/L2.md#l2-034-a-layout-for-every-screen) | `L1-009` | The race has three layouts: upright phone, short and wide, and everything larger. Upright tablets adjust the last one. |
| [`L2-035`](../../../specs/L2.md#l2-035-grow-with-the-screen) | `L1-009` | All sizes follow the root text size, which follows the screen. |
| [`L2-036`](../../../specs/L2.md#l2-036-full-screen) | `L1-009` | One button serves every screen. |

## Diagrams

### System context

The browser supplies the screen size and the full screen mode.

![System context for Fit every screen](diagrams/c4-context.png)

### Containers

The whole feature lives in the web app. Nothing is stored.

![Containers for Fit every screen](diagrams/c4-container.png)

### Components

The stylesheet does the layout. One small module handles full screen.

![Components for Fit every screen](diagrams/c4-component.png)

### Class structure

`main.ts` makes the button once. The canvases follow the sizes that the stylesheet gives them.

![Class structure for Fit every screen](diagrams/class-structure.png)

### Behaviour — full screen

The button follows the browser, so it is right however full screen ends.

![Behaviour — full screen for Fit every screen](diagrams/sequence-full-screen.png)

### Behaviour — resize

No script picks a layout. Only the canvases are redrawn.

![Behaviour — resize for Fit every screen](diagrams/sequence-resize.png)
