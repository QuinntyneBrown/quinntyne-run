# Quinntyne Run mocks

Static HTML copies of the [Magic Patterns design](https://www.magicpatterns.com/os/7nXizupaJHmP3jAUREhNF4), one file for each screen and state. Open [index.html](index.html) from disk. `?chrome=0` on any mock hides the mock bar and notes, and the product's buttons step between mocks.

**Snapshot: 1 January 2027.** The design was still changing, so check it before relying on a detail.

## Source of truth

The design decides the look and the words. [L2](../specs/L2.md) supplies the requirement IDs. The app in `src/` still has the older look.

## Cast and catalog

Today is 1 January 2027. The course is Meadow Loop, 1 km. The field is Zara, Malik, Ines, Theo, Priya, Sam, Otto and You. The band is named BROOKSTONE.

## How these differ from the product

- The 3D scenes and maps are still pictures, taken from the design. Animation, the countdown and live numbers are described in notes instead.
- The YouTube picture is a plain labelled panel.
- The watch states of connect-band, and its “Use a Garmin watch” button, are not in the design. Their fragments were made here from the band's, so put them back after a capture.
- The warming-up and no-heart states of race are not in the design either.
- Light theme only: the design has no dark theme.
- The stylesheet is the design's own, with its raw colours. Turning them into tokens is the design system's job.
- The pictures are taken at 1280 × 900. On narrow screens they are cropped, where the app would redraw them.

## To settle before building from these

- [L2-021](../specs/L2.md) asks for a simple landscape of plain shapes. The design shows a golden-hour island with buildings, crowds and modelled runners.
- The design loads Sofia Sans from Google Fonts. [L2-041](../specs/L2.md) allows no site but YouTube's, so the app would have to carry the fonts itself, as these mocks do (`assets/fonts/`, SIL Open Font License).

## Refresh after a design change

1. Ask Magic Patterns for a build link to the "Quinntyne Run" design (`preview_design` with `link: true`). Don't commit the link: anyone who has it can open the design.
2. `python docs/mocks/capture.py <link>`
3. `python docs/mocks/build.py`
4. `python .claude/skills/writing-html-mocks/scripts/screenshot_mocks.py docs/mocks`, then look at the pictures.

Don't edit `pages/`, `dialogs/` or `assets/ui.css`: they are generated. Change `build.py` or `ui-extra.css`. New states in the design are added to `SCREENS` in both scripts.

## Coverage

<!-- coverage:start -->

Legend: ✅ mock exists · ➖ not applicable (reason in manifest) · ❌ missing

### Pages

| Screen | default | loading | empty | error | connecting | connected | simulated | signal-lost | not-chosen | no-answer | bluetooth-off | no-bluetooth | iphone | not-secure | unnamed | watch | watch-connected | watch-no-speed | not-raced | three-laps | goal-met | no-goal | line | looking | warming-up | no-heart | countdown | side | sky | band-lost | finish | off-best | first-time | won | imperial | starting-weight | out-of-range | saved | goal-saved | goal-out-of-range | too-fast | goal-reached | goal-not-below | goal-no-date | goal-no-weight | goal-date-passed | goal-too-low | gained | no-change | not-kept | nothing-yet | hundred-days | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Connect your band (`connect-band`) | [✅](pages/connect-band/default.html) | ➖ | ➖ | ➖ | [✅](pages/connect-band/connecting.html) | [✅](pages/connect-band/connected.html) | [✅](pages/connect-band/simulated.html) | [✅](pages/connect-band/signal-lost.html) | [✅](pages/connect-band/not-chosen.html) | [✅](pages/connect-band/no-answer.html) | [✅](pages/connect-band/bluetooth-off.html) | [✅](pages/connect-band/no-bluetooth.html) | [✅](pages/connect-band/iphone.html) | [✅](pages/connect-band/not-secure.html) | [✅](pages/connect-band/unnamed.html) | [✅](pages/connect-band/watch.html) | [✅](pages/connect-band/watch-connected.html) | [✅](pages/connect-band/watch-no-speed.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-001`, `L2-002`, `L2-003`, `L2-004`, `L2-005`, `L2-006`, `L2-007`, `L2-056` |
| Choose your course (`choose-course`) | [✅](pages/choose-course/default.html) | ➖ | ➖ | ➖ |  |  | [✅](pages/choose-course/simulated.html) |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/choose-course/not-raced.html) | [✅](pages/choose-course/three-laps.html) | [✅](pages/choose-course/goal-met.html) | [✅](pages/choose-course/no-goal.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-012`, `L2-013`, `L2-026`, `L2-052` |
| Race (`race`) | [✅](pages/race/default.html) | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/race/three-laps.html) | [✅](pages/race/goal-met.html) |  | [✅](pages/race/line.html) | [✅](pages/race/looking.html) | [✅](pages/race/warming-up.html) | [✅](pages/race/no-heart.html) | [✅](pages/race/countdown.html) | [✅](pages/race/side.html) | [✅](pages/race/sky.html) | [✅](pages/race/band-lost.html) | [✅](pages/race/finish.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-015`, `L2-016`, `L2-017`, `L2-018`, `L2-019`, `L2-020`, `L2-021`, `L2-022`, `L2-023`, `L2-025`, `L2-029`, `L2-039`, `L2-058` |
| Race over (`race-over`) | [✅](pages/race-over/default.html) | ➖ | ➖ | ➖ |  |  | [✅](pages/race-over/simulated.html) |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/race-over/three-laps.html) |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/race-over/off-best.html) | [✅](pages/race-over/first-time.html) | [✅](pages/race-over/won.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-024`, `L2-025`, `L2-026`, `L2-027`, `L2-055` |
| Settings (`settings`) | [✅](pages/settings/default.html) | ➖ | [✅](pages/settings/empty.html) | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/settings/imperial.html) | [✅](pages/settings/starting-weight.html) | [✅](pages/settings/out-of-range.html) | [✅](pages/settings/saved.html) | [✅](pages/settings/goal-saved.html) | [✅](pages/settings/goal-out-of-range.html) | [✅](pages/settings/too-fast.html) | [✅](pages/settings/goal-reached.html) | [✅](pages/settings/goal-not-below.html) | [✅](pages/settings/goal-no-date.html) | [✅](pages/settings/goal-no-weight.html) | [✅](pages/settings/goal-date-passed.html) | [✅](pages/settings/goal-too-low.html) | [✅](pages/settings/gained.html) | [✅](pages/settings/no-change.html) | [✅](pages/settings/not-kept.html) |  |  | `L2-009`, `L2-014`, `L2-031`, `L2-032`, `L2-033`, `L2-040`, `L2-052`, `L2-054` |
| Trophy case (`trophy-case`) | [✅](pages/trophy-case/default.html) | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/trophy-case/nothing-yet.html) | [✅](pages/trophy-case/hundred-days.html) | `L2-053`, `L2-055` |

### Dialogs

| Screen | default | busy | invalid | problem | Requirements |
|---|---|---|---|---|---|
| Sound (`sound`) | [✅](dialogs/sound/default.html) | ➖ | ➖ | [✅](dialogs/sound/problem.html) | `L2-028`, `L2-029`, `L2-030` |

<!-- coverage:end -->
