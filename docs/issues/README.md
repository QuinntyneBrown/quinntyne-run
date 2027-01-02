# Issues

Work is tracked as numbered Markdown files in this folder, not in GitHub Issues.

## Browse

Run `npm run issues` and open <http://127.0.0.1:4321> (set `PORT` to use another port). It needs only Node, with nothing to install. The page refreshes when a file under `docs/` changes.

Without the server, open `tools/issues-viewer/index.html` from disk and choose the repository folder.

## Conventions

- **File name:** `NNN-short-slug.md`, numbered from `001` without gaps. Never reuse a number.
- **Start from** [TEMPLATE.md](TEMPLATE.md). The viewer's issue list leaves out the template and doesn't count this README as an issue.
- **Title:** the first heading, `# NNN — Title`.
- **Checklists:** `- [ ]` and `- [x]` items are counted per issue.
- **Links:** relative links to `.md` files under `docs/` open inside the viewer.

### Meta line

The first line containing `**Status:**`, with fields separated by `·`:

```markdown
**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days
```

| Field | Values |
| --- | --- |
| Status | `Open` or `Completed` (`Done` and `Closed` also count as complete) |
| Type | `Slice` or `Epic` (epics are left out of the slice metrics) |
| Journey | a code from `docs/journeys.md`, or `n/a` |
| Effort | a number of days |

## Index

- [001 — Race from start line to finish](001-race-from-start-line-to-finish.md): Completed
- [002 — Fit every screen size](002-fit-every-screen-size.md): Completed
- [003 — Responsive from extra small to extra large](003-responsive-from-extra-small-to-extra-large.md): Completed
- [004 — Install at https://run.local](004-install-at-run-local.md): Completed
- [005 — Make every course a closed loop](005-make-every-course-a-closed-loop.md): Completed
- [006 — Prototype Development workflow](006-prototype-development-workflow.md): Completed
- [007 — Race on the real band](007-race-on-the-real-band.md): Completed
- [008 — Race to music, with YouTube audio only](008-race-to-music-with-youtube-audio-only.md): Completed
- [009 — YouTube is the music](009-youtube-is-the-music.md): Completed
- [010 — Full screen button](010-full-screen-button.md): Completed
- [011 — Install at https://run.local on Windows](011-install-at-run-local-on-windows.md): Completed
- [012 — Rivals at the owner's level](012-rivals-at-the-owners-level.md): Completed
- [013 — Settings: weight, height and difficulty](013-settings-weight-height-and-difficulty.md): Completed
- [014 — Stride from height](014-stride-from-height.md): Completed
- [015 — Choose the laps, with a leaderboard for each](015-choose-the-laps.md): Completed
- [016 — Goals, badges and a trophy case](016-goals-badges-and-trophy-case.md): Completed
- [017 — Every journey in the new look](017-every-journey-in-the-new-look.md): Completed
- [018 — New look: fonts, colours and shared parts](018-new-look-foundation.md): Completed
- [019 — The course in 3D: the strip at sunset](019-the-strip-at-sunset.md): Completed
- [020 — Race screen and Sound in the new look](020-race-screen.md): Completed
- [021 — Band screen in the new look](021-band-screen.md): Completed
- [022 — Course screen in the new look](022-course-screen.md): Completed
- [023 — Race over in the new look](023-race-over-screen.md): Completed
- [024 — Settings in the new look](024-settings-screen.md): Completed
- [025 — Trophy case in the new look](025-trophy-case.md): Completed
- [026 — A deploy on Windows replaces the running server](026-restart-the-server-on-windows.md): Completed
- [027 — Keep running through a flaky band](027-keep-running-through-a-flaky-band.md): Completed
- [028 — The picture runs five times as fast](028-the-picture-runs-five-times-as-fast.md): Completed
- [029 — Race with a Garmin watch](029-race-with-a-garmin-watch.md): Completed
- [030 — Speed from the watch's steps](030-speed-from-the-watchs-steps.md): Completed
- [031 — Start once speed and heart rate track](031-start-once-speed-and-heart-rate-track.md): Completed
