# 008 — Race to music, with YouTube audio only

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day

## Goal

The racer picks what plays while they race, as in Ride One: its music track, or its YouTube songs as video or as audio only.

## Requirements

- [L2-028](../specs/L2.md) — Choose the music
- [L2-029](../specs/L2.md) — Play from GO
- [L2-030](../specs/L2.md) — The race goes on without music

## Design

Ride One's: [its decision on the four sounds](https://github.com/QuinntyneBrown/ride-one/blob/main/docs/adr/0050-intensity-and-the-sound-of-a-ride-in-ibiza.md).

## Definition of done

- [x] 1. L1/L2 requirements added
- [x] 2. Journeys updated
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, Ride One's is used and the structure is in [AGENTS.md](../../AGENTS.md)
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Played in Chrome with the real YouTube instead, at nine screen sizes
- [x] 8. Requirement status, journeys and this issue updated; pushed to `main`

## Notes

- The owner asked for "YouTube with auto only mode like ride-one", read as audio only, and for Ride One's songs.
- **A known risk:** YouTube's developer policies forbid playing a video's audio without its picture. The owner accepted this for Ride One (its ADR 0050). YouTube may stop serving the player to the app. The race then goes on without it.
- Left out: Ride One's class video, a 20 minute cycling workout and not a song, and its Manage music editor. To add a song, add a line to `SONGS` in `src/sound/choice.ts`.
- `run.local` now allows YouTube's script and player, tells YouTube the page's origin, without which it refuses to play, and serves files in parts so that the track can repeat.
