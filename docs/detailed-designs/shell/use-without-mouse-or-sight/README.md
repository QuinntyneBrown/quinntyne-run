# Use without a mouse or sight

## Overview

Quinntyne Run is used while running, with touch, a keyboard or assistive technology. This feature makes every control reachable by keyboard and tells assistive technology what is happening.

**Assistive technology** is software such as a screen reader that speaks or operates a page for its user. A **live region** is an element whose changes are announced without the focus moving to it. An assertive region interrupts; a polite one, such as `role="status"`, waits.

## Description

- [`styles.css`](../../../../src/styles.css) outlines the focused control with `:focus-visible`, including the lap choices and the difficulty thermometer. Under `prefers-reduced-motion` the band light does not pulse.
- [`main.ts`](../../../../src/main.ts) names the Settings button and names the Trophy case button with the count of new badges. `fullscreenButton` names its button.
- `CourseMap` gives its canvas the image role and a name. `goalCard` and `settingsScreen` give progress bars `aria-valuenow`, and the slider `aria-valuetext` of the form “Level 3 out of 10”.
- `raceScreen` announces the countdown, GO and the finish in an `aria-live="assertive"` region, and places, laps and band news in a `role="status"` region. `bandScreen` does the same for the band state.
- `settingsScreen` shows refusals with `role="alert"` and sets `aria-invalid` on the wrong field, which gets the focus for weight, height and daily goal.
- The `keys` handler of `raceScreen` ignores the arrow keys and 1, 2 and 3 while the Sound dialog is open. The dialog is a native `dialog`, so Esc closes it.
- `YouTubePlayer` sets `tabIndex = -1` on the video frame.

Open points: `raceScreen` replaces each live region with a filled copy to restart its animation, and screen readers may not announce a region added that way. A refused goal weight or date marks the field but does not move the focus.

### Mocks

- [Settings, value out of range](../../../mocks/pages/settings/out-of-range.html), [goal refused](../../../mocks/pages/settings/goal-out-of-range.html) and [date missing](../../../mocks/pages/settings/goal-no-date.html).
- [Countdown](../../../mocks/pages/race/countdown.html), [band lost](../../../mocks/pages/race/band-lost.html) and [Sound dialog](../../../mocks/dialogs/sound/default.html).

### Differences from the built app

- The mocks use another blue for the focus outline.
- Under reduced motion the mocks also stop transitions and the movement of pictures and band readings. The app stops only the band light.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-037`](../../../specs/L2.md#l2-037-keyboard-and-assistive-technology) | `L1-010` | Everything can be reached and read without a mouse. |

## Diagrams

### System context

Assistive technology stands between the racer and the app.

![System context for Use without a mouse or sight](diagrams/c4-context.png)

### Containers

Only the web app takes part.

![Containers for Use without a mouse or sight](diagrams/c4-container.png)

### Components

Each screen names its own controls. The race screen adds the live regions.

![Components for Use without a mouse or sight](diagrams/c4-component.png)

### Class structure

These are the parts that carry names, roles, focus and keys.

![Class structure for Use without a mouse or sight](diagrams/class-structure.png)

### Behaviour — announce the race

Urgent words interrupt. Other news waits its turn.

![Behaviour — announce the race for Use without a mouse or sight](diagrams/sequence-announce.png)

### Behaviour — keys in a race

An open dialog keeps the keys away from the race.

![Behaviour — keys in a race for Use without a mouse or sight](diagrams/sequence-keys.png)
