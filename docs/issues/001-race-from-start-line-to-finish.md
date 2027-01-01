# 001 — Race from start line to finish

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 3 days

## Goal

A racer connects a band, picks the course, lines up, hears 3-2-1-GO, races seven others at the speed the band gives, and crosses a finish line with a place and a time to beat.

## Requirements

- [L2-001 to L2-007](../specs/L2.md)

## Design

None, at the owner's request: "I don't care about design… It can just be geometric shapes stacked together."

## Definition of done

- [x] 1. L1/L2 requirements added
- [x] 2. Journeys updated
- [x] 3. Magic Patterns design: N/A, the owner waived design
- [x] 4. HTML mocks: N/A, the owner waived design
- [x] 5. Design system: N/A, the owner waived design
- [x] 6. Detailed design: N/A, the code structure is in [AGENTS.md](../../AGENTS.md) and the owner asked for the app only
- [x] 7. Acceptance tests: N/A, the owner said "I don't care about tests". Whole races were played in a browser instead
- [x] 8. Requirement statuses, journeys and this issue updated; pushed to `main`

## Notes

- The owner asked to simulate the band for now and get the experience exactly right. The simulated band sends steps and heart rate, never a speed.
- To add a real band, extend `Band` in `src/band/band.ts` and replace one line in `src/main.ts`. Telo Run documents the band's protocol (FitPro).
