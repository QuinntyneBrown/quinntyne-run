# Watch the race

## Overview

The world is the 3D view of the race: the place, the road and the eight runners. A camera is a point of view on it, and there are three: Chase, behind the racer; Side, beside them; and Sky, above and behind. The map is a small flat drawing of the course with a dot for each runner.

The view reads the race and never changes it, so a change of camera or a slow picture has no effect on times or places.

L2-021 asks for a simple 3D landscape made of plain shapes. The mocks show a golden-hour island with buildings, crowds and modelled runners. The two conflict. The requirement is quoted below unchanged, the built app follows it, and the mocks are the target look. The conflict is open until L2-021 is revised or the mocks change.

## Description

- [`World`](../../../../src/world/world.ts) creates the WebGL renderer, sky, light and scenery, and one `Figure` for each runner. `draw(seconds)` places each figure at `course.at(distance)`, offset by its lane, and moves the camera. It caps the picture at 2 pixels for each CSS pixel and 3840 × 2160 pixels in all. `dispose` frees the graphics memory.
- [`buildScenery`](../../../../src/world/scenery.ts) makes the grass, road, dashes, checkered line, start and finish gate, a sign every 100 m, trees and hills from plain shapes. It places no tree within 17 m of the centre of the road.
- [`Figure`](../../../../src/world/figure.ts) is a runner of stacked shapes in the runner's colour, with a name label of constant screen size. The racer's label reads “YOU” under a marker. `animate` turns the legs and arms faster with speed and stills them at 0.
- [`CameraRig`](../../../../src/world/cameras.ts) holds the shot of each view, turns gently with the road and widens the view on an upright screen. `VIEWS` names them.
- [`CourseMap`](../../../../src/world/course-map.ts) draws the road, the line and the dots, with the racer's larger dot on top, at up to 3 pixels for each CSS pixel.
- [`raceScreen`](../../../../src/screens/race-screen.ts) opens on Chase, switches on a button or the 1, 2 or 3 key, and draws on every frame that the browser gives.

### Mocks

- Cameras: [default](../../../mocks/pages/race/default.html), [side](../../../mocks/pages/race/side.html), [sky](../../../mocks/pages/race/sky.html).
- Before GO: [line](../../../mocks/pages/race/line.html), [countdown](../../../mocks/pages/race/countdown.html).

The mock scenes and maps are still pictures.

### Differences from the built app

- Place: the mocks show an island in the sea at golden hour, with buildings, palms, lamps, string lights, banners, crowds and confetti. The app shows grass, cone-shaped trees and hills under a plain blue sky.
- Road: the mocks show a glossy purple track marked in lanes. The app has a flat brick-red road with dashes across it.
- Runners: the mocks show modelled bodies in race kit with numbers. The app stacks boxes and a sphere.
- Labels: the mocks use a dark pill with a stripe of the runner's colour. The app fills the pill with that colour.
- Map: the mocks draw the island with coloured rings and a dark “START / FINISH”. `CourseMap` draws a white-edged road.
- The mock pictures show no distance sign, which L2-021 requires. The target look shall keep or replace it: <TO SUPPLY>.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-021`](../../../specs/L2.md#l2-021-the-course-in-3d) | `L1-005` | The race takes place in a simple 3D landscape made of plain shapes. |
| [`L2-022`](../../../specs/L2.md#l2-022-three-cameras) | `L1-005` | The racer can watch the same race from three places. |
| [`L2-023`](../../../specs/L2.md#l2-023-map-of-the-field) | `L1-005` | The map shows the whole field at once. |
| [`L2-038`](../../../specs/L2.md#l2-038-a-smooth-picture) | `L1-011` | The picture stays smooth on any display. |

## Diagrams

### System context

The view needs no outside system of its own.

![C4 system context for watch the race](diagrams/c4-context.png)

### Containers

Nothing is stored.

![C4 container view for watch the race](diagrams/c4-container.png)

### Components

`World` and `CourseMap` read `Race` and `Course`.

![C4 component view for watch the race](diagrams/c4-component.png)

### Class structure

`World` owns the camera rig and the figures.

![Class diagram for watch the race](diagrams/class-structure.png)

### Behaviour — draw a frame

One frame advances the race, draws the world and then the map.

![Sequence diagram of draw a frame for watch the race](diagrams/sequence-draw-a-frame.png)

### Behaviour — change camera

A camera change touches only the view.

![Sequence diagram of change camera for watch the race](diagrams/sequence-change-camera.png)

### Behaviour — close the view

Closing the race screen gives back the graphics memory.

![Sequence diagram of close the view for watch the race](diagrams/sequence-close-the-view.png)
