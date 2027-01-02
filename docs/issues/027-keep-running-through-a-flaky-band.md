# 027 — Keep running through a flaky band

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.5 days

## Goal

The runner no longer stops and starts when the band's signal drops during a race. They run on, the band is taken up again faster, and "Band lost" shows only for a real loss.

## Requirements

- [L2-005](../specs/L2.md#l2-005-keep-the-band-talking) — Keep the band talking
- [L2-006](../specs/L2.md#l2-006-get-a-lost-band-back) — Get a lost band back
- [L2-008](../specs/L2.md#l2-008-speed-from-steps) — Speed from steps

## Design

- [Keep the band connected](../detailed-designs/band/keep-band-connected/README.md)

## Definition of done

- [x] 1. L2-005, L2-006 and L2-008 updated
- [x] 2. Journeys: N/A, J04 is the same and stays at 95% until the real band is raced with
- [x] 3 to 5. Design, mocks and design system: N/A, nothing new is shown
- [x] 6. Detailed design updated
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked with a stand-in, see the notes
- [x] 8. Requirements and this issue updated; pushed to `main`

## Notes

- The owner's words: "during the run, the connection seems to be really flaking with the smart band and the runner starts".
- **Cause:** time in which the band was away was taken for standing still, so after 12 seconds without a count the runner stopped, and started again when the band was back. A failed attempt was followed by a wait of up to 15 seconds, and a connection that dropped before it gave data was called lost at once.
- A stand-in for the band was run for 5 minutes at 165 steps a minute, before and after, from 30 seconds on:

| The band | Runner stopped, before | After | "Band lost" showed, before | After |
| --- | ---: | ---: | ---: | ---: |
| Hangs up every 5 s, back in 2 to 14 s | 9 times | 0 | 0 s | 41 s |
| Hangs up every 6 s, refuses half of all attempts | 3 times | 0 | 139 s | 0 s |
| Hangs up every 6 s, refuses 3 of 4 attempts | 4 times | 0 | 204 s | 27 s |
| Hangs up before it gives data half of the time | 3 times | 0 | 54 s | 0 s |

- The distance still comes from the steps alone. What a held speed ran too far or too short is made up from the next counts, as before. A band that is gone for good stops the runner after 30 seconds, and a racer who stops is stopped about as soon as before.
- **Not yet seen:** a race on the real band. Only the owner can do that.
