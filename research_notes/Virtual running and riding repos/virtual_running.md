# Virtual running, walking and treadmill games on public GitHub

Research date 2027-01-01 (local). All metadata came from GitHub's GraphQL API that evening; dates are UTC, so a few read 2027-01-02. "Latest commit" is the committer date at the tip of the default branch. "Licence: none" means GitHub detected no licence, so the code is public but not openly licensed. READMEs were read in full or in excerpt, not run; features are the authors' claims.

Tiers: **active** = default-branch commit since 2026-07-01; **slow** = last commit in 2026 H1; **dormant** = older.

## Which repos exist, and is each one active?

### Takeaway
116 third-party repositories were confirmed (87 active, 13 slow, 16 dormant), plus two of the user's own. Nearly all active ones have 0 to 3 stars; the well-starred projects are mostly dormant or are controller bridges rather than virtual running apps.

### Cited Findings

Each row's source is the linked repository (README or, where stated, source files) plus the GitHub API.

#### A. Closest to the references: a 3D world or race driven by real pace

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [akusters/virtual-run](https://github.com/akusters/virtual-run) | REFERENCE. First-person view of any GPX route at your treadmill pace; a timed GPX becomes a runner to race with a live gap, plus other people on the course | Browser (Three.js); JavaScript | Garmin watch in Virtual Run mode (BLE RSC 0x1814 + HR), FTMS treadmill, manual fallback | 1 | none | 2026-12-28 | 14 | 2026-12-28 | active | no / no |
| [filBern/PeakRun](https://github.com/filBern/PeakRun) | 3D trail-running game with races against virtual runners, energy/attacks, career seasons and a projector mode | Browser (three.js r170 bundled); JavaScript | iFit/FitPro, FTMS, FitShow and other treadmills; BLE footpods (Stryd, Zwift RunPod, Garmin); HR; bikes | 0 | GPL-3.0 | 2026-12-31 | 110 | 2026-12-31 | active | no / no |
| [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) | French treadmill game: flee a monster, race your ghost, 3-lane arcade runner, real-route journey (Brussels to Paris) with Street View postcards. No README; described from its design spec | Browser PWA (Three.js); TypeScript | Zwift/NPE Runn sensor over Web Bluetooth (FTMS, RSC fallback); simulator | 0 | none | 2026-11-28 | 102 | 2026-11-28 | active | no / no |
| [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) | Run or cycle real English landscapes (LiDAR/OSM/weather); 36 rebuilt race courses including London Marathon and fell races; ghosts and friends' rooms | Browser (WebGL 2), Node server for rooms; JavaScript | Treadmill or footpod over BLE; smart trainer, HR, ANT+ | 0 | MIT | 2026-12-28 | 5 | 2026-12-28 | active | no / no |
| [humphuk/runsync-treadmill](https://github.com/humphuk/runsync-treadmill) | Treadmill PWA with speed-synced POV video and a Three.js world with GPX 3D courses and a ghost pacer | Browser PWA (Three.js); JavaScript | Zwift RunPod or Garmin FR245 Virtual Run (RSC 0x1814); HR strap | 0 | none | 2026-11-26 | 6 | 2026-11-26 | active | no / no |
| [Robert2562/iRun](https://github.com/Robert2562/iRun) | Personal virtual treadmill app: 3D seafront loop, workouts, ghost pacer, voice coach | Browser; HTML | Garmin watch in Virtual Run mode over Web Bluetooth, or typed speed | 0 | none | 2026-12-31 | 7 | 2027-01-01 | active | no / no |
| [Chris3Five/trailrun-3D](https://github.com/Chris3Five/trailrun-3D) | First-person 3D trail running with photo textures; a timed GPX import puts a "Race day" marker of your past self on the road | Browser PWA (Three.js r187); JavaScript | FTMS treadmill (SHUA A5); FTMS trainer | 0 | none | 2026-12-29 | 8 | 2026-12-29 | active | no / no |
| [Chris3Five/trailrun](https://github.com/Chris3Five/trailrun) | Earlier single-file version of TrailRun | Browser PWA (own 3D engine); HTML | FTMS treadmill | 0 | none | 2026-11-30 | 1 | 2026-11-30 | active | no / no |
| [bigreddog/sole-runner](https://github.com/bigreddog/sole-runner) | 3D mountain-trail companion with articulated runner and workouts | Browser (Three.js); JavaScript | FTMS treadmill (Sole F85), HR | 0 | none | 2026-11-11 | 4 | 2026-11-11 | active | no / no |
| [hkiam/jogging](https://github.com/hkiam/jogging) | Photoreal generated landscapes with fellow runners who match your pace, a rival ahead, ghost of your best run, GPX import | macOS, iPad, Android (Unity 6); C# | FTMS/FitShow treadmill, HR strap | 1 | MIT | 2026-10-03 | 13 | 2026-10-03 | active | no / no |
| [dfeldman/dandyhorse](https://github.com/dfeldman/dandyhorse) | Multiuser exergaming platform; games include Night Racer (race three rivals, your pace is the throttle) and Kingdom Trek RPG; real past sessions as opponents, bot players | Browser + server; TypeScript | FTMS treadmill or trainer via Web Bluetooth bridge, HR | 0 | none | 2026-10-21 | 104 | 2026-10-21 | active | no / no |
| [clk1408-byte/bike-trainer](https://github.com/clk1408-byte/bike-trainer) | GPX Ride World: real roads in 3D alone or in a group, with guided runs and a ghost. Bike-first, treadmill supported | Android + browser (three.js); HTML | Treadmill speed (read-only), smart trainers, HR | 0 | AGPL-3.0 | 2027-01-02 | 618 | 2027-01-02 | active | no / no |
| [vro3/tour-de-home-public](https://github.com/vro3/tour-de-home-public) | Indoor cycling and treadmill app; GPX/FIT courses, scenic mode, race your previous attempt as a ghost | Browser; TypeScript | FTMS equipment; simulator | 2 | MIT | 2026-10-17 | 5 | 2026-10-17 | active | no / no |
| [unconstituted/overreach-core](https://github.com/unconstituted/overreach-core) | Engine for a sci-fi story RPG ridden on a trainer or run on a treadmill; author says the Bluetooth code has not met real hardware | Browser (3D placeholder art); TypeScript | BLE treadmill + footpod, trainer, HR; simulator | 0 | none | 2026-11-17 | 16 | 2026-11-17 | active | no / no |
| [ericschirmer/treadmill-world](https://github.com/ericschirmer/treadmill-world) | "Run in virtual worlds": walk through a GLB world. No README; verified from index.html | Browser (three.js); HTML | FTMS treadmill via Web Bluetooth; demo slider | 0 | none | 2026-12-15 | 13 | 2026-12-15 | active | no / no |
| [srdzdv/five](https://github.com/srdzdv/five) | "Walking Arena" big-screen stadium track with sprints, coaching and kaiju | Browser (Three.js); HTML | FTMS walking pad (Urevo), speed control | 1 | none | 2026-12-26 | 11 | 2026-12-31 | active | no / no |
| [maxscharwath/run-world](https://github.com/maxscharwath/run-world) | 3D runner on FIT-derived courses (Central Park, Lausanne). Only the Vite template README; verified from file tree and BLE code | Browser (React, three.js); TypeScript | BLE running sensor (RSC 0x2A53) and HR | 0 | none | 2025-03-18 | 0 | 2025-03-18 | dormant | no / no |

#### B. Real routes, Street View, maps and speed-synced video

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [cheyuan1115/pano-runner](https://github.com/cheyuan1115/pano-runner) | Self-hosted Street View runner with own WebGL renderer, triple-screen, VR, AI guide | Browser + self-hosted server; JavaScript | FTMS treadmill direct, QZ over OSC, microphone footstep cadence, VR hand swing, slider | 3 | MIT | 2026-09-19 | 209 | 2026-12-02 | active | no / no |
| [fuerstenberg/walk-the-world](https://github.com/fuerstenberg/walk-the-world) | Walk through Google Street View at the pace of your steps | macOS native; Swift | FTMS walking pad | 0 | GPL-3.0 | 2026-12-15 | 7 | 2026-12-15 | active | no / no |
| [andboson/pitpat](https://github.com/andboson/pitpat) | Walk Mapillary photo streets, generated OSM 3D streets, or a 3D lake loop | Go program + browser; Go | PitPat treadmill over BLE | 0 | MIT | 2026-12-23 | 69 | 2026-12-24 | active | no / no |
| [liquinto/loopband](https://github.com/liquinto/loopband) | Plan a real walking route; 3D map with live light/weather, postcards and achievements | Browser (Supabase accounts); PLpgSQL | FTMS and Citysports treadmills | 0 | none | 2026-12-28 | 12 | 2026-12-28 | active | no / no |
| [theovil1/tapiroute](https://github.com/theovil1/tapiroute) | Walk real routes 1:1 across stages on a live 3D map, with live races between friends | iPhone/iPad (Expo) + Rust API; TypeScript | FTMS treadmill | 1 | MIT | 2026-11-19 | 155 | 2026-12-23 | active | no / no |
| [modoismyname/treadmill-walk-3d](https://github.com/modoismyname/treadmill-walk-3d) | 3D walk between Korean subway stations on OSM data | Browser; JavaScript | Manual: set the same speed as the treadmill | 0 | none | 2026-12-07 | 30 | 2026-12-07 | active | no / no |
| [wdubilly/drwil_walk](https://github.com/wdubilly/drwil_walk) | Mixed-reality walk through Pune or Doha while on a treadmill | Browser WebXR (Quest 3) + PC; TypeScript | Manual: speed set by controller, no Bluetooth in v0.1 | 0 | none | 2026-11-12 | 460 | 2026-11-27 | active | no / no |
| [gmbcrazy/earthrunner](https://github.com/gmbcrazy/earthrunner) | Run anywhere on Earth with map navigation and AI audio guide. Repo's main language is HTML and README describes the prototype; the Cesium blog describes a Cesium for Unreal app | Unreal prototype (per Cesium); repo mostly site; HTML | Treadmill speed (method not stated in README) | 0 | MIT | 2026-09-05 | 29 | 2026-09-05 | active | no / no |
| [mlesniew/treadtrail](https://github.com/mlesniew/treadtrail) | Plays amateur first-person videos at treadmill speed and matches incline from GPX/FIT | Browser; HTML | FTMS treadmill (Domyos Run500) | 0 | none | 2026-12-30 | 46 | 2026-12-30 | active | no / no |
| [mlesniew/virtual-run-player](https://github.com/mlesniew/virtual-run-player) | YouTube virtual-run player synced to GPS tracks | Browser; HTML | Manual speed entry | 0 | none | 2026-12-21 | 1 | 2026-12-21 | active | no / no |
| [zagor256/Trakorama](https://github.com/zagor256/Trakorama) | Route video at your running speed, GPX incline, virtual opponents (steady, matched, or ghost) and leaderboard | Android TV + browser; HTML | Domyos or FTMS treadmill, HR | 0 | GPL-3.0 | 2027-01-01 | 34 | 2027-01-01 | active | no / no |
| [losmateo2/openvelorun](https://github.com/losmateo2/openvelorun) | 2D virtual routes, GPX import, elevation; deliberately no 3D engine | Browser; TypeScript | FTMS/KICKR RUN treadmill, Garmin Virtual Run (RSC), ANT+ SDM, trainers | 0 | MIT | 2027-01-01 | 4 | 2027-01-01 | active | no / no |
| [bfasula/Virtual-Road](https://github.com/bfasula/Virtual-Road) | Real-life road video played at the speed you ride or run | Browser; JavaScript | BLE run pod (README), smart trainer, HR, cadence | 0 | GPL-3.0 | 2027-01-01 | 114 | 2027-01-01 | active | no / no |
| [RCovington/VirtualTrailRun](https://github.com/RCovington/VirtualTrailRun) | Scenic YouTube trail videos with AI head-bob tracking of effort | Browser; JavaScript | Front camera head tracking | 0 | none | 2026-02-06 | 0 | 2026-02-06 | slow | no / no |
| [basvandesande/Re-RunApp](https://github.com/basvandesande/Re-RunApp) | GPX routes and video simulated on a treadmill | Windows, Android (.NET MAUI); C# | BLE treadmill, HR | 3 | MIT | 2026-02-12 | 0 | 2026-02-12 | slow | no / no |
| [kauttoj/TreadmillApp](https://github.com/kauttoj/TreadmillApp) | Video player whose play rate follows treadmill speed | Desktop Python; Python | Webcam reads the treadmill's digit display | 3 | none | 2026-01-15 | 0 | 2026-01-15 | slow | no / no |
| [ganeshapp/VO2Max](https://github.com/ganeshapp/VO2Max) | Virtual routes, workouts and ghosts for run or ride | Android (Flutter); Dart | FTMS treadmill or bike, HR | 0 | MIT | 2026-12-26 | 3 | 2026-12-26 | active | no / no |
| [ganeshapp/sub3-zapp](https://github.com/ganeshapp/sub3-zapp) | Indoor running: virtual runs and structured workouts | Android (Flutter); Dart | FTMS treadmill, RSC sensor (e.g. Garmin), HR | 0 | MIT | 2026-08-23 | 4 | 2026-08-23 | active | no / no |
| [silverhouse3/trailrunner](https://github.com/silverhouse3/trailrunner) | Outdoor GPX routes on a NordicTrack X32i, with ghost racing | Browser PWA + local bridge; JavaScript | iFit treadmill bridge, FTMS, HR | 0 | custom/unrecognised | 2026-11-04 | 31 | 2026-11-04 | active | no / no |
| [ciarancoffey/gpx-runner](https://github.com/ciarancoffey/gpx-runner) | Treadmill console replacement with GPX map runs | Android console + Python server; Kotlin | iFit treadmill's own belt | 0 | Apache-2.0 | 2026-10-26 | 6 | 2026-10-26 | active | no / no |
| [jackxuhong/pulse-run](https://github.com/jackxuhong/pulse-run) | Treadmill console app with programs and GPX routes | Android console; Kotlin | FitPro USB treadmill, HR | 0 | MIT | 2026-12-30 | 19 | 2026-12-30 | active | no / no |
| [failfortestes2020/esteira](https://github.com/failfortestes2020/esteira) | Virtual walk on an interactive map | Windows + browser panel; HTML | FTMS treadmill | 0 | none | 2026-12-22 | 61 | 2026-12-22 | active | no / no |
| [shenphenchoedron-hue/Artilody-Multisport-Endurance-Trainer](https://github.com/shenphenchoedron-hue/Artilody-Multisport-Endurance-Trainer) | Multi-sport endurance trainer including treadmill runs | Desktop (Qt 6); C++ | FTMS treadmill, trainers, PM5, HR | 1 | GPL-3.0 | 2026-11-21 | 150 | 2026-11-21 | active | no / no |
| [lizzyb72/Strolo](https://github.com/lizzyb72/Strolo) | Walks a chosen route street by street in Mapillary while you keep pace | Browser; HTML | None: you keep pace with it | 0 | MIT | 2026-04-26 | 0 | 2026-04-26 | slow | no / no |
| [shanselman/ScenicSpin](https://github.com/shanselman/ScenicSpin) | BeltScape/PedalScape: catalogue of scenic route videos for walking pads and bikes | Browser PWA; JavaScript | None for walking (BLE cadence is bike only) | 28 | none | 2026-11-17 | 13 | 2026-11-17 | active | no / no |
| [lilfire/PulseRealm](https://github.com/lilfire/PulseRealm) | Realms: race up to 8 with leaderboard, Street View walk, YouTube trail, route, co-op dungeon | Browser dashboard + .NET server + Wear OS client; TypeScript | Smartwatch steps and HR | 0 | none | 2026-03-24 | 0 | 2026-04-03 | slow | no / no |
| [Moving-AI/virtual-walk](https://github.com/Moving-AI/virtual-walk) | Walk Google Street View by acting out walking; best-known project here | Desktop Python (PoseNet + LSTM); Python | Webcam pose | 172 | MIT | 2020-10-02 | 0 | 2022-11-21 | dormant | no / no |
| [azu/running-on-streetview](https://github.com/azu/running-on-streetview) | Run on the spot to move along Google Street View | Browser; TypeScript | Webcam motion | 22 | MIT | 2020-09-13 | 0 | 2020-09-13 | dormant | no / no |
| [andrewloable/treadmill-streetview](https://github.com/andrewloable/treadmill-streetview) | Street View walk from a treadmill tachometer | Windows/Go-style PC app + browser; HTML | Arduino reading treadmill tacho | 0 | GPL-3.0 | 2018-05-27 | 0 | 2018-05-27 | dormant | no / no |

#### C. Treadmill and walking games, quests and VR

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [cyrano-janus/pitpat-game](https://github.com/cyrano-janus/pitpat-game) | DEADRUN: first-person zombie chase where your gap to the horde depends only on belt speed | Browser + local service; TypeScript | PitPat walking pad over BLE | 0 | none | 2026-12-17 | 9 | 2026-12-17 | active | no / no |
| [alex-noel/walkpadead](https://github.com/alex-noel/walkpadead) | Zombie survival driven 1:1 by belt speed; Quest prototype | macOS, Quest (Unity); C# | KingSmith X21 via Rust SDK; simulator | 0 | none | 2026-11-09 | 1 | 2026-11-09 | active | no / no |
| [jigarjoshi0411/dead-air](https://github.com/jigarjoshi0411/dead-air) | 30-minute zombie radio thriller with heart-rate zone targets | Browser; JavaScript | BLE HR strap (not speed); manual mode | 0 | MIT | 2026-06-24 | 0 | 2026-06-24 | slow | no / no |
| [YousefShams/treadmill-game](https://github.com/YousefShams/treadmill-game) | Chase game with haptic enemies behind you; early prototype | iOS (SwiftUI); Swift | Phone accelerometer steps | 0 | none | 2026-12-13 | 1 | 2026-12-13 | active | no / no |
| [zchalmers/cardio-quest-public](https://github.com/zchalmers/cardio-quest-public) | Endless runner whose world speed is the machine speed, with multiplayer race code | Flutter/Flame; Dart | FTMS treadmill, bike, cross trainer, rower; HR | 0 | none | 2026-11-18 | 1 | 2026-11-18 | active | no / no |
| [viruztt/WalkQuest](https://github.com/viruztt/WalkQuest) | 12 story maps with landmarks, loot, encounters and XP at real treadmill speed | Browser; JavaScript | FTMS treadmill, FitShow fallback, simulator | 0 | none | 2026-11-15 | 3 | 2026-11-15 | active | no / no |
| [mapepema/walkhome](https://github.com/mapepema/walkhome) | Camino Frances journey with quests, cards and a household leaderboard | Self-hosted Raspberry Pi + browser; TypeScript | FTMS treadmill | 0 | MIT | 2026-11-21 | 5 | 2026-11-21 | active | no / no |
| [Ahuge/walk-to-mordor](https://github.com/Ahuge/walk-to-mordor) | Walk Middle-earth on a live map with fog of war | Python daemon + browser; Python | FTMS walking pad | 0 | none | 2026-10-30 | 105 | 2026-10-30 | active | no / no |
| [engeltra/there-and-walking-again](https://github.com/engeltra/there-and-walking-again) | Bilbo's route to the Lonely Mountain at 25:1 (built on KeiranY/PitPat-WebBT) | Browser; JavaScript | PitPat walking pad via Web Bluetooth | 0 | Unlicense | 2026-12-09 | 17 | 2026-12-09 | active | no / no |
| [citrondon/schrittstadt](https://github.com/citrondon/schrittstadt) | Pixel-art city builder grown by treadmill distance | Browser + Python; Pixel Watch companion; JavaScript | Manual speed; optional phone/watch sync | 0 | MIT | 2026-12-16 | 14 | 2026-12-16 | active | no / no |
| [paulbeerkens/mining-game](https://github.com/paulbeerkens/mining-game) | Walking Factory: mining/factory game powered by walking | ESP32-C5 + Python simulator; Python | FTMS treadmill | 0 | none | 2026-12-30 | 10 | 2026-12-30 | active | no / no |
| [its837/awesome-workout-world](https://github.com/its837/awesome-workout-world) | Merry Miles: Christmas walk/ride-athon game for one family's Peloton | Browser + Android shell; JavaScript | Peloton Tread/Bike sensors; simulator | 1 | MIT | 2026-11-25 | 6 | 2026-11-25 | active | no / no |
| [GolfForge/golfforge](https://github.com/GolfForge/golfforge) | Golf simulator where you can walk the course on a treadmill | Desktop (C++); C++ | FTMS treadmill; launch monitors | 18 | AGPL-3.0 | 2026-06-19 | 0 | 2026-06-19 | slow | no / no |
| [lunelDev/RunToTheMoon](https://github.com/lunelDev/RunToTheMoon) | Story game: a space boy walks to the Moon with your steps | Unity; C# | ESP32 BLE step/speed sensor | 1 | none | 2026-06-07 | 0 | 2026-06-07 | slow | no / no |
| [Dragon-kanji/romeria-connectors](https://github.com/Dragon-kanji/romeria-connectors) | Connector kit for Romeria, a pilgrim walking game; the game itself is not in this repo | Node.js; TypeScript | FTMS treadmills, RSC footpod, declared speed | 0 | Apache-2.0 | 2026-11-26 | 2 | 2026-11-26 | active | no / no |
| [HardHeadHackerHead/andamile-app](https://github.com/HardHeadHackerHead/andamile-app) | Andamile: run ancient Rome etc. Repo holds site and device profiles; first release "coming soon" | Windows (not released); HTML | Treadmill, HR (planned profiles) | 0 | none | 2026-12-29 | 15 | 2026-12-29 | active | no / no |
| [abel123code/SpillTeaLeh](https://github.com/abel123code/SpillTeaLeh) | 3D first-person Singapore run that unlocks gossip videos; README does not document a sensor | Browser (React Three Fiber); TypeScript | Not documented | 0 | none | 2026-01-25 | 0 | 2026-01-25 | slow | no / no |
| [luca-bianchiano/vr-fitness-treadmill](https://github.com/luca-bianchiano/vr-fitness-treadmill) | Claims VR multiplayer treadmill running; single commit, standard React scaffold | Browser; TypeScript | Claimed treadmill sync, unverified | 1 | none | 2025-11-07 | 0 | 2025-11-07 | dormant | no / no |
| [ShreerakshaKalluraya/ARVR_MINI](https://github.com/ShreerakshaKalluraya/ARVR_MINI) | TredFit WebXR scene for treadmill exercise | Browser WebXR; JavaScript | "User movement", method not specified | 1 | none | 2024-11-19 | 0 | 2024-11-19 | dormant | no / no |
| [ckemere/UnityTreadmillVR](https://github.com/ckemere/UnityTreadmillVR) | Unity software for treadmill VR (empty README) | Unity; C# | Treadmill, details undocumented | 0 | none | 2019-03-23 | 0 | 2019-03-23 | dormant | no / no |
| [Saodus/HikingSimulator](https://github.com/Saodus/HikingSimulator) | Immersive walking simulator, bachelor's thesis | Quest 3 + Unity 6; C# | Treadmill | 0 | none | 2025-09-09 | 0 | 2025-09-09 | dormant | no / no |
| [CASHamilton/AstroRunVR](https://github.com/CASHamilton/AstroRunVR) | VR run for ISS astronauts, FLL project | Windows VR; ASP | Treadmill (input not documented) | 1 | MPL-2.0 | 2019-02-02 | 0 | 2019-02-02 | dormant | no / no |
| [ANT-Shane/AntPlus-Racer](https://github.com/ANT-Shane/AntPlus-Racer) | Animated race between ANT+ sources, e.g. rower vs treadmill vs bike | Windows; C# | ANT+ sensors | 16 | custom/unrecognised | 2014-10-14 | 0 | 2014-10-14 | dormant | no / no |

#### D. Real walking as the controller for existing games or VR

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [Arkkis/gtasa-treadmill](https://github.com/Arkkis/gtasa-treadmill) | CJ walks routes across San Andreas at your belt speed | GTA San Andreas mod; C++ | NPE Runn sensor over BLE | 0 | MIT | 2026-12-10 | 2 | 2026-12-10 | active | no / no |
| [thomasjbarrett82/treadmill-mods](https://github.com/thomasjbarrett82/treadmill-mods) | Bridge plus mods for GTA V, GTA IV, Skyrim SE and Cyberpunk | Windows game mods; C# | iFit treadmill over BLE | 0 | MIT | 2027-01-01 | 30 | 2027-01-01 | active | no / no |
| [damnit-damian/WalkLevel-by-damnit.com.pl](https://github.com/damnit-damian/WalkLevel-by-damnit.com.pl) | Walking presses W, running Shift+W, with levels, trail and online ranking | Windows (Tauri); Rust | KingSmith or FTMS treadmill | 0 | GPL-3.0 | 2026-12-21 | 60 | 2027-01-01 | active | no / no |
| [AntonyPerez0/walka-addon](https://github.com/AntonyPerez0/walka-addon) | Walk while playing WoW; counts steps and draws your character's road | Windows/Mac app + WoW addon; Python | BLE walking pads (listen-only) | 2 | MIT | 2026-12-28 | 222 | 2026-12-28 | active | no / no |
| [adunis/windrunner-walkingpad-](https://github.com/adunis/windrunner-walkingpad-) | WalkingPad control linked to games plus WoW walking addon | Windows + WoW addon; Lua | KingSmith WalkingPad | 0 | MIT | 2026-11-18 | 20 | 2026-11-22 | active | no / no |
| [Duinrahaic/FitOSC](https://github.com/Duinrahaic/FitOSC) | Moves your VRChat avatar at treadmill speed | Windows/Linux desktop; C# | FTMS and branded treadmills | 24 | none | 2026-12-22 | 276 | 2027-01-01 | active | no / no |
| [Raphiiko/VRTI-Releases](https://github.com/Raphiiko/VRTI-Releases) | Release page for VRTI, VR treadmill interface now sold on Steam; no source | Steam app; none | BLE treadmills | 8 | none | 2026-11-19 | 6 | 2026-11-19 | active | no / no |
| [henriquelino/maratron](https://github.com/henriquelino/maratron) | Manual treadmill to Xbox pad or SteamVR controller | ESP32 + Python; Python | Reed/hall sensor on roller | 6 | GPL-3.0 | 2026-07-24 | 4 | 2026-07-24 | active | no / no |
| [fyyyyy/MultiTron](https://github.com/fyyyyy/MultiTron) | Treadmill or bike to game controller, SteamVR and OpenXR | Windows; C++ | Mouse or other sensor on belt | 1 | GPL-3.0 | 2026-12-09 | 23 | 2026-12-09 | active | no / no |
| [FastDust11/treadmill-game-integration](https://github.com/FastDust11/treadmill-game-integration) | Walking speed mapped to the analog stick (Death Stranding) | Windows Python; Python | FTMS treadmill | 3 | custom/unrecognised | 2025-12-21 | 0 | 2025-12-21 | dormant | no / no |
| [moeezalam/GameWalking](https://github.com/moeezalam/GameWalking) | Each real step taps W in any WASD game | Android + Windows; Python | Phone pedometer | 0 | MIT | 2026-07-30 | 1 | 2026-07-30 | active | no / no |
| [thorhanks/stride-link](https://github.com/thorhanks/stride-link) | Walking in place holds W | Windows + phone browser; C# | Phone accelerometer | 0 | MIT | 2026-11-12 | 2 | 2026-11-12 | active | no / no |
| [fer-sler/VR-Treadmill](https://github.com/fer-sler/VR-Treadmill) | Mouse under a belt becomes joystick movement; most-starred of this type | Windows Python; Python | Optical mouse on manual treadmill | 37 | none | 2025-10-04 | 0 | 2025-10-04 | dormant | no / no |
| [rxtiii/vr-treadmill](https://github.com/rxtiii/vr-treadmill) | DIY VR treadmill: mouse taped over the belt | Windows; C++ | Optical mouse | 1 | MIT | 2026-11-13 | 5 | 2026-11-13 | active | no / no |
| [MasterPlanMan/vrmove](https://github.com/MasterPlanMan/vrmove) | Belt mouse to virtual Xbox stick | Windows; C | Optical mouse | 0 | none | 2026-10-10 | 1 | 2026-10-10 | active | no / no |
| [TimStewartJ/vr-treadmill](https://github.com/TimStewartJ/vr-treadmill) | Mouse-to-Xbox controller app | Windows; Python | Optical mouse | 1 | none | 2026-06-01 | 0 | 2026-09-20 | slow | no / no |
| [integralab-am/magnetic_treadmill](https://github.com/integralab-am/magnetic_treadmill) | Magnet sensor turns a manual treadmill into a BodyWalkVR input | Arduino + plugin; C++ | Magnet sensor | 0 | MIT | 2026-08-16 | 4 | 2026-08-16 | active | no / no |
| [galangtirta9/MaratronVR](https://github.com/galangtirta9/MaratronVR) | Any manual treadmill into VR locomotion | Firmware; C++ | Belt/roller sensor | 0 | none | 2026-07-07 | 1 | 2026-07-07 | active | no / no |
| [kevinbosak/frame_treadmill_godot_addon](https://github.com/kevinbosak/frame_treadmill_godot_addon) | Kit and forest-walk demo for treadmill games on Steam Frame | Godot; GDScript | Headset step tracking | 0 | MIT | 2026-10-25 | 5 | 2026-10-25 | active | no / no |
| [pottedmeat7/OpenVR-WalkInPlace](https://github.com/pottedmeat7/OpenVR-WalkInPlace) | SteamVR driver that turns walking in place into movement; well known | SteamVR driver; C++ | Headset, controllers, trackers | 131 | GPL-3.0 | 2026-10-19 | 6 | 2026-10-19 | active | no / no |
| [NeoSpark314/VoxelWorksQuest](https://github.com/NeoSpark314/VoxelWorksQuest) | Jog in place through an infinite voxel world | Quest (Godot); GDScript | Headset jog-in-place | 33 | MIT | 2020-12-10 | 0 | 2020-12-31 | dormant | archived / no |
| [SuperLouis64/Joy-Cardio](https://github.com/SuperLouis64/Joy-Cardio) | Exercise on bike or treadmill presses W | Windows Python; Python | Joy-Con motion | 24 | GPL-3.0 | 2026-02-23 | 0 | 2026-02-23 | slow | no / no |

#### E. Running in place, tracked by camera or motion sensor

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [Jamesun921/cam-run](https://github.com/Jamesun921/cam-run) | Infinite 3D scene controlled by your body, with AI companion; best-known webcam runner | Browser (Three.js); JavaScript | Webcam pose (MediaPipe) | 199 | custom/unrecognised | 2025-03-25 | 0 | 2025-03-25 | dormant | no / no |
| [Yashism/Subway-IRL](https://github.com/Yashism/Subway-IRL) | Jog in place through Mumbai, three lanes | Browser; TypeScript | Webcam pose | 2 | custom/unrecognised | 2026-10-31 | 168 | 2026-12-26 | active | no / no |
| [Manojstars/subway-gymers](https://github.com/Manojstars/subway-gymers) | Subway Surfers-style cardio game including run in place | Browser + Android; Kotlin | Camera pose | 1 | none | 2027-01-01 | 195 | 2027-01-01 | active | no / no |
| [CarlosPeterDev/KinetiRail](https://github.com/CarlosPeterDev/KinetiRail) | 3D endless runner: jog, lean, hop, squat | Browser; TypeScript | Camera pose | 1 | MIT | 2026-12-17 | 4 | 2026-12-17 | active | no / no |
| [BinHsu/aegis-stride](https://github.com/BinHsu/aegis-stride) | First-person neon-city cardio run | Browser (WebGL2); TypeScript | Webcam pose | 0 | none | 2026-12-27 | 15 | 2027-01-02 | active | no / no |
| [candraayba/game-camera-motion](https://github.com/candraayba/game-camera-motion) | Ayo Lari!: 3D run-on-the-spot game for under-7s | Browser; JavaScript | Webcam pose | 0 | none | 2026-12-28 | 4 | 2026-12-28 | active | no / no |
| [jpatel98/outrun-the-nap](https://github.com/jpatel98/outrun-the-nap) | Your real pace on the spot sets runner speed; two-player split-screen race | Browser; JavaScript | Camera pose | 0 | none | 2027-01-01 | 4 | 2027-01-01 | active | no / no |
| [Lukard/lane-four](https://github.com/Lukard/lane-four) | 3D stadium hurdles: jog in place to run | Browser (three.js); JavaScript | Camera pose | 0 | none | 2026-10-25 | 10 | 2026-10-30 | active | no / no |
| [cmku-dft/hoprun](https://github.com/cmku-dft/hoprun) | Thai/English run-in-place adventure | Browser (mobile/iPad); JavaScript | Front camera | 0 | none | 2026-12-13 | 14 | 2026-12-13 | active | no / no |
| [kagamiAL/dodgewuh](https://github.com/kagamiAL/dodgewuh) | Co-op dodgeball where jogging runs your character | Browser 3D + phones; Python | Phone motion and camera | 1 | MIT | 2026-11-10 | 86 | 2026-11-10 | active | no / no |
| [Kaitommmm/RoomRun](https://github.com/Kaitommmm/RoomRun) | Jog in place to flee a dog; cadence sets character speed (upstream repo) | Browser; JavaScript | ESP32-C3 BLE motion sticks | 0 | none | 2026-11-13 | 4 | 2026-11-13 | active | no / no |
| [Rurtt/RoomRun](https://github.com/Rurtt/RoomRun) | Fork of the above, with 2026 showcase README | Browser; JavaScript | ESP32-C3 BLE motion sticks | 0 | none | 2026-11-12 | 9 | 2026-11-12 | active | no / fork of Kaitommmm/RoomRun |
| [augustineiacopelli/appaday-137-pocket-hurdles](https://github.com/augustineiacopelli/appaday-137-pocket-hurdles) | First-person hurdles; run in place holding the phone | Phone browser; HTML | Phone motion sensors | 0 | MIT | 2026-10-13 | 5 | 2026-10-13 | active | no / no |
| [itsMeOnli/sweatstick](https://github.com/itsMeOnli/sweatstick) | Jog rate drives a virtual Xbox pad (Fall Guys) | Windows Python; Python | Webcam pose | 4 | MIT | 2026-08-18 | 3 | 2026-08-18 | active | no / no |
| [Jackie-Who/cardio-surfers](https://github.com/Jackie-Who/cardio-surfers) | Subway Surfers locks out if you stop jogging | Windows Python; Python | Webcam pose | 0 | MIT | 2026-09-06 | 9 | 2026-09-06 | active | no / no |
| [skylerlchan/subway-surfer-cv](https://github.com/skylerlchan/subway-surfer-cv) | Play real Subway Surfers while jogging in place | Local Python web app; Python | Webcam pose | 0 | MIT | 2026-09-24 | 17 | 2026-09-24 | active | no / no |

#### F. Outdoor GPS and step-count games (looser fit)

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [ZacZe/runhack](https://github.com/ZacZe/runhack) | RPG battle where distance and pace are attacks | Browser; TypeScript | Phone GPS; treadmill simulation mode | 2 | none | 2026-09-12 | 66 | 2026-09-12 | active | no / no |
| [tekr9d3r/CatAndMouse](https://github.com/tekr9d3r/CatAndMouse) | Chase game on your wrist: cat or mouse by real pace | Garmin Connect IQ; Monkey C | Watch GPS | 0 | none | 2026-11-30 | 18 | 2026-11-30 | active | no / no |
| [palintic/deltra](https://github.com/palintic/deltra) | Race your own or others' past runs as ghosts; proof of concept with replayed data | Go backend POC; Go | GPS or distance sensors/manual | 0 | Apache-2.0 | 2026-06-13 | 0 | 2026-06-13 | slow | no / no |
| [ali-awan-7359/Steps](https://github.com/ali-awan-7359/Steps) | Steps fly you along real places in 3D (K2, Camino, Manhattan) | Android, iPhone (Flutter); Dart | Phone step counter | 2 | none | 2026-12-31 | 21 | 2026-12-31 | active | no / no |
| [gbict48-lang/StepRivals](https://github.com/gbict48-lang/StepRivals) | Race friends and walk famous routes with steps | iOS; Swift | HealthKit/Core Motion | 0 | none | 2026-12-16 | 7 | 2026-12-16 | active | no / no |
| [ArwaAlkadi/Steepish](https://github.com/ArwaAlkadi/Steepish) | Live step race on a map, up to 4 players | iOS; Swift | HealthKit steps | 3 | none | 2026-07-23 | 16 | 2026-07-23 | active | no / no |
| [ozwicked/Fantasy-Run](https://github.com/ozwicked/Fantasy-Run) | One real metre equals one metre in a fantasy RPG world | PWA + .NET server; TypeScript | GPS demo, step entry, manual; live sensors listed as future work | 0 | none | 2026-06-28 | 0 | 2026-06-28 | slow | no / no |
| [reecedantin/ZombieRun](https://github.com/reecedantin/ZombieRun) | AR zombies you outrun; hackathon winner | iOS; C# | HealthKit steps/distance | 4 | none | 2019-03-28 | 0 | 2019-03-28 | dormant | no / no |
| [lukeephilips/Race-me](https://github.com/lukeephilips/Race-me) | Race along virtual Google Maps routes with Strava distances | Rails web; HTML | Strava runs | 1 | none | 2017-10-21 | 0 | 2017-10-21 | dormant | no / no |

#### G. The user's own repositories (not third-party finds)

| Repo | What it is | Platform; main language | Movement input | Stars | Licence | Latest default-branch commit | Commits since 2026-07-01 | pushed_at | Tier | Archived / fork |
|---|---|---|---|---|---|---|---|---|---|---|
| [QuinntyneBrown/telo-run](https://github.com/QuinntyneBrown/telo-run) | User's own project: race seven simulated runners over 5 km; README says it is at its start, with a plain screen and no 3D course | Browser; TypeScript | Simulated band; README says no real band yet | 0 | MIT | 2027-01-01 | 223 | 2027-01-01 | active | no / no |
| [QuinntyneBrown/quinntyne-run](https://github.com/QuinntyneBrown/quinntyne-run) | User's own project (this repository); matches the brief's second reference | Browser (Three.js); Python | BLE fitness band | 0 | none | 2027-01-02 | 49 | 2027-01-02 | active | no / no |

### Inferences
- The field is mostly new one-person projects. Stars are a poor guide: [Moving-AI/virtual-walk](https://github.com/Moving-AI/virtual-walk) (172) stopped in 2020 and [cam-run](https://github.com/Jamesun921/cam-run) (199) in March 2025, while the closest matches have 0 or 1.
- pushed_at can mislead: [Moving-AI/virtual-walk](https://github.com/Moving-AI/virtual-walk) shows a 2022-11 push but its last default-branch commit is 2020-10-02; [TimStewartJ/vr-treadmill](https://github.com/TimStewartJ/vr-treadmill) was pushed in September 2026 but its default branch stops on 2026-06-01.
- Commit counts show upload habits as much as effort. Several sizeable apps have one to five commits ([neve-motion](https://github.com/pgodlews/neve-motion), [cardio-quest-public](https://github.com/zchalmers/cardio-quest-public)).

### Gaps
- No app was run, so Bluetooth support and game quality are unconfirmed.
- GitHub README search misses repos with no README. Two were found only by code search (RunningLudique, run-world), so others probably exist.
- [SpillTeaLeh](https://github.com/abel123code/SpillTeaLeh), [vr-fitness-treadmill](https://github.com/luca-bianchiano/vr-fitness-treadmill), [ARVR_MINI](https://github.com/ShreerakshaKalluraya/ARVR_MINI), [UnityTreadmillVR](https://github.com/ckemere/UnityTreadmillVR) and [AstroRunVR](https://github.com/CASHamilton/AstroRunVR) do not document how real movement is read.
- Repositories with no description, README or matching code could not be assessed.

## Which are closest to the references (browser, 3D, racing other runners, live wearable pace)?

### Takeaway
No third-party repo clearly matches all four traits with a cheap fitness band as the input. PeakRun comes nearest overall: browser, 3D, races against virtual runners, and it can take pace from a footpod. None of the included third-party repos documents reading pace from a cheap fitness band.

### Cited Findings

| Rank | Repo | Browser | 3D | Races others | Pace from a wearable | What is missing |
|---|---|---|---|---|---|---|
| ref | [akusters/virtual-run](https://github.com/akusters/virtual-run) | Yes | Yes | Yes, a timed GPX runner with a live gap | Yes, Garmin RSC | Reference; no licence |
| 1 | [filBern/PeakRun](https://github.com/filBern/PeakRun) | Yes | Yes, three.js | Yes, virtual runners and a career mode | Footpod (Stryd, RunPod, Garmin) | Built around controlling a treadmill; GPL-3.0 |
| 2 | [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) | Yes | Yes, Three.js | Your own ghost and a monster, not a field | No: Runn belt sensor, RSC fallback | No README or licence; personal French project |
| 3 | [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) | Yes | Yes, WebGL 2 | Ghosts, friends' rooms, race simulator | Footpod over Bluetooth | Cycling-led; MIT |
| 4 | [humphuk/runsync-treadmill](https://github.com/humphuk/runsync-treadmill) | Yes | Yes, Three.js | Ghost pacer only | Yes, Garmin Virtual Run or RunPod | No field of rivals; no licence |
| 5 | [Robert2562/iRun](https://github.com/Robert2562/iRun) | Yes | Yes | Ghost pacer only | Yes, Garmin Virtual Run | Personal app; no licence |
| 6 | [dfeldman/dandyhorse](https://github.com/dfeldman/dandyhorse) | Yes | Some games | Yes, three rivals in Night Racer, plus others' real past sessions | No, FTMS machine | Racing theme, not a running race; no licence |
| 7 | [Chris3Five/trailrun-3D](https://github.com/Chris3Five/trailrun-3D) | Yes | Yes, Three.js | Your own race-day marker | No, FTMS treadmill | No rivals; no licence |
| 8 | [hkiam/jogging](https://github.com/hkiam/jogging) | No, Unity native | Yes, photoreal | Yes, fellow runners, a rival, a ghost | No, FTMS/FitShow | Not browser; MIT |
| 9 | [zagor256/Trakorama](https://github.com/zagor256/Trakorama) | Yes, and Android TV | No, route video | Yes, virtual opponents and leaderboard | No, treadmill | Video not 3D; GPL-3.0 |
| 10 | [lilfire/PulseRealm](https://github.com/lilfire/PulseRealm) | Yes, dashboard | Not stated | Yes, live races for up to 8 | Yes, Wear OS steps | Slow: last commit 2026-03-24; no licence |

- PeakRun's README says any treadmill works because "a running footpod (Stryd, Zwift RunPod, Garmin...) lets PeakRun follow your speed" - [PeakRun](https://github.com/filBern/PeakRun)
- Garmin's Virtual Run mode (RSC 0x1814 plus heart rate) is the common wearable route. It is used by [virtual-run](https://github.com/akusters/virtual-run), [runsync-treadmill](https://github.com/humphuk/runsync-treadmill), [iRun](https://github.com/Robert2562/iRun) and [openvelorun](https://github.com/losmateo2/openvelorun).
- OmniBandBridge reads Mi Bands, Garmin watches and an Under Armour footpod and re-sends the data as BLE RSC; its repo is a community and issue tracker with no detected code - [omnibandbridge](https://github.com/omnibandbridge/omnibandbridge)

### Inferences
- The ranking is a judgement: browser, 3D and racing were weighted about equally, then wearable pace, then activity.
- For code reuse, licence matters more than closeness. Permissive (MIT) near matches are neve-motion, jogging, pano-runner and openvelorun. PeakRun and Trakorama are GPL-3.0.
- A cheap band broadcast as RSC through a bridge might feed any of the RSC-reading apps. This was not tested.

### Gaps
- PulseRealm's rendering style was not checked beyond its README.
- No live demo was opened.

## Near-misses: what was excluded, and why?

### Takeaway
Most exclusions are treadmill remotes, Zwift bridges, dashboards without a world, or "virtual run" event sites and GPS spoofers.

### Cited Findings
- **Bridges and sensors, no virtual world:** [cagnulein/qdomyos-zwift](https://github.com/cagnulein/qdomyos-zwift) (960 stars, GPL-3.0, active, about 5,000 commits since July 2026, the key treadmill bridge); [dawsontoth/zwifit](https://github.com/dawsontoth/zwifit) (89, archived, last commit 2021-02-09); [agunawijaya/zwift-treadmill-companion](https://github.com/agunawijaya/zwift-treadmill-companion) (phone as RSC sensor for Zwift); [munoz0raul/treadmill](https://github.com/munoz0raul/treadmill) (camera reads belt speed, broadcasts FTMS).
- **Dashboards without a world:** [danishuzair/virtual-run-dashboard](https://github.com/danishuzair/virtual-run-dashboard) and [hammamnash/Runees](https://github.com/hammamnash/Runees) (both read Garmin Virtual Run in the browser, so useful sensor code); [JohnBendfeldt/just-believe-fitness](https://github.com/JohnBendfeldt/just-believe-fitness).
- **The video drives the treadmill, not the reverse:** [tossnet/TrailFtms](https://github.com/tossnet/TrailFtms).
- **The belt follows the game:** [tui2tone/running-with-w](https://github.com/tui2tone/running-with-w).
- **Running games with no real movement:** [leochiu-a/marathon](https://github.com/leochiu-a/marathon) (3D Taipei Marathon with 1,000 computer runners, MIT, three.js, active; the best visual reference for a mass race); [schwardo/treadorio](https://github.com/schwardo/treadorio) (played on a treadmill, but "the game can't see your treadmill"); [TrentSterling/milemark](https://github.com/TrentSterling/milemark); [dnotario/stride-street-runner](https://github.com/dnotario/stride-street-runner) (GPS only picks the location, as far as its README shows); [juangarciareuss/RUNADVENTURES](https://github.com/juangarciareuss/RUNADVENTURES) (pre-rendered video).
- **Planned or disabled input:** [Ahmad47eo/RUNSYNC](https://github.com/Ahmad47eo/RUNSYNC) (treadmill integration "explicitly disabled"); [janeliss/treadmill](https://github.com/janeliss/treadmill) (template README, no sensor documented); [teewill29/motiongames](https://github.com/teewill29/motiongames) (treadmill runner only planned); [chowdennis/dungeons-and-treadmills](https://github.com/chowdennis/dungeons-and-treadmills) (sessions become action points later).
- **Jogging deliberately ignored:** [Blueturboguy07/surfcam](https://github.com/Blueturboguy07/surfcam) steers Subway Surfers by webcam but ignores jogging in place.
- **Media tool, not an app:** [stdll00/Street2Ride](https://github.com/stdll00/Street2Ride) turns Mapillary photos into distance-indexed route videos that a treadmill player could use (MIT, active).
- **Source not public:** [TibereJ/dead-pace](https://github.com/TibereJ/dead-pace) (zombie GPS running game, project page only).
- **Daily totals only:** [eddmann/pokehealth](https://github.com/eddmann/pokehealth) (yesterday's steps modify Pokemon Red).
- **Found but left out of the tables as thin or peripheral:** [datacompboy/nmskat](https://github.com/datacompboy/nmskat) and [kashban/KATVR-bridge](https://github.com/kashban/KATVR-bridge) (active KAT Walk omnidirectional treadmill integrations); [perez247/snake_2000](https://github.com/perez247/snake_2000) (Fitbit jogging controls Snake, per its description only; 2019); [jessicatsangg/Working-with-Data-and-Code](https://github.com/jessicatsangg/Working-with-Data-and-Code) (coursework Processing game; 2024); [rhngla/treadmore](https://github.com/rhngla/treadmore) (cadence cues; 2025).
- **Run log, not a driver:** [rgsanf/skyrim-runner](https://github.com/rgsanf/skyrim-runner).
- **Classes excluded without listing each:** treadmill and WalkingPad remotes and Home Assistant integrations; virtual-run event sign-up sites; GPS spoofers for campus runs; rodent/insect treadmill VR; Roblox-style "+1 speed" treadmill games; redirected-walking research; omnidirectional treadmill drivers (KAT, Omni); gesture-only Subway Surfers controllers without jogging; GPS territory-capture apps (dozens exist); simple walk-to-Mordor step logs; cycling-only apps.

### Inferences
- [abordage/awesome-indoor-cycling](https://github.com/abordage/awesome-indoor-cycling) was the only directly relevant awesome list found, and it is cycling-led.

### Gaps
- GPS territory-capture games and step-log journeys were sampled, not listed in full.

## What was searched?

### Takeaway
Over 11,000 repositories were collected from search and their descriptions or READMEs were filtered by keyword; the shortlist was then read by hand.

### Cited Findings
- **Repository search** ([GitHub GraphQL search](https://docs.github.com/en/graphql/reference/queries#search)), roughly 300 queries over name, description, topics and README. Terms included: virtual run(ning), treadmill (every repository whose name or description matches, swept by creation date), treadmill game/VR/Unity/Godot/three.js/cesium/street view/mapillary/gpx/zombie/rpg, FTMS, footpod, RSC, running speed and cadence, Zwift run/alternative, walking pad, walkingpad, run/jog/walk in place, webcam and pose running, pedometer and step games, fitness band and Mi Band, Garmin Virtual Run, Connect IQ, exergame, Strava virtual race, ghost runner, Camino/Mordor walks; also Chinese, Japanese, Korean, German, French, Spanish, Portuguese and Russian words for treadmill. Recency used pushed:>2026-06-30.
- **Topics:** treadmill, virtual-running, virtual-run, ftms, zwift, web-bluetooth, exergame(s), walkingpad, walking-pad, running-game, footpod, indoor-running, pedometer, step-counter, fitness-game, gamified-fitness, virtual-walking.
- **Code search** ([REST code search](https://docs.github.com/en/rest/search/search#search-code)): 0x1814, 0x2a53, 0x2acd, running_speed_and_cadence, rsc_measurement, treadmill_data and fitness_machine with requestDevice or THREE, plus README phrases.
- **Web:** general web search and the [Hacker News search API](https://hn.algolia.com/api) (Show HN: treadmill, walking pad, virtual running, zwift running). Hacker News surfaced no qualifying virtual running repo. Cesium's blog pointed to [EarthRunner](https://cesium.com/blog/2026/05/20/bringing-earth-to-the-treadmill-with-cesium/), whose repo was then found on GitHub.

### Inferences
- New finds fell off sharply in the last search rounds, so README-documented projects are probably well covered.

### Gaps
- Broad queries were capped at 60 to 1,000 results by GitHub, so low-ranked matches may be missed.
- The README filter favoured English wording.
- Reddit was covered only through web search, which returned no linked repos beyond bridges.
