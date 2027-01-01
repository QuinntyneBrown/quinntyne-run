# 009 — YouTube is the music

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days

## Goal

A race plays one of the owner's two YouTube songs, as video or as audio only. The app's own track is gone.

## Requirements

- [L2-028](../specs/L2.md) — Choose the music
- [L2-029](../specs/L2.md) — Play from GO

## Design

As in [008](008-race-to-music-with-youtube-audio-only.md).

## Definition of done

- [x] 1. L2 requirement updated
- [x] 2. Journeys: N/A, the journey does not change
- [x] 3 to 5. Design, mocks and design system: N/A, waived in [001](001-race-from-start-line-to-finish.md)
- [x] 6. Detailed design: N/A, the structure of [008](008-race-to-music-with-youtube-audio-only.md) stands
- [x] 7. Acceptance tests: N/A, waived in [001](001-race-from-start-line-to-finish.md). Played in Chrome with the real YouTube instead
- [x] 8. Requirement status and this issue updated; pushed to `main`

## Notes

- The owner gave `watch?v=uxzgYztkaB4&list=RDuxzgYztkaB4` as the default, and `watch?v=xfgZRgPkoME&list=RDxfgZRgPkoME`. As in Ride One, the `list` part, a mix that YouTube makes up, is left out: the chosen video repeats.
- A device that had kept the removed track gets the new default. Other kept choices stand.
