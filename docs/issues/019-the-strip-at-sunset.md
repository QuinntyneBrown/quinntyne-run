# 019 — The course in 3D: the strip at sunset

**Status:** In progress · **Type:** Slice · **Journey:** J03 · **Effort:** 5 days

## Goal

You race round an island at golden hour: a wet track between beach clubs, palms, lights and a crowd, drawn by a renderer built for it, with runners who look and move like runners.

## Requirements

- [L2-021](../specs/L2.md) — The 3D world
- [L2-022](../specs/L2.md) — Cameras
- [L2-038](../specs/L2.md) — Pixels and graphics memory
- [L2-043](../specs/L2.md) — What the local site serves

## Design

- [Mocks](../mocks/index.html)
- [Detailed designs](../detailed-designs/README.md)

## Definition of done

Deferred or not applicable steps carry their reason.

- [ ] 1. L2 requirements updated where the behaviour changes
- [ ] 2. Journeys updated as the work lands
- [x] 3 and 4. Magic Patterns design and HTML mocks: N/A, both exist in [docs/mocks](../mocks/index.html)
- [x] 5. Design system: N/A, there is none. The tokens are in `src/styles/base.css`
- [ ] 6. Detailed design: its "Differences from the built app" brought up to date
- [ ] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked by `npm run build` and in a browser against the mocks
- [ ] 8. Requirement statuses, journeys and this issue updated; pushed to `main`

## Notes

- Part of [017](017-every-journey-in-the-new-look.md).
- The world and the runner are built in Blender by scripts in `tools/blender/`. A change made by hand in Blender is lost on the next build.
- References, both from Ride One: its course Ibiza Sunset Strip for the place, and its rider for the runner. Its renderer is the guide for ours: WebGPU with a fallback to WebGL 2, node materials, bloom, and detail that follows the frame rate.
- The look to match is the golden-hour pictures in the mocks.
- The runner's stride is worked out in the app, and not baked as the rider's is. A cyclist's feet follow the cranks, but a runner's must stay where they land at any speed the band gives.
