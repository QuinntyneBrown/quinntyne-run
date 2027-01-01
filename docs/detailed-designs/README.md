# Detailed designs

Each design covers one vertical feature of Quinntyne Run. Together the 28 designs cover all 55 [level-2 requirements](../specs/L2.md), each in exactly one place. Behaviour comes from the requirements and the code. The [mocks](../mocks/README.md) are the target look, and each design with a screen lists what differs from the built app.

| Subsystem | Feature | Requirements | Mocks |
|---|---|---|---|
| band | [Connect a band](band/connect-band/README.md) | `L2-001`, `L2-002`, `L2-003`, `L2-004` | [connect-band](../mocks/pages/connect-band/default.html) |
| band | [Keep the band connected](band/keep-band-connected/README.md) | `L2-005`, `L2-006` | [connect-band](../mocks/pages/connect-band/default.html), [race](../mocks/pages/race/default.html) |
| band | [Use a simulated band](band/use-simulated-band/README.md) | `L2-007` | [connect-band](../mocks/pages/connect-band/default.html), [choose-course](../mocks/pages/choose-course/default.html), [race](../mocks/pages/race/default.html), [race-over](../mocks/pages/race-over/default.html) |
| band | [Derive speed from steps](band/derive-speed-from-steps/README.md) | `L2-008`, `L2-009`, `L2-010` | [settings](../mocks/pages/settings/default.html) |
| band | [Guard the band link](band/guard-band-link/README.md) | `L2-042` | [connect-band](../mocks/pages/connect-band/default.html) |
| course | [Choose a course](course/choose-course/README.md) | `L2-011`, `L2-012`, `L2-013` | [choose-course](../mocks/pages/choose-course/default.html) |
| course | [Set the difficulty](course/set-difficulty/README.md) | `L2-014` | [settings](../mocks/pages/settings/default.html), [choose-course](../mocks/pages/choose-course/default.html), [race-over](../mocks/pages/race-over/default.html) |
| race | [Start and finish a race](race/start-and-finish-race/README.md) | `L2-015`, `L2-016`, `L2-020` | [race](../mocks/pages/race/default.html) |
| race | [Race the field](race/race-the-field/README.md) | `L2-017`, `L2-018`, `L2-019` | [race](../mocks/pages/race/default.html) |
| race | [Keep the race going](race/keep-race-going/README.md) | `L2-039` | [race](../mocks/pages/race/default.html) |
| world | [Watch the race](world/watch-race/README.md) | `L2-021`, `L2-022`, `L2-023`, `L2-038` | [race](../mocks/pages/race/default.html) |
| results | [Review a result](results/review-result/README.md) | `L2-024`, `L2-025` | [race-over](../mocks/pages/race-over/default.html), [race](../mocks/pages/race/default.html) |
| results | [Keep and rank results](results/keep-and-rank-results/README.md) | `L2-026`, `L2-027` | [choose-course](../mocks/pages/choose-course/default.html), [race-over](../mocks/pages/race-over/default.html) |
| goals | [Meet the daily goal](goals/meet-daily-goal/README.md) | `L2-052` | [choose-course](../mocks/pages/choose-course/default.html), [race](../mocks/pages/race/default.html), [race-over](../mocks/pages/race-over/default.html), [settings](../mocks/pages/settings/default.html), [trophy-case](../mocks/pages/trophy-case/default.html) |
| goals | [Earn badges](goals/earn-badges/README.md) | `L2-053`, `L2-055` | [trophy-case](../mocks/pages/trophy-case/default.html), [race-over](../mocks/pages/race-over/default.html) |
| body | [Track weight](body/track-weight/README.md) | `L2-031`, `L2-032` | [settings](../mocks/pages/settings/default.html) |
| body | [Reach a goal weight](body/reach-goal-weight/README.md) | `L2-054` | [settings](../mocks/pages/settings/default.html) |
| sound | [Race to music](sound/race-to-music/README.md) | `L2-028`, `L2-029`, `L2-030` | [sound](../mocks/dialogs/sound/default.html), [race](../mocks/pages/race/default.html) |
| shell | [Open the settings](shell/open-settings/README.md) | `L2-033` | [connect-band](../mocks/pages/connect-band/default.html), [choose-course](../mocks/pages/choose-course/default.html), [race-over](../mocks/pages/race-over/default.html), [settings](../mocks/pages/settings/default.html), [race](../mocks/pages/race/default.html) |
| shell | [Fit every screen](shell/fit-every-screen/README.md) | `L2-034`, `L2-035`, `L2-036` | [race](../mocks/pages/race/default.html), [connect-band](../mocks/pages/connect-band/default.html), [choose-course](../mocks/pages/choose-course/default.html), [race-over](../mocks/pages/race-over/default.html), [settings](../mocks/pages/settings/default.html), [trophy-case](../mocks/pages/trophy-case/default.html) |
| shell | [Use without a mouse or sight](shell/use-without-mouse-or-sight/README.md) | `L2-037` | [settings](../mocks/pages/settings/default.html), [race](../mocks/pages/race/default.html), [sound](../mocks/dialogs/sound/default.html) |
| shell | [Keep data in the browser](shell/keep-data-in-browser/README.md) | `L2-040`, `L2-041` | [settings](../mocks/pages/settings/default.html) |
| hosting | [Serve the site securely](hosting/serve-site-securely/README.md) | `L2-043` | – |
| hosting | [Install at run.local](hosting/install-locally/README.md) | `L2-044`, `L2-047` | – |
| hosting | [Deploy a commit](hosting/deploy-commit/README.md) | `L2-045`, `L2-046` | – |
| prototype | [Run the Prototype Development workflow](prototype/run-prototype-workflow/README.md) | `L2-048` | – |
| prototype | [Start a prototype](prototype/start-prototype/README.md) | `L2-049` | – |
| issues | [Browse the issues](issues/browse-issues/README.md) | `L2-050`, `L2-051` | – |

## Open points

These are undecided. The designs state them and do not settle them.

### Requirements against mocks or code

- `L2-021` asks for a simple landscape of plain shapes. The mocks show a golden-hour island with buildings, crowds and modelled runners. The mock pictures also show no sign every 100 m.
- `L2-032` calls the section for one weigh-in “the starting weight”. The app and the mocks keep the heading “Weight lost”.
- `L2-041` allows no site but YouTube's. The mocks' design loads Sofia Sans from Google Fonts, so the app would have to carry the font.
- `L2-045` deploys exactly a commit. The source comes from the commit, but the dependencies come from the working folder's `node_modules`.

### Needed before the app can take the mocks' look

- The installed site serves no font or JPEG files: the types in [route.mjs](../../scripts/lib/route.mjs) have neither, so both would answer 404.
- The mocks have split panes, a two-column course screen, a multi-column settings screen and extra breakpoints. The app has none of these.
- The mocks' reduced-motion rule and focus colour differ from the app's.

### Found in the code while designing

- A live region that is replaced by a filled copy may not be announced by assistive technology (`L2-037`).
- A refused goal weight or date does not move the focus to the field.
- The map on a course card is labelled as showing every runner, and shows none.
- `prototype/create.mjs` checks Mac paths only, although this app also installs on Windows.
- The [issues viewer](../../tools/issues-viewer/index.html) shows an image as its label, so the diagrams do not appear there. GitHub and a Markdown preview show them.
