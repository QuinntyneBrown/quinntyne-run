# 028 — The picture runs five times as fast

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.5 days

## Goal

The race feels fast: at 6 km/h the place goes by as if at 30 km/h. Only the picture changes, and every number stays true.

## Requirements

- [L2-021](../specs/L2.md#l2-021-the-course-in-3d) — The course in 3D

## Design

- [Watch the race](../detailed-designs/world/watch-race/README.md)

## Definition of done

- [x] 1. L2-021 updated
- [x] 2. Journeys: N/A, J03 does not change
- [x] 3 to 5. Design, mocks and design system: N/A, the same picture moves faster
- [x] 6. Detailed design updated
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Measured in Chrome, see the notes
- [x] 8. Requirement and this issue updated; pushed to `main`

## Notes

- The owner's words: "increase user experience speed by 5. The user runs 6 km/h but the screen moves like they are running 30 km/h. Just visually, don't mess with the actual metrics".
- Nothing in `src/race/`, `src/band/` or `src/progress/` changed. In a race with the simulated band at 5.1 km/h, the racer was drawn moving at 25.5 km/h, at 60 pictures a second.
- The gaps to the rivals are drawn in true metres. Five times the gap would put a rival who is 10 m ahead out of reach.
- One lap of the race is 5 rounds of the place. So the gate shows only at the true start, lap ends and finish, and the signs no longer say 100 m, 200 m and so on. The map still shows the true place on the course.
- To change how fast it feels, change `RUSH` in `src/world/rush.ts`.
