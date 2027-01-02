# Watch the race

## Overview

The world is the 3D view of the race: the place, the road and the eight runners. A camera is a point of view on it, and there are three: Chase, behind the racer; Side, beside them; and Sky, above and behind. The map is a small flat drawing of the course with a dot for each runner.

The view reads the race and never changes it, so a change of camera or a slow picture has no effect on times or places.

## Description

- [`World`](../../../../src/world/world.ts) is loaded on its own when a race opens, by `World.open(host, race, gone)`. The race starts without waiting for it, and runs on without it where a browser has no 3D. It draws through Three.js's WebGPU renderer, which falls back to WebGL 2. `draw(seconds)` places each figure at `course.at(drawn(distance, yours))`, offset by its lane, and moves the camera and the sun's shadow with the racer. `dispose` frees the graphics memory.
- [`rush.ts`](../../../../src/world/rush.ts) makes the picture 5 times as fast as the racer (`RUSH`), and nothing else. `drawn` multiplies the racer's distance and leaves every gap to them as it is, so the picture agrees with the running order. `legs` follows the ground up to a sprint of 8 m/s, and quickens only a little beyond it. The place goes round 5 times in a lap, so `atTheLine` shows the gate and the checkered line only for the true crossings. `still` takes its pictures without any of this.
- **The place** is built in Blender by [`tools/blender`](../../../../tools/blender/README.md) from the same course the race runs on: island, track, clubs, palms, lamps, signs, gate and crowd. [`assets.ts`](../../../../src/world/assets.ts) reads it. [`openScenery`](../../../../src/world/scenery.ts) stands each thing in its places with one drawing for every 50 m square, and hides squares too far off to matter.
- **Light and surfaces** are in [`light.ts`](../../../../src/world/light.ts) and [`materials.ts`](../../../../src/world/materials.ts). One picture of the sky lights the place, and is seen in the sea and the wet track. [`prints.ts`](../../../../src/world/prints.ts) draws the lettering in the app's own font.
- [`Figure`](../../../../src/world/figure.ts) is a runner on 18 joints, sculpted once in Blender in three finishes. [`kit.ts`](../../../../src/world/kit.ts) prints their vest, number and face. [`stride.ts`](../../../../src/world/stride.ts) works out where each foot is, so that one on the ground stays where it landed at any speed.
- [`Tags`](../../../../src/world/tags.ts) are the names over the runners, kept as page elements so that they stay sharp and the same size at any distance. The racer's reads “YOU” over a marker.
- [`CameraRig`](../../../../src/world/cameras.ts) holds the shot of each view, turns gently with the road and widens the view on an upright screen. What stands outside the loop is hidden for the Side view, whose camera is there. [`views.ts`](../../../../src/world/views.ts) names them.
- [`CourseMap`](../../../../src/world/course-map.ts) draws the island once for its size, then the dots, with the racer's larger dot on top, at up to 3 pixels for each CSS pixel.
- [`raceScreen`](../../../../src/screens/race-screen.ts) opens on Chase, switches on a button or the 1, 2 or 3 key, and draws on every frame that the browser gives.

- **The pictures behind the other screens** are stills of this world, taken by the page [`tools/backdrops`](../../../../tools/backdrops/main.ts) and kept in `src/world/assets/`, so that those screens need no 3D.

### Keeping it smooth

The picture has at most 2 pixels for each CSS pixel and 3840 × 2160 in all. Everything is compiled and drawn once before it is shown. Then, whenever more than half of 60 pictures take over 24 ms, the picture goes down one of four steps: fewer pixels, then no reflections of things in the track, then no glow.

Measured on a Mac with Apple silicon on 1 January 2027: 60 pictures a second in every view at 1600 × 900, at 3840 × 2160 and at phone size with 3 pixels to each CSS pixel, which is as fast as its display goes. The world opens in about a second.

### Mocks

- Cameras: [default](../../../mocks/pages/race/default.html), [side](../../../mocks/pages/race/side.html), [sky](../../../mocks/pages/race/sky.html).
- Before GO: [line](../../../mocks/pages/race/line.html), [countdown](../../../mocks/pages/race/countdown.html).

The mock scenes and maps are still pictures.

### Differences from the built app

- The app's place is a new one in the same style, built for this course. Clubs, palms and clouds are not where the mocks have them.
- The signs beside the track cheer the racer on and give no distance, since the place goes by faster than the race is run. No mock picture happens to show one.

## Requirements

The feature realizes these level-2 requirements. Each identifier links to its acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| [`L2-021`](../../../specs/L2.md#l2-021-the-course-in-3d) | `L1-005` | The race takes place on an island at golden hour. |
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

`World` owns the camera rig, the scenery, the name tags and the figures.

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
