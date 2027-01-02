# Obscure and low-star virtual run, ride, row and race repositories

Checked 2027-01-01 (local time; some commits are stamped 2027-01-02 UTC). All metadata came from the GitHub API that day. Nothing was cloned, run, starred or commented on.

**How to read the tables**

- "Latest default-branch commit" and "Commits since 2026-07-01 / all" come from default-branch history, not from pushed_at.
- Tier: active = commit since 2026-07-01; slow = commit in 2026 H1; dormant = older.
- Evidence is a rule, not a test of the software. **W** = likely working project: at least 20 commits plus a GitHub release (rel) or a live link (live). **P** = partial evidence. **E** = 10 commits or fewer, treat as an experiment unless noted. A single large commit can hide a lot of work, and a high count can be automated.
- Descriptions of running and rowing repos, and of those with no usable description, were written from the README opening or the code. Others quote the repo's own description.
- Sensor inputs are mostly keyword matches in the README, so they show what is mentioned, not what was proven. "(code)" means taken from source. Platform labels in the cycling table (web, Godot, Unity, Unreal) are also keyword matches and can be wrong; the language is GitHub's.
- "Fork: no" means GitHub does not mark it as a fork. Every listed repo is unarchived unless marked ARCHIVED.

## Which repos exist?

### Takeaway
336 matching repos were found: 41 running or walking, 33 rowing or paddling, 262 cycling. 299 were created since 2026-07-01, 319 have 5 stars or fewer, and 125 have an empty description, so stars-based search misses most of them. Running is the thin part of the field.

### Cited Findings

#### Running and walking (41)

| Repo | What it is | Platform; main language | Sensor inputs | Stars | Licence | Created | Last push | Latest default-branch commit | Commits since 2026-07-01 / all | Tier | Evidence | Fork |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [akusters/virtual-run](https://github.com/akusters/virtual-run) | First-person view of any GPX route moving at live Garmin pace; races a past run from a race file | web; JavaScript | Garmin RSC 0x1814, HR, FTMS treadmill, manual | 1 | none | 2026-12-28 | 2026-12-28 | 2026-12-28 | 14/14 | active | P (live) | no |
| [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) | No README, no description: French Three.js running game; docs plan a journey mode, monster chase, ghost of past runs and arcade lanes | web; TypeScript | FTMS, RSC foot pod (Runn), simulated (code) | 0 | none | 2026-11-27 | 2026-11-28 | 2026-11-28 | 102/102 | active | P (-) | no |
| [filBern/PeakRun](https://github.com/filBern/PeakRun) | 3D trail-running game for treadmill or bike with races against virtual runners and a career mode | web; JavaScript | FitPro/iFit treadmill, FTMS, foot pod, HR | 0 | GPL-3.0 | 2026-12-24 | 2026-12-31 | 2026-12-31 | 110/110 | active | W (live) | no |
| [hkiam/jogging](https://github.com/hkiam/jogging) | Generated photoreal landscapes at belt speed, with a best-run ghost, a rival and fellow runners; hills set incline | macOS/Windows/iPad/Android (Unity 6); C# | FTMS, HR | 1 | MIT | 2026-09-29 | 2026-10-03 | 2026-10-03 | 13/13 | active | P (rel) | no |
| [rlaalswo1222/Scrun](https://github.com/rlaalswo1222/Scrun) | Korean capstone: phone and earbud motion sensors estimate treadmill speed, avatars run a shared 3D course live, with ghost and pace bots | iOS (Unity 6) + FastAPI server; C# | phone motion sensors, earbud motion; no treadmill link | 0 | none | 2026-10-28 | 2026-12-21 | 2026-12-21 | 1077/1077 | active | W (rel) | no |
| [zagor256/Trakorama](https://github.com/zagor256/Trakorama) | Route video plays at your running speed, GPX sets incline, virtual opponents and a ghost of an earlier workout | web, Android TV; HTML | FTMS, HR | 0 | GPL-3.0 | 2026-12-06 | 2027-01-01 | 2027-01-01 | 34/34 | active | W (rel) | no |
| [cheyuan1115/pano-runner](https://github.com/cheyuan1115/pano-runner) | Own WebGL Street View renderer turned into a first-person run, with VR and an AI guide | web, self-hosted, Quest; JavaScript | FTMS, HR | 3 | MIT | 2026-08-26 | 2026-12-02 | 2026-09-19 | 209/209 | active | P (-) | no |
| [Chris3Five/trailrun-3D](https://github.com/Chris3Five/trailrun-3D) | First-person 3D trail run whose hills drive treadmill incline | web; JavaScript | FTMS, HR | 0 | none | 2026-11-30 | 2026-12-29 | 2026-12-29 | 8/8 | active | E (-) | no |
| [bigreddog/sole-runner](https://github.com/bigreddog/sole-runner) | 3D mountain-trail companion for a Sole F85 with an articulated runner | web (Android Chrome); JavaScript | FTMS, HR | 0 | none | 2026-10-20 | 2026-11-11 | 2026-11-11 | 4/4 | active | E (-) | no |
| [djoneb93/Running-app-](https://github.com/djoneb93/Running-app-) | French seaside 3D stroll that scrolls at treadmill speed; reads speed only | web; JavaScript | FTMS, foot pod/RSC | 0 | none | 2026-12-29 | 2026-12-29 | 2026-12-29 | 9/9 | active | E (-) | no |
| [humphuk/runsync-treadmill](https://github.com/humphuk/runsync-treadmill) | Foot-pod or Garmin driven PWA: speed-synced YouTube POV plus a light Three.js world | web (ChromeOS); JavaScript | FTMS, foot pod/RSC, HR | 0 | none | 2026-11-26 | 2026-11-26 | 2026-11-26 | 6/6 | active | E (-) | no |
| [cyrano-janus/pitpat-game](https://github.com/cyrano-janus/pitpat-game) | DEADRUN, German first-person zombie chase where belt speed is the controller | web (Babylon.js) + Python bridge; TypeScript | PitPat walking pad over Bluetooth | 0 | none | 2026-11-30 | 2026-12-17 | 2026-12-17 | 9/9 | active | E (-) | no |
| [mlesniew/treadtrail](https://github.com/mlesniew/treadtrail) | First-person run video synced with treadmill pace and incline; author calls it early experiments | web; HTML | FTMS | 0 | none | 2026-12-13 | 2026-12-30 | 2026-12-30 | 46/46 | active | P (-) | no |
| [Lallassu/garmin-runner](https://github.com/Lallassu/garmin-runner) | YouTube running video plays at live Garmin watch speed with a HUD | Linux desktop; Python | Garmin watch over Bluetooth | 6 | AGPL-3.0 | 2026-12-06 | 2026-12-10 | 2026-12-10 | 2/2 | active | E (-) | no |
| [dfeldman/dandyhorse](https://github.com/dfeldman/dandyhorse) | Multi-user exergaming platform for treadmill and bike, including Night Racer against three rivals | web + bridge + server; TypeScript | FTMS, HR | 0 | none | 2026-10-19 | 2026-10-21 | 2026-10-21 | 104/104 | active | P (-) | no |
| [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) | Run or cycle real routes built from LiDAR, with climb ghosts, friends rooms and a race simulator | web; JavaScript | FTMS, FE-C, ANT+, foot pod/RSC, power meter, HR | 0 | MIT | 2026-12-28 | 2026-12-28 | 2026-12-28 | 5/5 | active | E (live) | no |
| [clk1408-byte/bike-trainer](https://github.com/clk1408-byte/bike-trainer) | GPX Ride World: ride or run real roads with group riding | web, Android; HTML | FTMS, FE-C, ANT+, HR | 0 | AGPL-3.0 | 2026-12-23 | 2027-01-02 | 2027-01-02 | 618/618 | active | P (-) | no |
| [losmateo2/openvelorun](https://github.com/losmateo2/openvelorun) | 2D routes and GPX for bike and treadmill, accepts Garmin Virtual Run broadcast | web; TypeScript | FTMS, FE-C, ANT+, foot pod/RSC, HR | 0 | MIT | 2027-01-01 | 2027-01-01 | 2027-01-01 | 4/4 | active | E (live) | no |
| [gbagliesi/Mytraining-](https://github.com/gbagliesi/Mytraining-) | Italian PWA for bike, treadmill, elliptical and rower in 3D scenes or real footage | web, Fire TV; TypeScript | FTMS | 0 | none | 2026-12-27 | 2027-01-01 | 2027-01-01 | 43/43 | active | W (rel) | no |
| [San320-maker/Hometrainer-App-Test](https://github.com/San320-maker/Hometrainer-App-Test) | Hoehenmeter: cycle, run or row a 3D landscape made from a route, up to 12 people by link | web; HTML | FTMS, FE-C, ANT+, PM5, HR | 0 | none | 2026-12-30 | 2026-12-30 | 2026-12-30 | 4/4 | active | E (live) | no |
| [MelvicMario/trisport-gimnasio](https://github.com/MelvicMario/trisport-gimnasio) | No README: Spanish triathlon-club virtual gym with 3D world, leagues, treadmill and foot-pod code | web; JavaScript | FTMS treadmill and bike, RSC watch/foot pod, HR (code) | 0 | none | 2026-11-22 | 2026-11-26 | 2026-11-26 | 4/4 | active | E (-) | no |
| [bfasula/Virtual-Road](https://github.com/bfasula/Virtual-Road) | Real-life road video plays at cycling or running speed; run pod supported | web; JavaScript | FTMS, foot pod/RSC, cadence/CSC, power meter, HR | 0 | GPL-3.0 | 2025-02-22 | 2027-01-01 | 2027-01-01 | 114/306 | active | P (-) | no |
| [ganeshapp/sub3-zapp](https://github.com/ganeshapp/sub3-zapp) | Indoor treadmill app with virtual routes and Race Your Ghost | Android (Flutter); Dart | FTMS, foot pod/RSC, cadence/CSC, HR | 0 | MIT | 2026-02-20 | 2026-08-23 | 2026-08-23 | 4/21 | active | W (rel) | no |
| [ganeshapp/VO2Max](https://github.com/ganeshapp/VO2Max) | Bike and treadmill virtual routes, workouts and best-run ghosts | Android (Flutter); Dart | FTMS, HR | 0 | MIT | 2026-12-26 | 2026-12-26 | 2026-12-26 | 3/3 | active | E (rel) | no |
| [jackxuhong/free_ride](https://github.com/jackxuhong/free_ride) | Plan a real route and run, walk or cycle it virtually with matching incline or resistance | Flutter; Dart | FTMS, HR | 0 | none | 2026-01-02 | 2026-04-19 | 2026-04-19 | 0/66 | slow | P (-) | no |
| [thomasjbarrett82/treadmill-mods](https://github.com/thomasjbarrett82/treadmill-mods) | Bridge plus game mods: walking on an iFit treadmill moves your character (GTA V and others) | Windows; C# | iFit treadmill over Bluetooth | 0 | MIT | 2026-12-30 | 2027-01-01 | 2027-01-01 | 30/30 | active | P (-) | no |
| [damnit-damian/WalkLevel-by-damnit.com.pl](https://github.com/damnit-damian/WalkLevel-by-damnit.com.pl) | Polish app: treadmill walking becomes game movement keys, with levels and a trail | Windows (Tauri); Rust | FTMS | 0 | GPL-3.0 | 2026-11-20 | 2027-01-01 | 2026-12-21 | 60/60 | active | W (rel+live) | no |
| [alex-noel/walkpadead](https://github.com/alex-noel/walkpadead) | Walking-pad zombie survival prototype | macOS, Quest (Unity); C# | KingSmith walking pad | 0 | none | 2026-11-09 | 2026-11-09 | 2026-11-09 | 1/1 | active | E (-) | no |
| [fuerstenberg/walk-the-world](https://github.com/fuerstenberg/walk-the-world) | Walk Street View at walking-pad belt speed; German UI | macOS; Swift | Bluetooth walking pad | 0 | GPL-3.0 | 2026-12-13 | 2026-12-15 | 2026-12-15 | 7/7 | active | E (-) | no |
| [Ahuge/walk-to-mordor](https://github.com/Ahuge/walk-to-mordor) | Walking-pad distance moves a party token across Middle-earth | desktop daemon + web; Python | Bluetooth walking pad | 0 | none | 2026-10-08 | 2026-10-30 | 2026-10-30 | 105/105 | active | W (rel) | no |
| [mapepema/walkhome](https://github.com/mapepema/walkhome) | Treadmill kilometres progress the Camino Frances, with quests and a household leaderboard | Raspberry Pi + web; TypeScript | FTMS, HR | 0 | MIT | 2026-11-21 | 2026-11-21 | 2026-11-21 | 5/5 | active | E (-) | no |
| [AntonyPerez0/walka-addon](https://github.com/AntonyPerez0/walka-addon) | Walking-pad steps and distance draw your road in World of Warcraft | Windows, macOS; Python | Bluetooth walking pad, read only | 2 | MIT | 2026-11-17 | 2026-12-28 | 2026-12-28 | 222/222 | active | W (rel+live) | no |
| [failfortestes2020/esteira](https://github.com/failfortestes2020/esteira) | Portuguese experimental virtual walk on a map from treadmill data | Windows; HTML | FTMS | 0 | none | 2026-12-18 | 2026-12-22 | 2026-12-22 | 61/61 | active | P (-) | no |
| [paulbeerkens/mining-game](https://github.com/paulbeerkens/mining-game) | Walking powers a small mining/factory game | ESP32-C5 / Python; Python | FTMS | 0 | none | 2026-12-27 | 2026-12-30 | 2026-12-30 | 10/10 | active | E (-) | no |
| [grahamumb/Bangalore-or-bust](https://github.com/grahamumb/Bangalore-or-bust) | A camera reads the treadmill console; position advances along GPX in Street View | Raspberry Pi + ESP32; Python | ESP32 camera on console | 0 | none | 2026-06-14 | 2026-07-26 | 2026-07-26 | 3/6 | active | E (live) | no |
| [lilfire/PulseRealm](https://github.com/lilfire/PulseRealm) | Treadmill realm platform with wearable client, game modes and live dashboard | ASP.NET + React; TypeScript | wearable step and HR | 0 | none | 2026-03-13 | 2026-04-03 | 2026-03-24 | 0/41 | slow | W (rel) | no |
| [duc-huy-1802/Hack-the-AM](https://github.com/duc-huy-1802/Hack-the-AM) | Hackathon XR treadmill run escaping a chaser | Apple XR (Swift); Swift | treadmill speed over Bluetooth (code) | 0 | MIT | 2026-04-17 | 2026-04-19 | 2026-04-19 | 0/7 | slow | E (-) | no |
| [artbakerchat/running-machine-video](https://github.com/artbakerchat/running-machine-video) | Background video follows running speed; simulator included, real feed expected from a treadmill API | web; HTML | simulator or custom feed | 0 | none | 2026-08-18 | 2026-08-21 | 2026-08-21 | 3/3 | active | E (-) | no |
| [basvandesande/Re-RunApp](https://github.com/basvandesande/Re-RunApp) | Treadmill and heart-rate belt app with route tracking and video | Windows, Android (.NET MAUI); C# | HR | 3 | MIT | 2025-05-10 | 2026-02-12 | 2026-02-12 | 0/65 | slow | W (live) | no |
| [Jackie-Who/cardio-surfers](https://github.com/Jackie-Who/cardio-surfers) | Jogging on the spot by webcam unlocks Subway Surfers controls | Windows; Python | webcam | 0 | MIT | 2026-09-06 | 2026-09-06 | 2026-09-06 | 9/9 | active | E (rel) | no |
| [itsMeOnli/sweatstick](https://github.com/itsMeOnli/sweatstick) | Running in place by webcam becomes a virtual Xbox stick, rate-based | Windows (Python); Python | webcam | 4 | MIT | 2026-08-18 | 2026-08-18 | 2026-08-18 | 3/3 | active | E (-) | no |

Details worth carrying into the report:

- [akusters/virtual-run](https://github.com/akusters/virtual-run) takes pace, cadence and heart rate from a Garmin watch (services 0x1814 and 0x180D), or speed from an FTMS treadmill, or speed set by hand. A "Match" control corrects wrist pace against the treadmill display.
- [filBern/PeakRun](https://github.com/filBern/PeakRun) says it is tested on ProForm, NordicTrack and other iFit treadmills over the FitPro protocol. Standard FTMS treadmills are labelled experimental. A foot pod works with any treadmill.
- [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) has no README, description or topics and surfaced only through code search. It decodes both 0x2ACD and 0x2A53 in `src/capteurs`. Its [plan document](https://github.com/checkmydev/RunningLudique/blob/main/docs/superpowers/plans/2026-11-27-plan-1-fondations.md) lists ghost replay and monster chase as later stages. Arcade code and tests exist in `src/jeu/arcade`; how much of the rest is finished was not checked.
- [rlaalswo1222/Scrun](https://github.com/rlaalswo1222/Scrun) estimates speed from a phone resting on the treadmill console plus earbud motion, so it needs no foot pod or connected treadmill. It adds live shared running, pace bots and a ghost of yesterday's run. README in Korean; three-person team.
- [hkiam/jogging](https://github.com/hkiam/jogging) has the fullest race furniture of the running set (ghost, rival just ahead, field of runners), but only 13 commits and none since 2026-10-03.
- [danishuzair/virtual-run-dashboard](https://github.com/danishuzair/virtual-run-dashboard) reads the same Garmin Virtual Run broadcast as akusters/virtual-run but shows numbers only (see near-misses).

#### Rowing and paddling (33)

| Repo | What it is | Platform; main language | Sensor inputs | Stars | Licence | Created | Last push | Latest default-branch commit | Commits since 2026-07-01 / all | Tier | Evidence | Fork |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [maximum-trainer/virtualrow](https://github.com/maximum-trainer/virtualrow) | Row real water routes in immersive 3D | web; TypeScript | FTMS, PM5, HR | 3 | MIT | 2025-11-20 | 2027-01-01 | 2027-01-01 | 2440/2648 | active | W (live) | no |
| [Kohli80/OpenRowMap](https://github.com/Kohli80/OpenRowMap) | Row real rivers (Linz, London, Sydney, Geirangerfjord) in a 3D world from open map data | web; TypeScript | FTMS, PM5, HR | 0 | GPL-3.0 | 2027-01-01 | 2027-01-01 | 2027-01-01 | 127/127 | active | W (live) | no |
| [falkue/RowCoach](https://github.com/falkue/RowCoach) | Row 3D landscapes built from official geodata | iPad/iPhone; Swift | FTMS, ANT+, PM5, HR | 0 | Apache-2.0 | 2026-11-23 | 2026-12-12 | 2026-12-12 | 342/342 | active | W (rel) | no |
| [dustin-gamble/wake](https://github.com/dustin-gamble/wake) | Rowing instruments, about 20 games and a coastal flight on the rower tablet | Android; Java | WaterRower S4 over USB | 4 | MIT | 2026-09-13 | 2026-12-29 | 2026-12-29 | 122/122 | active | W (live) | no |
| [thegregstengel/crew](https://github.com/thegregstengel/crew) | Low-poly 3D waterways with family ghost boats | Android; Kotlin | HR | 0 | MIT | 2026-12-31 | 2027-01-02 | 2027-01-02 | 17/17 | active | P (rel) | no |
| [erik-metz/open-row-app](https://github.com/erik-metz/open-row-app) | German rowing game with coach boat and personal-best ghost | web; TypeScript | HR | 0 | none | 2026-12-14 | 2027-01-01 | 2027-01-01 | 87/87 | active | W (live) | no |
| [Manu01873/remo](https://github.com/Manu01873/remo) | Portuguese crew-boat game: solo, double, quad or eight on shared ergs | web; JavaScript | FTMS, PM5, HR | 0 | MIT | 2026-12-29 | 2027-01-01 | 2027-01-01 | 26/26 | active | P (-) | no |
| [figuibej/rowmate](https://github.com/figuibej/rowmate) | Unity multiplayer 3D rowing scene (rewrite of a Flutter app) | Unity 6; C# | FTMS, PM5, HR | 3 | MIT | 2026-03-22 | 2026-11-13 | 2026-11-13 | 17/18 | active | P (-) | no |
| [craigloftus/poly-rower](https://github.com/craigloftus/poly-rower) | Quiet low-poly river sculling coach | web; JavaScript | FTMS, PM5, HR | 0 | none | 2026-06-10 | 2026-12-14 | 2026-12-14 | 20/37 | active | W (live) | no |
| [mvantig/ORK-julegame](https://github.com/mvantig/ORK-julegame) | Christmas erg party game for 1 to 8 rowers | web; TypeScript | PM5 | 0 | none | 2026-11-29 | 2026-12-22 | 2026-12-22 | 57/57 | active | W (live) | no |
| [Nick-VdP/erg-game](https://github.com/Nick-VdP/erg-game) | Journey game played by rowing | web (Android); JavaScript | PM5 | 0 | none | 2026-12-30 | 2026-12-31 | 2026-12-31 | 22/22 | active | W (live) | no |
| [krisstrong/rowing-app](https://github.com/krisstrong/rowing-app) | Sunrise-lake 3D scene driven by strokes | web; JavaScript | PM5, HR | 0 | none | 2026-09-26 | 2026-09-26 | 2026-09-26 | 14/14 | active | P (live) | no |
| [playrowquest/playrowquest.github.io](https://github.com/playrowquest/playrowquest.github.io) | Rowing moves the boat and stroke rate steers it | web; TypeScript | PM5 | 0 | none | 2026-12-27 | 2026-12-27 | 2026-12-27 | 11/11 | active | P (live) | no |
| [bockboyz/shark-rowing](https://github.com/bockboyz/shark-rowing) | Shark-escape 3D rowing, experimental Bluetooth | web; HTML | FTMS | 0 | none | 2027-01-01 | 2027-01-01 | 2027-01-01 | 16/16 | active | P (-) | no |
| [ZYNOCODES/RowRace](https://github.com/ZYNOCODES/RowRace) | 3D race against pace boats and personal best | Android tablet; JavaScript | PM5 | 0 | none | 2026-11-15 | 2026-11-15 | 2026-11-15 | 5/5 | active | E (-) | no |
| [mbga9pgf/Scull3D](https://github.com/mbga9pgf/Scull3D) | 3D sculling game with ghost racer over PM USB | Windows, web; TypeScript | PM5, HR | 0 | none | 2026-12-19 | 2026-12-20 | 2026-12-20 | 3/3 | active | E (-) | no |
| [aknipe93/longwater](https://github.com/aknipe93/longwater) | 3D river sculling driven by PM5 | web; JavaScript | PM5 | 0 | none | 2026-12-28 | 2027-01-02 | 2026-12-28 | 3/3 | active | E (-) | no |
| [bdeboer-x/row-bird](https://github.com/bdeboer-x/row-bird) | Rowing keeps a bird flying through gaps | web; HTML | PM5, HR | 0 | none | 2026-10-22 | 2026-10-23 | 2026-10-23 | 14/14 | active | P (-) | no |
| [intecsys/rowbox](https://github.com/intecsys/rowbox) | Bluetooth box for WaterRower S4 with a 3D river journey | Raspberry Pi + phone web; Python | WaterRower S4 over USB, outputs FTMS | 8 | GPL-3.0 | 2026-10-30 | 2026-11-13 | 2026-11-13 | 53/53 | active | W (live) | no |
| [achimwinter/ruder-trainer](https://github.com/achimwinter/ruder-trainer) | German prototype: kayak on a 3D mountain lake | web; JavaScript | FTMS, HR | 0 | none | 2026-12-21 | 2026-12-22 | 2026-12-21 | 9/9 | active | E (live) | no |
| [AndyLnd/rowing_the_streets](https://github.com/AndyLnd/rowing_the_streets) | Street View follows rowed distance | web; JavaScript | FTMS | 0 | none | 2026-09-12 | 2026-09-12 | 2026-09-12 | 5/5 | active | E (-) | no |
| [cbaum228/OpenRow](https://github.com/cbaum228/OpenRow) | Offline rowing games for WaterRower S4 tablet, private alpha | Android; Java | WaterRower S4 over USB | 0 | MIT | 2026-11-02 | 2026-11-02 | 2026-11-02 | 3/3 | active | E (rel) | no |
| [Jimskalajim/RowDeck](https://github.com/Jimskalajim/RowDeck) | Rowing dashboard and game suite for a rooted console | Android; Kotlin | HR | 0 | MIT | 2026-12-29 | 2027-01-01 | 2027-01-01 | 27/27 | active | W (rel) | no |
| [middlepattern/VR_Row](https://github.com/middlepattern/VR_Row) | VR lake rowing by hand tracking, for any ergometer | Quest 3 (Godot); GDScript | hand tracking | 0 | none | 2026-10-30 | 2026-11-10 | 2026-11-10 | 20/20 | active | P (-) | no |
| [ysk424/Arrietty-row](https://github.com/ysk424/Arrietty-row) | VR rowing on Lake Bled | Windows (Unreal 5.8); C++ | FTMS, HR | 0 | MIT | 2026-09-09 | 2026-09-10 | 2026-09-10 | 12/12 | active | P (-) | no |
| [Sigfreid74/Rowing-Simulator](https://github.com/Sigfreid74/Rowing-Simulator) | Real rowing footage synced to erg effort | Python desktop; Python | PM5 | 0 | GPL-3.0 | 2026-12-10 | 2026-12-10 | 2026-12-10 | 1/1 | active | E (-) | no |
| [charlesneedham/RowdyRowers](https://github.com/charlesneedham/RowdyRowers) | River race foundation, simulator-playable | Windows + web; JavaScript | PM5, HR | 0 | custom | 2026-12-16 | 2026-12-16 | 2026-12-16 | 4/4 | active | E (-) | no |
| [merk4/super-herows](https://github.com/merk4/super-herows) | Two-rower head-to-head duel | web; TypeScript | PM5, HR | 0 | none | 2026-11-11 | 2026-11-11 | 2026-11-11 | 1/1 | active | E (-) | no |
| [SebastianBoehler/rower_game_center](https://github.com/SebastianBoehler/rower_game_center) | Rowing game platform for PM5 | iOS; Swift | PM5 | 0 | MIT | 2026-03-26 | 2026-04-11 | 2026-04-11 | 0/21 | slow | P (-) | no |
| [danielrich/rowing_funtime](https://github.com/danielrich/rowing_funtime) | Pixel-art canal deliveries by rowing | web; TypeScript | PM5, HR | 0 | MIT | 2026-03-20 | 2026-03-21 | 2026-03-21 | 0/8 | slow | E (-) | no |
| [Double-A-92/RowState](https://github.com/Double-A-92/RowState) | YouTube video speed follows rowing pace | web; TypeScript | FTMS, HR | 2 | MIT | 2026-01-02 | 2026-01-27 | 2026-01-27 | 0/20 | slow | W (live) | no |
| [ddrpa/rowinglink](https://github.com/ddrpa/rowinglink) | Chinese Minecraft mod: a real rower drives the boat | Minecraft Fabric + bridge; Java | rower over bridge (FTMS or Mok K10) | 0 | Apache-2.0 | 2026-04-20 | 2026-04-21 | 2026-04-21 | 0/2 | slow | E (-) | no |
| [molduras-e-companhia/pagaia-cam](https://github.com/molduras-e-companhia/pagaia-cam) | 3D kayak race controlled by webcam paddling | web; HTML | webcam, Bluetooth sensors | 1 | custom | 2026-12-02 | 2026-12-03 | 2026-12-03 | 24/24 | active | W (rel+live) | no |

#### Cycling (262, strongest evidence first)

| Repo | What it is | Platform; main language | Sensor inputs | Stars | Licence | Created | Last push | Latest default-branch commit | Commits since 2026-07-01 / all | Tier | Evidence | Fork |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [openzigs/onyourleft](https://github.com/openzigs/onyourleft) | Free, open alternative for cycling ride tracking and smart-trainer training over Bluetooth, on Android and in Chrome or Edge. | web; TypeScript | FTMS, ANT+, HR | 2 | AGPL-3.0 | 2026-09-02 | 2027-01-02 | 2027-01-02 | 9779/9779 | active | W (rel+live) | no |
| [newkit/OCW](https://github.com/newkit/OCW) | Open-source indoor cycling: ride real roads built from OpenStreetMap and elevation data with your smart trainer – alone or together, on Linux, Windows | web; Rust | Bluetooth trainer/bike | 4 | Apache-2.0 | 2026-11-11 | 2027-01-02 | 2027-01-02 | 4576/4576 | active | W (rel+live) | no |
| [natrontech/wattroom](https://github.com/natrontech/wattroom) | Train together, not alone. Collaborative indoor cycling: structured workouts, FTMS trainer control, crews with voice channels, live metrics, camera an | web; TypeScript | FTMS | 16 | AGPL-3.0 | 2026-07-16 | 2027-01-02 | 2027-01-02 | 2786/2786 | active | W (rel+live) | no |
| [Veloverse/Veloverse](https://github.com/Veloverse/Veloverse) | Unreal Engine 5 cycling simulator with five regions | Unreal; Python | FTMS, power meter, HR | 2 | MIT | 2026-12-05 | 2026-12-31 | 2026-12-31 | 1946/1946 | active | W (live) | no |
| [ORQWA/ORQWA](https://github.com/ORQWA/ORQWA) | ORQWA: an open-source, free, local-first indoor cycling app | Godot; Rust | cadence/CSC, power meter, HR | 27 | GPL-3.0 | 2026-10-02 | 2027-01-01 | 2027-01-01 | 1801/1801 | active | W (rel+live) | no |
| [timothywong731/openbike](https://github.com/timothywong731/openbike) | Ride real central London with workouts and races | Godot; Python | FTMS, HR | 0 | MIT | 2026-12-02 | 2026-12-31 | 2026-12-31 | 1737/1737 | active | W (rel) | no |
| [shoedler/wattlands](https://github.com/shoedler/wattlands) | A multiplayer fitness party game for the Wahoo KICKR CORE smart trainer, made with Godot | Godot; GDScript | FTMS, HR | 2 | MIT | 2026-10-17 | 2026-12-12 | 2026-12-12 | 1702/1702 | active | W (rel) | no |
| [EdwinCycling/Vride](https://github.com/EdwinCycling/Vride) | Dutch browser route rides; requires a smart trainer | web; JavaScript | FTMS | 0 | MIT | 2026-11-25 | 2027-01-01 | 2027-01-01 | 1199/1199 | active | W (live) | no |
| [BrianBland/wattcade](https://github.com/BrianBland/wattcade) | Web "bike arcade" of eight games for Zwift Ride frame and KICKR CORE | web; TypeScript | FTMS, HR | 2 | none | 2026-09-30 | 2026-12-31 | 2026-12-31 | 992/992 | active | W (live) | no |
| [ajjimeno/simbici](https://github.com/ajjimeno/simbici) | Free cycling simulator: ride and race on any road in the world in 3D, or on a velodrome, with your smart trainer (Zwift Hub, KICKR, Tacx, any FTMS). G | web; Python | FTMS, FE-C, ANT+, cadence/CSC, power meter, HR | 1 | custom | 2026-12-09 | 2027-01-02 | 2027-01-02 | 901/901 | active | W (live) | no |
| [digitalducktape/OpenRide](https://github.com/digitalducktape/OpenRide) | OpenRide is a subscription-free app for the Peloton Bike that plays free cycling classes from YouTube while tracking your live stats and ride history. | Godot; GDScript | HR | 56 | Apache-2.0 | 2026-07-19 | 2027-01-02 | 2027-01-02 | 758/758 | active | W (rel) | no |
| [swenske/rustine](https://github.com/swenske/rustine) | Open-source indoor cycling game for Linux, written in Rust: Zwift Ride controllers and smart trainers (FTMS), procedural routes, rides with friends. N | Godot; Rust | FTMS, FE-C, power meter, HR | 0 | GPL-3.0 | 2026-12-03 | 2027-01-01 | 2026-12-30 | 727/727 | active | W (live) | no |
| [7coran/RS-Rider](https://github.com/7coran/RS-Rider) | Ride your real bike through Varrock: a free, unofficial fan RPG for smart trainers, webcam jogging or keyboard | web; C# | FTMS, ANT+, cadence/CSC, power meter, HR | 0 | none | 2026-12-22 | 2026-12-25 | 2026-12-24 | 717/717 | active | W (rel) | no |
| [dr1pvfx/openballern](https://github.com/dr1pvfx/openballern) | Native macOS indoor cycling game in Swift and Metal. ERG workouts, local profiles, real routes and multiplayer. Alpha. | web; Swift | FTMS, power meter, HR | 1 | none | 2026-12-13 | 2026-12-31 | 2026-12-30 | 709/709 | active | W (rel+live) | no |
| [hmaltawil/veloforge-1](https://github.com/hmaltawil/veloforge-1) | Free, open-source Zwift alternative for Linux, macOS and Windows: local 3D riding, smart trainer control (FTMS/ERG), workouts, training plans, GPX rou | Rust | FTMS, cadence/CSC, power meter, HR | 24 | MIT | 2026-11-12 | 2026-12-26 | 2026-12-26 | 577/577 | active | W (rel) | no |
| [svantreeck/cycling](https://github.com/svantreeck/cycling) | Indoor cycling RPG for Web Bluetooth smart trainers | web; TypeScript | FTMS, power meter, HR | 0 | BSD-3-Clause | 2026-11-10 | 2027-01-01 | 2027-01-01 | 538/538 | active | W (live) | no |
| [digimago/osscycler](https://github.com/digimago/osscycler) | Linux-first platform for indoor cyling training. | Godot; Go | FE-C, ANT+, HR | 0 | GPL-3.0 | 2026-10-06 | 2026-12-16 | 2026-11-17 | 523/523 | active | W (rel) | no |
| [VirgilOvid/Aero-Build](https://github.com/VirgilOvid/Aero-Build) | Aero Trainer: indoor cycling and training desktop and Android app | web; JavaScript | FTMS, FE-C, ANT+, power meter, HR | 0 | none | 2026-12-16 | 2027-01-02 | 2027-01-01 | 485/485 | active | W (rel) | no |
| [georgduees/zwoft](https://github.com/georgduees/zwoft) | PICO-8 indoor-trainer cycling game for the browser: Web Bluetooth, group rides and arcade crit races | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 0 | MIT | 2026-12-05 | 2026-12-26 | 2026-12-26 | 449/449 | active | W (rel) | no |
| [bobbymarko/groove](https://github.com/bobbymarko/groove) | Structured indoor cycling workouts with a pixel-art trail, smart-trainer control, and a zombie apocalypse. Godot 4. | Godot; GDScript | FTMS, HR | 1 | MIT | 2026-09-05 | 2027-01-01 | 2027-01-01 | 439/439 | active | W (rel) | no |
| [StritzingerS/FreeVelo](https://github.com/StritzingerS/FreeVelo) | Group riding with friends in stylised 3D | Unity; C# | FTMS, power meter, HR | 0 | custom | 2026-11-04 | 2026-12-26 | 2026-12-25 | 391/391 | active | W (rel) | no |
| [sebaaragon1977/Planes-de-ciclismo-by-Seba-Aragon](https://github.com/sebaaragon1977/Planes-de-ciclismo-by-Seba-Aragon) | RutaViva: Spanish GPX ride in 3D with satellite relief | web; JavaScript | FTMS, FE-C, ANT+, HR | 0 | none | 2026-08-25 | 2027-01-02 | 2027-01-01 | 353/353 | active | W (rel+live) | no |
| [studio-toro/IndooRado](https://github.com/studio-toro/IndooRado) | German 3D world with workouts and group riding | web; JavaScript | FTMS, HR | 1 | none | 2026-11-24 | 2027-01-02 | 2027-01-01 | 347/347 | active | W (live) | no |
| [hermeslohin/mt-crankmore](https://github.com/hermeslohin/mt-crankmore) | Mt. Crankmore: an isometric pizza-delivery cycling game in Godot, ridden with a smart trainer and Zwift Ride controllers | Godot; GDScript | FTMS, ANT+, power meter, HR | 1 | none | 2026-10-24 | 2026-12-22 | 2026-12-22 | 339/339 | active | W (rel) | no |
| [Isotop7/niemandsland](https://github.com/Isotop7/niemandsland) | Plan a bike route, ride its gradient on an FTMS smart trainer via Web Bluetooth, and save the ride as FIT for Strava. | web; Go | FTMS, cadence/CSC, power meter, HR | 0 | MIT | 2026-12-13 | 2027-01-01 | 2027-01-01 | 332/332 | active | W (rel+live) | no |
| [chrisperkles/serpentine](https://github.com/chrisperkles/serpentine) | Open-source indoor cycling: ride real roads in 3D on your smart trainer from Chrome (Web Bluetooth FTMS, real terrain + OSM worlds, workouts, ERG, .fi | web; TypeScript | FTMS, FE-C, power meter, HR | 11 | MIT | 2026-10-11 | 2027-01-01 | 2026-12-31 | 327/327 | active | W (rel+live) | no |
| [Lethonium/OpenRadlr](https://github.com/Lethonium/OpenRadlr) | Open-source indoor cycling with friends and bots | web; JavaScript | FTMS, power meter, HR | 40 | AGPL-3.0 | 2026-10-26 | 2027-01-01 | 2026-12-31 | 288/288 | active | W (rel+live) | no |
| [Hodgy007/AmericanFlyers](https://github.com/Hodgy007/AmericanFlyers) | 3D bike ride through an endless winding valley in the browser | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-10-30 | 2026-12-30 | 2026-12-27 | 240/240 | active | W (live) | no |
| [Jahmann82/velo-trainer](https://github.com/Jahmann82/velo-trainer) | IndoorWatt: German Zwift-style single-player PWA with bots | web; JavaScript | FTMS, ANT+, cadence/CSC, power meter, HR | 1 | none | 2026-12-15 | 2027-01-01 | 2027-01-01 | 240/240 | active | W (live) | no |
| [flo-sonic/flow-rider](https://github.com/flo-sonic/flow-rider) | Indoor cycling on real mountain roads: pair your smart trainer and climb the Stelvio, Alpe d'Huez or Sa Calobra in 3D, with live weather, ghosts and s | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 0 | none | 2026-12-04 | 2026-12-29 | 2026-12-29 | 239/239 | active | W (live) | no |
| [psylsph/trundle](https://github.com/psylsph/trundle) | Ride the roads round home on your turbo trainer: a Tauri desktop app that drives a Wahoo KICKR CORE so resistance follows the real gradient | Rust | FTMS, HR | 0 | GPL-3.0 | 2026-12-28 | 2027-01-01 | 2027-01-01 | 199/199 | active | W (rel+live) | no |
| [gbourgarel/opengpx-trainer](https://github.com/gbourgarel/opengpx-trainer) | Ride any GPX route or ERG workout on a home trainer (ANT+ / BLE), with a 3D view | web; Python | FTMS, FE-C, ANT+, power meter, HR | 0 | MIT | 2026-11-27 | 2026-12-31 | 2026-12-31 | 191/191 | active | W (rel) | no |
| [supercolliderBE/watt-fee](https://github.com/supercolliderBE/watt-fee) | 3D cycling game in early development | web; TypeScript | FTMS, FE-C, cadence/CSC, power meter, HR | 0 | AGPL-3.0 | 2026-12-26 | 2027-01-01 | 2027-01-01 | 180/180 | active | W (rel+live) | no |
| [Quentin-Gigon/viro](https://github.com/Quentin-Gigon/viro) | Free, self-hosted indoor cycling app for Bluetooth smart trainers: real roads, any GPX route, workouts, ERG and a phone remote, in your browser. | web; Python | FTMS, HR | 0 | MIT | 2026-12-19 | 2026-12-31 | 2026-12-31 | 175/175 | active | W (rel) | no |
| [SoNdA11/argus-cyclist](https://github.com/SoNdA11/argus-cyclist) | Cross-platform Virtual Cycling Environment (VCE) for indoor training. Built with Go, Wails, and MapLibre GL. | web; HTML | FTMS, FE-C, ANT+, power meter, HR | 1 | GPL-3.0 | 2026-01-06 | 2026-12-16 | 2026-12-16 | 174/462 | active | W (rel) | no |
| [quentinboucher192-beep/cyclosim-3d](https://github.com/quentinboucher192-beep/cyclosim-3d) | French Windows 3D cycling simulator with GPX and replay export | JavaScript | FTMS, FE-C, ANT+, cadence/CSC, power meter, HR | 0 | none | 2026-12-21 | 2027-01-02 | 2027-01-01 | 172/172 | active | W (rel) | no |
| [jamiemarsland/golden-hour-ride](https://github.com/jamiemarsland/golden-hour-ride) | Browser cycling ride proof of concept (Three.js) | web; HTML | FTMS | 53 | MIT | 2026-11-11 | 2026-12-30 | 2026-12-30 | 151/151 | active | W (live) | no |
| [gpx-rider/gpx-rider.github.io](https://github.com/gpx-rider/gpx-rider.github.io) | Any GPX over photorealistic 3D terrain with trainer gradient | web; JavaScript | FTMS, FE-C, ANT+, HR | 16 | MIT | 2026-07-10 | 2026-09-02 | 2026-09-02 | 149/149 | active | W (live) | no |
| [bixy57/V-lo-home](https://github.com/bixy57/V-lo-home) | French personal trainer web app (stage 1) | web; TypeScript | FTMS, HR | 0 | none | 2026-12-04 | 2026-12-29 | 2026-12-29 | 141/141 | active | W (live) | no |
| [shotah/penguin_pass](https://github.com/shotah/penguin_pass) | Free, open-source indoor cycling game for smart trainers (FTMS, Tacx FE-C, Wahoo, Zwift) built in Rust + Godot 4. Offline .fit rides, ERG workouts, an | Godot; Python | FTMS, FE-C, cadence/CSC, HR | 3 | MIT | 2026-11-20 | 2026-12-31 | 2026-12-31 | 137/137 | active | W (rel+live) | no |
| [Pliksys/Mapride](https://github.com/Pliksys/Mapride) | Spanish mobile app: rider advances a real route on a satellite map | web; TypeScript | FTMS, power meter, HR | 1 | none | 2026-11-25 | 2026-12-30 | 2026-12-30 | 137/137 | active | W (rel) | no |
| [MCWiener101/Randonneur](https://github.com/MCWiener101/Randonneur) | Your ride. Your world. Free virtual cycling. No subscription. Just ride. | web; HTML | FTMS, FE-C, power meter, HR | 0 | MIT | 2026-12-01 | 2026-12-11 | 2026-12-11 | 132/132 | active | W (live) | fork of jamiemarsland/golden-hour-ride |
| [MiraclePanda/miraclepanda.github.io](https://github.com/MiraclePanda/miraclepanda.github.io) | PandaCycleTrainer: Japanese 3D-course web app | web; JavaScript | FTMS | 1 | none | 2026-09-06 | 2026-11-15 | 2026-11-15 | 122/122 | active | W (live) | no |
| [Lujeni/le-mollet](https://github.com/Lujeni/le-mollet) | A multiplayer, online cycling physical training program. | web; Rust | FTMS, HR | 3 | custom | 2026-10-26 | 2026-11-03 | 2026-11-03 | 117/117 | active | W (rel+live) | no |
| [enavarro222/sonne_la_cloche](https://github.com/enavarro222/sonne_la_cloche) | A pedaling party game : take turns sprinting on a Bluetooth smart trainer to ring the bell, with scores adding up round after round | web; TypeScript | FTMS, cadence/CSC, power meter | 0 | MIT | 2026-09-28 | 2026-10-20 | 2026-10-20 | 116/116 | active | W (rel+live) | no |
| [ky960/emirates-loop](https://github.com/ky960/emirates-loop) | Indoor ride tracker: ride the Emirates Loop on a real map with a Bluetooth bike sensor | web; HTML | FTMS, cadence/CSC, HR | 0 | none | 2026-11-13 | 2026-12-03 | 2026-12-02 | 116/116 | active | W (live) | no |
| [LeonardSchwier/leocycle](https://github.com/LeonardSchwier/leocycle) | Local, offline-first 3D indoor cycling simulator | web; TypeScript | FTMS, power meter, HR | 1 | MIT | 2026-12-11 | 2027-01-01 | 2027-01-01 | 115/115 | active | W (live) | no |
| [nezzirf/cols-de-france](https://github.com/nezzirf/cols-de-france) | French simulator of seven famous climbs | web; TypeScript | FTMS, FE-C, ANT+, power meter, HR | 0 | none | 2026-11-01 | 2026-12-31 | 2026-12-31 | 112/112 | active | W (live) | no |
| [andymantell/cycle-trainer](https://github.com/andymantell/cycle-trainer) | Workouts become roads through generated landscapes | C++ | FTMS, power meter, HR | 0 | MIT | 2026-11-28 | 2026-12-01 | 2026-12-01 | 111/111 | active | W (rel) | no |
| [michidk/VoxVelo](https://github.com/michidk/VoxVelo) | Turn Minecraft into an indoor cycling workout: pedal a smart trainer, feel the hills, steer with your phone, and export rides to FIT. Includes standal | Java | FTMS, power meter, HR | 8 | MIT | 2026-10-05 | 2026-12-24 | 2026-12-24 | 109/109 | active | W (rel) | no |
| [velorush/web](https://github.com/velorush/web) | Pixel-arcade courses, 2 to 8 riders online | web; HTML | power meter, HR | 2 | custom | 2026-12-21 | 2027-01-02 | 2027-01-02 | 107/107 | active | W (rel) | no |
| [Zapharaos/bicyclette](https://github.com/Zapharaos/bicyclette) | Ride real roads on your home trainer. Race with you friends. Link to Strava. | web; TypeScript | FTMS, cadence/CSC, HR | 0 | MIT | 2026-12-17 | 2026-12-31 | 2026-12-28 | 107/107 | active | W (rel+live) | no |
| [matasvosylius/valakampiai-ride](https://github.com/matasvosylius/valakampiai-ride) | Indoor cycling game in the browser: the real 5.27 km Valakampiai loop in Vilnius, on your own smart trainer | web; TypeScript | FTMS | 1 | MIT | 2026-12-23 | 2026-12-31 | 2026-12-30 | 91/91 | active | W (rel+live) | no |
| [humo-tech/dtwin-bike](https://github.com/humo-tech/dtwin-bike) | Japanese: ride real roads at their real gradient | web; TypeScript | FTMS, HR | 0 | none | 2027-01-01 | 2027-01-01 | 2027-01-01 | 90/90 | active | W (live) | no |
| [abcderic73/VeloForge](https://github.com/abcderic73/VeloForge) | Zero-build cycling trainer studio (web, Windows) | web; JavaScript | FTMS, cadence/CSC, power meter, HR | 0 | none | 2026-12-13 | 2026-12-30 | 2026-12-30 | 83/83 | active | W (rel) | no |
| [steve-keep/sky-road](https://github.com/steve-keep/sky-road) | SolRide Mallorca: Godot cycling game with Rust core | Godot; GDScript | FTMS | 0 | none | 2026-12-26 | 2027-01-01 | 2027-01-01 | 79/79 | active | W (rel) | no |
| [brunosegiu/Cadencia](https://github.com/brunosegiu/Cadencia) | Cadencia is an offline bike training app built for Android, Windows, Linux and Wasm. | web; Rust | FTMS, cadence/CSC, HR | 0 | MIT | 2026-11-24 | 2026-12-02 | 2026-12-02 | 78/78 | active | W (live) | no |
| [capturetheventure/FreeWheel](https://github.com/capturetheventure/FreeWheel) | Ride your Bluetooth smart trainer through a 3D world in the browser. Local, no account, rides saved as FIT files. | web; TypeScript | FTMS, ANT+, cadence/CSC, power meter, HR | 1 | MIT | 2026-12-28 | 2026-12-30 | 2026-12-30 | 72/72 | active | W (rel) | no |
| [bertoluso-ai/super-rodillo](https://github.com/bertoluso-ai/super-rodillo) | Spanish 16-bit style cycling simulator with races and cups | web; TypeScript | FTMS, HR | 0 | MIT | 2026-12-06 | 2026-12-15 | 2026-12-15 | 69/69 | active | W (live) | no |
| [florianvazelle/Roulibrr](https://github.com/florianvazelle/Roulibrr) | Offline 3D rides with 14 real routes, seven languages | Godot; GDScript | FTMS, cadence/CSC, power meter, HR | 2 | GPL-3.0 | 2026-12-03 | 2027-01-01 | 2026-12-31 | 66/66 | active | W (rel+live) | no |
| [rsorrentino/rullo](https://github.com/rsorrentino/rullo) | Solo offline cycling app, pitched as an open Zwift alternative | web; Python | FTMS, FE-C, ANT+, cadence/CSC, power meter, HR | 0 | GPL-3.0 | 2026-10-26 | 2026-12-13 | 2026-12-13 | 64/64 | active | W (rel) | no |
| [selvarajvaasudevan-hash/TrainerOurDrive](https://github.com/selvarajvaasudevan-hash/TrainerOurDrive) | Free, open-source indoor cycling web app. Ride real roads with your smart trainer, alone or with friends. | web; TypeScript | FTMS, FE-C, power meter, HR | 0 | AGPL-3.0 | 2026-11-23 | 2027-01-01 | 2027-01-01 | 61/61 | active | W (live) | no |
| [thpg/rezvivo](https://github.com/thpg/rezvivo) | Open-source Zwift alternative in alpha: train on a smart trainer or freely explore OpenStreetMap in 3D. Indoor cycling, interval workouts, walking, fr | web; Pascal | ANT+, power meter, HR | 19 | GPL-3.0 | 2026-09-25 | 2027-01-01 | 2027-01-01 | 60/60 | active | W (rel+live) | no |
| [EG99999/ciclomulino-app](https://github.com/EG99999/ciclomulino-app) | Italian browser 3D real routes with adaptive ERG | web; JavaScript | FTMS | 0 | AGPL-3.0 | 2026-11-08 | 2026-12-15 | 2026-12-15 | 60/60 | active | W (live) | no |
| [Pazout/SuitoRide](https://github.com/Pazout/SuitoRide) | Windows indoor cycling app for Bluetooth FTMS trainers. Ride GPX routes with automatic resistance, interactive maps, and group rides. Live SRAM Force  | C# | FTMS, HR | 0 | none | 2026-11-20 | 2026-12-23 | 2026-12-23 | 59/59 | active | W (rel+live) | no |
| [Ninjaa009/Virtualride](https://github.com/Ninjaa009/Virtualride) | GPX route on a real map, exported as a Strava Virtual Ride | web; JavaScript | FTMS, power meter, HR | 1 | none | 2026-12-09 | 2026-12-30 | 2026-12-30 | 59/59 | active | W (live) | no |
| [adervec/BlackMirrorBikeRide](https://github.com/adervec/BlackMirrorBikeRide) | Homebrew Zwift with low-poly worlds and GPX routes | web; JavaScript | FTMS, cadence/CSC, power meter, HR | 0 | MIT | 2026-05-30 | 2027-01-01 | 2027-01-01 | 56/63 | active | W (live) | no |
| [TitiMattWood/simulateur-cyclisme](https://github.com/TitiMattWood/simulateur-cyclisme) | HomeRide: low-poly real French terrain from IGN data | web; TypeScript | FTMS, ANT+, HR | 0 | none | 2026-11-07 | 2026-12-11 | 2026-11-27 | 54/54 | active | W (live) | no |
| [thepaulm/viberide](https://github.com/thepaulm/viberide) | KICKR through generated 3D terrain | Unity; C# | FTMS | 0 | none | 2026-08-17 | 2026-10-25 | 2026-10-25 | 53/53 | active | W (rel) | no |
| [PeerRich/LeonidaRyder](https://github.com/PeerRich/LeonidaRyder) | Pedal a cheap bike to play GTA 6 via a PS5 Remote Play client; webcam lean steers | web; Objective-C | FTMS, cadence/CSC, HR | 2 | AGPL-3.0 | 2026-12-31 | 2026-12-31 | 2026-12-31 | 51/51 | active | W (rel) | no |
| [HelmutQualtinger/Donauinsel](https://github.com/HelmutQualtinger/Donauinsel) | 3D race along Vienna Danube Island with AI rivals | web; JavaScript | FTMS, power meter, HR | 0 | none | 2026-12-03 | 2026-12-09 | 2026-12-09 | 51/51 | active | W (live) | no |
| [ccoetzeeinspired/Switchback](https://github.com/ccoetzeeinspired/Switchback) | Offline Android indoor cycling with Bluetooth FTMS, GPX routes, 3D landscapes and structured training | Unreal; JavaScript | FTMS, power meter, HR | 0 | none | 2026-12-20 | 2026-12-29 | 2026-12-29 | 48/48 | active | W (rel) | no |
| [Arthurpfz/croissant-ride](https://github.com/Arthurpfz/croissant-ride) | Indoor trainer app in the browser: ERG workouts, Web Bluetooth, 3D worlds, FIT export. No accounts, no backend. | web; TypeScript | FTMS, FE-C, cadence/CSC, power meter, HR | 14 | Apache-2.0 | 2026-11-02 | 2026-12-30 | 2026-12-30 | 47/47 | active | W (live) | no |
| [kalpokasaugustinas/pedal-quest](https://github.com/kalpokasaugustinas/pedal-quest) | Browser games where watts move the character | web; JavaScript | FTMS, HR | 0 | none | 2026-10-31 | 2026-11-15 | 2026-11-15 | 47/47 | active | W (live) | no |
| [Vasilii31/velo-paysage](https://github.com/Vasilii31/velo-paysage) | French Street View prototype for a plain exercise bike | TypeScript | FTMS, cadence/CSC | 0 | none | 2026-12-12 | 2026-12-27 | 2026-12-27 | 46/46 | active | W (live) | no |
| [virtual-bike/virtualbike](https://github.com/virtual-bike/virtualbike) | 3D rides of Strava or Ride with GPS routes, online races for 2 to 10 | web; TypeScript | FTMS | 0 | Apache-2.0 | 2026-12-26 | 2027-01-01 | 2027-01-01 | 45/45 | active | W (rel) | no |
| [Ritterschaft69/RoisDeLaPedale_desk](https://github.com/Ritterschaft69/RoisDeLaPedale_desk) | French Godot desktop prototype with four circuits | Godot; GDScript | FTMS, ANT+, cadence/CSC, power meter | 0 | GPL-2.0 | 2026-10-25 | 2026-11-05 | 2026-11-05 | 43/43 | active | W (rel) | no |
| [jomarpueyo/slowroads-bridge](https://github.com/jomarpueyo/slowroads-bridge) | Ride Slow Roads on a Wahoo KICKR CORE smart trainer: your pedal power drives the car through Bluetooth FTMS and a virtual Xbox controller. | Python | FTMS | 1 | MIT | 2026-09-27 | 2026-10-15 | 2026-10-15 | 42/42 | active | W (live) | no |
| [keeneye7/pelagic](https://github.com/keeneye7/pelagic) | Ride 16 routes in an open-source browser cycling game, from New York, Seoul and Tokyo to Zion, Yosemite, the Alps, surf and clouds. Play with a keyboa | web; JavaScript | FTMS, ANT+, power meter | 2 | MIT | 2026-12-27 | 2027-01-01 | 2027-01-01 | 42/42 | active | W (rel+live) | no |
| [TMickler/velour](https://github.com/TMickler/velour) | Velodrome races with ghost or computer rider | web; JavaScript | FTMS, HR | 0 | none | 2026-12-22 | 2026-12-30 | 2026-12-30 | 42/42 | active | W (live) | no |
| [HelmutQualtinger/wien-3d](https://github.com/HelmutQualtinger/wien-3d) | Vienna inner city 3D model with ergometer ride (three.js) | web; HTML | Bluetooth trainer/bike | 0 | none | 2026-12-28 | 2027-01-01 | 2027-01-01 | 42/42 | active | W (live) | no |
| [Skeku/rodillo](https://github.com/Skeku/rodillo) | Your roads, indoors. An open source iPad app that rebuilds your own rides in 3D from public maps and plays them on your smart trainer, offline. Alpha. | web; TypeScript | FTMS, HR | 4 | MIT | 2026-12-29 | 2027-01-01 | 2027-01-01 | 41/41 | active | W (live) | no |
| [waashen/velovista](https://github.com/waashen/velovista) | VeloTorq: speed-synced POV video and a Three.js road world | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-12-26 | 2027-01-02 | 2027-01-02 | 41/41 | active | W (rel) | no |
| [zirrok80/gpx-ride](https://github.com/zirrok80/gpx-ride) | German Android map ride of own routes | web; Java | FTMS, HR | 0 | none | 2026-12-25 | 2027-01-01 | 2027-01-01 | 41/41 | active | W (rel) | no |
| [sergium-dev/velohaze](https://github.com/sergium-dev/velohaze) | A free indoor cycling app for the exercise bike you already have. See your live numbers while you ride through changing landscapes and weather. | web; JavaScript | FTMS, ANT+, cadence/CSC, power meter, HR | 0 | MIT | 2026-12-28 | 2027-01-01 | 2027-01-01 | 39/39 | active | W (live) | no |
| [mihulejiang/velorealm](https://github.com/mihulejiang/velorealm) | Chinese 3D real-route ride; author verified on own trainer | web; JavaScript | FTMS, FE-C, ANT+, cadence/CSC, HR | 0 | none | 2026-12-07 | 2026-12-19 | 2026-12-19 | 39/39 | active | W (rel) | no |
| [rfleury326-netizen/velodrome](https://github.com/rfleury326-netizen/velodrome) | French Electron and Three.js cycling simulator | web; TypeScript | FTMS, FE-C, ANT+, power meter, HR | 0 | none | 2026-08-09 | 2026-10-10 | 2026-10-10 | 38/38 | active | W (rel) | no |
| [ferbese1-code/rueda](https://github.com/ferbese1-code/rueda) | Spanish Zwift-style 3D web app for Tacx, with drafting bots | web; HTML | FTMS, FE-C, HR | 0 | none | 2026-11-03 | 2026-12-31 | 2026-12-31 | 38/38 | active | W (live) | no |
| [Designgraphik/tour-de-night-city](https://github.com/Designgraphik/tour-de-night-city) | Ride your smart trainer through Night City in Cyberpunk 2077. 26 routes, speed set by your watts, hill resistance, ERG workouts, intervals.icu sync, F | - | FTMS, cadence/CSC, power meter, HR | 5 | none | 2026-11-13 | 2026-11-14 | 2026-11-14 | 37/37 | active | W (rel) | no |
| [GarrettGus/home-roads](https://github.com/GarrettGus/home-roads) | Local-first 3D indoor cycling app built from OpenStreetMap, Esri World Imagery, AWS Terrain Tiles, three.js, Web Bluetooth, and Garmin FIT SDK. | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-12-14 | 2026-12-27 | 2026-12-27 | 37/37 | active | W (live) | no |
| [JonWngln/SimpleBikeTrainer](https://github.com/JonWngln/SimpleBikeTrainer) | Lean browser-based indoor cycling app: GPX routes on a map, virtual shifting, .zwo workouts, FTMS trainers, FIT export and Strava upload. | web; TypeScript | FTMS, HR | 0 | MIT | 2026-12-16 | 2026-12-23 | 2026-12-23 | 36/36 | active | W (live) | no |
| [cwest1988-stack/Veloscape](https://github.com/cwest1988-stack/Veloscape) | Turns any GPX into a procedural 3D world | Godot; GDScript | FTMS, power meter, HR | 0 | none | 2026-12-17 | 2026-12-22 | 2026-12-21 | 35/35 | active | W (rel) | no |
| [daruigh-wq/ride-sim](https://github.com/daruigh-wq/ride-sim) | Ride recorded video or a 3D route world from live trainer data | Godot; Python | FTMS, HR | 0 | custom | 2026-04-21 | 2026-09-03 | 2026-09-03 | 34/77 | active | W (rel+live) | no |
| [marioschoch/VeloStube](https://github.com/marioschoch/VeloStube) | Indoor cycling web app for desktop Chrome: smart trainers over Bluetooth, real Swiss terrain, workouts, Strava sync and group rides. React + Three.js  | web; TypeScript | FTMS, FE-C, ANT+, HR | 0 | MIT | 2026-12-15 | 2027-01-01 | 2026-12-30 | 34/34 | active | W (live) | no |
| [seanrjohnson/infinibike](https://github.com/seanrjohnson/infinibike) | procedurally generated infinite indoor biking app | web; TypeScript | FTMS | 0 | MIT | 2026-07-18 | 2026-10-12 | 2026-10-12 | 34/34 | active | W (live) | no |
| [guardianbreacher/Wonders-of-Cardio](https://github.com/guardianbreacher/Wonders-of-Cardio) | Own trail video follows pedalling on a Peloton tablet | web; HTML | FTMS, ANT+, cadence/CSC, power meter, HR | 0 | none | 2026-12-05 | 2026-12-07 | 2026-12-07 | 32/32 | active | W (live) | no |
| [Leaper-K/WattLoop](https://github.com/Leaper-K/WattLoop) | Android racing game against AI pelotons; releases repo says source is private | Kotlin | FTMS, cadence/CSC, HR | 0 | none | 2026-11-22 | 2026-12-27 | 2026-12-27 | 31/31 | active | W (rel) | no |
| [rlfleming93/openCycle](https://github.com/rlfleming93/openCycle) | Indoor cycling app I built for my KICKR. ERG workouts, a FIT file for every ride, and a space chase on every interval. | web; TypeScript | FTMS, HR | 1 | MIT | 2026-09-29 | 2026-12-28 | 2026-12-28 | 28/28 | active | W (live) | no |
| [estimprog/kmsencasa](https://github.com/estimprog/kmsencasa) | Spanish browser simulator for interactive rollers | web; TypeScript | FTMS, cadence/CSC, HR | 0 | none | 2026-12-09 | 2026-12-13 | 2026-12-13 | 27/27 | active | W (live) | no |
| [AyushPandey218/Wanderlap](https://github.com/AyushPandey218/Wanderlap) | A 365-day indoor cycling journey: ride a new real-world road every day on your FTMS bike, with live 3D navigation. Android, free. | web; JavaScript | FTMS, HR | 81 | MIT | 2026-12-04 | 2026-12-19 | 2026-12-19 | 25/25 | active | W (rel+live) | no |
| [alfonsomartin03/SpinQuest](https://github.com/alfonsomartin03/SpinQuest) | Looping virtual world that reacts to live trainer numbers | web; JavaScript | FTMS, ANT+, power meter, HR | 0 | MIT | 2026-10-08 | 2026-10-27 | 2026-10-27 | 24/24 | active | W (rel+live) | no |
| [thomasloicgalera-collab/velo-virtuel](https://github.com/thomasloicgalera-collab/velo-virtuel) | French browser 3D cycling game | web; JavaScript | FTMS, HR | 0 | none | 2026-11-02 | 2027-01-01 | 2027-01-01 | 24/24 | active | W (live) | no |
| [TLefb/veloway](https://github.com/TLefb/veloway) | Free, lightweight, French-first indoor cycling simulator for smart trainers (BLE FTMS + Polar H10) with Real Life Videos & Panoramax/Street View | Rust | FTMS | 0 | MIT | 2026-12-28 | 2026-12-29 | 2026-12-29 | 22/22 | active | W (rel+live) | no |
| [N8th8n8el/vibe-ride](https://github.com/N8th8n8el/vibe-ride) | Indoor cycling in the browser: structured workouts and real climbs on a smart trainer | web; TypeScript | power meter, HR | 1 | MIT | 2026-12-26 | 2027-01-01 | 2027-01-01 | 21/21 | active | W (live) | no |
| [Liki4/VeloVerse](https://github.com/Liki4/VeloVerse) | Chinese app: Strava routes at true gradient on a map | Dart | FTMS, ANT+, cadence/CSC, HR | 1 | none | 2026-07-13 | 2026-08-12 | 2026-07-31 | 20/20 | active | W (rel) | no |
| [vincentdavis/gotta-bike-fast](https://github.com/vincentdavis/gotta-bike-fast) | Godot GPX courses in 3D with live ghosts | Godot; GDScript | FTMS, cadence/CSC, power meter, HR | 2 | none | 2026-06-07 | 2026-09-19 | 2026-09-17 | 18/82 | active | W (rel) | no |
| [seanrjohnson/flybike](https://github.com/seanrjohnson/flybike) | Pedal power keeps an ornithopter flying | web; TypeScript | FTMS, ANT+, power meter | 0 | MIT | 2026-06-27 | 2026-07-04 | 2026-07-04 | 14/24 | active | W (live) | no |
| [YuujiKamura/fujihc-trainer](https://github.com/YuujiKamura/fujihc-trainer) | Japanese recreation of the 24 km Fuji Subaru Line climb | web; JavaScript | FTMS | 0 | none | 2026-05-20 | 2026-05-31 | 2026-05-22 | 0/300 | slow | W (live) | no |
| [masonwyatt23/globeride](https://github.com/masonwyatt23/globeride) | Open-source browser-based virtual cycling simulator. Ride anywhere on Earth with real-world GPX routes, photorealistic 3D terrain, and live FTMS smart | web; TypeScript | FTMS, cadence/CSC, HR | 4 | MIT | 2026-05-18 | 2026-11-07 | 2026-05-28 | 0/254 | slow | W (live) | no |
| [mattserrao/bikefree](https://github.com/mattserrao/bikefree) | Browser 3D riding for KICKR CORE 2 and Zwift Ride | web; Python | FTMS, HR | 1 | MIT | 2026-11-15 | 2027-01-02 | 2027-01-02 | 4881/4881 | active | P (-) | no |
| [jaapkroe/waaier](https://github.com/jaapkroe/waaier) | Indoor Tourist: group rides on real roads with voice and drafting | web; JavaScript | FTMS, FE-C, ANT+, HR | 0 | custom | 2026-12-08 | 2027-01-01 | 2027-01-01 | 1464/1464 | active | P (-) | no |
| [Aewaterhouse/Cranky](https://github.com/Aewaterhouse/Cranky) | Multiplayer Zombie Bus game for up to six riders on smart trainers | web; TypeScript | FTMS | 0 | none | 2026-11-13 | 2026-12-22 | 2026-12-22 | 790/790 | active | P (-) | no |
| [bmerkus-web/V1](https://github.com/bmerkus-web/V1) | Watt Blitz: Dutch arcade racing with Sterzo steering and power-ups | web; JavaScript | FTMS, power meter | 0 | none | 2026-11-12 | 2027-01-01 | 2026-12-30 | 709/709 | active | P (-) | no |
| [Raymalherbe/Velo3D](https://github.com/Raymalherbe/Velo3D) | No README: single-file French 3D ride, page title says v213 | HTML | FTMS (code) | 0 | none | 2026-10-24 | 2026-11-30 | 2026-11-30 | 593/593 | active | P (-) | no |
| [zepicaljaz/CycleBuddy](https://github.com/zepicaljaz/CycleBuddy) | Low-poly 3D roads, climb races, career season | web; TypeScript | FTMS, FE-C, power meter, HR | 0 | none | 2026-11-20 | 2027-01-01 | 2026-12-31 | 567/567 | active | P (-) | no |
| [ridrs/ridrs.app](https://github.com/ridrs/ridrs.app) | Modular indoor cycling platform: real video routes and replayable rides | TypeScript | FTMS, HR | 10 | custom | 2026-10-30 | 2026-12-22 | 2026-12-22 | 563/563 | active | P (-) | no |
| [jokasaber-create/peloton-career](https://github.com/jokasaber-create/peloton-career) | Singleplayer 3D cycling career mode with 2026 UCI rosters, 20m/6s CP calibration, ERG workouts, and Web Bluetooth FTMS smart trainer support. | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-12-23 | 2026-12-30 | 2026-12-30 | 324/324 | active | P (-) | no |
| [interias/VSpin](https://github.com/interias/VSpin) | German Bluetooth bridge plus Godot 3D island ride for a spin bike | Godot; GDScript | FTMS, cadence/CSC | 0 | MIT | 2026-10-06 | 2026-12-14 | 2026-12-14 | 297/297 | active | P (-) | no |
| [NoahA6624/tour-de-tampa-bay](https://github.com/NoahA6624/tour-de-tampa-bay) | I want to see what Opus 5.6 can do and have a little fun on my bike with an indoor training app. I can't race anymore so I am putting this together to | web; TypeScript | FTMS, power meter, HR | 1 | none | 2026-12-22 | 2026-12-24 | 2026-12-24 | 273/273 | active | P (-) | no |
| [MixMaat/GTBVI](https://github.com/MixMaat/GTBVI) | Dutch "Grand Theft Bike VI" trainer game | web; HTML | FTMS | 0 | none | 2026-12-16 | 2027-01-02 | 2027-01-02 | 258/258 | active | P (-) | no |
| [lukaspatschil/golden-hour-ride](https://github.com/lukaspatschil/golden-hour-ride) | Browser cycling ride proof of concept (Three.js) | web; TypeScript | FTMS | 0 | MIT | 2026-11-27 | 2026-12-29 | 2026-12-26 | 239/239 | active | P (-) | fork of jamiemarsland/golden-hour-ride |
| [AtletaCuerdo/Ciclismo-amigos](https://github.com/AtletaCuerdo/Ciclismo-amigos) | RideCrew: Spanish web app to ride a 3D course with friends | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 0 | none | 2026-09-24 | 2027-01-01 | 2027-01-01 | 215/215 | active | P (-) | no |
| [akempster/wattska](https://github.com/akempster/wattska) | Self-hosted 3D valley ride | web; TypeScript | FTMS, FE-C, cadence/CSC, HR | 0 | AGPL-3.0 | 2026-12-30 | 2027-01-01 | 2026-12-31 | 209/209 | active | P (-) | no |
| [HugoLeBoennec/OpenBike](https://github.com/HugoLeBoennec/OpenBike) | Open-source indoor cycling app — smart trainer control (FTMS/ANT+), structured workouts, and route simulation. Local-first, no account, no tracking. | web; Dart | FTMS, FE-C, ANT+, cadence/CSC, HR | 2 | Apache-2.0 | 2026-02-17 | 2026-12-03 | 2026-12-03 | 208/228 | active | P (-) | no |
| [stammkneipe-dev/voltonaut](https://github.com/stammkneipe-dev/voltonaut) | Open-source browser indoor cycling game: three.js, Web Bluetooth (FTMS), virtual shifting, gamification. | web; TypeScript | FTMS, power meter, HR | 3 | MIT | 2026-11-19 | 2026-12-29 | 2026-12-29 | 203/203 | active | P (-) | no |
| [s-pelak/GCycle_App](https://github.com/s-pelak/GCycle_App) | Grand Cyclismo: single-HTML 3D riding game | web; HTML | FTMS, FE-C, ANT+, power meter, HR | 2 | MIT | 2026-12-30 | 2027-01-02 | 2027-01-02 | 173/173 | active | P (-) | no |
| [vstoms/averoy-bike](https://github.com/vstoms/averoy-bike) | 3D ride round a Norwegian island, built on Golden Hour Ride | web; HTML | FTMS, FE-C, ANT+, power meter, HR | 0 | MIT | 2026-12-22 | 2026-12-29 | 2026-12-29 | 170/170 | active | P (-) | no |
| [lukamiloo/CafeRide](https://github.com/lukamiloo/CafeRide) | Pixel-art route adventure collecting coffee beans | TypeScript | FTMS, cadence/CSC, HR | 0 | none | 2026-12-04 | 2026-12-29 | 2026-12-28 | 162/162 | active | P (-) | no |
| [mikebarkmin/rheinwatt](https://github.com/mikebarkmin/rheinwatt) | Anime-style Duesseldorf with about 5,700 km of real streets | Godot; GDScript | FTMS, ANT+, power meter, HR | 0 | MIT | 2026-12-24 | 2026-12-25 | 2026-12-25 | 144/144 | active | P (-) | no |
| [Raymalherbe/Enrouelibre](https://github.com/Raymalherbe/Enrouelibre) | French 3D free ride on real OpenStreetMap roads, choosing turns at junctions | web; TypeScript | FTMS | 0 | none | 2026-12-01 | 2027-01-02 | 2026-12-22 | 140/140 | active | P (-) | no |
| [Shakesfear/Alpenfahrt](https://github.com/Shakesfear/Alpenfahrt) | AlpenRide: Swiss simulator on swisstopo data | Unreal; TypeScript | FTMS, FE-C | 0 | none | 2026-12-21 | 2026-12-23 | 2026-12-23 | 138/138 | active | P (-) | no |
| [imaagleb/graveloop](https://github.com/imaagleb/graveloop) | Godot virtual island with gravel roads and jumps | Godot; GDScript | FTMS | 0 | none | 2026-12-07 | 2026-12-19 | 2026-12-19 | 136/136 | active | P (-) | no |
| [ir3456/road-renderer](https://github.com/ir3456/road-renderer) | OutRun-style pseudo-3D road driven by GPX, with ghost | web; JavaScript | FTMS, FE-C, ANT+, HR | 1 | none | 2026-10-12 | 2026-12-03 | 2026-12-03 | 121/121 | active | P (-) | no |
| [arjunasbow/SkyCycle](https://github.com/arjunasbow/SkyCycle) | 3D worlds with six-rider road races and group rides | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 0 | none | 2026-11-11 | 2026-12-31 | 2026-12-31 | 113/113 | active | P (-) | no |
| [bryant-lim/ride-jerai](https://github.com/bryant-lim/ride-jerai) | Kayuh: real Malaysian climbs on a smart trainer | web; JavaScript | FTMS, FE-C, ANT+, cadence/CSC, power meter, HR | 0 | none | 2026-12-26 | 2027-01-02 | 2027-01-02 | 101/101 | active | P (-) | no |
| [michalrewak/trainer-game](https://github.com/michalrewak/trainer-game) | Wasteland Rider: Polish post-apocalyptic buggy game powered by legs | Godot; GDScript | FTMS | 0 | none | 2026-03-30 | 2026-11-30 | 2026-11-29 | 100/100 | active | P (-) | no |
| [jeroenhut/GarageFiets](https://github.com/jeroenhut/GarageFiets) | Open-source indoor cycling app: ride any GPX route on your smart trainer in a 3D world built from OpenStreetMap. Free, local, no subscription. | web; Python | FTMS, HR | 0 | GPL-3.0 | 2026-12-18 | 2026-12-30 | 2026-12-30 | 95/95 | active | P (-) | no |
| [jsdylhw/rider-tracker](https://github.com/jsdylhw/rider-tracker) | Chinese route planning, Street View riding and FIT management | web; Python | FTMS, cadence/CSC, HR | 13 | MIT | 2026-04-08 | 2026-12-19 | 2026-09-10 | 93/193 | active | P (-) | no |
| [yak-shaving-club/loop-kicker-journey](https://github.com/yak-shaving-club/loop-kicker-journey) | Avatar flies an animated sky while following a power workout | web; JavaScript | PM5, cadence/CSC, HR | 0 | none | 2026-11-07 | 2026-12-06 | 2026-12-06 | 92/92 | active | P (-) | no |
| [martillostudio/taylor-zwift](https://github.com/martillostudio/taylor-zwift) | Spanish SwiftUI Zwift-style app, SIM and ERG | Swift | FTMS, HR | 0 | GPL-3.0 | 2026-11-18 | 2026-11-30 | 2026-11-30 | 83/83 | active | P (-) | no |
| [manju89jay/ride-virtual-world](https://github.com/manju89jay/ride-virtual-world) | Hedgerow: personal offline virtual cycling world | TypeScript | FTMS, power meter, HR | 0 | none | 2026-10-09 | 2026-10-14 | 2026-10-14 | 71/71 | active | P (-) | no |
| [Marre-t-eau/velom-3d](https://github.com/Marre-t-eau/velom-3d) | French Godot .NET cycling simulator | Godot; C# | FTMS, HR | 0 | none | 2026-10-08 | 2026-11-16 | 2026-11-16 | 67/67 | active | P (-) | no |
| [chrisdamkat/onyva-virtual](https://github.com/chrisdamkat/onyva-virtual) | No README: chaingang (paceline) simulator | TypeScript | FTMS (code search) | 0 | custom | 2026-12-12 | 2026-12-30 | 2026-12-18 | 61/61 | active | P (-) | no |
| [Reiji-Nishiyama/lacets](https://github.com/Reiji-Nishiyama/lacets) | Japanese app recreating famous climbs and GPX routes | web; TypeScript | FTMS, HR | 0 | none | 2026-10-11 | 2026-10-25 | 2026-10-25 | 60/60 | active | P (-) | no |
| [gary-vladimir/Road-Bike-Wahoo-Simulator](https://github.com/gary-vladimir/Road-Bike-Wahoo-Simulator) | Realistic Riding local app compatible with STRAVA. FREE ROUVY + SWIFT alternative. | web; TypeScript | Bluetooth trainer/bike | 0 | none | 2026-09-16 | 2026-12-24 | 2026-12-24 | 58/58 | active | P (-) | no |
| [AnthonyDupontPMT/bikecake](https://github.com/AnthonyDupontPMT/bikecake) | French pastry-themed 3D world with races against virtual riders or friends | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-12-19 | 2026-12-21 | 2026-12-21 | 57/57 | active | P (-) | no |
| [MartinJM1312/velotrace](https://github.com/MartinJM1312/velotrace) | French GPX to generated 3D world; README says stage 1 in progress | Godot; Rust | FTMS, cadence/CSC | 0 | none | 2026-10-12 | 2026-10-13 | 2026-10-13 | 57/57 | active | P (-) | no |
| [LoranMaes/rivid-cycling-game](https://github.com/LoranMaes/rivid-cycling-game) | Rivid: an indoor cycling game for smart trainers. three.js client, Rust Bluetooth bridge. | TypeScript | HR | 0 | custom | 2026-11-16 | 2026-11-29 | 2026-11-29 | 57/57 | active | P (-) | no |
| [hansdeboer2001/Wattze](https://github.com/hansdeboer2001/Wattze) | Wattze Ride is een 2D zijaanzicht-wielerspel: je rijdt echte parcoursen (met hoogteprofiel) op een hometrainer of via vermogenssimulatie, terwijl de o | web; Python | FTMS, power meter, HR | 0 | none | 2026-11-05 | 2026-12-27 | 2026-12-27 | 57/57 | active | P (-) | no |
| [chen-ye/gtbike-vi-cye](https://github.com/chen-ye/gtbike-vi-cye) | Trainer watts become bicycle speed in GTA VI, with Sterzo steering | web; Rust | FTMS, HR | 1 | none | 2026-12-22 | 2026-12-29 | 2026-12-29 | 53/53 | active | P (-) | no |
| [GregoryPotdevin/home-trainer-games](https://github.com/GregoryPotdevin/home-trainer-games) | 3D arcade games for smart trainers | web; TypeScript | FTMS | 0 | none | 2026-12-16 | 2026-12-27 | 2026-12-26 | 51/51 | active | P (-) | no |
| [elek34ka/cycle-indoors](https://github.com/elek34ka/cycle-indoors) | ERG or simulation rides along a GPS course | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 1 | none | 2026-10-17 | 2026-12-27 | 2026-12-27 | 49/49 | active | P (-) | no |
| [gtatsu33/gpx-vcycl](https://github.com/gtatsu33/gpx-vcycl) | Japanese iPad GPX virtual ride | web; JavaScript | FTMS, HR | 0 | none | 2026-05-01 | 2026-11-02 | 2026-11-02 | 47/109 | active | P (-) | no |
| [bendeca/golden-hour-ride](https://github.com/bendeca/golden-hour-ride) | Browser cycling ride proof of concept (Three.js) | web; HTML | FTMS, HR | 1 | MIT | 2026-11-24 | 2026-11-30 | 2026-11-30 | 45/45 | active | P (-) | no |
| [hrafnkell/bikeboi](https://github.com/hrafnkell/bikeboi) | Side-scrolling circuit game with a best-lap ghost | web; TypeScript | HR | 0 | AGPL-3.0 | 2026-10-06 | 2026-11-02 | 2026-11-02 | 42/42 | active | P (-) | no |
| [Akshin/racer](https://github.com/Akshin/racer) | Two-bike head-to-head event installation | web; TypeScript | ANT+, cadence/CSC | 0 | none | 2026-08-29 | 2026-10-23 | 2026-10-23 | 40/40 | active | P (-) | no |
| [windowmoon/EkagenCycling](https://github.com/windowmoon/EkagenCycling) | GPX to OpenStreetMap-based 3D world on desktop | Rust | FTMS, cadence/CSC, power meter, HR | 0 | Apache-2.0 | 2026-12-30 | 2027-01-01 | 2027-01-01 | 39/39 | active | P (-) | no |
| [dbronnikov/bikes](https://github.com/dbronnikov/bikes) | BayRide: 3D Bay Area worlds on iOS, macOS and Android | web; Kotlin | FTMS, FE-C, ANT+, PM5, cadence/CSC, power meter, HR | 0 | none | 2026-12-24 | 2027-01-02 | 2027-01-02 | 37/37 | active | P (-) | no |
| [MixMaat/wanted-ride](https://github.com/MixMaat/wanted-ride) | Dutch neon chase game, predecessor of GTBVI | web; HTML | FTMS | 0 | none | 2026-11-30 | 2026-12-16 | 2026-12-16 | 35/35 | active | P (-) | no |
| [artmanlinux/trenazer](https://github.com/artmanlinux/trenazer) | Slovenian single-file ride of own recorded routes | HTML | FTMS | 0 | none | 2026-11-28 | 2027-01-01 | 2027-01-01 | 34/34 | active | P (-) | no |
| [qwsae10/pedal-the-world](https://github.com/qwsae10/pedal-the-world) | No README: Street View game for an exercise bike touchscreen | JavaScript | Bluetooth bike sensor (code) | 0 | none | 2026-11-11 | 2026-12-23 | 2026-12-23 | 33/33 | active | P (-) | no |
| [karimwoods-debug/FreeBike](https://github.com/karimwoods-debug/FreeBike) | Poly Pedal: offline low-poly 3D world | web; TypeScript | FTMS, ANT+, cadence/CSC, power meter, HR | 0 | none | 2026-11-18 | 2027-01-01 | 2027-01-01 | 30/30 | active | P (-) | no |
| [quentinfoubert-create/Aixroadbike](https://github.com/quentinfoubert-create/Aixroadbike) | French street-photo rides with slope resistance, no API key | web; HTML | FTMS, power meter | 0 | none | 2026-12-17 | 2027-01-01 | 2027-01-01 | 30/30 | active | P (-) | no |
| [raff-codes/peleton-racer](https://github.com/raff-codes/peleton-racer) | Unofficial 3D cycling game for the Peloton Bike tablet: your real watts, low-poly worlds, household profiles and ghost racing. Expo + React Three Fibe | TypeScript | not stated in the part read | 0 | GPL-3.0 | 2026-10-27 | 2026-10-28 | 2026-10-28 | 29/29 | active | P (-) | no |
| [FredrikJDahlberg/freevelo](https://github.com/FredrikJDahlberg/freevelo) | Workout app and Stelvio ride for the Tacx Flux 2 | web; Swift | FTMS, power meter, HR | 1 | Apache-2.0 | 2026-12-02 | 2026-12-30 | 2026-12-19 | 28/28 | active | P (-) | no |
| [mikeb747/EndlessHorizon](https://github.com/mikeb747/EndlessHorizon) | Synthwave procedural 3D ride with structured workouts | web; TypeScript | FTMS, cadence/CSC, HR | 1 | none | 2026-11-26 | 2026-12-26 | 2026-12-26 | 27/27 | active | P (-) | no |
| [MyusiZ3/RideXP_URP_Desktop](https://github.com/MyusiZ3/RideXP_URP_Desktop) | Interactive 3D bicycle racing simulator built with Unity URP and Arduino hardware integration for stationary bikes. (This only Desktop Ver) | Unity; C# | HR | 0 | none | 2026-09-07 | 2026-09-08 | 2026-09-08 | 26/26 | active | P (-) | no |
| [eddyfusely-sketch/routeroller](https://github.com/eddyfusely-sketch/routeroller) | Ride Strava segments and past activities with real gradient | web; JavaScript | FTMS, HR | 0 | none | 2026-11-30 | 2026-12-08 | 2026-12-08 | 23/23 | active | P (-) | no |
| [LadaF/cycling-route-trainer](https://github.com/LadaF/cycling-route-trainer) | Program for controlling smart cycling trainers on courses creating from track files (e.g., GPX). | web; Python | FTMS, HR | 0 | MIT | 2026-11-04 | 2026-11-04 | 2026-11-04 | 23/23 | active | P (-) | no |
| [dwilkie81/jitensha](https://github.com/dwilkie81/jitensha) | Vibe coded cyle trainer Japanese revision app | web; TypeScript | FTMS | 0 | none | 2026-12-22 | 2026-12-29 | 2026-12-29 | 22/22 | active | P (-) | no |
| [geargineer/ride-any-gpx](https://github.com/geargineer/ride-any-gpx) | Ride any gpx-file on osm-topo with a smarttrainer (in my case a daum ergobike) | Python | HR | 0 | MIT | 2026-12-27 | 2026-12-31 | 2026-12-31 | 22/22 | active | P (-) | no |
| [donataso/RideScape](https://github.com/donataso/RideScape) | GPX rides with map and Street View | web; TypeScript | FTMS, ANT+, HR | 0 | AGPL-3.0 | 2026-12-07 | 2026-12-26 | 2026-12-26 | 19/19 | active | P (live) | no |
| [hudsonx1123/hud_iron_virtual_cycling](https://github.com/hudsonx1123/hud_iron_virtual_cycling) | Traditional Chinese browser trainer ride with GPX | web; JavaScript | FTMS, HR | 2 | custom | 2026-10-23 | 2026-11-01 | 2026-11-01 | 19/19 | active | P (-) | no |
| [Arjan-N/deadpedal](https://github.com/Arjan-N/deadpedal) | Co-op zombie-survival cycling prototype, LAN 2 to 6 players | Godot; GDScript | FTMS, FE-C, ANT+, power meter | 0 | none | 2026-10-18 | 2026-10-21 | 2026-10-21 | 18/18 | active | P (-) | no |
| [TymovanRijn/ridecore](https://github.com/TymovanRijn/ridecore) | Free, open-source indoor cycling: races against AI teams on real routes, structured workouts and workout mini-games for your smart trainer. Rust + Bev | Rust | FTMS, HR | 0 | GPL-3.0 | 2026-10-15 | 2026-10-23 | 2026-10-23 | 18/18 | active | P (-) | no |
| [geromey/watthattan](https://github.com/geromey/watthattan) | Chrome extension that connects a Bluetooth smart trainer to the game Bike Around NYC | JavaScript | FTMS, ANT+, HR | 0 | MIT | 2026-12-24 | 2026-12-24 | 2026-12-24 | 18/18 | active | P (live) | no |
| [mongo56/VeloGenesis](https://github.com/mongo56/VeloGenesis) | Procedural neon cycling worlds for Bluetooth smart trainers. Synthwave roads that fork, ghost races, draft packs and ERG workouts (Godot 4 / C#) | Godot; C# | FTMS, FE-C, ANT+, HR | 0 | MIT | 2026-10-27 | 2026-10-29 | 2026-10-29 | 18/18 | active | P (rel) | no |
| [R1v3rNL/Velodrome](https://github.com/R1v3rNL/Velodrome) | 3D velodrome with AI riders: scratch, points and Madison races | web; TypeScript | ANT+, cadence/CSC, HR | 0 | none | 2026-12-15 | 2027-01-01 | 2027-01-01 | 17/17 | active | P (-) | no |
| [jonas-de-cuisinez-pour-bebe/massif](https://github.com/jonas-de-cuisinez-pour-bebe/massif) | French Unreal ride on a 1970s volcanic island | Unreal; C++ | FTMS | 0 | MIT | 2026-12-23 | 2026-12-24 | 2026-12-24 | 17/17 | active | P (live) | no |
| [catatwo/bike-game](https://github.com/catatwo/bike-game) | A neon cycling game for Bluetooth indoor bikes and smart trainers (FTMS). Linux, Docker, keyboard only. | Godot; GDScript | FTMS, HR | 0 | MIT | 2026-09-29 | 2026-12-29 | 2026-12-29 | 16/16 | active | P (-) | no |
| [daltonanthony14-spec/garage-cycling-hero-unity](https://github.com/daltonanthony14-spec/garage-cycling-hero-unity) | Unity port of a personal trail ride | Unity; C# | FTMS, HR | 0 | none | 2026-11-29 | 2026-11-30 | 2026-11-30 | 16/16 | active | P (-) | no |
| [ffigueroa11/keiser-dashboard](https://github.com/ffigueroa11/keiser-dashboard) | Spanish Keiser M3i telemetry with virtual routes | web; Vue | HR | 0 | MIT | 2026-11-04 | 2026-11-17 | 2026-11-17 | 16/16 | active | P (live) | no |
| [lobmaierleo/Tornante](https://github.com/lobmaierleo/Tornante) | Free, open source indoor cycling app for smart trainers. macOS and Windows. Works with Zwift Cog and Click. | web; Rust | FTMS, ANT+, HR | 1 | AGPL-3.0 | 2026-12-26 | 2027-01-01 | 2026-12-30 | 16/16 | active | P (rel) | no |
| [lucaferraro91/Velo-Sim](https://github.com/lucaferraro91/Velo-Sim) | German browser GPX ride in a generated 3D world | Unreal; TypeScript | FTMS, FE-C, power meter, HR | 0 | none | 2026-10-31 | 2026-11-07 | 2026-11-07 | 15/15 | active | P (live) | no |
| [indora-world/indora](https://github.com/indora-world/indora) | Godot cycling game with hills felt through the trainer | Godot; GDScript | FTMS, HR | 3 | AGPL-3.0 | 2026-12-28 | 2027-01-01 | 2027-01-01 | 15/15 | active | P (rel) | no |
| [TecnoMas-Engineering/cyclist-rs-indoor-bike-simulator-](https://github.com/TecnoMas-Engineering/cyclist-rs-indoor-bike-simulator-) | Rust simulator: real routes with synchronised video | Rust | FTMS, FE-C, ANT+, cadence/CSC, HR | 0 | GPL-3.0 | 2026-12-25 | 2026-12-31 | 2026-12-31 | 14/14 | active | P (rel+live) | no |
| [NoahParschill/wattwanderer](https://github.com/NoahParschill/wattwanderer) | Indoor-Radfahren durch echte Landschaften: GPX rein, 3D-Strecke raus, Rollentrainer per Bluetooth. | web; JavaScript | FTMS, HR | 0 | none | 2026-12-14 | 2026-12-15 | 2026-12-15 | 14/14 | active | P (-) | no |
| [HelmutQualtinger/circuitus-eur](https://github.com/HelmutQualtinger/circuitus-eur) | 3D race round Rome EUR, DE/EN/IT | web; JavaScript | FTMS, power meter, HR | 0 | none | 2026-12-08 | 2026-12-10 | 2026-12-10 | 14/14 | active | P (live) | no |
| [Redbreva/Golden-Hour-Riding](https://github.com/Redbreva/Golden-Hour-Riding) | Based off the code in https://github.com/jamiemarsland/golden-hour-ride, but standalone rather than browser based and PC/Mac capable | web; JavaScript | FTMS, power meter | 0 | MIT | 2026-11-24 | 2026-11-27 | 2026-11-27 | 13/13 | active | P (rel+live) | no |
| [bayashishi0615-hub/michi_ride](https://github.com/bayashishi0615-hub/michi_ride) | Japanese free beta: pick start and goal on a map and ride it | web; HTML | FTMS, ANT+, power meter, HR | 1 | none | 2026-12-26 | 2026-12-27 | 2026-12-27 | 13/13 | active | P (live) | no |
| [tluong-mr/veloroute](https://github.com/tluong-mr/veloroute) | GPX rides on macOS (MapKit 3D) and web | web; JavaScript | FTMS, ANT+, power meter, HR | 0 | none | 2026-12-25 | 2026-12-30 | 2026-12-29 | 12/12 | active | P (rel+live) | no |
| [Fredobear/Trenazer-Hamburg](https://github.com/Fredobear/Trenazer-Hamburg) | Polish simulator of the IRONMAN Hamburg bike course | web; JavaScript | FTMS, ANT+, HR | 0 | none | 2026-11-28 | 2026-12-26 | 2026-12-26 | 12/12 | active | P (live) | no |
| [ivory0815/sleipnir](https://github.com/ivory0815/sleipnir) | German 3D routes and GPX; README says never tested on a real trainer | web; TypeScript | FTMS, FE-C, ANT+, cadence/CSC, HR | 0 | MIT | 2027-01-01 | 2027-01-01 | 2027-01-01 | 12/12 | active | P (-) | no |
| [fischerjooo/swayspoke](https://github.com/fischerjooo/swayspoke) | A Bluetooth indoor cycling console and 3D racing game with webcam steering for the Sportstech SX600. | web; JavaScript | FTMS | 0 | none | 2026-12-19 | 2026-12-21 | 2026-12-21 | 12/12 | active | P (live) | no |
| [tomfry/bikar](https://github.com/tomfry/bikar) | Free, open-source indoor cycling app for Mac and an alternative to Zwift: ERG workouts, races, group rides and rivals who talk back, in a retro 3D wor | Swift | HR | 1 | Apache-2.0 | 2026-12-30 | 2026-12-30 | 2026-12-30 | 12/12 | active | P (live) | no |
| [eliotpechdi-wq/home-trainer-gpx](https://github.com/eliotpechdi-wq/home-trainer-gpx) | Rouler un parcours GPX sur un home-trainer FTMS (Bluetooth web) | web; JavaScript | FTMS, HR | 0 | none | 2026-12-20 | 2026-12-28 | 2026-12-28 | 12/12 | active | P (-) | no |
| [gabriellanderqa/pedala-brasil](https://github.com/gabriellanderqa/pedala-brasil) | Brazilian routes with simulated climbs, wind and altitude | web; TypeScript | FTMS, FE-C, ANT+, power meter, HR | 0 | none | 2026-12-19 | 2026-12-19 | 2026-12-19 | 12/12 | active | P (live) | no |
| [HelmutQualtinger/vegas-3d](https://github.com/HelmutQualtinger/vegas-3d) | Las Vegas Strip 3D with ergometer ride (three.js) | web; HTML | Bluetooth trainer/bike | 0 | none | 2026-12-26 | 2026-12-28 | 2026-12-27 | 12/12 | active | P (live) | no |
| [leisure-Y101/VR-Immersive-Campus-Cycling](https://github.com/leisure-Y101/VR-Immersive-Campus-Cycling) | Chinese PICO 4 VR ride: trainer power sets playback speed of a panoramic campus video | Unity; C# | trainer power over Bluetooth | 1 | none | 2026-11-04 | 2026-12-14 | 2026-12-14 | 11/11 | active | P (-) | no |
| [CarloLj/tornavelo-releases](https://github.com/CarloLj/tornavelo-releases) | Windows downloads of Tornavelo, an indoor cycling game | - | Bluetooth trainer/bike | 0 | none | 2026-11-29 | 2026-12-28 | 2026-12-11 | 11/11 | active | P (rel+live) | no |
| [tensorturtle/metacycle](https://github.com/tensorturtle/metacycle) | Open source, open world cycling simulator with extreme realism | Unreal; Python | FTMS, ANT+, power meter | 15 | MIT | 2025-02-01 | 2027-01-01 | 2027-01-01 | 5/27 | active | P (-) | no |
| [alexkibler/spokes-godot](https://github.com/alexkibler/spokes-godot) | 2D roguelike cycling game | Godot; GDScript | FTMS | 1 | none | 2026-02-25 | 2026-12-23 | 2026-12-23 | 3/152 | active | P (-) | no |
| [TongLi-Galaxy/multi-rider-virtual-cycling](https://github.com/TongLi-Galaxy/multi-rider-virtual-cycling) | Chinese desktop MVP for 1 to 8 trainers: power tests and fixed-route races | Python | FTMS, FE-C, cadence/CSC, power meter, HR | 1 | none | 2026-06-10 | 2026-09-22 | 2026-09-22 | 1/12 | active | P (-) | no |
| [Robindavey/VeloWorld](https://github.com/Robindavey/VeloWorld) | GPX plus LiDAR to generated 3D simulation | Unreal; C++ | not stated in the part read | 0 | none | 2026-03-13 | 2026-04-22 | 2026-04-22 | 0/16 | slow | P (-) | no |
| [tomgaa/power-ride](https://github.com/tomgaa/power-ride) | Godot .NET virtual bike project | Godot; C# | FTMS | 0 | none | 2025-11-16 | 2026-01-24 | 2026-01-24 | 0/27 | slow | P (-) | no |
| [MarcelMertens/zombie-cyclist](https://github.com/MarcelMertens/zombie-cyclist) | German 2D game fleeing a zombie horde at trainer speed | TypeScript | FTMS (CLAUDE.md) | 0 | none | 2026-06-08 | 2026-06-21 | 2026-06-21 | 0/11 | slow | P (-) | no |
| [mostlyclicks/vectorvelo](https://github.com/mostlyclicks/vectorvelo) | No README: arcade trainer game | HTML | FTMS (code) | 0 | none | 2026-06-21 | 2026-06-21 | 2026-06-21 | 0/13 | slow | P (live) | no |
| [alexkibler/spokes](https://github.com/alexkibler/spokes) | Phaser original of Spokes, archived | web; TypeScript | FTMS, HR | 0 | custom | 2026-02-19 | 2026-02-25 | 2026-02-25 | 0/175 | slow | P (-) | no; ARCHIVED |
| [mattserrao/bikefree2](https://github.com/mattserrao/bikefree2) | Native Godot rewrite of bikefree | Godot; GDScript | FTMS, HR | 0 | none | 2026-11-28 | 2026-11-29 | 2026-11-29 | 10/10 | active | E (-) | no |
| [Catrick-cpu/velocity](https://github.com/Catrick-cpu/velocity) | Rust local-first 3D riding app | web; Rust | FTMS, ANT+ | 0 | MIT | 2026-11-14 | 2026-11-14 | 2026-11-14 | 10/10 | active | E (live) | no |
| [jakehobbick/pedal-survivors](https://github.com/jakehobbick/pedal-survivors) | Horde-survival game where power fires weapons | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 0 | none | 2026-11-14 | 2026-11-16 | 2026-11-16 | 10/10 | active | E (live) | no |
| [FrancescoRanghetti/Zwiftfree](https://github.com/FrancescoRanghetti/Zwiftfree) | Italian ride on real Ticino roads over swisstopo | web; TypeScript | FTMS, FE-C, HR | 0 | none | 2026-11-15 | 2026-11-20 | 2026-11-20 | 8/8 | active | E (-) | no |
| [RaunakDey/pedal-league](https://github.com/RaunakDey/pedal-league) | Browser highway race against five rivals using a crank sensor | web; HTML | Bluetooth trainer/bike | 0 | none | 2026-12-20 | 2026-12-21 | 2026-12-21 | 8/8 | active | E (live) | no |
| [NederJR/IndoorGPX](https://github.com/NederJR/IndoorGPX) | Portuguese GPX-to-gradient map ride | web; TypeScript | FTMS, HR | 0 | none | 2026-10-05 | 2026-10-09 | 2026-10-09 | 8/8 | active | E (-) | no |
| [erix/bike-simulator](https://github.com/erix/bike-simulator) | 3D smart-bike ride over the Dolomites Bike Day passes: Campolongo, Falzarego and Valparola | web; JavaScript | FTMS, power meter | 1 | MIT | 2026-12-26 | 2026-12-27 | 2026-12-27 | 8/8 | active | E (-) | no |
| [esetera/riverloop](https://github.com/esetera/riverloop) | A scenic browser cycling game for stationary bikes, with Bluetooth cadence and heart rate. | web; TypeScript | cadence/CSC, HR | 0 | MIT | 2026-11-10 | 2026-12-11 | 2026-11-14 | 8/8 | active | E (-) | no |
| [ad4rz/PixelRide---Virtual-Cycling](https://github.com/ad4rz/PixelRide---Virtual-Cycling) | Polish pixel-art virtual ride | Godot; GDScript | FTMS, power meter, HR | 0 | none | 2026-12-05 | 2026-12-07 | 2026-12-07 | 6/6 | active | E (-) | no |
| [Bevan2004/unity-cycling-simulator](https://github.com/Bevan2004/unity-cycling-simulator) | Unity multiplayer cycling demo with live Bluetooth test | Unity; C# | Bluetooth trainer/bike | 0 | none | 2026-09-13 | 2026-09-15 | 2026-09-15 | 6/6 | active | E (-) | no |
| [krajinov/alpine-gauntlet](https://github.com/krajinov/alpine-gauntlet) | 3D survival cycling roguelike: real or simulated bike watts drive a 30-minute alpine climb through rockfall, chasms and predator chases. | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-12-30 | 2027-01-01 | 2027-01-01 | 6/6 | active | E (-) | no |
| [Geoffrey-17/gpx-trainer](https://github.com/Geoffrey-17/gpx-trainer) | French offline GPX riding desktop app | web; JavaScript | FTMS, FE-C, ANT+, power meter, HR | 0 | none | 2026-11-27 | 2026-11-27 | 2026-11-27 | 6/6 | active | E (-) | no |
| [mindphluxnet/Homeloop](https://github.com/mindphluxnet/Homeloop) | Ride your own outdoor routes on an indoor trainer. | web; Kotlin | FTMS, cadence/CSC, power meter, HR | 2 | GPL-3.0 | 2026-12-13 | 2026-12-14 | 2026-12-14 | 6/6 | active | E (rel) | no |
| [its837/awesome-workout-world](https://github.com/its837/awesome-workout-world) | A home screen and Christmas walk/ride-athon game for a family's Peloton Bike or Tread. Made to be set up with an AI. Not made by, approved by, or know | web; JavaScript | not stated in the part read | 1 | MIT | 2026-11-19 | 2026-11-25 | 2026-11-25 | 6/6 | active | E (live) | no |
| [Tornhoof/UnrealCycling](https://github.com/Tornhoof/UnrealCycling) | Photorealistic Unreal Engine 5.9 cycling simulator with a .NET Bluetooth bridge | Unreal; Python | FTMS | 0 | MIT | 2026-11-28 | 2026-12-12 | 2026-12-12 | 5/5 | active | E (-) | no |
| [matheusbuniotto/token-riders](https://github.com/matheusbuniotto/token-riders) | Pedal a real bike to power Claude Code. Webcam cadence, a 3D race game, and hand-sign approvals. Claude Code plugin. | web; HTML | cadence/CSC | 0 | MIT | 2026-12-14 | 2026-12-14 | 2026-12-14 | 5/5 | active | E (-) | no |
| [pthorsen26/oslo-dawn-patrol-sim](https://github.com/pthorsen26/oslo-dawn-patrol-sim) | Real 35.8 km Oslo loop in browser 3D | web; HTML | FTMS, power meter, HR | 0 | custom | 2026-12-30 | 2027-01-01 | 2027-01-01 | 5/5 | active | E (live) | no |
| [limings/WindTraceRide](https://github.com/limings/WindTraceRide) | Ride through three worlds with a Bluetooth exercise bike on Android. Try without a bike. Unity 6 source available for personal, noncommercial use. | Unity; C# | FTMS, cadence/CSC | 1 | custom | 2026-10-05 | 2026-11-25 | 2026-11-25 | 5/5 | active | E (rel) | no |
| [PaShelUK/arcane-courier](https://github.com/PaShelUK/arcane-courier) | Hands-free spin-bike courier game | web; JavaScript | HR | 0 | none | 2027-01-01 | 2027-01-01 | 2027-01-01 | 5/5 | active | E (-) | no |
| [gerardjlynn/armed-cyclist](https://github.com/gerardjlynn/armed-cyclist) | First-person shooter you pedal: a browser game driven by a Wahoo KICKR smart trainer | web; HTML | Bluetooth trainer/bike | 0 | none | 2026-12-19 | 2026-12-19 | 2026-12-19 | 5/5 | active | E (live) | no |
| [laserkestrel/FreeTurbo-Descenders](https://github.com/laserkestrel/FreeTurbo-Descenders) | A smart turbo trainer and mod for Descenders for Windows PC | C# | ANT+, cadence/CSC, power meter, HR | 0 | custom | 2026-10-07 | 2026-10-16 | 2026-10-16 | 5/5 | active | E (rel) | no |
| [daltonanthony14-spec/garage-cycling-hero](https://github.com/daltonanthony14-spec/garage-cycling-hero) | design and build a indoor cycling game baes around the areas I ride in order to improve my fitness on my local trails. | web; HTML | FTMS, HR | 0 | none | 2026-11-28 | 2026-11-29 | 2026-11-29 | 5/5 | active | E (live) | no |
| [1paulobarbosa/pedal-sa](https://github.com/1paulobarbosa/pedal-sa) | Cadence sensor makes CJ pedal at your pace in GTA San Andreas | web; TypeScript | FTMS, ANT+, cadence/CSC | 0 | MIT | 2026-12-03 | 2026-12-08 | 2026-12-08 | 4/4 | active | E (-) | no |
| [kubet/openpack.bike](https://github.com/kubet/openpack.bike) | Open-source indoor cycling game in the browser. Smart trainers, power, heart rate, custom GPX maps, races and workouts. | web; TypeScript | FTMS, cadence/CSC, power meter, HR | 1 | AGPL-3.0 | 2026-12-30 | 2027-01-01 | 2027-01-01 | 4/4 | active | E (live) | no |
| [ndroo/toronto-sim](https://github.com/ndroo/toronto-sim) | Ride a 3D Toronto built from City of Toronto open data on your exercise bike's screen (Android, three.js) | web; JavaScript | FTMS, cadence/CSC, power meter, HR | 2 | MIT | 2026-12-11 | 2026-12-11 | 2026-12-11 | 4/4 | active | E (-) | no |
| [Versa-Design/ZSim](https://github.com/Versa-Design/ZSim) | ZSim: open-source 3D indoor-cycling simulator for Zycle smart bikes (Unity 6, Windows and Android). Apache 2.0. | Unity; C# | HR | 3 | Apache-2.0 | 2026-12-17 | 2026-12-18 | 2026-12-18 | 4/4 | active | E (rel+live) | no |
| [micmer-git/camilla-ride](https://github.com/micmer-git/camilla-ride) | App di ciclismo indoor 3D stile Zwift (PWA) con tema Camilla | web; TypeScript | FTMS, power meter, HR | 0 | none | 2026-11-01 | 2026-11-01 | 2026-11-01 | 4/4 | active | E (live) | no |
| [dirk1978/rideworld-public](https://github.com/dirk1978/rideworld-public) | The public version of the Rideworld cycle training app platform | web; JavaScript | FTMS, FE-C, ANT+, cadence/CSC, power meter, HR | 0 | AGPL-3.0 | 2026-11-26 | 2026-12-24 | 2026-12-24 | 4/4 | active | E (rel) | no |
| [karunmuthukumar-oss/streetride-ftms](https://github.com/karunmuthukumar-oss/streetride-ftms) | Single-file Street View indoor cycling | web; HTML | FTMS, HR | 0 | MIT | 2027-01-01 | 2027-01-01 | 2027-01-01 | 3/3 | active | E (-) | no |
| [matthiasprobst/veloverse](https://github.com/matthiasprobst/veloverse) | Small Godot free-roam cycling prototype with map builder | Godot; GDScript | FTMS, power meter, HR | 0 | custom | 2026-12-24 | 2026-12-24 | 2026-12-24 | 3/3 | active | E (-) | no |
| [ayrtondumas/perso.ayride](https://github.com/ayrtondumas/perso.ayride) | Indoor cycling in the browser, on ayride.tonton.company | web; JavaScript | FTMS | 0 | none | 2026-12-24 | 2026-12-24 | 2026-12-24 | 3/3 | active | E (-) | no |
| [GregoryPotdevin/home-trainer-opus-games](https://github.com/GregoryPotdevin/home-trainer-opus-games) | Seven playable French 3D pedalling games | web; JavaScript | FTMS, power meter | 0 | none | 2026-12-21 | 2026-12-21 | 2026-12-21 | 3/3 | active | E (live) | no |
| [GCGH159/cycling-2d-power-boost](https://github.com/GCGH159/cycling-2d-power-boost) | 2D cycling game with BLE power meter and ESP32 virtual trainer bridge | web; JavaScript | FTMS, cadence/CSC, power meter, HR | 0 | none | 2026-12-04 | 2026-12-05 | 2026-12-05 | 3/3 | active | E (-) | no |
| [chrisp-adm/wattscape-demo](https://github.com/chrisp-adm/wattscape-demo) | German 3D cycle and row demo of a fuller app that is not in this repo | web; HTML | FTMS, ANT+, HR | 0 | none | 2027-01-01 | 2027-01-01 | 2027-01-01 | 3/3 | active | E (live) | no |
| [CycleStop/cyclestop](https://github.com/CycleStop/cyclestop) | Chinese open-core cycling client; cloud services and premium content are private | web; TypeScript | FTMS, cadence/CSC, HR | 0 | Apache-2.0 | 2026-12-30 | 2027-01-01 | 2027-01-01 | 3/3 | active | E (live) | no |
| [Plasius/cycling-sim-demo](https://github.com/Plasius/cycling-sim-demo) | Indoor cycling through real Budapest streets in Google Street View, driving a smart trainer over Web Bluetooth. Built with Claude Code. | web; JavaScript | FTMS | 0 | none | 2026-12-14 | 2026-12-14 | 2026-12-14 | 2/2 | active | E (-) | no |
| [Tommysherif/VR-Cycling](https://github.com/Tommysherif/VR-Cycling) | Unity VR ride through five looping routes | Unity; C# | FTMS, cadence/CSC, HR | 1 | none | 2026-12-25 | 2026-12-25 | 2026-12-25 | 2/2 | active | E (-) | no |
| [wattlands/wattlands](https://github.com/wattlands/wattlands) | Indoor cycling simulator in Unreal Engine 5 (macOS) | Unreal; C++ | FTMS, ANT+, cadence/CSC, HR | 0 | custom | 2026-12-27 | 2026-12-30 | 2026-12-30 | 2/2 | active | E (rel+live) | no |
| [ilyasgdo/open-cycling-](https://github.com/ilyasgdo/open-cycling-) | French Unity multiplayer simulator plan; 2 commits | Unity; C# | FTMS, FE-C, ANT+, cadence/CSC | 0 | none | 2026-12-03 | 2026-12-13 | 2026-12-13 | 2/2 | active | E (-) | no |
| [Duskfinger/borne](https://github.com/Duskfinger/borne) | 43 known climbs plus GPX on a 3D map | JavaScript | FTMS, HR | 0 | MIT | 2026-12-30 | 2026-12-31 | 2026-12-31 | 2/2 | active | E (rel) | no |
| [junet-1/Cadence](https://github.com/junet-1/Cadence) | German two-rider Godot simulator, 2 commits | Godot; Python | FTMS, HR | 0 | none | 2026-10-27 | 2026-10-27 | 2026-10-27 | 2/2 | active | E (-) | no |
| [mpl1018/flappy-wheels](https://github.com/mpl1018/flappy-wheels) | Cycling-powered Flappy Bird. KICKR CORE 2: 1 Hz, up to 10 Hz Race Mode (Bluetooth supported by Wahoo for Zwift only). | JavaScript | power meter | 0 | none | 2026-11-12 | 2026-11-12 | 2026-11-12 | 2/2 | active | E (live) | no |
| [2329222351-tech/BikeERG](https://github.com/2329222351-tech/BikeERG) | Chinese ERG suite with video climbs and ghost battles | web; Kotlin | FTMS, cadence/CSC, HR | 0 | none | 2026-12-15 | 2026-12-15 | 2026-12-15 | 2/2 | active | E (rel) | no |
| [joema-m/littlema.github.io](https://github.com/joema-m/littlema.github.io) | Chinese cadence-sensor 2D cycling game | web; TypeScript | cadence/CSC | 0 | none | 2026-12-31 | 2026-12-31 | 2026-12-31 | 2/2 | active | E (live) | no |
| [matsuo-koya/tanken-ride](https://github.com/matsuo-koya/tanken-ride) | Japanese roguelike where gradient is enemy weight | web; HTML | FTMS, FE-C, ANT+, power meter | 1 | MIT | 2026-10-16 | 2026-10-17 | 2026-10-17 | 2/2 | active | E (live) | no |
| [PhilippMundhenk/RideQuest](https://github.com/PhilippMundhenk/RideQuest) | A cycling RPG for an ESP32-instrumented ergometer - single-page PWA served from Home Assistant, driven by live cadence, power and heart rate | web; HTML | HR | 0 | none | 2026-09-20 | 2026-09-20 | 2026-09-20 | 2/2 | active | E (-) | no |
| [booleam/ridenow](https://github.com/booleam/ridenow) | Chinese local-first app with route, climb and stage simulation | web; TypeScript | FTMS, FE-C, cadence/CSC, power meter, HR | 0 | MIT | 2026-12-23 | 2026-12-23 | 2026-12-23 | 1/1 | active | E (-) | no |
| [blackandwhitehat/grand-theft-velo](https://github.com/blackandwhitehat/grand-theft-velo) | Grand Theft Velo: ride GTA 6 on a real bike. A smart trainer, steering sensor and gamepad become one PS5 controller over Remote Play. | Python | FTMS, ANT+, cadence/CSC, power meter, HR | 4 | AGPL-3.0 | 2026-11-25 | 2026-11-26 | 2026-11-26 | 1/1 | active | E (live) | no |
| [Catrick-cpu/velodroma](https://github.com/Catrick-cpu/velodroma) | 3D rides plus social platform, single commit | web; TypeScript | HR | 0 | none | 2026-11-16 | 2026-11-16 | 2026-11-16 | 1/1 | active | E (-) | no |
| [onelouder/peloton-nomad-sky](https://github.com/onelouder/peloton-nomad-sky) | Native 60 FPS OpenGL ES 3.0 procedural universe (Nomad Sky), fantasy moonscape (Lunar Ride), and Ride Hub launcher for Peloton Bike+ | Kotlin | HR | 0 | MIT | 2026-12-12 | 2026-12-12 | 2026-12-12 | 1/1 | active | E (rel) | no |
| [tsuemura/cadence-dungeon](https://github.com/tsuemura/cadence-dungeon) | Japanese dungeon game moved by pedal cadence | web; TypeScript | Bluetooth trainer/bike | 0 | none | 2025-09-07 | 2025-09-21 | 2025-09-21 | 0/5 | dormant | E (-) | no |
| [jsattler/wattsup](https://github.com/jsattler/wattsup) | WATTS UP Is a smart trainer-powered, arcade browser game. | web; Svelte | Bluetooth trainer/bike | 3 | MIT | 2025-10-02 | 2025-10-12 | 2025-10-12 | 0/3 | dormant | E (live) | no |
| [johnjazzi/open-velo](https://github.com/johnjazzi/open-velo) | Terminal app for workouts and GPX routes | Python | FTMS, ANT+, cadence/CSC, power meter, HR | 1 | GPL-3.0 | 2026-05-27 | 2026-05-27 | 2026-05-27 | 0/2 | slow | E (-) | no |
| [Gwen-83/Home_Trainer](https://github.com/Gwen-83/Home_Trainer) | No README: French Unity trainer simulator | C# | FTMS (docs) | 0 | none | 2026-03-04 | 2026-03-07 | 2026-03-07 | 0/5 | slow | E (-) | no |

### Inferences
- The closest relatives of akusters/virtual-run are RunningLudique, PeakRun, jogging, Trakorama, trailrun-3D, runsync-treadmill, Running-app- and Scrun.
- For a race driven by steps rather than belt speed, the most relevant inputs are foot pod or watch (virtual-run, PeakRun, RunningLudique, runsync-treadmill, trisport-gimnasio, openvelorun, neve-motion) and motion sensing (Scrun).

### Gaps
- This is a sample, not a census. Most searches returned hundreds of hits and only the 50 most recently updated (repositories) or first 100 (code) were read.
- The cycling table was filtered less strictly than running and rowing. Some entries are mainly workout apps with a light route or group-ride element (for example wattroom and VeloForge), so check any single one before quoting it.
- "Licence: none" means GitHub detected no licence. Some READMEs may state terms elsewhere.
- Hacker News, Reddit and itch.io were covered by four web searches only, which gave few new repos.

## Is each one active?

### Takeaway
Yes, almost all: 317 active, 17 slow, 2 dormant. The dates and counts are in the tables. Because so many are only weeks old, "active" says little about whether they will last.

### Cited Findings
- Not active among running: [lilfire/PulseRealm](https://github.com/lilfire/PulseRealm) (2026-03-24), [jackxuhong/free_ride](https://github.com/jackxuhong/free_ride) (2026-04-19), [duc-huy-1802/Hack-the-AM](https://github.com/duc-huy-1802/Hack-the-AM) (2026-04-19), [basvandesande/Re-RunApp](https://github.com/basvandesande/Re-RunApp) (2026-02-12).
- Archived: [alexkibler/spokes](https://github.com/alexkibler/spokes); its Godot successor is [alexkibler/spokes-godot](https://github.com/alexkibler/spokes-godot).
- Forks ahead of their parent: [jamiemarsland/golden-hour-ride](https://github.com/jamiemarsland/golden-hour-ride) (53 stars, created 2026-11-11, 42 forks) has [lukaspatschil/golden-hour-ride](https://github.com/lukaspatschil/golden-hour-ride), 210 commits ahead and 122 behind, and [MCWiener101/Randonneur](https://github.com/MCWiener101/Randonneur), 18 ahead and 37 behind. [vstoms/averoy-bike](https://github.com/vstoms/averoy-bike) and [Redbreva/Golden-Hour-Riding](https://github.com/Redbreva/Golden-Hour-Riding) say they build on it without being GitHub forks.

### Inferences
- Golden Hour Ride is the one clear seed project in this sweep: several unrelated owners derived their own ride from it.

### Gaps
- Fork comparison was done only for seven golden-hour-ride forks. Forks of other projects were not compared.

## Which look like real working projects?

### Takeaway
131 of 336 meet the W rule. For running, the best-evidenced are PeakRun, Scrun and Trakorama. GPX Ride World, jogging, virtual-run and RunningLudique look substantial but miss the rule.

### Cited Findings
- Running, strongest: [filBern/PeakRun](https://github.com/filBern/PeakRun) (live demo, 110 commits), [rlaalswo1222/Scrun](https://github.com/rlaalswo1222/Scrun) (releases, 1,077 commits), [zagor256/Trakorama](https://github.com/zagor256/Trakorama) (releases, README says tested on Nvidia Shield).
- Running, substantial but short of the rule: [clk1408-byte/bike-trainer](https://github.com/clk1408-byte/bike-trainer) (618 commits; no release or live link detected), [akusters/virtual-run](https://github.com/akusters/virtual-run) (live, 14 commits), [hkiam/jogging](https://github.com/hkiam/jogging) (releases, 13 commits), [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) (102 commits with unit and end-to-end tests, no README), [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) (hosted copy, 5 commits).
- Rowing, strongest: [maximum-trainer/virtualrow](https://github.com/maximum-trainer/virtualrow) (2,440 commits since July), [falkue/RowCoach](https://github.com/falkue/RowCoach) (342), [dustin-gamble/wake](https://github.com/dustin-gamble/wake) (live link, 122), [Kohli80/OpenRowMap](https://github.com/Kohli80/OpenRowMap) (127 commits, first published 2027-01-01).
- Cycling under 20 stars, strongest: [openzigs/onyourleft](https://github.com/openzigs/onyourleft), [newkit/OCW](https://github.com/newkit/OCW), [natrontech/wattroom](https://github.com/natrontech/wattroom), [shoedler/wattlands](https://github.com/shoedler/wattlands), [chrisperkles/serpentine](https://github.com/chrisperkles/serpentine), [georgduees/zwoft](https://github.com/georgduees/zwoft), [stammkneipe-dev/voltonaut](https://github.com/stammkneipe-dev/voltonaut).
- New but already above 20 stars: [AyushPandey218/Wanderlap](https://github.com/AyushPandey218/Wanderlap) 81, [digitalducktape/OpenRide](https://github.com/digitalducktape/OpenRide) 56, [jamiemarsland/golden-hour-ride](https://github.com/jamiemarsland/golden-hour-ride) 53, [Lethonium/OpenRadlr](https://github.com/Lethonium/OpenRadlr) 40, [ORQWA/ORQWA](https://github.com/ORQWA/ORQWA) 27, [hmaltawil/veloforge-1](https://github.com/hmaltawil/veloforge-1) 24.
- Projects that admit limits: [ivory0815/sleipnir](https://github.com/ivory0815/sleipnir) says it was never tested on a real trainer; [7coran/RS-Rider](https://github.com/7coran/RS-Rider) says it was tested only with simulated riders; [mlesniew/treadtrail](https://github.com/mlesniew/treadtrail) calls itself early experiments; [San320-maker/Hometrainer-App-Test](https://github.com/San320-maker/Hometrainer-App-Test) was tested mainly with simulated devices.
- The user's own repos turned up too and are left out of the tables: [QuinntyneBrown/ride-one](https://github.com/QuinntyneBrown/ride-one), [QuinntyneBrown/ride](https://github.com/QuinntyneBrown/ride), [QuinntyneBrown/quest](https://github.com/QuinntyneBrown/quest), [QuinntyneBrown/telo-run](https://github.com/QuinntyneBrown/telo-run), [QuinntyneBrown/run-one](https://github.com/QuinntyneBrown/run-one).

### Inferences
- Many commit histories run to hundreds of commits in a few weeks, and several READMEs credit AI coding tools. Commit count is therefore weak evidence of maturity; releases, live demos and stated hardware tests are better.

### Gaps
- No app was opened or run, so "working" rests on repository evidence.

### Near-misses and why excluded

**Suspicious: do not recommend or download.** Eight repos with 54 to 57 stars share one template: a promotional README and a root that holds only README.md, index.html, two SVG images and .github, with no source code. Sampled commit messages in the first three are meaningless ("monitor cleanup", "convert convert #1221") across 408 to 607 commits. This looks like a lure pattern; nothing was downloaded, so malicious intent is not proven.
- [katodoona/bfree-trainer-suite](https://github.com/katodoona/bfree-trainer-suite), [yasmimteaching/fortius-bridge-lite](https://github.com/yasmimteaching/fortius-bridge-lite), [guimrsanto-crypto/DirCon-Gateway-ESP32](https://github.com/guimrsanto-crypto/DirCon-Gateway-ESP32)
- [omnieditor1000-prog/bfree-adaptive-workouts](https://github.com/omnieditor1000-prog/bfree-adaptive-workouts), [NhanLeCT/wired-ant-bridge](https://github.com/NhanLeCT/wired-ant-bridge), [leonardobitca/print-and-pedal-garage](https://github.com/leonardobitca/print-and-pedal-garage), [a20190137/Legacy-Kickr-Virtual-Gearbox](https://github.com/a20190137/Legacy-Kickr-Virtual-Gearbox), [ZELEF-CHAM/big-walk-velocity-override](https://github.com/ZELEF-CHAM/big-walk-velocity-override)

**Gone.** tomlicha/ma-moulinette (French 3D home-trainer app, running planned) was public early in the sweep and returned 404 by the end. Dropped.

**Control, dashboard or workout only, no virtual run or race**
- [danishuzair/virtual-run-dashboard](https://github.com/danishuzair/virtual-run-dashboard): Garmin Virtual Run pace and workout cues, no scene
- [peterbrek/runaway](https://github.com/peterbrek/runaway): Hungarian treadmill app; its README says route running cannot be selected yet
- [Ninjaa009/treadmil](https://github.com/Ninjaa009/treadmil), [walkflow-app/walkflow](https://github.com/walkflow-app/walkflow), [alisenn/stridefree](https://github.com/alisenn/stridefree), [jeffallen19/paincavelab](https://github.com/jeffallen19/paincavelab), [kmoellenhoff/myrun_training](https://github.com/kmoellenhoff/myrun_training): treadmill control
- [srdzdv/five](https://github.com/srdzdv/five): gamified walking display, no virtual route
- [VictorLev/sisyphus](https://github.com/VictorLev/sisyphus), [xy8000/StatsBiker](https://github.com/xy8000/StatsBiker), [samgrowing-star/100K-PACE](https://github.com/samgrowing-star/100K-PACE), [blairj09/lactic](https://github.com/blairj09/lactic): training tools
- [digobh/elliptical](https://github.com/digobh/elliptical): elliptical circuits only

**Bridges and sensors, not experiences**
- [mikeb747/PaceCast](https://github.com/mikeb747/PaceCast) (Android as virtual foot pod), [carlren/zwift-foot-pod](https://github.com/carlren/zwift-foot-pod) (foot-pod firmware), [Zebradil/ftms-bridge](https://github.com/Zebradil/ftms-bridge), [WouterJN/TreadmillBridge](https://github.com/WouterJN/TreadmillBridge), [geromey/pedalconnect](https://github.com/geromey/pedalconnect), [fyyyyy/MultiTron](https://github.com/fyyyyy/MultiTron), [WouterStemgee/rowbridge](https://github.com/WouterStemgee/rowbridge)

**Exercise link missing or not real**
- [Ahmad47eo/RUNSYNC](https://github.com/Ahmad47eo/RUNSYNC): mock-up with a local timer, no sensor
- [jigarjoshi0411/dead-air](https://github.com/jigarjoshi0411/dead-air): zombie treadmill story driven by heart rate, not speed; 2 commits
- [VirgilOvid/AeroStride](https://github.com/VirgilOvid/AeroStride): running plans app, no virtual course found
- [leey00nsu/treadmill-arena](https://github.com/leey00nsu/treadmill-arena), [DMorrisonASC/roblox-treadmill-race](https://github.com/DMorrisonASC/roblox-treadmill-race): objects racing on a game treadmill, no exercise
- [gprata5/regatta-day](https://github.com/gprata5/regatta-day), [NicSten/rowing-game](https://github.com/NicSten/rowing-game): rowing games without a rower
- [Pandey-Shishir/neon-dash](https://github.com/Pandey-Shishir/neon-dash), [Mezee/pocket-runner](https://github.com/Mezee/pocket-runner), [JamesWalton69/Kinetra](https://github.com/JamesWalton69/Kinetra): webcam endless runners where running on the spot does not set the pace, or only adds points
- [fct-droid/WorldQuest](https://github.com/fct-droid/WorldQuest), [idan100m/GoForIt](https://github.com/idan100m/GoForIt): activity-log or step challenges, not a live virtual run

**Too little to judge**
- [NyAndriaX/western-fury-convoy](https://github.com/NyAndriaX/western-fury-convoy) (rower 3D prototype, 1 commit), [florentchevallier/Micro-Rider](https://github.com/florentchevallier/Micro-Rider), [Sabdel77450-blip/Mon-Zwift-perso](https://github.com/Sabdel77450-blip/Mon-Zwift-perso), [agehret/trainer](https://github.com/agehret/trainer), [humphuk/runsync-treadmill](https://github.com/humphuk/runsync-treadmill) (kept in the table, but all 6 commits are from one day)

### Search terms used

Repository search (sorted by recently updated, first 50 each):

- `"web bluetooth" treadmill in:readme,description created:>2026-01-01`
- `"web bluetooth" "smart trainer" in:readme,description created:>2026-01-01`
- `FTMS three.js in:readme,description created:>2026-01-01`
- `GPX three.js run in:readme,description created:>2026-06-01`
- `"virtual run" in:readme,description created:>2026-01-01`
- `"virtual running" in:readme,description created:>2026-01-01`
- `"virtual cycling" in:readme,description created:>2026-01-01`
- `zwift alternative in:readme,description created:>2026-01-01`
- `zwift clone in:readme,description created:>2026-01-01`
- `"like zwift" in:readme,description created:>2026-01-01`
- `ghost race treadmill in:readme,description created:>2026-01-01`
- `echelon bike bluetooth in:readme,description created:>2026-01-01`
- `peloton bike game in:readme,description created:>2026-01-01`
- `"rowing game" in:readme,description created:>2026-01-01`
- `concept2 PM5 game in:readme,description created:>2026-01-01`
- `concept2 bluetooth virtual in:readme,description created:>2026-01-01`
- `FTMS treadmill in:readme,description created:>2026-01-01`
- `FTMS bike game in:readme,description created:>2026-01-01`
- `"indoor cycling" FTMS in:readme,description created:>2026-01-01`
- `FTMS godot in:readme,description`
- `FTMS unity in:readme,description pushed:>2026-01-01`
- `FTMS unreal in:readme,description pushed:>2026-01-01`
- `treadmill game in:readme,description created:>2026-06-01`
- `treadmill VR in:readme,description created:>2026-01-01`
- `"exercise bike" game in:readme,description created:>2026-01-01`
- `"street view" treadmill in:readme,description pushed:>2026-01-01`
- `"street view" cycling trainer in:readme,description pushed:>2026-01-01`
- `walkingpad in:readme,description created:>2026-06-01`
- `跑步机 in:readme,description created:>2026-01-01`
- `骑行台 in:readme,description created:>2025-06-01`
- `虚拟骑行 in:readme,description`
- `トレッドミル in:readme,description created:>2026-01-01`
- `ローラー台 in:readme,description`
- `Laufband in:readme,description created:>2026-01-01`
- `Rollentrainer in:readme,description`
- `"tapis de course" in:readme,description created:>2026-01-01`
- `"home trainer" in:readme,description created:>2026-01-01`
- `"cinta de correr" in:readme,description created:>2026-01-01`
- `rodillo ciclismo in:readme,description pushed:>2026-01-01`
- `러닝머신 in:readme,description`
- `트레드밀 in:readme,description created:>2026-01-01`
- `"беговая дорожка" in:readme,description`
- `велотренажер in:readme,description`
- `велостанок in:readme,description`
- `"fitness machine service" in:readme,description created:>2026-01-01`
- `"indoor bike" "three.js" in:readme,description created:>2026-01-01`
- `"smart bike" game browser in:readme,description created:>2026-01-01`
- `"smart trainer" game in:readme,description created:>2026-01-01`
- `"smart trainer" "virtual world" in:readme,description pushed:>2026-06-30`
- `"smart trainer" gpx 3d in:readme,description pushed:>2026-06-30`
- `"smart trainer" multiplayer in:readme,description pushed:>2026-06-30`
- `"web bluetooth" rowing in:readme,description created:>2026-01-01`
- `"web bluetooth" running cadence in:readme,description created:>2026-01-01`
- `"web bluetooth" cycling race in:readme,description pushed:>2026-06-30`
- `treadmill "three.js" in:readme,description created:>2026-01-01`
- `treadmill video speed sync in:readme,description created:>2026-01-01`
- `treadmill "virtual race" in:readme,description created:>2026-01-01`
- `treadmill bluetooth race multiplayer in:readme,description pushed:>2026-06-30`
- `"foot pod" virtual in:readme,description created:>2026-01-01`
- `"garmin" live pace 3d run in:readme,description created:>2026-06-01`
- `ergometer game in:readme,description created:>2026-01-01`
- `"rowing machine" game in:readme,description created:>2026-01-01`
- `"rowing machine" three.js in:readme,description created:>2026-01-01`
- `"elliptical" bluetooth game in:readme,description created:>2026-01-01`
- `"kickr" virtual ride in:readme,description created:>2026-01-01`
- `tacx virtual in:readme,description created:>2026-01-01`
- `"ant+" virtual cycling in:readme,description pushed:>2026-06-30`
- `"power meter" "virtual ride" in:readme,description pushed:>2026-01-01`
- `"rouvy" alternative in:readme,description created:>2026-01-01`
- `"mywhoosh" in:readme,description created:>2026-06-01`
- `"jog in place" game in:readme,description created:>2026-01-01`
- `"running in place" game webcam in:readme,description created:>2026-01-01`
- `"run in place" game in:readme,description created:>2026-01-01`
- `"desk treadmill" game in:readme,description created:>2026-01-01`
- `"spin bike" in:readme,description created:>2026-01-01`
- `"Schwinn IC4" in:readme,description created:>2026-01-01`
- `keiser bike bluetooth in:readme,description created:>2026-01-01`
- `fitshow in:readme,description created:>2026-01-01`
- `"stationary bike" game in:readme,description created:>2026-01-01`
- `"ワットバイク" OR "スマートトレーナー" in:readme,description`
- `室内サイクリング OR バーチャルサイクリング in:readme,description`
- `智能骑行台 OR 动感单车 in:readme,description created:>2025-06-01`
- `虚拟跑步 OR 线上跑步 in:readme,description`
- `划船机 in:readme,description created:>2025-06-01`
- `"로잉머신" OR "실내 자전거" in:readme,description`
- `Heimtrainer OR Ergometer Spiel in:readme,description created:>2025-06-01`
- `Rudergerät in:readme,description`
- `"vélo d'appartement" OR "vélo connecté" in:readme,description`
- `"bicicleta estática" OR "bici estática" in:readme,description`
- `esteira corrida bluetooth in:readme,description`
- `"rullo" ciclismo bluetooth in:readme,description`
- `loopband OR hometrainer bluetooth in:readme,description`
- `bieżnia OR trenażer in:readme,description created:>2025-06-01`
- `гребной тренажер OR велотренажёр in:readme,description`
- `"ride" "three.js" FTMS in:readme,description created:>2026-06-01 stars:<20`
- `"smart trainer" "three.js" in:readme,description created:>2026-06-01`
- `"smart trainer" godot in:readme,description created:>2026-01-01`
- `"smart trainer" unity in:readme,description created:>2026-01-01`
- `"smart trainer" bots draft in:readme,description created:>2026-06-01`
- `"smart trainer" "street view" in:readme,description created:>2026-01-01`
- `"home trainer" 3D in:readme,description created:>2026-06-01`
- `"web bluetooth" "indoor cycling" 3d in:readme,description created:>2026-06-01`
- `"web bluetooth" treadmill 3d in:readme,description created:>2026-06-01`
- `treadmill "virtual route" in:readme,description created:>2026-01-01`
- `treadmill "street view" walk in:readme,description created:>2026-01-01`
- `treadmill "gpx" virtual in:readme,description created:>2026-01-01`
- `treadmill godot in:readme,description created:>2026-01-01`
- `treadmill "world of warcraft" OR minecraft in:readme,description created:>2026-06-01`
- `"walking pad" game in:readme,description created:>2026-06-01`
- `"virtual treadmill" in:readme,description created:>2026-01-01`
- `"race your" ghost treadmill in:readme,description pushed:>2026-06-30`
- `"concept2" 3d OR game OR race web bluetooth in:readme,description created:>2026-06-01`
- `rower "web bluetooth" race in:readme,description created:>2026-01-01`
- `"rowing" "three.js" bluetooth in:readme,description created:>2026-01-01`
- `rowing ergometer VR OR unity in:readme,description created:>2026-01-01`
- `"cadence sensor" game in:readme,description created:>2026-06-01`
- `"heart rate" bluetooth "race" runner game treadmill in:readme,description created:>2026-06-01`
- `running watch live pace "three.js" in:readme,description created:>2026-06-01`
- `fitpro band steps in:readme,description created:>2026-01-01`
- `"step counter" bluetooth virtual walk in:readme,description created:>2026-01-01`
- `virtual journey steps map walk in:readme,description created:>2026-09-01`
- `running video treadmill "playback speed" in:readme,description created:>2026-01-01`
- `cycling video trainer "playback speed" in:readme,description created:>2026-01-01`
- `"apple watch" treadmill virtual in:readme,description created:>2026-06-01`
- `"oculus" OR "quest 3" cycling trainer in:readme,description created:>2026-06-01`
- `"vision pro" cycling OR treadmill in:readme,description created:>2026-01-01`
- `"RSC" "1814" in:readme,description created:>2026-01-01`
- `跑步机 虚拟 in:readme,description`
- `跑步机 蓝牙 游戏 in:readme,description`
- `骑行台 功率 in:readme,description`
- `ケイデンス Bluetooth in:readme,description`
- `ルームランナー OR エアロバイク in:readme,description`
- `Laufband Bluetooth in:readme,description`
- `Smarttrainer in:readme,description created:>2026-01-01`
- `"home trainer" vélo bluetooth in:readme,description`
- `"tapis roulant" corsa in:readme,description`
- `사이클 로라 OR 스마트로라 in:readme,description`
- `"rodillo inteligente" OR "rodillo" FTMS in:readme,description`
- `"rolo inteligente" OR "bicicleta ergométrica" in:readme,description`
- `тренажер bluetooth FTMS in:readme,description`
- `trenażer rowerowy in:readme,description`
- `"interactieve trainer" OR "fietstrainer" in:readme,description`

Code search (first 100 each):

- `running_speed_and_cadence language:JavaScript`
- `running_speed_and_cadence language:TypeScript`
- `running_speed_and_cadence language:HTML`
- `fitness_machine language:JavaScript`
- `fitness_machine language:TypeScript`
- `fitness_machine language:HTML`
- `treadmill_data language:TypeScript`
- `treadmill_data language:JavaScript`
- `indoor_bike_data language:TypeScript`
- `indoor_bike_data language:JavaScript`
- `indoor_bike_data language:HTML`
- `0x1826 requestDevice`
- `0x1814 requestDevice`
- `0x2ACD language:TypeScript`
- `0x2ACD language:JavaScript`
- `0x2ACD language:HTML`
- `0x2AD2 language:TypeScript`
- `0x2AD2 language:JavaScript`
- `0x2AD2 language:HTML`
- `0x2AD2 language:C#`
- `0x2AD2 language:GDScript`
- `0x2AD2 language:Rust`
- `00001826 language:GDScript`
- `00001826 language:C#`
- `00001826 language:Rust`
- `00001826 language:Swift`
- `00001826 language:Kotlin`
- `00001826 language:Dart`
- `00001826 language:Python`
- `2AD2 language:Swift`
- `2ACD language:Swift`
- `2ACD language:Kotlin`
- `2ACD language:Dart`
- `2ACD language:C#`
- `00001814 language:C#`
- `00001814 language:Kotlin`
- `00001814 language:Dart`
- `1814 CBUUID language:Swift`
- `0x2AD1 requestDevice`
- `ce060000-43e5-11e4-916c-0800200c9a66 language:TypeScript`
- `ce060000-43e5-11e4-916c-0800200c9a66 language:JavaScript`
- `ce060030-43e5-11e4-916c-0800200c9a66 language:HTML`
- `FitnessMachine language:GDScript`
- `0bf669f1-45f2-11e7-9598-0800200c9a66`
- `treadmill_data language:HTML`
- `rower_data language:TypeScript`
- `rower_data language:JavaScript`
- `cross_trainer_data requestDevice`
- `step_climber_data requestDevice`
- `running_speed_and_cadence THREE`
- `fitness_machine THREE.Scene`
- `0x1826 THREE.PerspectiveCamera`
- `fitness_machine gpx language:TypeScript`
- `0x2AD9 language:GDScript`
- `0x2AD9 language:Python`
- `0x2ACD language:Python`
- `0x2A53 language:Python`
- `2A53 language:GDScript`
- `fitness_machine 跑步机`
- `fitness_machine トレッドミル`
- `fitness_machine Laufband`
- `fitness_machine tapis`
- `fitness_machine cinta`

Other methods: other public repos by the owners of good hits; forks of jamiemarsland/golden-hour-ride; web searches for Show HN, Reddit, itch.io and github.io posts.
