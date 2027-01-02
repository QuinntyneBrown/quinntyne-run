# Real sensors now drive virtual races

**644 of the 799 public GitHub repos found are active**, meaning their default branch has a commit since 2026-07-01. They split into 88 for running and walking, 390 for cycling, 49 for rowing and 117 for the sensor layer underneath. Another 64 are slow and 91 are dormant. The nearest running match to akusters/virtual-run and quinntyne-run is [filBern/PeakRun](https://github.com/filBern/PeakRun), a browser 3D race against virtual runners. For ride-one the nearest are [waashen/velovista](https://github.com/waashen/velovista) on video plus 3D and [kubet/openpack.bike](https://github.com/kubet/openpack.bike) on racing. **No repo found says it turns a cheap fitness band's steps into a 3D race**, which is what quinntyne-run does. The field is young and small: 541 of the 644 active repos were created since July 2026, and 555 have five stars or fewer. Every repo found is listed below, but the searches were sampled, so this is not every repo that exists.

| Group | Active | Slow | Dormant | Total |
|---|--:|--:|--:|--:|
| Running and walking | 88 | 15 | 16 | 119 |
| Cycling | 390 | 19 | 23 | 432 |
| Rowing | 49 | 7 | 4 | 60 |
| Sensor layer | 117 | 23 | 48 | 188 |
| **All** | **644** | **64** | **91** | **799** |

Each repo is counted once, in one group. The totals include akusters/virtual-run, the starting point, and leave out your own repos and twelve suspected lookalikes. Slow means the last commit was in the first half of 2026; dormant means older. Stars, licences and dates were read from the GitHub API on 2027-01-01 (local time); dates are UTC, so a few read 2027-01-02.

## PeakRun leads on racing, but PulseRealm shares your idea

Most of the running shortlist takes speed from a machine, a foot pod or a Garmin's own pace. Two projects work it out from body motion, which is closer to a band: **PulseRealm computes speed from a watch's steps and the runner's height**, and **Scrun estimates it from phone and earbud motion**. PulseRealm has had no commit since March 2026, and neither has a licence, so treat them as ideas to study and not as code to copy.

| Repo | What its README says | Why it matters here | Licence | Last commit |
|---|---|---|---|---|
| [akusters/virtual-run](https://github.com/akusters/virtual-run) | Starting point of the search. First-person GPX routes at live Garmin watch pace; a timed GPX becomes a runner with a live gap, and earlier runs can run beside you. | The closest public relative of quinntyne-run's race: pace from the wrist, a rival on the road, a race-day crowd. | none | 2026-12-28 |
| [filBern/PeakRun](https://github.com/filBern/PeakRun) | 3D trail routes and races against virtual runners in the browser, with energy, attacks and a career mode. A foot pod (Stryd, Zwift RunPod, Garmin) can supply speed. | The fullest browser running race found. Study its attacks, seasons and race rhythm. | GPL-3.0 | 2026-12-31 |
| [lilfire/PulseRealm](https://github.com/lilfire/PulseRealm) | A Wear OS watch sends steps and heart rate; the server works out speed from steps and height. Up to eight people race with a live leaderboard. | The only running project on this shortlist that derives speed from wearable steps, as quinntyne-run does. Its [stride model](https://github.com/lilfire/PulseRealm/blob/HEAD/server/Utils/StrideModel.cs) lengthens the stride with speed. | none | 2026-03-24 (slow) |
| [rlaalswo1222/Scrun](https://github.com/rlaalswo1222/Scrun) | Korean iPhone app that estimates speed from phone and AirPods motion, then puts runners on a shared 3D course with pace bots, a gap card, a minimap and a ghost of yesterday. | Solves the same problem, pace from body motion, and shows gaps to others clearly. | none | 2026-12-21 |
| [hkiam/jogging](https://github.com/hkiam/jogging) | Unity app with fellow runners who match your pace, a rival just ahead, overtakes, spectators and a ghost of your best run. | Strong reference for how rivals should behave. Rebuilding it needs two paid Unity packages. | MIT | 2026-10-03 |
| [humphuk/runsync-treadmill](https://github.com/humphuk/runsync-treadmill) | Browser app driven by a Zwift RunPod or a Garmin in Virtual Run mode; Three.js courses from GPX and a ghost pacer. | Small, readable example of wearable pace moving a Three.js world. | none | 2026-11-26 |
| [Robert2562/iRun](https://github.com/Robert2562/iRun) | Personal browser app: 3D seafront loop, ghost pacer and voice coach, with speed and heart rate from a Garmin in Virtual Run mode. | Another watch-paced 3D loop, with a voice coach. | none | 2026-12-31 |
| [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) | WebGL 2 app with 36 rebuilt race courses, including the London Marathon, plus ghosts and friends' rooms. | Best source of real race courses. Its README says no real treadmill or foot pod has been tried. | MIT | 2026-12-28 |
| [dfeldman/dandyhorse](https://github.com/dfeldman/dandyhorse) | Platform of fitness games. Night Racer has three rivals and your pace is the throttle; some games use other people's real past sessions. | Good ideas for believable rivals without live multiplayer. | none | 2026-10-21 |
| [zagor256/Trakorama](https://github.com/zagor256/Trakorama) | Route video at your running speed, or a drawn 3D road with no video; opponents run steady, random, matched or as a ghost, with a live leaderboard. | Four simple opponent types that map well onto difficulty settings. | GPL-3.0 | 2027-01-01 |
| [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) | No README, so checked in code: a three-lane arcade runner plus Street View and 3D city modes. | Tidy split of sensor, game and world code, close to quinntyne-run's own layout. | none | 2026-11-28 |

Two more are worth knowing. [cheyuan1115/pano-runner](https://github.com/cheyuan1115/pano-runner) turns Street View into a first-person run and can take cadence from a microphone, but its README says its image sources are used against their terms. [leochiu-a/marathon](https://github.com/leochiu-a/marathon) is a keyboard game, so it is not counted, yet its Taipei Marathon with 1,000 computer runners is the best visual reference found for a mass start.

## Riding is crowded, but no repo copies ride-one's class

Cycling has more than four times as many active repos as running. Most build a 3D world or a bare workout screen. **None found pairs a class video with a matched resistance plan**, which is ride-one's distinctive idea. Rollenkino comes nearest, yet it stops the video for the hard parts.

| Repo | What its README says | Why it matters here | Licence | Last commit |
|---|---|---|---|---|
| [waashen/velovista](https://github.com/waashen/velovista) | VeloTorq: speed-synced local or YouTube ride video, Three.js roads, ghost pacers with drafting, ERG and simulated gradient. | Broadest overlap with ride-one on paper: video, 3D and resistance in one browser app. | none | 2027-01-02 |
| [kubet/openpack.bike](https://github.com/kubet/openpack.bike) | Browser game with a ghost of your last ride, bots, quick races, time trials and ERG workouts. | Closest on racing. The public repo dates only from 2026-12-30. | AGPL-3.0 | 2027-01-01 |
| [Lethonium/OpenRadlr](https://github.com/Lethonium/OpenRadlr) | Rust server and browser client for riding with friends and bots; races, drafting and ERG workouts. Calls itself a proof of concept. | Best-starred browser multiplayer option here, and self-hostable. | AGPL-3.0 | 2026-12-31 |
| [natrontech/wattroom](https://github.com/natrontech/wattroom) | Crews with voice ride one workout, each trainer scaled to its rider's FTP; 3D roads, races and a ghost. | Closest to a shared class. | AGPL-3.0 | 2027-01-02 |
| [chrisperkles/serpentine](https://github.com/chrisperkles/serpentine) | Real roads in 3D, ERG workouts, pacers with drafting, ghosts, group rides and races by invite. Mac and Linux apps, or run locally in Chrome. | The most complete open Zwift-style app on this shortlist, under MIT. | MIT | 2026-12-31 |
| [virtual-bike/virtualbike](https://github.com/virtual-bike/virtualbike) | Strava, Ride with GPS or GPX routes in 3D; online races for 2 to 10 riders, or race your previous ride. Needs WebGPU. | Clean invite-link race flow, permissive licence. | Apache-2.0 | 2027-01-01 |
| [georgduees/zwoft](https://github.com/georgduees/zwoft) | PICO-8-style game with crit races, power-ups, cups, friends and bots. Its README reports tests with a real trainer. | Shows how much race fun fits in a very small game. | MIT | 2026-12-26 |
| [Fkaule/rollenkino](https://github.com/Fkaule/rollenkino) | YouTube is the main picture while the trainer runs the intervals. The video stops before each hard interval and music plays. | Nearest to video plus intervals, but the video does not lead the workout as a ride-one class does. | none | 2027-01-01 |
| [graemer-org/freilauf](https://github.com/graemer-org/freilauf) | Desktop overlay on any video: workouts sized to the episode, GPX roads, ghosts and races with friends. | Another answer to riding with video, without building a world. | MIT | 2027-01-01 |
| [digitalducktape/OpenRide](https://github.com/digitalducktape/OpenRide) | Peloton tablet app with free YouTube classes, 12 pedal-controlled mini-games and ride history. | Shows that classes from YouTube have an audience: the most-starred repo in this table. | Apache-2.0 | 2027-01-02 |

Rowing is smaller, and several projects concentrate on one believable stretch of water.

| Repo | What its README says | Why it matters here | Licence | Last commit |
|---|---|---|---|---|
| [maximum-trainer/virtualrow](https://github.com/maximum-trainer/virtualrow) | Browser rowing on real water routes in WebGPU 3D, with Concept2 PM5, FTMS rowers or SmartRow. | The strongest active browser rowing world found. | MIT | 2027-01-01 |
| [Kohli80/OpenRowMap](https://github.com/Kohli80/OpenRowMap) | Real rivers in 3D from open map data: Linz, London, Sydney and Geirangerfjord. Only FTMS has been tried on real machines. | The best rowing example of real places modelled with care. | GPL-3.0 | 2027-01-01 |
| [aknipe93/longwater](https://github.com/aknipe93/longwater) | Electron desktop game: a single scull on a 3D river, driven by a PM5, alongside a rival or your own best. | Small and focused; its rivals and timing sit in one file. | none | 2027-01-02 |
| [falkue/RowCoach](https://github.com/falkue/RowCoach) | iPad and iPhone rowing through 3D landscapes built from official geodata. Online races are in the development edition. | Real boats and other rowers share the course, which keeps it lively. | Apache-2.0 | 2026-12-12 |
| [thegregstengel/crew](https://github.com/thegregstengel/crew) | Android low-poly rowing game with family ghost boats, challenges and custom waterways. Work in progress. | Family ghosts are a simple, strong motive to return. | MIT | 2027-01-02 |
| [softsrv/pixelpace](https://github.com/softsrv/pixelpace) | Web app for live races between Concept2 rowers on a shared virtual track. | A pure race room: no world, only the contest. | MIT | 2026-12-16 |

## Live steps from a cheap band remain the rare part

Standard sensors are easy: many browser apps already read the Bluetooth running service, and dashdash does it in about 30 lines. Cheap bands are hard because each maker uses a private protocol. For FitPro, the protocol family quinntyne-run's band code supports, **the only browser code found is your own**, in telo-run and quinntyne-run. The outside projects below help mostly with other bands, step timing and testing.

| Repo | What its README says | Why it matters here | Licence | Last commit |
|---|---|---|---|---|
| [vinitgirdhar/NoiseRepOS](https://github.com/vinitgirdhar/NoiseRepOS) | SDKs, protocol notes and a Web Bluetooth app for the Noise REP and Luna bands. A passive live mode streams steps when they change. | Best active open example of a cheap band sending live steps to a browser. | MIT | 2026-12-30 |
| [realranjan/OpenWrist](https://github.com/realranjan/OpenWrist) | Toolkit for budget Realtek watches; its [web page](https://github.com/realranjan/OpenWrist/blob/HEAD/src/watchgesture/telemetry/web/phone_bridge.html) streams heart rate and step counts. | A few lines show a step subscription on a cheap watch. | MIT | 2026-11-21 |
| [Loukious/miband-7-pro-monitor](https://github.com/Loukious/miband-7-pro-monitor) | Browser page that authenticates with Xiaomi bands and shows live heart rate, steps and calories. Needs the band's key. | Strongest example for an encrypted modern band. | none | 2026-04-01 (slow) |
| [DudaLuk/AndroidTreadmil](https://github.com/DudaLuk/AndroidTreadmil) | Android app that turns the phone's step counter into cadence, then speed through a calibrated stride, and broadcasts it as a foot pod. | Same steps-to-speed idea as quinntyne-run, in a small app. | none | 2026-01-25 (slow) |
| [Freeyourgadget/Gadgetbridge](https://github.com/Freeyourgadget/Gadgetbridge) | Archived copy; the README sends you to Codeberg, where the project lives. | Its [FitPro notes](https://gadgetbridge.org/internals/specifics/fitpro-protocol/) are the main public reference for FitPro packets. | AGPL-3.0 | 2024-12-22 (dormant) |
| [andyboeh/esphome-fitpro](https://github.com/andyboeh/esphome-fitpro) | ESPHome component for FitPro bands, based on Gadgetbridge. | One of few FitPro clients, but its code exposes only battery and status, not steps. | none | 2022-10-18 (dormant) |
| [beytullahgol/m4-m6-band-tlsr8232-guide](https://github.com/beytullahgol/m4-m6-band-tlsr8232-guide) | Hardware and firmware kit for the M4, M6 and FitPro LT716 band. | Says that band senses steps with a mechanical motion switch, not an accelerometer. A reminder that step quality varies by band. | GPL-3.0 | 2027-01-01 |
| [biomelabs/dashdash](https://github.com/biomelabs/dashdash) | Browser dashboard for any sensor using the Bluetooth Running Speed and Cadence (RSC) service. | Its [parser](https://github.com/biomelabs/dashdash/blob/HEAD/src/rsc.ts) is the cleanest small RSC reference. | MIT | 2026-06-12 (slow) |
| [omnibandbridge/omnibandbridge](https://github.com/omnibandbridge/omnibandbridge) | Issue tracker for a closed-source Android app, in closed beta, that resends Mi Band 8, 9 and 10 running data as RSC. | Shows that live band running data is feasible, but there is no code to read. | none | 2026-08-02 |
| [tobias74/ble-web-bridge](https://github.com/tobias74/ble-web-bridge) | A browser page reads standard sensors and relays them to games through a small server. | Reusable pattern if the band must feed another screen. | MIT | 2026-11-03 |
| [paixaop/zwack](https://github.com/paixaop/zwack) | Simulates a runner's speed and cadence, or a bike, over Bluetooth. | The standard RSC test double. | MIT | 2021-07-17 (dormant) |
| [cagnulein/qdomyos-zwift](https://github.com/cagnulein/qdomyos-zwift) | Connects treadmills, bikes, ellipticals and rowers to Zwift and other apps. | The centre of the equipment-bridge world. It carries machine data, so it matters to riding more than to a band-only race. | GPL-3.0 | 2027-01-01 |

## Twelve lookalike repos, not eight, deserve caution

Malice is suspected, not proven. Three of the notes files each name eight suspect repos, but not the same eight: only four names appear in all three, and together they name **twelve**. The GitHub API shows all twelve share one pattern. Each was created on 2026-08-25 or 2026-09-21, has 54 to 57 stars, is HTML only, and holds just a README, a web page, two images and a .github folder, with no source code. Several borrow the names of real projects such as FortiusANT and bfree. Nothing was downloaded. Do not install from them. They are written without links on purpose and are in no count or table.

Named in all three lists:

- yasmimteaching/fortius-bridge-lite
- guimrsanto-crypto/DirCon-Gateway-ESP32
- omnieditor1000-prog/bfree-adaptive-workouts
- a20190137/Legacy-Kickr-Virtual-Gearbox

Named in two lists:

- appfunoonmedia-create/simcline-terrain-forge
- mrazafi/Tacx-Legacy-Shift-Emulator
- katodoona/bfree-trainer-suite
- NhanLeCT/wired-ant-bridge

Named in one list:

- mbmohit01/antfs-wire-go
- Jasminmiftaroski/stryde-insight
- leonardobitca/print-and-pedal-garage
- ZELEF-CHAM/big-walk-velocity-override

## What this search cannot tell you

**Coverage is wide but sampled.** GitHub caps each search, broad terms returned thousands of hits, and only the top or newest were read. Repos with no README, or with one in a less-searched language, are the likeliest to be missing. GitLab and Codeberg were not searched, apart from Gadgetbridge.

**Nothing was run.** Features come from each README, or from code where there is no README. For this report the README of every shortlisted repo was reopened, and code was checked in a few. Entries in the complete list were not rechecked beyond their stars, licence, dates and tier, and some are authors' own descriptions.

**Active does not mean mature.** A single commit since July qualifies, and a high commit count can be automated. **273 of the 644 active repos have no licence GitHub detects**, so their code is public but not free to reuse without asking.

## Conclusion

The gap is not another virtual world. It is a race that feels right when the only input is a step count from a cheap band. No repo found here describes that combination, so quinntyne-run has peers for each half of the problem but not for the whole.

Three sources repay a closer look. PulseRealm's stride model lets step length grow smoothly with speed, where quinntyne-run uses one walking and one running stride scaled by height. Jogging and PeakRun show rivals that attack, lead and get overtaken. NoiseRepOS shows how an open band project documents live step data. PeakRun's GPL-3.0 terms and PulseRealm's missing licence mean learning from them, not pasting from them.

## Complete list: active repos

Sorted by stars within each group. "None" under Licence means GitHub detected no licence; "custom" means it could not classify one.

### Running and walking: 88 active

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [pottedmeat7/OpenVR-WalkInPlace](https://github.com/pottedmeat7/OpenVR-WalkInPlace) | SteamVR driver that turns walking in place into movement | 131 | GPL-3.0 | 2026-10-19 | active |
| [Duinrahaic/FitOSC](https://github.com/Duinrahaic/FitOSC) | Moves your VRChat avatar at treadmill speed | 24 | none | 2026-12-22 | active |
| [Raphiiko/VRTI-Releases](https://github.com/Raphiiko/VRTI-Releases) | Release page for VRTI, VR treadmill interface now sold on Steam; no source | 8 | none | 2026-11-19 | active |
| [henriquelino/maratron](https://github.com/henriquelino/maratron) | Manual treadmill to Xbox pad or SteamVR controller | 6 | GPL-3.0 | 2026-07-24 | active |
| [Lallassu/garmin-runner](https://github.com/Lallassu/garmin-runner) | YouTube running video plays at live Garmin watch speed with a HUD | 6 | AGPL-3.0 | 2026-12-10 | active |
| [itsMeOnli/sweatstick](https://github.com/itsMeOnli/sweatstick) | Jog rate drives a virtual Xbox pad (Fall Guys) | 4 | MIT | 2026-08-18 | active |
| [ArwaAlkadi/Steepish](https://github.com/ArwaAlkadi/Steepish) | Live step race on a map, up to 4 players | 3 | none | 2026-07-23 | active |
| [cheyuan1115/pano-runner](https://github.com/cheyuan1115/pano-runner) | Self-hosted Street View runner with own WebGL renderer, triple-screen, VR, AI guide | 3 | MIT | 2026-09-19 | active |
| [ali-awan-7359/Steps](https://github.com/ali-awan-7359/Steps) | Steps fly you along real places in 3D (K2, Camino, Manhattan) | 2 | none | 2026-12-31 | active |
| [AntonyPerez0/walka-addon](https://github.com/AntonyPerez0/walka-addon) | Walk while playing WoW; counts steps and draws your character's road | 2 | MIT | 2026-12-28 | active |
| [Yashism/Subway-IRL](https://github.com/Yashism/Subway-IRL) | Jog in place through Mumbai, three lanes | 2 | custom | 2026-10-31 | active |
| [ZacZe/runhack](https://github.com/ZacZe/runhack) | RPG battle where distance and pace are attacks | 2 | none | 2026-09-12 | active |
| [akusters/virtual-run](https://github.com/akusters/virtual-run) | Starting point of this search. First-person view of any GPX route at live Garmin watch pace; races a timed GPX as a runner | 1 | none | 2026-12-28 | active |
| [CarlosPeterDev/KinetiRail](https://github.com/CarlosPeterDev/KinetiRail) | 3D endless runner: jog, lean, hop, squat | 1 | MIT | 2026-12-17 | active |
| [fyyyyy/MultiTron](https://github.com/fyyyyy/MultiTron) | Treadmill or bike to game controller, SteamVR and OpenXR | 1 | GPL-3.0 | 2026-12-09 | active |
| [hkiam/jogging](https://github.com/hkiam/jogging) | Photoreal generated landscapes with fellow runners who match your pace, a rival ahead, ghost of your best run, GPX import | 1 | MIT | 2026-10-03 | active |
| [kagamiAL/dodgewuh](https://github.com/kagamiAL/dodgewuh) | Co-op dodgeball where jogging runs your character | 1 | MIT | 2026-11-10 | active |
| [Manojstars/subway-gymers](https://github.com/Manojstars/subway-gymers) | Subway Surfers-style cardio game including run in place | 1 | none | 2027-01-01 | active |
| [rxtiii/vr-treadmill](https://github.com/rxtiii/vr-treadmill) | DIY VR treadmill: mouse taped over the belt | 1 | MIT | 2026-11-13 | active |
| [srdzdv/five](https://github.com/srdzdv/five) | "Walking Arena" big-screen stadium track with sprints, coaching and kaiju | 1 | none | 2026-12-26 | active |
| [theovil1/tapiroute](https://github.com/theovil1/tapiroute) | Walk real routes 1:1 across stages on a live 3D map, with live races between friends | 1 | MIT | 2026-11-19 | active |
| [adunis/windrunner-walkingpad-](https://github.com/adunis/windrunner-walkingpad-) | WalkingPad control linked to games plus WoW walking addon | 0 | MIT | 2026-11-18 | active |
| [Ahuge/walk-to-mordor](https://github.com/Ahuge/walk-to-mordor) | Walk Middle-earth on a live map with fog of war | 0 | none | 2026-10-30 | active |
| [alex-noel/walkpadead](https://github.com/alex-noel/walkpadead) | Zombie survival driven 1:1 by belt speed; Quest prototype | 0 | none | 2026-11-09 | active |
| [andboson/pitpat](https://github.com/andboson/pitpat) | Walk Mapillary photo streets, generated OSM 3D streets, or a 3D lake loop | 0 | MIT | 2026-12-23 | active |
| [Arkkis/gtasa-treadmill](https://github.com/Arkkis/gtasa-treadmill) | CJ walks routes across San Andreas at your belt speed | 0 | MIT | 2026-12-10 | active |
| [artbakerchat/running-machine-video](https://github.com/artbakerchat/running-machine-video) | Background video follows running speed; simulator included, real feed expected from a treadmill API | 0 | none | 2026-08-21 | active |
| [augustineiacopelli/appaday-137-pocket-hurdles](https://github.com/augustineiacopelli/appaday-137-pocket-hurdles) | First-person hurdles; run in place holding the phone | 0 | MIT | 2026-10-13 | active |
| [bigreddog/sole-runner](https://github.com/bigreddog/sole-runner) | 3D mountain-trail companion with articulated runner and workouts | 0 | none | 2026-11-11 | active |
| [BinHsu/aegis-stride](https://github.com/BinHsu/aegis-stride) | First-person neon-city cardio run | 0 | none | 2026-12-27 | active |
| [candraayba/game-camera-motion](https://github.com/candraayba/game-camera-motion) | Ayo Lari!: 3D run-on-the-spot game for under-7s | 0 | none | 2026-12-28 | active |
| [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) | French Three.js running app: three-lane arcade runner, Street View and 3D city modes; ghost and monster chase are only planned | 0 | none | 2026-11-28 | active |
| [Chris3Five/trailrun](https://github.com/Chris3Five/trailrun) | Earlier single-file version of TrailRun | 0 | none | 2026-11-30 | active |
| [Chris3Five/trailrun-3D](https://github.com/Chris3Five/trailrun-3D) | First-person 3D trail running with photo textures; a timed GPX import puts a "Race day" marker of your past self on the road | 0 | none | 2026-12-29 | active |
| [ciarancoffey/gpx-runner](https://github.com/ciarancoffey/gpx-runner) | Treadmill console replacement with GPX map runs | 0 | Apache-2.0 | 2026-10-26 | active |
| [citrondon/schrittstadt](https://github.com/citrondon/schrittstadt) | Pixel-art city builder grown by treadmill distance | 0 | MIT | 2026-12-16 | active |
| [cmku-dft/hoprun](https://github.com/cmku-dft/hoprun) | Thai/English run-in-place adventure | 0 | none | 2026-12-13 | active |
| [cyrano-janus/pitpat-game](https://github.com/cyrano-janus/pitpat-game) | DEADRUN: first-person zombie chase where your gap to the horde depends only on belt speed | 0 | none | 2026-12-17 | active |
| [damnit-damian/WalkLevel-by-damnit.com.pl](https://github.com/damnit-damian/WalkLevel-by-damnit.com.pl) | Walking presses W, running Shift+W, with levels, trail and online ranking | 0 | GPL-3.0 | 2026-12-21 | active |
| [dfeldman/dandyhorse](https://github.com/dfeldman/dandyhorse) | Multiuser exergaming platform; games include Night Racer (race three rivals, your pace is the throttle) and Kingdom Trek RPG | 0 | none | 2026-10-21 | active |
| [djoneb93/Running-app-](https://github.com/djoneb93/Running-app-) | French seaside 3D stroll that scrolls at treadmill speed; reads speed only | 0 | none | 2026-12-29 | active |
| [Dragon-kanji/romeria-connectors](https://github.com/Dragon-kanji/romeria-connectors) | Connector kit for Romeria, a pilgrim walking game; the game itself is not in this repo | 0 | Apache-2.0 | 2026-11-26 | active |
| [engeltra/there-and-walking-again](https://github.com/engeltra/there-and-walking-again) | Bilbo's route to the Lonely Mountain at 25:1 (built on KeiranY/PitPat-WebBT) | 0 | Unlicense | 2026-12-09 | active |
| [ericschirmer/treadmill-world](https://github.com/ericschirmer/treadmill-world) | Walk through a 3D world at treadmill speed; no README, checked from its code | 0 | none | 2026-12-15 | active |
| [failfortestes2020/esteira](https://github.com/failfortestes2020/esteira) | Virtual walk on an interactive map | 0 | none | 2026-12-22 | active |
| [filBern/PeakRun](https://github.com/filBern/PeakRun) | 3D trail-running game with races against virtual runners, energy/attacks, career seasons and a projector mode | 0 | GPL-3.0 | 2026-12-31 | active |
| [fuerstenberg/walk-the-world](https://github.com/fuerstenberg/walk-the-world) | Walk through Google Street View at the pace of your steps | 0 | GPL-3.0 | 2026-12-15 | active |
| [galangtirta9/MaratronVR](https://github.com/galangtirta9/MaratronVR) | Any manual treadmill into VR locomotion | 0 | none | 2026-07-07 | active |
| [ganeshapp/sub3-zapp](https://github.com/ganeshapp/sub3-zapp) | Indoor running: virtual runs and structured workouts | 0 | MIT | 2026-08-23 | active |
| [ganeshapp/VO2Max](https://github.com/ganeshapp/VO2Max) | Virtual routes, workouts and ghosts for run or ride | 0 | MIT | 2026-12-26 | active |
| [gbagliesi/Mytraining-](https://github.com/gbagliesi/Mytraining-) | Italian PWA for bike, treadmill, elliptical and rower in 3D scenes or real footage | 0 | none | 2027-01-01 | active |
| [gbict48-lang/StepRivals](https://github.com/gbict48-lang/StepRivals) | Race friends and walk famous routes with steps | 0 | none | 2026-12-16 | active |
| [gmbcrazy/earthrunner](https://github.com/gmbcrazy/earthrunner) | Run anywhere on Earth with map navigation and AI audio guide; prototype, repo is mostly its website | 0 | MIT | 2026-09-05 | active |
| [grahamumb/Bangalore-or-bust](https://github.com/grahamumb/Bangalore-or-bust) | A camera reads the treadmill console; position advances along GPX in Street View | 0 | none | 2026-07-26 | active |
| [HardHeadHackerHead/andamile-app](https://github.com/HardHeadHackerHead/andamile-app) | Andamile: run through ancient Rome and other places; site and device profiles only, app not released | 0 | none | 2026-12-29 | active |
| [humphuk/runsync-treadmill](https://github.com/humphuk/runsync-treadmill) | Treadmill PWA with speed-synced POV video and a Three.js world with GPX 3D courses and a ghost pacer | 0 | none | 2026-11-26 | active |
| [integralab-am/magnetic_treadmill](https://github.com/integralab-am/magnetic_treadmill) | Magnet sensor turns a manual treadmill into a BodyWalkVR input | 0 | MIT | 2026-08-16 | active |
| [Jackie-Who/cardio-surfers](https://github.com/Jackie-Who/cardio-surfers) | Subway Surfers locks out if you stop jogging | 0 | MIT | 2026-09-06 | active |
| [jackxuhong/pulse-run](https://github.com/jackxuhong/pulse-run) | Treadmill console app with programs and GPX routes | 0 | MIT | 2026-12-30 | active |
| [jpatel98/outrun-the-nap](https://github.com/jpatel98/outrun-the-nap) | Your real pace on the spot sets runner speed; two-player split-screen race | 0 | none | 2027-01-01 | active |
| [Kaitommmm/RoomRun](https://github.com/Kaitommmm/RoomRun) | Jog in place to flee a dog; Bluetooth motion sticks set the character's speed | 0 | none | 2026-11-13 | active |
| [kevinbosak/frame_treadmill_godot_addon](https://github.com/kevinbosak/frame_treadmill_godot_addon) | Kit and forest-walk demo for treadmill games on Steam Frame | 0 | MIT | 2026-10-25 | active |
| [liquinto/loopband](https://github.com/liquinto/loopband) | Plan a real walking route; 3D map with live light/weather, postcards and achievements | 0 | none | 2026-12-28 | active |
| [Lukard/lane-four](https://github.com/Lukard/lane-four) | 3D stadium hurdles: jog in place to run | 0 | none | 2026-10-25 | active |
| [mapepema/walkhome](https://github.com/mapepema/walkhome) | Camino Frances journey with quests, cards and a household leaderboard | 0 | MIT | 2026-11-21 | active |
| [MasterPlanMan/vrmove](https://github.com/MasterPlanMan/vrmove) | Belt mouse to virtual Xbox stick | 0 | none | 2026-10-10 | active |
| [MelvicMario/trisport-gimnasio](https://github.com/MelvicMario/trisport-gimnasio) | Spanish triathlon-club virtual gym with 3D world, leagues and RSC watch or foot-pod code; no README | 0 | none | 2026-11-26 | active |
| [mlesniew/treadtrail](https://github.com/mlesniew/treadtrail) | Plays amateur first-person videos at treadmill speed and matches incline from GPX/FIT | 0 | none | 2026-12-30 | active |
| [mlesniew/virtual-run-player](https://github.com/mlesniew/virtual-run-player) | YouTube virtual-run player synced to GPS tracks | 0 | none | 2026-12-21 | active |
| [modoismyname/treadmill-walk-3d](https://github.com/modoismyname/treadmill-walk-3d) | 3D walk between Korean subway stations on OSM data | 0 | none | 2026-12-07 | active |
| [moeezalam/GameWalking](https://github.com/moeezalam/GameWalking) | Each real step taps W in any WASD game | 0 | MIT | 2026-07-30 | active |
| [paulbeerkens/mining-game](https://github.com/paulbeerkens/mining-game) | Walking Factory: mining/factory game powered by walking | 0 | none | 2026-12-30 | active |
| [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) | Run or cycle real English landscapes (LiDAR/OSM/weather); 36 rebuilt race courses including London Marathon and fell races; ghosts and friends' rooms | 0 | MIT | 2026-12-28 | active |
| [rlaalswo1222/Scrun](https://github.com/rlaalswo1222/Scrun) | Korean capstone: phone and earbud motion sensors estimate treadmill speed, avatars run a shared 3D course live, with ghost and pace bots | 0 | none | 2026-12-21 | active |
| [Robert2562/iRun](https://github.com/Robert2562/iRun) | Personal virtual treadmill app: 3D seafront loop, workouts, ghost pacer, voice coach | 0 | none | 2026-12-31 | active |
| [Rurtt/RoomRun](https://github.com/Rurtt/RoomRun) | Fork of Kaitommmm/RoomRun: jog in place to flee a dog, with a 2026 showcase README | 0 | none | 2026-11-12 | active |
| [San320-maker/Hometrainer-App-Test](https://github.com/San320-maker/Hometrainer-App-Test) | Hoehenmeter: cycle, run or row a 3D landscape made from a route, up to 12 people by link | 0 | none | 2026-12-30 | active |
| [silverhouse3/trailrunner](https://github.com/silverhouse3/trailrunner) | Outdoor GPX routes on a NordicTrack X32i, with ghost racing | 0 | custom | 2026-11-04 | active |
| [skylerlchan/subway-surfer-cv](https://github.com/skylerlchan/subway-surfer-cv) | Play real Subway Surfers while jogging in place | 0 | MIT | 2026-09-24 | active |
| [tekr9d3r/CatAndMouse](https://github.com/tekr9d3r/CatAndMouse) | Chase game on your wrist: cat or mouse by real pace | 0 | none | 2026-11-30 | active |
| [thomasjbarrett82/treadmill-mods](https://github.com/thomasjbarrett82/treadmill-mods) | Bridge plus mods for GTA V, GTA IV, Skyrim SE and Cyberpunk | 0 | MIT | 2027-01-01 | active |
| [thorhanks/stride-link](https://github.com/thorhanks/stride-link) | Walking in place holds W | 0 | MIT | 2026-11-12 | active |
| [unconstituted/overreach-core](https://github.com/unconstituted/overreach-core) | Engine for a sci-fi story RPG ridden on a trainer or run on a treadmill; author says the Bluetooth code has not met real hardware | 0 | none | 2026-11-17 | active |
| [viruztt/WalkQuest](https://github.com/viruztt/WalkQuest) | 12 story maps with landmarks, loot, encounters and XP at real treadmill speed | 0 | none | 2026-11-15 | active |
| [wdubilly/drwil_walk](https://github.com/wdubilly/drwil_walk) | Mixed-reality walk through Pune or Doha while on a treadmill | 0 | none | 2026-11-12 | active |
| [YousefShams/treadmill-game](https://github.com/YousefShams/treadmill-game) | Chase game with haptic enemies behind you; early prototype | 0 | none | 2026-12-13 | active |
| [zagor256/Trakorama](https://github.com/zagor256/Trakorama) | Route video at your running speed, or a 3D road drawn from the GPX; virtual opponents, ghost and leaderboard | 0 | GPL-3.0 | 2027-01-01 | active |
| [zchalmers/cardio-quest-public](https://github.com/zchalmers/cardio-quest-public) | Endless runner whose world speed is the machine speed, with multiplayer race code | 0 | none | 2026-11-18 | active |

### Cycling: 390 active

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [GoldenCheetah/GoldenCheetah](https://github.com/GoldenCheetah/GoldenCheetah) | Desktop training analysis suite that can also train indoors with ANT and Bluetooth trainers | 2285 | GPL-3.0 | 2027-01-01 | active |
| [zoffline/zwift-offline](https://github.com/zoffline/zwift-offline) | Partial Zwift server for offline/LAN riding with ghosts and multiplayer. README: deprecated, points to fatsbrown fork | 1474 | AGPL-3.0 | 2026-10-25 | active |
| [dvmarinoff/Auuki](https://github.com/dvmarinoff/Auuki) | Indoor Cycling App for Structured Training | 946 | AGPL-3.0 | 2026-11-06 | active |
| [fatsbrown/zwift-offline](https://github.com/fatsbrown/zwift-offline) | Maintained zoffline fork recommended by the original README; needs the Zwift client | 176 | AGPL-3.0 | 2027-01-01 | active |
| [chadj/gpedal](https://github.com/chadj/gpedal) | Ride Google Street View in the browser using Bluetooth power meters. Classic project, updated again in December 2026 | 149 | MIT | 2026-12-09 | active |
| [dundring/trainer](https://github.com/dundring/trainer) | trainer.dundring.com is a free and open source in-browser training application created to control and track your training with a smart bike trainer | 90 | Apache-2.0 | 2026-12-29 | active |
| [AyushPandey218/Wanderlap](https://github.com/AyushPandey218/Wanderlap) | A 365-day indoor cycling journey: ride a new real-world road every day on your FTMS bike, with live 3D navigation. Android, free | 81 | MIT | 2026-12-19 | active |
| [bfree-trainer/bfree](https://github.com/bfree-trainer/bfree) | Bfree smart trainer app | 64 | GPL-3.0 | 2026-12-30 | active |
| [incyclist/desktop](https://github.com/incyclist/desktop) | Main Electron app of Incyclist, an indoor cycling app (incyclist.com). README covers building only | 60 | none | 2027-01-01 | active |
| [digitalducktape/OpenRide](https://github.com/digitalducktape/OpenRide) | Peloton Bike tablet app: live numbers, free YouTube classes, 12 pedal-controlled mini games, ride history; no subscription | 57 | Apache-2.0 | 2027-01-02 | active |
| [jamiemarsland/golden-hour-ride](https://github.com/jamiemarsland/golden-hour-ride) | Browser cycling ride proof of concept (Three.js) | 53 | MIT | 2026-12-30 | active |
| [Lethonium/OpenRadlr](https://github.com/Lethonium/OpenRadlr) | Ride virtual routes with friends and bots; Rust game server in Docker plus browser client (3D and 2D) and Android app | 40 | AGPL-3.0 | 2026-12-31 | active |
| [oldnapalm/zwift-offline](https://github.com/oldnapalm/zwift-offline) | Another maintained copy of zwift-offline (archived) (fork) | 33 | AGPL-3.0 | 2026-10-25 | active |
| [richbl/go-ble-sync-cycle](https://github.com/richbl/go-ble-sync-cycle) | BLE Sync Cycle is a Go application designed to synchronize video playback with real-time cycling data from Bluetooth Low Energy (BLE) devices, such … | 32 | MIT | 2026-12-17 | active |
| [MaximumTrainer/MaximumTrainer_Redux](https://github.com/MaximumTrainer/MaximumTrainer_Redux) | The original cross platform indoor cycling solution | 30 | GPL-3.0 | 2027-01-01 | active |
| [pepperstm/velopopuli](https://github.com/pepperstm/velopopuli) | The people's indoor ride: free, open-source indoor cycling, built by riders for riders | 28 | GPL-3.0 | 2026-12-29 | active |
| [shanselman/ScenicSpin](https://github.com/shanselman/ScenicSpin) | BeltScape/PedalScape: catalogue of scenic route videos for walking pads and bikes | 28 | none | 2026-11-17 | active |
| [ORQWA/ORQWA](https://github.com/ORQWA/ORQWA) | Free, local-first indoor cycling app: 3D or ride video, with friends | 27 | GPL-3.0 | 2027-01-01 | active |
| [hmaltawil/veloforge-1](https://github.com/hmaltawil/veloforge-1) | Free, open-source Zwift alternative for Linux, macOS and Windows: local 3D riding, smart trainer control (FTMS/ERG), workouts, training plans, GPX … | 24 | MIT | 2026-12-26 | active |
| [dacronje-quant/Apex-Velo-Lab](https://github.com/dacronje-quant/Apex-Velo-Lab) | ERG indoor rides over Bluetooth plus training analytics | 23 | MIT | 2027-01-01 | active |
| [davidzof/wattzap-ce](https://github.com/davidzof/wattzap-ce) | Wattzap Virtual Cycle Training Community Edition | 22 | none | 2026-12-30 | active |
| [oldnapalm/zoffline-bots](https://github.com/oldnapalm/zoffline-bots) | Bots for zwift-offline | 22 | none | 2026-10-21 | active |
| [thpg/rezvivo](https://github.com/thpg/rezvivo) | Open-source Zwift alternative in alpha: train on a smart trainer or freely explore OpenStreetMap in 3D | 19 | GPL-3.0 | 2027-01-01 | active |
| [gpx-rider/gpx-rider.github.io](https://github.com/gpx-rider/gpx-rider.github.io) | Browser app: ride any GPX over photorealistic Google 3D terrain with trainer resistance following real gradient | 16 | MIT | 2026-09-02 | active |
| [natrontech/wattroom](https://github.com/natrontech/wattroom) | "Discord for indoor cycling": crew voice/chat, rides on imported roads in 3D, shared ERG workout scaled to each FTP, races and games | 16 | AGPL-3.0 | 2027-01-02 | active |
| [wklenk/web-bluetooth-bike-trainer](https://github.com/wklenk/web-bluetooth-bike-trainer) | A standalone web app that uses the browser's Web Bluetooth API to control a bike trainer, allows to train on a recorded GPX track | 16 | Apache-2.0 | 2026-10-08 | active |
| [tensorturtle/metacycle](https://github.com/tensorturtle/metacycle) | Unreal/CARLA-based realistic cycling simulator with smart trainer and steering plate | 15 | MIT | 2027-01-01 | active |
| [Arthurpfz/croissant-ride](https://github.com/Arthurpfz/croissant-ride) | Browser ERG trainer: structured/.zwo workouts hold target watts while you ride a 3D loop; ramp test; FIT export; demo mode | 14 | Apache-2.0 | 2026-12-30 | active |
| [jsdylhw/rider-tracker](https://github.com/jsdylhw/rider-tracker) | Chinese local web app: GPX/Strava/AI routes, FTMS SIM and ERG, immersive Google Street View, FIT management | 13 | MIT | 2026-09-10 | active |
| [jsmolka/workin](https://github.com/jsmolka/workin) | A web app to create and run smart trainer workouts | 12 | GPL-3.0 | 2026-12-06 | active |
| [chrisperkles/serpentine](https://github.com/chrisperkles/serpentine) | Zwift alternative: real roads in 3D (elevation, aerial photos, OSM forests/villages), ERG workouts, .fit export; Chrome or Mac/Linux app | 11 | MIT | 2026-12-31 | active |
| [hugoBourretDesmarais/TrainerHUD](https://github.com/hugoBourretDesmarais/TrainerHUD) | macOS overlay + virtual shifting for smart trainers and Zwift Click/Play/Ride, without the Zwift app | 11 | MIT | 2026-09-20 | active |
| [TheElysium/opencycling](https://github.com/TheElysium/opencycling) | OpenCycling is free and open-source indoor bike training app | 11 | GPL-3.0 | 2026-12-14 | active |
| [aothmane-control/OpenTrainer](https://github.com/aothmane-control/OpenTrainer) | An Android application that connects to Wahoo Kickr Core and compatible smart trainers via Bluetooth Low Energy (BLE) to display real-time training … | 10 | custom | 2026-12-30 | active |
| [canssens/bullwatt](https://github.com/canssens/bullwatt) | Instantly launch a watt-controlled session on your indoor home trainer | 10 | AGPL-3.0 | 2026-12-22 | active |
| [ridrs/ridrs.app](https://github.com/ridrs/ridrs.app) | Real-video routes whose speed follows the rider, gradient and ERG control, structured workouts; Mac and Android; v0.1.0 unreleased | 10 | custom | 2026-12-22 | active |
| [steffenr/zwo-trainer](https://github.com/steffenr/zwo-trainer) | A lightweight, fast indoor-training app for macOS (with Windows and Linux builds) that rides Zwift .zwo workouts and turns folders of workouts into … | 10 | MIT | 2027-01-01 | active |
| [sukolupo/deckdefrance](https://github.com/sukolupo/deckdefrance) | Steam Deck Python App to support mapping from TacX Turbo Trainer to Tour De France Game Controler mapper | 10 | none | 2026-11-12 | active |
| [wolfv/cycling-workout](https://github.com/wolfv/cycling-workout) | Indoor cycling trainer (Zwift) connected via Bluetooth | 10 | none | 2026-10-29 | active |
| [openhammy/openHammy](https://github.com/openhammy/openHammy) | Self-hosted, open-source indoor cycling app: plan, edit and ride workouts in the browser | 9 | AGPL-3.0 | 2027-01-01 | active |
| [fatsbrown/zoffline-companion](https://github.com/fatsbrown/zoffline-companion) | Zwift Companion app (Android) patched for use with zwift-offline | 8 | AGPL-3.0 | 2026-12-15 | active |
| [michidk/VoxVelo](https://github.com/michidk/VoxVelo) | Turn Minecraft into an indoor cycling workout: pedal a smart trainer, feel the hills, steer with your phone, and export rides to FIT | 8 | MIT | 2026-12-24 | active |
| [RideControlOrg/RideControl](https://github.com/RideControlOrg/RideControl) | Bike trainer control and ride tracking | 8 | GPL-3.0 | 2026-11-16 | active |
| [baktakt/open-ride-app](https://github.com/baktakt/open-ride-app) | Browser structured workouts or free ride via ANT+ USB or Bluetooth; live power, cadence, speed, HR | 6 | MIT | 2026-11-18 | active |
| [Ewoc2026/ewoc](https://github.com/Ewoc2026/ewoc) | Free public-source ergometer training app and desktop workout editor | 6 | GPL-3.0 | 2026-12-06 | active |
| [nathanbrittin/BikeStation](https://github.com/nathanbrittin/BikeStation) | Local Windows dashboard for the Echelon Connect EX-5 over Bluetooth LE - live metrics, resistance and ERG control, ride recording to CSV/TCX, and a … | 6 | GPL-3.0 | 2026-08-23 | active |
| [blairj09/lactic](https://github.com/blairj09/lactic) | (Beta) The open-source training platform | 5 | MIT | 2027-01-02 | active |
| [Designgraphik/tour-de-night-city](https://github.com/Designgraphik/tour-de-night-city) | Ride your smart trainer through Night City in Cyberpunk 2077. 26 routes, speed set by your watts, hill resistance, ERG workouts, intervals.icu sync … | 5 | none | 2026-11-14 | active |
| [incyclist/mobile](https://github.com/incyclist/mobile) | React Native Incyclist app: virtual routes with real-time sensors on iOS and Android | 5 | MIT | 2027-01-01 | active |
| [blackandwhitehat/grand-theft-velo](https://github.com/blackandwhitehat/grand-theft-velo) | Grand Theft Velo: ride GTA 6 on a real bike. A smart trainer, steering sensor and gamepad become one PS5 controller over Remote Play | 4 | AGPL-3.0 | 2026-11-26 | active |
| [newkit/OCW](https://github.com/newkit/OCW) | Open Cycling World: Rust/Bevy simulation of real OSM routes with server-authoritative multiplayer and voice chat; runs in the browser | 4 | Apache-2.0 | 2027-01-02 | active |
| [Skeku/rodillo](https://github.com/Skeku/rodillo) | Your roads, indoors. An open source iPad app that rebuilds your own rides in 3D from public maps and plays them on your smart trainer, offline. Alpha | 4 | MIT | 2027-01-01 | active |
| [babymastodon/velo-drive](https://github.com/babymastodon/velo-drive) | VeloDrive is a private, local app for creating, organizing, and riding structured cycling workouts on FTMS-compatible smart trainers like the Wahoo … | 3 | MIT | 2026-07-26 | active |
| [frr0/Veloberg](https://github.com/frr0/Veloberg) | Veloberg is an indoor cycling studio and training analysis app: smart trainer control, ride analysis, biometrics and workouts on web, Android and … | 3 | AGPL-3.0 | 2027-01-02 | active |
| [Guo-HT/zwift-offline-add-coros](https://github.com/Guo-HT/zwift-offline-add-coros) | zwift-offline modified to upload to COROS | 3 | AGPL-3.0 | 2026-10-30 | active |
| [indora-world/indora](https://github.com/indora-world/indora) | Godot cycling game with hills felt through the trainer | 3 | AGPL-3.0 | 2027-01-01 | active |
| [Lujeni/le-mollet](https://github.com/Lujeni/le-mollet) | A multiplayer, online cycling physical training program | 3 | custom | 2026-11-03 | active |
| [shotah/penguin_pass](https://github.com/shotah/penguin_pass) | Free, open-source indoor cycling game for smart trainers (FTMS, Tacx FE-C, Wahoo, Zwift) built in Rust + Godot 4 | 3 | MIT | 2026-12-31 | active |
| [stammkneipe-dev/voltonaut](https://github.com/stammkneipe-dev/voltonaut) | German 3D browser cycling game (three.js) with FTMS trainer, virtual shifting, accounts and group rides | 3 | MIT | 2026-12-29 | active |
| [Versa-Design/ZSim](https://github.com/Versa-Design/ZSim) | ZSim: open-source 3D indoor-cycling simulator for Zycle smart bikes (Unity 6, Windows and Android). Apache 2.0 | 3 | Apache-2.0 | 2026-12-18 | active |
| [wizzlerr/cyclotron](https://github.com/wizzlerr/cyclotron) | Simple stationary bike trainer | 3 | AGPL-3.0 | 2026-12-18 | active |
| [yaportmax/justwatts](https://github.com/yaportmax/justwatts) | Free, open-source smart trainer app: ERG workouts, real-road courses, open world, ride history, Garmin/Strava/TrainingPeaks/intervals.icu sync | 3 | MIT | 2026-11-30 | active |
| [BrianBland/wattcade](https://github.com/BrianBland/wattcade) | Web "bike arcade" of eight games for Zwift Ride + KICKR CORE on an iPad (Bluefy), each tying trainer resistance to gameplay | 2 | none | 2026-12-31 | active |
| [crobibero/Simple-Bike-Trainer](https://github.com/crobibero/Simple-Bike-Trainer) | Rides Intervals.icu workouts on FTMS or ANT+ FE-C trainers, virtual shifting, FIT upload | 2 | GPL-3.0 | 2026-12-07 | active |
| [elfunkhauser/spinbert](https://github.com/elfunkhauser/spinbert) | Your watts. Nothing else. Local-first indoor cycling app for smart trainers — under active development | 2 | MIT | 2026-12-13 | active |
| [florianvazelle/Roulibrr](https://github.com/florianvazelle/Roulibrr) | Indoor cycling, fully offline | 2 | GPL-3.0 | 2026-12-31 | active |
| [hudsonx1123/hud_iron_virtual_cycling](https://github.com/hudsonx1123/hud_iron_virtual_cycling) | Chinese/English browser smart-trainer app: GPX routes and real-terrain Taiwan climbs in 3D, ERG workouts, FTMS | 2 | custom | 2026-11-01 | active |
| [HugoLeBoennec/OpenBike](https://github.com/HugoLeBoennec/OpenBike) | Open-source indoor cycling app — smart trainer control (FTMS/ANT+), structured workouts, and route simulation. Local-first, no account, no tracking | 2 | Apache-2.0 | 2026-12-03 | active |
| [hunorkertesz/wattdisco](https://github.com/hunorkertesz/wattdisco) | Free, source-available indoor cycling training app for Mac and Windows | 2 | custom | 2026-12-30 | active |
| [JohnBendfeldt/just-believe-fitness](https://github.com/JohnBendfeldt/just-believe-fitness) | Indoor cycling PWA with Echelon EX-3 and Garmin Bluetooth data and a YouTube picture-in-picture window | 2 | MIT | 2026-12-30 | active |
| [keeneye7/pelagic](https://github.com/keeneye7/pelagic) | Browser game with many stylised routes (Korea, Tokyo, alpine, surf, cloud) driven by Bluetooth power meter, smart trainer or keyboard | 2 | MIT | 2027-01-01 | active |
| [mindphluxnet/Homeloop](https://github.com/mindphluxnet/Homeloop) | Ride your own outdoor routes on an indoor trainer | 2 | GPL-3.0 | 2026-12-14 | active |
| [ndroo/toronto-sim](https://github.com/ndroo/toronto-sim) | Ride a 3D Toronto built from City of Toronto open data on your exercise bike's screen (Android, three.js) | 2 | MIT | 2026-12-11 | active |
| [openzigs/onyourleft](https://github.com/openzigs/onyourleft) | Free, open alternative for cycling ride tracking and smart-trainer training over Bluetooth, on Android and in Chrome or Edge | 2 | AGPL-3.0 | 2027-01-02 | active |
| [PeerRich/LeonidaRyder](https://github.com/PeerRich/LeonidaRyder) | Pedal a cheap bike to play GTA 6 via a PS5 Remote Play client; webcam lean steers | 2 | AGPL-3.0 | 2026-12-31 | active |
| [poopaskoopa/wattracker](https://github.com/poopaskoopa/wattracker) | Local training app: FIT analysis, power and load profiling, multi-week coaching | 2 | none | 2027-01-01 | active |
| [raytfitzgerald/CrankHog](https://github.com/raytfitzgerald/CrankHog) | A data-obsessed indoor cycling trainer for macOS: ERG/SIM control, ZWO workout builder, FTP tests, FIT export, Strava, optional AI coaching | 2 | MIT | 2027-01-01 | active |
| [s-pelak/GCycle_App](https://github.com/s-pelak/GCycle_App) | Grand Cyclismo: single-HTML 3D riding game | 2 | MIT | 2027-01-02 | active |
| [shoedler/wattlands](https://github.com/shoedler/wattlands) | A multiplayer fitness party game for the Wahoo KICKR CORE smart trainer, made with Godot | 2 | MIT | 2026-12-12 | active |
| [velorush/web](https://github.com/velorush/web) | Pixel-arcade courses, 2 to 8 riders online | 2 | custom | 2027-01-02 | active |
| [Veloverse/Veloverse](https://github.com/Veloverse/Veloverse) | A free, open cycling sim in Unreal Engine 5 | 2 | MIT | 2026-12-31 | active |
| [vincentdavis/gotta-bike-fast](https://github.com/vincentdavis/gotta-bike-fast) | Godot Zwift-style game: GPX courses in 3D, live ghosts of friends, BLE power/HR/trainer; early alpha | 2 | none | 2026-09-17 | active |
| [vro3/tour-de-home-public](https://github.com/vro3/tour-de-home-public) | Indoor cycling and treadmill app; GPX/FIT courses, scenic mode, race your previous attempt as a ghost | 2 | MIT | 2026-10-17 | active |
| [607011/Unchain](https://github.com/607011/Unchain) | Unchain is an iOS app to control BLE FTMS capable devices like indoor bike trainers or treadmills | 1 | MIT | 2026-10-15 | active |
| [ajjimeno/simbici](https://github.com/ajjimeno/simbici) | Ride and race any road in 3D or a 250 m velodrome, online or against bots; trainer follows gradient, .zwo ERG workouts | 1 | custom | 2027-01-02 | active |
| [alexkibler/spokes-godot](https://github.com/alexkibler/spokes-godot) | 2D roguelike cycling game in Godot, port of the Phaser version, driven by real trainers | 1 | none | 2026-12-23 | active |
| [arielkuzminski/pedalator](https://github.com/arielkuzminski/pedalator) | Ride games with your smart trainer: pedalling is the input, game hills are the resistance | 1 | MIT | 2026-10-09 | active |
| [bayashishi0615-hub/michi_ride](https://github.com/bayashishi0615-hub/michi_ride) | Japanese free beta: pick start and goal on a map and ride it | 1 | none | 2026-12-27 | active |
| [bendeca/golden-hour-ride](https://github.com/bendeca/golden-hour-ride) | Fork of golden-hour-ride | 1 | MIT | 2026-11-30 | active |
| [bobbymarko/groove](https://github.com/bobbymarko/groove) | Structured indoor cycling workouts with a pixel-art trail, smart-trainer control, and a zombie apocalypse. Godot 4 | 1 | MIT | 2027-01-01 | active |
| [capturetheventure/FreeWheel](https://github.com/capturetheventure/FreeWheel) | Ride your Bluetooth smart trainer through a 3D world in the browser. Local, no account, rides saved as FIT files | 1 | MIT | 2026-12-30 | active |
| [chen-ye/gtbike-vi-cye](https://github.com/chen-ye/gtbike-vi-cye) | Trainer watts become bicycle speed in GTA VI, with Sterzo steering | 1 | none | 2026-12-29 | active |
| [dr1pvfx/openballern](https://github.com/dr1pvfx/openballern) | Native macOS indoor cycling game in Swift and Metal. ERG workouts, local profiles, real routes and multiplayer. Alpha | 1 | none | 2026-12-30 | active |
| [elek34ka/cycle-indoors](https://github.com/elek34ka/cycle-indoors) | Browser structured workouts (ERG/SIM) and GPS-route rides, inspired by Auuki | 1 | none | 2026-12-27 | active |
| [erix/bike-simulator](https://github.com/erix/bike-simulator) | 3D smart-bike ride over the Dolomites Bike Day passes: Campolongo, Falzarego and Valparola | 1 | MIT | 2026-12-27 | active |
| [FredrikJDahlberg/freevelo](https://github.com/FredrikJDahlberg/freevelo) | Workout app and Stelvio ride for the Tacx Flux 2 | 1 | Apache-2.0 | 2026-12-19 | active |
| [gbourgarel/opengpx-trainer](https://github.com/gbourgarel/opengpx-trainer) | Ride any GPX route or ERG workout on a home trainer (ANT+ / BLE), with a 3D view | 1 | MIT | 2026-12-31 | active |
| [geromey/pedalconnect](https://github.com/geromey/pedalconnect) | Connects smart trainers, power meters and controllers to web games | 1 | MIT | 2027-01-01 | active |
| [grenzenloseSchublade/ergoMergo](https://github.com/grenzenloseSchublade/ergoMergo) | German browser PWA that runs a Wahoo KICKR as an ergometer | 1 | none | 2026-12-29 | active |
| [hermeslohin/mt-crankmore](https://github.com/hermeslohin/mt-crankmore) | Mt. Crankmore: an isometric pizza-delivery cycling game in Godot, ridden with a smart trainer and Zwift Ride controllers | 1 | none | 2026-12-22 | active |
| [ir3456/road-renderer](https://github.com/ir3456/road-renderer) | OutRun-style pseudo-3D road driven by GPX, with ghost | 1 | none | 2026-12-03 | active |
| [its837/awesome-workout-world](https://github.com/its837/awesome-workout-world) | Merry Miles: Christmas walk/ride-athon game for one family's Peloton Bike or Tread | 1 | MIT | 2026-11-25 | active |
| [Jahmann82/velo-trainer](https://github.com/Jahmann82/velo-trainer) | IndoorWatt: German Zwift-style single-player PWA with bots | 1 | none | 2027-01-01 | active |
| [jomarpueyo/slowroads-bridge](https://github.com/jomarpueyo/slowroads-bridge) | Ride Slow Roads on a Wahoo KICKR CORE smart trainer: your pedal power drives the car through Bluetooth FTMS and a virtual Xbox controller | 1 | MIT | 2026-10-15 | active |
| [karnalooch/YetAnotherCyclingSim](https://github.com/karnalooch/YetAnotherCyclingSim) | Realistic indoor cycling simulator built with Unreal Engine 5 | 1 | none | 2026-12-26 | active |
| [KristianKarl/rlv-forge](https://github.com/KristianKarl/rlv-forge) | Tool that prepares real-life-video routes (GPX smoothing, video sync) for RLV apps; supporting tool, not a player | 1 | none | 2026-12-03 | active |
| [kubet/openpack.bike](https://github.com/kubet/openpack.bike) | Open-source indoor cycling game in the browser. Smart trainers, power, heart rate, custom GPX maps, races and workouts | 1 | AGPL-3.0 | 2027-01-01 | active |
| [leisure-Y101/VR-Immersive-Campus-Cycling](https://github.com/leisure-Y101/VR-Immersive-Campus-Cycling) | Chinese PICO 4 VR ride: trainer power sets the playback speed of a panoramic campus video | 1 | none | 2026-12-14 | active |
| [LeonardSchwier/leocycle](https://github.com/LeonardSchwier/leocycle) | Local, offline-first 3D indoor cycling simulator | 1 | MIT | 2027-01-01 | active |
| [Liki4/VeloVerse](https://github.com/Liki4/VeloVerse) | Chinese app: Strava routes at true gradient on a map, with FIT export | 1 | none | 2026-07-31 | active |
| [limings/WindTraceRide](https://github.com/limings/WindTraceRide) | Ride through three worlds with a Bluetooth exercise bike on Android. Try without a bike. Unity 6 source available for personal, noncommercial use | 1 | custom | 2026-11-25 | active |
| [lobmaierleo/Tornante](https://github.com/lobmaierleo/Tornante) | Free, open source indoor cycling app for smart trainers. macOS and Windows. Works with Zwift Cog and Click | 1 | AGPL-3.0 | 2026-12-30 | active |
| [lungmen-hkm/trainercraft](https://github.com/lungmen-hkm/trainercraft) | BLE and ANT+ Bike Trainer to Game Bridge | 1 | GPL-3.0 | 2026-12-20 | active |
| [matasvosylius/valakampiai-ride](https://github.com/matasvosylius/valakampiai-ride) | Indoor cycling game in the browser: the real 5.27 km Valakampiai loop in Vilnius, on your own smart trainer | 1 | MIT | 2026-12-30 | active |
| [matsuo-koya/tanken-ride](https://github.com/matsuo-koya/tanken-ride) | Japanese roguelike: cadence sets the beat, gradient is enemy weight | 1 | MIT | 2026-10-17 | active |
| [mattserrao/bikefree](https://github.com/mattserrao/bikefree) | Browser 3D riding for KICKR CORE 2 and Zwift Ride on a Mac | 1 | MIT | 2027-01-02 | active |
| [mikeb747/EndlessHorizon](https://github.com/mikeb747/EndlessHorizon) | Synthwave procedural 3D ride with structured workouts | 1 | none | 2026-12-26 | active |
| [MiraclePanda/miraclepanda.github.io](https://github.com/MiraclePanda/miraclepanda.github.io) | PandaCycleTrainer (Japanese): 3D virtual-course riding over Web Bluetooth with FTMS trainers | 1 | none | 2026-11-15 | active |
| [N8th8n8el/vibe-ride](https://github.com/N8th8n8el/vibe-ride) | Indoor cycling in the browser: structured workouts and real climbs on a smart trainer | 1 | MIT | 2027-01-01 | active |
| [Ninjaa009/Virtualride](https://github.com/Ninjaa009/Virtualride) | GPX route on a real map in the browser, trainer or power meter, recorded as a Strava Virtual Ride | 1 | none | 2026-12-30 | active |
| [NoahA6624/tour-de-tampa-bay](https://github.com/NoahA6624/tour-de-tampa-bay) | Race game on real Tampa Bay roads with KICKR control; runs locally | 1 | none | 2026-12-24 | active |
| [Pliksys/Mapride](https://github.com/Pliksys/Mapride) | Spanish mobile app: rider advances a real route on a satellite map | 1 | none | 2026-12-30 | active |
| [riesemann/rustbike](https://github.com/riesemann/rustbike) | Free smart-trainer software: ride your own GPX routes indoors, record the ride, upload to Strava — no subscription, no cloud | 1 | MIT | 2026-12-03 | active |
| [rlfleming93/openCycle](https://github.com/rlfleming93/openCycle) | Indoor cycling app I built for my KICKR. ERG workouts, a FIT file for every ride, and a space chase on every interval | 1 | MIT | 2026-12-28 | active |
| [shenphenchoedron-hue/Artilody-Multisport-Endurance-Trainer](https://github.com/shenphenchoedron-hue/Artilody-Multisport-Endurance-Trainer) | Multi-sport endurance trainer including treadmill runs | 1 | GPL-3.0 | 2026-11-21 | active |
| [SoNdA11/argus-cyclist](https://github.com/SoNdA11/argus-cyclist) | Cross-platform Virtual Cycling Environment (VCE) for indoor training. Built with Go, Wails, and MapLibre GL | 1 | GPL-3.0 | 2026-12-16 | active |
| [spandex-labs/spandex-climb](https://github.com/spandex-labs/spandex-climb) | Retro 8-bit indoor cycling app for smart trainers | 1 | MIT | 2026-12-11 | active |
| [studio-toro/IndooRado](https://github.com/studio-toro/IndooRado) | German browser 3D world with workouts and group riding | 1 | none | 2027-01-01 | active |
| [Tomacho25/rodillo](https://github.com/Tomacho25/rodillo) | Spanish app: climb Alpe d'Huez, Stelvio or Farellones in 3D with simulated gradient, ERG workouts and export | 1 | MIT | 2026-10-23 | active |
| [tomfry/bikar](https://github.com/tomfry/bikar) | Free, open-source indoor cycling app for Mac and an alternative to Zwift: ERG workouts, races, group rides and rivals who talk back, in a retro 3D … | 1 | Apache-2.0 | 2026-12-30 | active |
| [Tommysherif/VR-Cycling](https://github.com/Tommysherif/VR-Cycling) | Unity VR cycling: pedal a smart bike through five routes, or ride on desktop | 1 | none | 2026-12-25 | active |
| [TongLi-Galaxy/multi-rider-virtual-cycling](https://github.com/TongLi-Galaxy/multi-rider-virtual-cycling) | Chinese desktop MVP for 1 to 8 trainers: power tests and fixed-route races | 1 | none | 2026-09-22 | active |
| [whitecoastk/indoor-cycling-platform](https://github.com/whitecoastk/indoor-cycling-platform) | Free, open-source indoor cycling app for Windows: ANT+ FE-C and BLE trainers, ERG workouts, FIT export and a low-poly 3D world with real routes | 1 | GPL-3.0 | 2027-01-02 | active |
| [xy8000/StatsBiker](https://github.com/xy8000/StatsBiker) | Self-hosted home-trainer app for one athlete: smart trainers and sensors, the ride as a graph over time, folder-based workouts, and sync — no maps … | 1 | Apache-2.0 | 2027-01-01 | active |
| [1paulobarbosa/pedal-sa](https://github.com/1paulobarbosa/pedal-sa) | Cadence sensor makes CJ pedal at your pace in GTA San Andreas | 0 | MIT | 2026-12-08 | active |
| [2329222351-tech/BikeERG](https://github.com/2329222351-tech/BikeERG) | Chinese ERG suite with video climbs and ghost battles (Android and web) | 0 | none | 2026-12-15 | active |
| [7coran/RS-Rider](https://github.com/7coran/RS-Rider) | Ride your real bike through Varrock: a free, unofficial fan RPG for smart trainers, webcam jogging or keyboard | 0 | none | 2026-12-24 | active |
| [abcderic73/VeloForge](https://github.com/abcderic73/VeloForge) | Zero-build cycling trainer studio (web, Windows) | 0 | none | 2026-12-30 | active |
| [ad4rz/PixelRide---Virtual-Cycling](https://github.com/ad4rz/PixelRide---Virtual-Cycling) | Godot pixel-art world (Polish): free ride or ERG workouts with trainer and HR strap | 0 | none | 2026-12-07 | active |
| [adam-bouafia/spinline](https://github.com/adam-bouafia/spinline) | Indoor cycling app for smart trainers in Swift and SwiftUI: FTMS over Bluetooth, ERG workouts, route video that follows your speed, group rides | 0 | MIT | 2026-12-02 | active |
| [adamkobor/gtrainer](https://github.com/adamkobor/gtrainer) | Control GT7 with your Zwift Ride controller + your smart trainer | 0 | AGPL-3.0 | 2026-11-08 | active |
| [adervec/BlackMirrorBikeRide](https://github.com/adervec/BlackMirrorBikeRide) | Homebrew Zwift alternative: painted 3D worlds or GPX routes driven by real power over Web Bluetooth | 0 | MIT | 2027-01-01 | active |
| [adrianwafi11-debug/Velorow](https://github.com/adrianwafi11-debug/Velorow) | VeloRow: 3D cycling AND rowing PWA for smart trainers/Wattbike, FTMS rowers and Concept2 PM5 | 0 | none | 2027-01-01 | active |
| [Aewaterhouse/Cranky](https://github.com/Aewaterhouse/Cranky) | Multiplayer Zombie Bus game for up to six riders on smart trainers | 0 | none | 2026-12-22 | active |
| [airflowtsunami/powertrack](https://github.com/airflowtsunami/powertrack) | Turbo trainer app, allowing to cycling turbo trainers (or power meters) to race on the basis of their fitness levels | 0 | MIT | 2026-08-01 | active |
| [akempster/wattska](https://github.com/akempster/wattska) | Self-hosted 3D valley ride with ERG and ghosts of best and last rides | 0 | AGPL-3.0 | 2026-12-31 | active |
| [Akshin/racer](https://github.com/Akshin/racer) | Two-bike head-to-head event installation | 0 | none | 2026-10-23 | active |
| [alfonsomartin03/SpinQuest](https://github.com/alfonsomartin03/SpinQuest) | Looping virtual world that reacts to live trainer numbers | 0 | MIT | 2026-10-27 | active |
| [amadorin/puerto-sim](https://github.com/amadorin/puerto-sim) | Spanish mountain-pass simulator for FTMS trainers with Google Street View | 0 | none | 2026-12-02 | active |
| [andymantell/cycle-trainer](https://github.com/andymantell/cycle-trainer) | Workouts become roads through generated landscapes | 0 | MIT | 2026-12-01 | active |
| [AnthonyDupontPMT/bikecake](https://github.com/AnthonyDupontPMT/bikecake) | French browser game: 3D worlds or GPX routes, structured workouts, races against bots or friends online, over Web Bluetooth FTMS | 0 | none | 2026-12-21 | active |
| [argonautknight-sail/turbooverlay](https://github.com/argonautknight-sail/turbooverlay) | Indoor cycling overlay for smart trainers: ERG workouts on top of any video, with FTP inferred from normal rides — no FTP tests | 0 | MIT | 2026-12-27 | active |
| [Arjan-N/deadpedal](https://github.com/Arjan-N/deadpedal) | Co-op zombie-survival cycling prototype, LAN 2 to 6 players | 0 | none | 2026-10-21 | active |
| [arjunasbow/SkyCycle](https://github.com/arjunasbow/SkyCycle) | Browser cycling game with 1-5 lap road races against five bots and unlimited group rides | 0 | none | 2026-12-31 | active |
| [artmanlinux/trenazer](https://github.com/artmanlinux/trenazer) | Slovenian single-file ride of own recorded routes | 0 | none | 2027-01-01 | active |
| [AtletaCuerdo/Ciclismo-amigos](https://github.com/AtletaCuerdo/Ciclismo-amigos) | RideCrew (Spanish): ride a 3D course with friends or follow ERG workouts from the browser over Web Bluetooth | 0 | none | 2027-01-01 | active |
| [ayrtondumas/perso.ayride](https://github.com/ayrtondumas/perso.ayride) | Personal indoor cycling app in the browser | 0 | none | 2026-12-24 | active |
| [bertoluso-ai/super-rodillo](https://github.com/bertoluso-ai/super-rodillo) | Spanish 16-bit style cycling simulator with races and cups | 0 | MIT | 2026-12-15 | active |
| [Bevan2004/unity-cycling-simulator](https://github.com/Bevan2004/unity-cycling-simulator) | Unity multiplayer cycling demo with live Bluetooth test | 0 | none | 2026-09-15 | active |
| [bfasula/Virtual-Road](https://github.com/bfasula/Virtual-Road) | Real-life road video played at the speed you ride, or run with a run pod | 0 | GPL-3.0 | 2027-01-01 | active |
| [bixy57/V-lo-home](https://github.com/bixy57/V-lo-home) | French personal trainer web app (stage 1) | 0 | none | 2026-12-29 | active |
| [blogum/there-and-back](https://github.com/blogum/there-and-back) | Ride a Bluetooth stationary bike across Middle-earth, Kanto or America. Free, no account, works in the browser | 0 | MIT | 2026-12-22 | active |
| [bmerkus-web/V1](https://github.com/bmerkus-web/V1) | Watt Blitz: Dutch arcade racing with Sterzo steering and power-ups | 0 | none | 2026-12-30 | active |
| [bofh69/vpb](https://github.com/bofh69/vpb) | Virtual Paper Boy: a paper round game for smart bike trainers, with hills from Zwift workouts | 0 | GPL-3.0 | 2026-12-26 | active |
| [booleam/ridenow](https://github.com/booleam/ridenow) | Chinese local-first app with route, climb and stage simulation | 0 | MIT | 2026-12-23 | active |
| [brunosegiu/Cadencia](https://github.com/brunosegiu/Cadencia) | Cadencia is an offline bike training app built for Android, Windows, Linux and Wasm | 0 | MIT | 2026-12-02 | active |
| [bryant-lim/ride-jerai](https://github.com/bryant-lim/ride-jerai) | Kayuh: real Malaysian climbs on a smart trainer | 0 | none | 2027-01-02 | active |
| [CarloLj/tornavelo-releases](https://github.com/CarloLj/tornavelo-releases) | Windows downloads of Tornavelo, an indoor cycling game | 0 | none | 2026-12-11 | active |
| [catatwo/bike-game](https://github.com/catatwo/bike-game) | A neon cycling game for Bluetooth indoor bikes and smart trainers (FTMS). Linux, Docker, keyboard only | 0 | MIT | 2026-12-29 | active |
| [Catrick-cpu/velocity](https://github.com/Catrick-cpu/velocity) | Local-first Rust app with native 3D riding, trainer integration, routes and training analysis | 0 | MIT | 2026-11-14 | active |
| [Catrick-cpu/velodroma](https://github.com/Catrick-cpu/velodroma) | Virtual cycling (MyWhoosh-style 3D rides) meets Strava-style social fitness — browser game + Node API + desktop apps | 0 | none | 2026-11-16 | active |
| [ccoetzeeinspired/Switchback](https://github.com/ccoetzeeinspired/Switchback) | Offline Android indoor cycling with Bluetooth FTMS, GPX routes, 3D landscapes and structured training | 0 | none | 2026-12-29 | active |
| [cfadjuster2-stack/alpine-ride](https://github.com/cfadjuster2-stack/alpine-ride) | An open source indoor cycling world for iPhone. No subscription. Early SwiftUI and SceneKit prototype with Bluetooth cycling power | 0 | MIT | 2026-11-02 | active |
| [chrisdamkat/onyva-virtual](https://github.com/chrisdamkat/onyva-virtual) | No README: chaingang (paceline) simulator | 0 | custom | 2026-12-18 | active |
| [chrisp-adm/wattscape-demo](https://github.com/chrisp-adm/wattscape-demo) | German 3D cycle and row demo of a fuller app that is not in this repo | 0 | none | 2027-01-01 | active |
| [clk1408-byte/bike-trainer](https://github.com/clk1408-byte/bike-trainer) | GPX Ride World: real roads in 3D alone or in a group, with guided runs and a ghost. Bike-first, treadmill supported | 0 | AGPL-3.0 | 2027-01-02 | active |
| [cornetthomas/PixelPedal](https://github.com/cornetthomas/PixelPedal) | Open beta: indoor cycling app with a procedural pixel-art world. Bluetooth FTMS trainer control, training plans, local ride log | 0 | custom | 2026-12-18 | active |
| [Custodia-Admin/velo](https://github.com/Custodia-Admin/velo) | Fork of GlobeRide with its own token-free 3D worlds baked from open data; keeps trainer control, physics and FIT export | 0 | MIT | 2026-11-13 | active |
| [cwest1988-stack/Veloscape](https://github.com/cwest1988-stack/Veloscape) | Turns any GPX into a procedural 3D world | 0 | none | 2026-12-21 | active |
| [CycleStop/cyclestop](https://github.com/CycleStop/cyclestop) | Chinese open-core cycling client for desktop, Android and iPadOS, with a trainer simulator | 0 | Apache-2.0 | 2027-01-01 | active |
| [daltonanthony14-spec/garage-cycling-hero](https://github.com/daltonanthony14-spec/garage-cycling-hero) | Cycling game built on the author's local trails | 0 | none | 2026-11-29 | active |
| [daltonanthony14-spec/garage-cycling-hero-unity](https://github.com/daltonanthony14-spec/garage-cycling-hero-unity) | Unity port of a personal trail ride | 0 | none | 2026-11-30 | active |
| [darkblackside/IndoorBikeJSConnector](https://github.com/darkblackside/IndoorBikeJSConnector) | Monorepo: Web Bluetooth trainer library (FTMS, Wahoo, Tacx FE-C, ERG/SIM) plus browser games and training apps | 0 | none | 2026-11-20 | active |
| [daruigh-wq/ride-sim](https://github.com/daruigh-wq/ride-sim) | Ride your real routes indoors: sync a recorded ride video, or a 3D world generated from the route, to live BLE smart-trainer data | 0 | custom | 2026-09-03 | active |
| [dbronnikov/bikes](https://github.com/dbronnikov/bikes) | BayRide: iOS/iPadOS/macOS/Android app with procedural 3D Bay Area worlds, satellite chase cam, gradient simulation | 0 | none | 2027-01-02 | active |
| [devon7y/bike-game-controller](https://github.com/devon7y/bike-game-controller) | Use a real bike on a smart trainer as a game controller: steer with the handlebars, brake with the levers, pedal to go. ESP32 firmware + Windows app | 0 | MIT | 2026-10-28 | active |
| [digimago/osscycler](https://github.com/digimago/osscycler) | Linux-first platform for indoor cyling training | 0 | GPL-3.0 | 2026-11-17 | active |
| [dirk1978/rideworld-public](https://github.com/dirk1978/rideworld-public) | RideWorld: self-hosted platform with 3D map-built worlds or Google photorealistic 3D, trainer control, workouts, group rides, coach, Strava | 0 | AGPL-3.0 | 2026-12-24 | active |
| [donataso/RideScape](https://github.com/donataso/RideScape) | GPX rides with map and Street View | 0 | AGPL-3.0 | 2026-12-26 | active |
| [Duskfinger/borne](https://github.com/Duskfinger/borne) | 43 known climbs plus GPX on a 3D map | 0 | MIT | 2026-12-31 | active |
| [dwilkie81/jitensha](https://github.com/dwilkie81/jitensha) | Cycle trainer combined with Japanese revision | 0 | none | 2026-12-29 | active |
| [edanvoye/edfit-ride-releases](https://github.com/edanvoye/edfit-ride-releases) | Binary releases only (no source): structured workouts or real-road climbs on Windows/macOS/Android | 0 | none | 2026-12-31 | active |
| [eddyfusely-sketch/routeroller](https://github.com/eddyfusely-sketch/routeroller) | Ride Strava segments and past activities with real gradient | 0 | none | 2026-12-08 | active |
| [Edios/HyperCycling](https://github.com/Edios/HyperCycling) | Guided indoor cycling workouts in your browser, with ready plans, progress tracking and effort levels | 0 | AGPL-3.0 | 2026-12-27 | active |
| [EdwinCycling/Vride](https://github.com/EdwinCycling/Vride) | Dutch browser route rides; requires a smart trainer | 0 | MIT | 2027-01-01 | active |
| [EG99999/ciclomulino-app](https://github.com/EG99999/ciclomulino-app) | Italian browser 3D real routes with adaptive ERG | 0 | AGPL-3.0 | 2026-12-15 | active |
| [eliotpechdi-wq/home-trainer-gpx](https://github.com/eliotpechdi-wq/home-trainer-gpx) | French: ride a GPX route on an FTMS trainer in the browser | 0 | none | 2026-12-28 | active |
| [enavarro222/sonne_la_cloche](https://github.com/enavarro222/sonne_la_cloche) | A pedaling party game : take turns sprinting on a Bluetooth smart trainer to ring the bell, with scores adding up round after round | 0 | MIT | 2026-10-20 | active |
| [ergeargwer/cycling-chase-game-v2](https://github.com/ergeargwer/cycling-chase-game-v2) | Chinese 2D Taiwan night-ride chase game: outpace 12 pursuers with your watts | 0 | none | 2026-12-23 | active |
| [ergeargwer/cycling-chase-game-v3](https://github.com/ergeargwer/cycling-chase-game-v3) | Cycling Chase Game v3 — Dynamic Encounter Cycling Game for indoor smart trainers (BLE FTMS) | 0 | none | 2026-12-23 | active |
| [erix/bike-simulator-webgpu](https://github.com/erix/bike-simulator-webgpu) | WebGPU test of a more realistic Corvara ride | 0 | none | 2026-12-31 | active |
| [esetera/riverloop](https://github.com/esetera/riverloop) | A scenic browser cycling game for stationary bikes, with Bluetooth cadence and heart rate | 0 | MIT | 2026-11-14 | active |
| [estimprog/kmsencasa](https://github.com/estimprog/kmsencasa) | Spanish browser simulator for interactive rollers | 0 | none | 2026-12-13 | active |
| [ferbese1-code/rueda](https://github.com/ferbese1-code/rueda) | Spanish Zwift-style 3D web app for Tacx, with drafting bots | 0 | none | 2026-12-31 | active |
| [ffigueroa11/keiser-dashboard](https://github.com/ffigueroa11/keiser-dashboard) | Keiser M3i over Web Bluetooth: 1 Hz recording, virtual routes in 2D/3D from GPX, guided plan (bike is broadcast-only) | 0 | MIT | 2026-11-17 | active |
| [filippoboiani/pannolato-releases](https://github.com/filippoboiani/pannolato-releases) | Pannolato indoor cycling app: downloads | 0 | none | 2026-12-22 | active |
| [fischerjooo/swayspoke](https://github.com/fischerjooo/swayspoke) | A Bluetooth indoor cycling console and 3D racing game with webcam steering for the Sportstech SX600 | 0 | none | 2026-12-21 | active |
| [Fkaule/rollenkino](https://github.com/Fkaule/rollenkino) | Interval training where a YouTube video is the main picture; video pauses for intervals; ERG over Web Bluetooth | 0 | none | 2027-01-01 | active |
| [flo-sonic/flow-rider](https://github.com/flo-sonic/flow-rider) | "Switchback": Alpine climbs rebuilt in 3D from OSM/terrain; FTMS gradient control, 24 structured sessions; macOS desktop app plus browser demo | 0 | none | 2026-12-29 | active |
| [FrancescoRanghetti/Zwiftfree](https://github.com/FrancescoRanghetti/Zwiftfree) | Italian ride on real Ticino roads over swisstopo | 0 | none | 2026-11-20 | active |
| [frazse/Terra](https://github.com/frazse/Terra) | AI made Biketerra client for Linux and android | 0 | none | 2027-01-02 | active |
| [Fredobear/Trenazer-Hamburg](https://github.com/Fredobear/Trenazer-Hamburg) | Polish simulator of the IRONMAN Hamburg bike course | 0 | none | 2026-12-26 | active |
| [gabriellanderqa/pedala-brasil](https://github.com/gabriellanderqa/pedala-brasil) | Brazilian routes with simulated climbs, wind and altitude | 0 | none | 2026-12-19 | active |
| [gareth279/wodra](https://github.com/gareth279/wodra) | Free, open-source indoor cycling game and Zwift, Rouvy alternative with smart trainer support, virtual routes and multiplayer | 0 | none | 2027-01-02 | active |
| [GarrettGus/home-roads](https://github.com/GarrettGus/home-roads) | Local-first 3D indoor cycling app built from OpenStreetMap, Esri World Imagery, AWS Terrain Tiles, three.js, Web Bluetooth, and Garmin FIT SDK | 0 | none | 2026-12-27 | active |
| [gary-vladimir/Road-Bike-Wahoo-Simulator](https://github.com/gary-vladimir/Road-Bike-Wahoo-Simulator) | Local riding app for Wahoo trainers, works with Strava | 0 | none | 2026-12-24 | active |
| [GCGH159/cycling-2d-power-boost](https://github.com/GCGH159/cycling-2d-power-boost) | 2D cycling game with BLE power meter and ESP32 virtual trainer bridge | 0 | none | 2026-12-05 | active |
| [geargineer/ride-any-gpx](https://github.com/geargineer/ride-any-gpx) | Ride any gpx-file on osm-topo with a smarttrainer (in my case a daum ergobike) | 0 | MIT | 2026-12-31 | active |
| [Geoffrey-17/gpx-trainer](https://github.com/Geoffrey-17/gpx-trainer) | French offline GPX riding desktop app | 0 | none | 2026-11-27 | active |
| [georgduees/zwoft](https://github.com/georgduees/zwoft) | PICO-8-style browser game: solo, group rides and arcade crit races with power-ups against friends and bots; FTMS, FIT/TCX export | 0 | MIT | 2026-12-26 | active |
| [gerardjlynn/armed-cyclist](https://github.com/gerardjlynn/armed-cyclist) | First-person shooter you pedal: a browser game driven by a Wahoo KICKR smart trainer | 0 | none | 2026-12-19 | active |
| [geromey/watthattan](https://github.com/geromey/watthattan) | Chrome extension that connects a Bluetooth smart trainer to the game Bike Around NYC | 0 | MIT | 2026-12-24 | active |
| [Gitter499/cyclosim](https://github.com/Gitter499/cyclosim) | Native offline cycling simulator (VeloSim) | 0 | none | 2026-08-22 | active |
| [gnicod/rideplanner-app](https://github.com/gnicod/rideplanner-app) | Route planner plus "Ride" indoor mode in generated 3D worlds (Alps, Catalunya, Iceland) | 0 | AGPL-3.0 | 2027-01-01 | active |
| [graemer-org/freilauf](https://github.com/graemer-org/freilauf) | Desktop overlay over your own video: workouts sized to the episode, GPX roads, ghost racing, friends' races, virtual shifting | 0 | MIT | 2027-01-01 | active |
| [GregoryPotdevin/home-trainer-games](https://github.com/GregoryPotdevin/home-trainer-games) | 3D WebGL indoor cycling arcade games for smart trainers (Web Bluetooth FTMS) — AeroGlide 3D, WattBreaker 3D, HyperTube 3D & more | 0 | none | 2026-12-26 | active |
| [GregoryPotdevin/home-trainer-opus-games](https://github.com/GregoryPotdevin/home-trainer-opus-games) | Seven playable French 3D pedalling games | 0 | none | 2026-12-21 | active |
| [gtatsu33/gpx-vcycl](https://github.com/gtatsu33/gpx-vcycl) | Japanese iPad GPX virtual ride | 0 | none | 2026-11-02 | active |
| [guardianbreacher/Wonders-of-Cardio](https://github.com/guardianbreacher/Wonders-of-Cardio) | Own trail video follows pedalling on a Peloton tablet | 0 | none | 2026-12-07 | active |
| [hanlexon/velorbit](https://github.com/hanlexon/velorbit) | Indoor cycling app for Bluetooth LE smart trainers. Ride with GPS, GPX, TCX and FIT routes as 3D scenes from OpenStreetMap and terrain data | 0 | GPL-3.0 | 2027-01-02 | active |
| [hansdeboer2001/Wattze](https://github.com/hansdeboer2001/Wattze) | Dutch 2D side-view cycling game on real race courses | 0 | none | 2026-12-27 | active |
| [HelmutQualtinger/circuitus-eur](https://github.com/HelmutQualtinger/circuitus-eur) | 3D race round Rome EUR, DE/EN/IT | 0 | none | 2026-12-10 | active |
| [HelmutQualtinger/Donauinsel](https://github.com/HelmutQualtinger/Donauinsel) | 3D race along Vienna Danube Island with AI rivals | 0 | none | 2026-12-09 | active |
| [HelmutQualtinger/vegas-3d](https://github.com/HelmutQualtinger/vegas-3d) | Las Vegas Strip 3D with ergometer ride (three.js) | 0 | none | 2026-12-27 | active |
| [HelmutQualtinger/wien-3d](https://github.com/HelmutQualtinger/wien-3d) | Vienna inner city 3D model with ergometer ride (three.js) | 0 | none | 2027-01-01 | active |
| [HJoudrier/CyclingTools](https://github.com/HJoudrier/CyclingTools) | Wattlas (French/English): route planning/pacing, a 3D virtual ride and a bike-computer app | 0 | GPL-3.0 | 2027-01-02 | active |
| [Hodgy007/AmericanFlyers](https://github.com/Hodgy007/AmericanFlyers) | 3D bike ride through an endless winding valley in the browser | 0 | none | 2026-12-27 | active |
| [hrafnkell/bikeboi](https://github.com/hrafnkell/bikeboi) | Side-scrolling circuit game with a best-lap ghost | 0 | AGPL-3.0 | 2026-11-02 | active |
| [humo-tech/dtwin-bike](https://github.com/humo-tech/dtwin-bike) | Japanese: ride real roads at their real gradient | 0 | none | 2027-01-01 | active |
| [ilyasgdo/open-cycling-](https://github.com/ilyasgdo/open-cycling-) | VELO: Unity URP 3D multiplayer cycling simulator project (French) with OSM/DEM map pipeline | 0 | none | 2026-12-13 | active |
| [imaagleb/graveloop](https://github.com/imaagleb/graveloop) | Godot virtual island with gravel roads and jumps | 0 | none | 2026-12-19 | active |
| [interias/VSpin](https://github.com/interias/VSpin) | German Bluetooth bridge plus a Godot 3D island ride for a spin bike | 0 | MIT | 2026-12-14 | active |
| [isc/web-erg](https://github.com/isc/web-erg) | A web-based ERG (Electronically Controlled Resistance) trainer application | 0 | MIT | 2026-12-13 | active |
| [Isotop7/niemandsland](https://github.com/Isotop7/niemandsland) | Plan a bike route, ride its gradient on an FTMS smart trainer via Web Bluetooth, and save the ride as FIT for Strava | 0 | MIT | 2027-01-01 | active |
| [ivory0815/sleipnir](https://github.com/ivory0815/sleipnir) | German 3D routes and GPX; README says never tested on a real trainer | 0 | MIT | 2027-01-01 | active |
| [jaapkroe/waaier](https://github.com/jaapkroe/waaier) | "Indoor Tourist": browser group rides on real roads for up to 16 riders with peer-to-peer video, drafting and races; no account | 0 | custom | 2027-01-01 | active |
| [jakehobbick/pedal-survivors](https://github.com/jakehobbick/pedal-survivors) | Horde-survival game where power fires weapons | 0 | none | 2026-11-16 | active |
| [jalagus/helsinki-ride](https://github.com/jalagus/helsinki-ride) | Cycle around Lauttasaari, Helsinki, in the browser, with a smart trainer or a keyboard | 0 | none | 2027-01-01 | active |
| [jay23606/RouteRide](https://github.com/jay23606/RouteRide) | Indoor cycling simulator for recorded Garmin GPX routes using Bluetooth FTMS | 0 | none | 2026-12-23 | active |
| [jchidley/zwift-offline-oldnapalm](https://github.com/jchidley/zwift-offline-oldnapalm) | Independent copy of oldnapalm/zwift-offline; preserves its history and additional tools | 0 | AGPL-3.0 | 2026-10-25 | active |
| [jeroenhut/GarageFiets](https://github.com/jeroenhut/GarageFiets) | Open-source indoor cycling app: ride any GPX route on your smart trainer in a 3D world built from OpenStreetMap. Free, local, no subscription | 0 | GPL-3.0 | 2026-12-30 | active |
| [jhegstrom/PelotonicReaction](https://github.com/jhegstrom/PelotonicReaction) | Local workout player with large countdown, cadence, resistance and estimated watts; borderline (no confirmed sensor control) | 0 | none | 2026-12-18 | active |
| [joao12021996/tacx-bike-releases](https://github.com/joao12021996/tacx-bike-releases) | Installers of the Tacx Bike add-on for MSFS 2024 (guide: spotlegame.co.uk/tacxbike) | 0 | none | 2026-11-25 | active |
| [joema-m/littlema.github.io](https://github.com/joema-m/littlema.github.io) | Chinese cadence-sensor 2D cycling game | 0 | none | 2026-12-31 | active |
| [jokasaber-create/peloton-career](https://github.com/jokasaber-create/peloton-career) | Singleplayer 3D cycling career mode with 2026 UCI rosters, 20m/6s CP calibration, ERG workouts, and Web Bluetooth FTMS smart trainer support | 0 | none | 2026-12-30 | active |
| [jonas-de-cuisinez-pour-bebe/massif](https://github.com/jonas-de-cuisinez-pour-bebe/massif) | French Unreal ride on a 1970s volcanic island | 0 | MIT | 2026-12-24 | active |
| [JonWngln/SimpleBikeTrainer](https://github.com/JonWngln/SimpleBikeTrainer) | Lean browser-based indoor cycling app: GPX routes on a map, virtual shifting, .zwo workouts, FTMS trainers, FIT export and Strava upload | 0 | MIT | 2026-12-23 | active |
| [jpenren/erglite](https://github.com/jpenren/erglite) | Structured indoor cycling for smart trainers, without a subscription | 0 | Apache-2.0 | 2026-11-29 | active |
| [junet-1/Cadence](https://github.com/junet-1/Cadence) | German two-rider Godot simulator, 2 commits | 0 | none | 2026-10-27 | active |
| [jwckr/strom](https://github.com/jwckr/strom) | The urban cycling app for your indoor trainer. Ride through Düsseldorf and Berlin in 3D on your Mac | 0 | AGPL-3.0 | 2026-12-31 | active |
| [kalpokasaugustinas/pedal-quest](https://github.com/kalpokasaugustinas/pedal-quest) | Browser games where watts move the character | 0 | none | 2026-11-15 | active |
| [karimwoods-debug/FreeBike](https://github.com/karimwoods-debug/FreeBike) | Poly Pedal: lightweight offline low-poly 3D cycling world using trainer, power meter, cadence sensor and HR strap | 0 | none | 2027-01-01 | active |
| [karunmuthukumar-oss/streetride-ftms](https://github.com/karunmuthukumar-oss/streetride-ftms) | Single-file Street View indoor cycling | 0 | MIT | 2027-01-01 | active |
| [konradmichalik/kadenz](https://github.com/konradmichalik/kadenz) | Indoor cycling by cadence: PWA for FTMS exercise bikes | 0 | MIT | 2026-12-21 | active |
| [krajinov/alpine-gauntlet](https://github.com/krajinov/alpine-gauntlet) | 3D survival cycling roguelike: real or simulated bike watts drive a 30-minute alpine climb through rockfall, chasms and predator chases | 0 | none | 2027-01-01 | active |
| [ky960/emirates-loop](https://github.com/ky960/emirates-loop) | Indoor ride tracker: ride the Emirates Loop on a real map with a Bluetooth bike sensor | 0 | none | 2026-12-02 | active |
| [LadaF/cycling-route-trainer](https://github.com/LadaF/cycling-route-trainer) | Program for controlling smart cycling trainers on courses creating from track files (e.g., GPX) | 0 | MIT | 2026-11-04 | active |
| [laserkestrel/FreeTurbo-Descenders](https://github.com/laserkestrel/FreeTurbo-Descenders) | A smart turbo trainer and mod for Descenders for Windows PC | 0 | custom | 2026-10-16 | active |
| [Leaper-K/WattLoop](https://github.com/Leaper-K/WattLoop) | Android racing game against AI pelotons; releases only, source is private | 0 | none | 2026-12-27 | active |
| [lhotakj/kinetiqo-trainer](https://github.com/lhotakj/kinetiqo-trainer) | Cross-platform indoor-cycling app (Windows, Linux, Android) for structured .zwo/.fit workouts | 0 | custom | 2026-12-23 | active |
| [LoranMaes/rivid-cycling-game](https://github.com/LoranMaes/rivid-cycling-game) | Rivid: an indoor cycling game for smart trainers. three.js client, Rust Bluetooth bridge | 0 | custom | 2026-11-29 | active |
| [losmateo2/openvelorun](https://github.com/losmateo2/openvelorun) | 2D virtual routes, GPX import, elevation; deliberately no 3D engine | 0 | MIT | 2027-01-01 | active |
| [lucaferraro91/Velo-Sim](https://github.com/lucaferraro91/Velo-Sim) | German browser GPX ride in a generated 3D world | 0 | none | 2026-11-07 | active |
| [lucavgobbi/bike-trainer](https://github.com/lucavgobbi/bike-trainer) | Browser app: GPX routes in a 3D world with grade sent to the trainer, or ERG structured workouts; FIT export | 0 | none | 2026-12-30 | active |
| [lukamiloo/CafeRide](https://github.com/lukamiloo/CafeRide) | Pixel-art route adventure collecting coffee beans | 0 | none | 2026-12-28 | active |
| [lukaspatschil/golden-hour-ride](https://github.com/lukaspatschil/golden-hour-ride) | Fork of golden-hour-ride, developed well beyond it | 0 | MIT | 2026-12-26 | active |
| [lying-dragon/velora](https://github.com/lying-dragon/velora) | Personal 3D indoor cycling trainer with ANT+, BLE, structured workouts and a Mac desktop app | 0 | AGPL-3.0 | 2026-09-27 | active |
| [manju89jay/ride-virtual-world](https://github.com/manju89jay/ride-virtual-world) | Hedgerow: personal virtual cycling world; hills change resistance, workouts hold target watts | 0 | none | 2026-10-14 | active |
| [marcelg-code/cyclingApp](https://github.com/marcelg-code/cyclingApp) | RideApp (German): training plan, challenges and trainer rides | 0 | none | 2027-01-01 | active |
| [marioschoch/VeloStube](https://github.com/marioschoch/VeloStube) | Indoor cycling web app for desktop Chrome: smart trainers over Bluetooth, real Swiss terrain, workouts, Strava sync and group rides | 0 | MIT | 2026-12-30 | active |
| [Marre-t-eau/velom-3d](https://github.com/Marre-t-eau/velom-3d) | French Godot .NET cycling simulator | 0 | none | 2026-11-16 | active |
| [martillostudio/taylor-zwift](https://github.com/martillostudio/taylor-zwift) | Spanish SwiftUI Zwift-style app, SIM and ERG | 0 | GPL-3.0 | 2026-11-30 | active |
| [MartinJM1312/velotrace](https://github.com/MartinJM1312/velotrace) | French GPX to generated 3D world; README says stage 1 in progress | 0 | none | 2026-10-13 | active |
| [matheusbuniotto/token-riders](https://github.com/matheusbuniotto/token-riders) | Pedal a real bike to power Claude Code. Webcam cadence, a 3D race game, and hand-sign approvals. Claude Code plugin | 0 | MIT | 2026-12-14 | active |
| [mattheu/contour-bike-trainer](https://github.com/mattheu/contour-bike-trainer) | Open source cycling indoor trainer app | 0 | MIT | 2026-11-18 | active |
| [matthiasprobst/veloverse](https://github.com/matthiasprobst/veloverse) | VeloVerse 0.1: small Godot free-roaming cycling sandbox with offline GPX map builder | 0 | custom | 2026-12-24 | active |
| [mattserrao/bikefree2](https://github.com/mattserrao/bikefree2) | Zwift alternative built on open source projects, including Godot, targeting Mac Silicon users | 0 | none | 2026-11-29 | active |
| [MCWiener101/Randonneur](https://github.com/MCWiener101/Randonneur) | Virtual cycling fork of golden-hour-ride | 0 | MIT | 2026-12-11 | active |
| [MechDeck-Allen/VirtualRide](https://github.com/MechDeck-Allen/VirtualRide) | Unity-based virtual cycling simulator — project documentation, software, and development history | 0 | none | 2026-10-11 | active |
| [mhcoffin/ride](https://github.com/mhcoffin/ride) | macOS SwiftUI/Metal 3D indoor cycling workout app over FTMS | 0 | none | 2027-01-01 | active |
| [michalrewak/trainer-game](https://github.com/michalrewak/trainer-game) | Wasteland Rider: Polish post-apocalyptic buggy game powered by legs | 0 | none | 2026-11-29 | active |
| [michidk/VeloCore](https://github.com/michidk/VeloCore) | Shared Rust engine linking trainers, sensors and controllers to native games, mods and browser games | 0 | MIT | 2026-11-29 | active |
| [micmer-git/camilla-ride](https://github.com/micmer-git/camilla-ride) | Italian Zwift-style 3D PWA | 0 | none | 2026-11-01 | active |
| [mihulejiang/velorealm](https://github.com/mihulejiang/velorealm) | Chinese 3D real-route ride with ERG workouts and FIT export; web and desktop | 0 | none | 2026-12-19 | active |
| [mikebarkmin/rheinwatt](https://github.com/mikebarkmin/rheinwatt) | Godot ride through an anime-style Düsseldorf with about 5,700 km of streets; BLE/ANT+ power sets speed; races, ghost, workouts | 0 | MIT | 2026-12-25 | active |
| [MikeCer/velosync](https://github.com/MikeCer/velosync) | Speed-adaptive video player for indoor cycling training. Video playback scales with your cycling speed via BLE sensors or custom ESP8266 hardware | 0 | none | 2026-07-19 | active |
| [MixMaat/GTBVI](https://github.com/MixMaat/GTBVI) | Dutch "Grand Theft Bike VI" trainer game | 0 | none | 2027-01-02 | active |
| [MixMaat/wanted-ride](https://github.com/MixMaat/wanted-ride) | Dutch neon chase game, predecessor of GTBVI | 0 | none | 2026-12-16 | active |
| [mongo56/VeloGenesis](https://github.com/mongo56/VeloGenesis) | Procedural neon cycling worlds for Bluetooth smart trainers. Synthwave roads that fork, ghost races, draft packs and ERG workouts (Godot 4 / C#) | 0 | MIT | 2026-10-29 | active |
| [mpl1018/flappy-wheels](https://github.com/mpl1018/flappy-wheels) | Cycling-powered Flappy Bird. KICKR CORE 2: 1 Hz, up to 10 Hz Race Mode (Bluetooth supported by Wahoo for Zwift only) | 0 | none | 2026-11-12 | active |
| [mulderdj/Soigneur-Studio](https://github.com/mulderdj/Soigneur-Studio) | Indoor cycling and training, on your own server. Ride structured workouts on a smart trainer in the browser, over Bluetooth or ANT+, and keep your … | 0 | MIT | 2026-12-06 | active |
| [myfitbike/myfitbike](https://github.com/myfitbike/myfitbike) | Browser rides: famous climbs, a 3D island, ERG workouts, pacers and a ghost | 0 | custom | 2026-11-26 | active |
| [MyusiZ3/RideXP_URP_Desktop](https://github.com/MyusiZ3/RideXP_URP_Desktop) | Interactive 3D bicycle racing simulator built with Unity URP and Arduino hardware integration for stationary bikes. (This only Desktop Ver) | 0 | none | 2026-09-08 | active |
| [nathanjouannon/OpenHomeTrainer](https://github.com/nathanjouannon/OpenHomeTrainer) | French browser simulator for a connected home trainer | 0 | none | 2026-11-22 | active |
| [NederJR/IndoorGPX](https://github.com/NederJR/IndoorGPX) | Portuguese GPX-to-gradient map ride | 0 | none | 2026-10-09 | active |
| [nezzirf/cols-de-france](https://github.com/nezzirf/cols-de-france) | French simulator of seven famous climbs | 0 | none | 2026-12-31 | active |
| [nielsver/voortly-ride-downloads](https://github.com/nielsver/voortly-ride-downloads) | Windows downloads and installer checks for Voortly Ride, the free indoor cycling app | 0 | none | 2026-12-25 | active |
| [NoahParschill/wattwanderer](https://github.com/NoahParschill/wattwanderer) | German: turns a GPX into a 3D route ridden on a Bluetooth trainer | 0 | none | 2026-12-15 | active |
| [onelouder/peloton-nomad-sky](https://github.com/onelouder/peloton-nomad-sky) | Native 60 FPS OpenGL ES 3.0 procedural universe (Nomad Sky), fantasy moonscape (Lunar Ride), and Ride Hub launcher for Peloton Bike+ | 0 | MIT | 2026-12-12 | active |
| [OskiOski89/OskiRide](https://github.com/OskiOski89/OskiRide) | 3D indoor cycling simulator for Windows. Ride GPX routes with a Bluetooth smart trainer or keyboard power, follow workouts, and compare saved rides | 0 | none | 2026-11-24 | active |
| [ozand/velopopuli](https://github.com/ozand/velopopuli) | The people's indoor ride: free, open-source indoor cycling, built by riders for riders | 0 | GPL-3.0 | 2026-12-20 | active |
| [PaShelUK/arcane-courier](https://github.com/PaShelUK/arcane-courier) | Hands-free spin-bike courier game | 0 | none | 2027-01-01 | active |
| [Pazout/SuitoRide](https://github.com/Pazout/SuitoRide) | Windows indoor cycling app for Bluetooth FTMS trainers. Ride GPX routes with automatic resistance, interactive maps, and group rides. Live SRAM Force | 0 | none | 2026-12-23 | active |
| [PedalPage/pedalpage.github.io](https://github.com/PedalPage/pedalpage.github.io) | Indoor cycling trainer in the browser | 0 | AGPL-3.0 | 2026-12-30 | active |
| [PhilippMundhenk/RideQuest](https://github.com/PhilippMundhenk/RideQuest) | A cycling RPG for an ESP32-instrumented ergometer - single-page PWA served from Home Assistant, driven by live cadence, power and heart rate | 0 | none | 2026-09-20 | active |
| [Plasius/cycling-sim-demo](https://github.com/Plasius/cycling-sim-demo) | Indoor cycling through real Budapest streets in Google Street View, driving a smart trainer over Web Bluetooth. Built with Claude Code | 0 | none | 2026-12-14 | active |
| [pranav6226/openride-sim](https://github.com/pranav6226/openride-sim) | Ride real cycling courses on a smart trainer in your browser. Course library + GPX import, FTMS trainer control, 3D road view. Free and open source | 0 | MIT | 2026-12-10 | active |
| [psylsph/trundle](https://github.com/psylsph/trundle) | Ride the roads round home on your turbo trainer: a Tauri desktop app that drives a Wahoo KICKR CORE so resistance follows the real gradient | 0 | GPL-3.0 | 2027-01-01 | active |
| [pthorsen26/oslo-dawn-patrol-sim](https://github.com/pthorsen26/oslo-dawn-patrol-sim) | Real 35.8 km Oslo loop in browser 3D | 0 | custom | 2027-01-01 | active |
| [Quentin-Gigon/viro](https://github.com/Quentin-Gigon/viro) | Free, self-hosted indoor cycling app for Bluetooth smart trainers: real roads, any GPX route, workouts, ERG and a phone remote, in your browser | 0 | MIT | 2026-12-31 | active |
| [quentinboucher192-beep/cyclosim-3d](https://github.com/quentinboucher192-beep/cyclosim-3d) | French Windows 3D cycling simulator with GPX and replay export | 0 | none | 2027-01-01 | active |
| [quentinfoubert-create/Aixroadbike](https://github.com/quentinfoubert-create/Aixroadbike) | French street-photo rides with slope resistance, no API key | 0 | none | 2027-01-01 | active |
| [qwsae10/pedal-the-world](https://github.com/qwsae10/pedal-the-world) | Street View game for an exercise bike touchscreen; no README | 0 | none | 2026-12-23 | active |
| [R1v3rNL/Velodrome](https://github.com/R1v3rNL/Velodrome) | 3D velodrome with AI riders: scratch, points and Madison races | 0 | none | 2027-01-01 | active |
| [raff-codes/peleton-racer](https://github.com/raff-codes/peleton-racer) | Unofficial 3D cycling game for the Peloton Bike tablet: your real watts, low-poly worlds, household profiles and ghost racing | 0 | GPL-3.0 | 2026-10-28 | active |
| [raikilon/kickr-route](https://github.com/raikilon/kickr-route) | Ride GPX routes indoors with live gradient control for Wahoo KICKR trainers—entirely in your browser | 0 | none | 2026-08-11 | active |
| [RaunakDey/pedal-league](https://github.com/RaunakDey/pedal-league) | Browser highway race against five rivals using a crank sensor | 0 | none | 2026-12-21 | active |
| [Raymalherbe/Enrouelibre](https://github.com/Raymalherbe/Enrouelibre) | French 3D free ride on real OpenStreetMap roads, choosing turns at junctions | 0 | none | 2026-12-22 | active |
| [Raymalherbe/Velo3D](https://github.com/Raymalherbe/Velo3D) | No README: single-file French 3D ride, page title says v213 | 0 | none | 2026-11-30 | active |
| [Redbreva/Golden-Hour-Riding](https://github.com/Redbreva/Golden-Hour-Riding) | Standalone PC/Mac ride based on golden-hour-ride | 0 | MIT | 2026-11-27 | active |
| [Reiji-Nishiyama/lacets](https://github.com/Reiji-Nishiyama/lacets) | Japanese web app recreating real climbs (GPX/TCX/FIT import) with trainer resistance following gradient | 0 | none | 2026-10-25 | active |
| [remifrancois/openride](https://github.com/remifrancois/openride) | OpenRide.fr is an open-source, web-based indoor cycling platform that lets you ride any real road in the world using OpenStreetMap and smart … | 0 | none | 2026-12-21 | active |
| [rfleury326-netizen/velodrome](https://github.com/rfleury326-netizen/velodrome) | French Electron and Three.js cycling simulator | 0 | none | 2026-10-10 | active |
| [RideFollow/OpenRoad](https://github.com/RideFollow/OpenRoad) | System for running bike indoor and use ridefollow app | 0 | MIT | 2026-11-23 | active |
| [Ritterschaft69/RoisDeLaPedale_desk](https://github.com/Ritterschaft69/RoisDeLaPedale_desk) | French Godot desktop prototype with four circuits | 0 | GPL-2.0 | 2026-11-05 | active |
| [rokemHB/wattsup](https://github.com/rokemHB/wattsup) | A gamified indoor cycling app for smart trainers. Bluetooth FTMS, heart rate and virtual shifting on Linux, Windows and macOS | 0 | none | 2026-11-29 | active |
| [rorynuijens/Cycle](https://github.com/rorynuijens/Cycle) | An indoor cycling training app with AI coach designed to work seamlessly with the Gnome Desktop Environment | 0 | GPL-3.0 | 2027-01-01 | active |
| [rsorrentino/rullo](https://github.com/rsorrentino/rullo) | A solo, offline indoor-cycling training app | 0 | GPL-3.0 | 2026-12-13 | active |
| [samgrowing-star/100K-PACE](https://github.com/samgrowing-star/100K-PACE) | Chinese offline indoor cycling training app for Bluetooth trainers and Apple-silicon Macs | 0 | custom | 2026-12-30 | active |
| [scottkingGTM/erg-intervals](https://github.com/scottkingGTM/erg-intervals) | An offline macOS cycling app with Bluetooth ERG control, structured workouts, and a rideable alpine course | 0 | MIT | 2026-12-06 | active |
| [seanrjohnson/flybike](https://github.com/seanrjohnson/flybike) | Pedal power keeps an ornithopter flying | 0 | MIT | 2026-07-04 | active |
| [seanrjohnson/infinibike](https://github.com/seanrjohnson/infinibike) | procedurally generated infinite indoor biking app | 0 | MIT | 2026-10-12 | active |
| [sebaaragon1977/Planes-de-ciclismo-by-Seba-Aragon](https://github.com/sebaaragon1977/Planes-de-ciclismo-by-Seba-Aragon) | RutaViva: Spanish GPX ride in 3D with satellite relief | 0 | none | 2027-01-01 | active |
| [Sebastian504/parborne](https://github.com/Sebastian504/parborne) | Browser app giving single-cog trainers virtual gears, or simulating a road via standard Bluetooth | 0 | GPL-3.0 | 2027-01-01 | active |
| [selvarajvaasudevan-hash/TrainerOurDrive](https://github.com/selvarajvaasudevan-hash/TrainerOurDrive) | Spinterra: browser app for riding with friends; GPX routes, grade or ERG control over FTMS/Tacx FE-C (milestone 3) | 0 | AGPL-3.0 | 2027-01-01 | active |
| [sergium-dev/velohaze](https://github.com/sergium-dev/velohaze) | A free indoor cycling app for the exercise bike you already have. See your live numbers while you ride through changing landscapes and weather | 0 | MIT | 2027-01-01 | active |
| [Shakesfear/Alpenfahrt](https://github.com/Shakesfear/Alpenfahrt) | AlpenRide: Swiss simulator on swisstopo data | 0 | none | 2026-12-23 | active |
| [shtuk41/GradientAscent](https://github.com/shtuk41/GradientAscent) | A simulator for riding real-world geospatial terrain on a smart bike trainer | 0 | custom | 2026-12-31 | active |
| [simon-bristow/project-burn](https://github.com/simon-bristow/project-burn) | Cavern-flying arcade game you steer by pedalling your smart trainer (Web Bluetooth) | 0 | none | 2026-10-25 | active |
| [skebby11/skift](https://github.com/skebby11/skift) | macOS 3D world with FTMS power and gradient feedback; README says not yet validated on real hardware | 0 | Apache-2.0 | 2026-07-12 | active |
| [somaek/PixelTrainer](https://github.com/somaek/PixelTrainer) | Training app for World Tour Cycling Simulation | 0 | none | 2027-01-01 | active |
| [steve-keep/sky-road](https://github.com/steve-keep/sky-road) | SolRide Mallorca: Godot cycling game with Rust core | 0 | none | 2027-01-01 | active |
| [StritzingerS/FreeVelo](https://github.com/StritzingerS/FreeVelo) | Structured ERG workouts, FTP tests, adaptive plans and group rides with friends; non-commercial source-available | 0 | custom | 2026-12-25 | active |
| [supercolliderBE/watt-fee](https://github.com/supercolliderBE/watt-fee) | 3D cycling game in early development | 0 | AGPL-3.0 | 2027-01-01 | active |
| [svantreeck/cycling](https://github.com/svantreeck/cycling) | Indoor cycling RPG for Web Bluetooth smart trainers | 0 | BSD-3-Clause | 2027-01-01 | active |
| [swenske/rustine](https://github.com/swenske/rustine) | Open-source indoor cycling game for Linux, written in Rust: Zwift Ride controllers and smart trainers (FTMS), procedural routes, rides with friends. … | 0 | GPL-3.0 | 2026-12-30 | active |
| [takeapull/takeapull](https://github.com/takeapull/takeapull) | A free, open-source training app for smart trainers. macOS, Windows, Linux. No account, no subscription | 0 | GPL-3.0 | 2026-12-30 | active |
| [tbranyon/OpenCycleTrainer](https://github.com/tbranyon/OpenCycleTrainer) | Open source workout player for indoor cycling | 0 | Apache-2.0 | 2026-12-30 | active |
| [TecnoMas-Engineering/cyclist-rs-indoor-bike-simulator-](https://github.com/TecnoMas-Engineering/cyclist-rs-indoor-bike-simulator-) | Open-source indoor cycling simulator written in Rust: ride real-world routes with synchronized video, smart trainer control (ERG & slope) via … | 0 | GPL-3.0 | 2026-12-31 | active |
| [thepaulm/viberide](https://github.com/thepaulm/viberide) | KICKR through generated 3D terrain | 0 | none | 2026-10-25 | active |
| [therealgymmy/cogsmith](https://github.com/therealgymmy/cogsmith) | Open-source iOS app for Bluetooth smart trainers: virtual shifting, ERG workouts, and road climbs | 0 | Apache-2.0 | 2026-12-27 | active |
| [thisyearnofear/spinchain](https://github.com/thisyearnofear/spinchain) | Blockchain platform for spin-class instructors: ticketing, pricing and rewards | 0 | none | 2027-01-01 | active |
| [thomasloicgalera-collab/velo-virtuel](https://github.com/thomasloicgalera-collab/velo-virtuel) | French browser 3D cycling game | 0 | none | 2027-01-01 | active |
| [timothywong731/openbike](https://github.com/timothywong731/openbike) | Windows app to ride real central London with HR, workouts and races; offline | 0 | MIT | 2026-12-31 | active |
| [TitiMattWood/simulateur-cyclisme](https://github.com/TitiMattWood/simulateur-cyclisme) | HomeRide: low-poly real French terrain from IGN data | 0 | none | 2026-11-27 | active |
| [TLefb/veloway](https://github.com/TLefb/veloway) | French-first simulator with real-life video and Street View or Panoramax | 0 | MIT | 2026-12-29 | active |
| [tluong-mr/veloroute](https://github.com/tluong-mr/veloroute) | GPX rides on macOS (MapKit 3D) and web | 0 | none | 2026-12-29 | active |
| [TMickler/velour](https://github.com/TMickler/velour) | Velodrome races with ghost or computer rider | 0 | none | 2026-12-30 | active |
| [Tornhoof/UnrealCycling](https://github.com/Tornhoof/UnrealCycling) | Unreal Engine 5 cycling simulator with a .NET Bluetooth bridge | 0 | MIT | 2026-12-12 | active |
| [twooclock/VirtualRoute](https://github.com/twooclock/VirtualRoute) | Ride any real route in 3D with gradient-controlled resistance (FTMS, iConsole+) | 0 | MIT | 2026-12-10 | active |
| [TymovanRijn/ridecore](https://github.com/TymovanRijn/ridecore) | Free, open-source indoor cycling: races against AI teams on real routes, structured workouts and workout mini-games for your smart trainer. Rust + Bev | 0 | GPL-3.0 | 2026-10-23 | active |
| [ugobriasco/myFondo](https://github.com/ugobriasco/myFondo) | An affordable indoor cycling desktop app with immersive 3D real-world replica and full connectivity with indoor trainer | 0 | custom | 2026-12-12 | active |
| [UweHenker/RouteRide](https://github.com/UweHenker/RouteRide) | Indoor cycling simulator for recorded Garmin GPX routes using Bluetooth FTMS | 0 | none | 2026-12-30 | active |
| [Vasilii31/velo-paysage](https://github.com/Vasilii31/velo-paysage) | French Street View prototype for a plain exercise bike | 0 | none | 2026-12-27 | active |
| [VicLu96/cyclowattt_cycle_experience](https://github.com/VicLu96/cyclowattt_cycle_experience) | Self-hosted group rides for indoor cycling: the host's browser runs the ride, friends join with a code. Phase 0 prototype | 0 | none | 2026-12-03 | active |
| [VirgilOvid/Aero-Build](https://github.com/VirgilOvid/Aero-Build) | Aero Trainer: indoor cycling and training desktop and Android app | 0 | none | 2027-01-01 | active |
| [virtual-bike/virtualbike](https://github.com/virtual-bike/virtualbike) | 3D rides of Strava, Ride with GPS or GPX routes; online races for 2 to 10; needs WebGPU | 0 | Apache-2.0 | 2027-01-01 | active |
| [vstoms/averoy-bike](https://github.com/vstoms/averoy-bike) | Browser ride around the Norwegian island of Averøya (49.6 km), built on Golden Hour Ride, with ghosts and trainer control | 0 | MIT | 2026-12-29 | active |
| [waashen/velovista](https://github.com/waashen/velovista) | VeloTorq: speed-synced POV cycling videos plus a Three.js road world, with FTMS SIM/virtual-shifting control | 0 | none | 2027-01-02 | active |
| [wattlands/wattlands](https://github.com/wattlands/wattlands) | Unreal Engine 5 simulator (macOS first): eleven worlds, FTMS/ANT+ trainers, ERG, races with bots, online riding | 0 | custom | 2026-12-30 | active |
| [windowmoon/EkagenCycling](https://github.com/windowmoon/EkagenCycling) | Desktop app: ride GPX/TCX/FIT routes through a procedural 3D world from OSM and elevation data | 0 | Apache-2.0 | 2027-01-01 | active |
| [wthomare/CyclingSimulator](https://github.com/wthomare/CyclingSimulator) | French personal Windows cycling simulator (Godot .NET, Tacx) | 0 | none | 2026-12-27 | active |
| [yak-shaving-club/loop-kicker-journey](https://github.com/yak-shaving-club/loop-kicker-journey) | Browser 3D game where a workout profile sets power targets while an avatar flies through gates; trainer resistance controlled | 0 | none | 2026-12-06 | active |
| [yleprince/hometrainer](https://github.com/yleprince/hometrainer) | Home trainer single page application. Connect your hometrainer via Bluetooth and ride your bike! Export your data to csv/tcx | 0 | custom | 2026-12-06 | active |
| [ysk424/Arrietty-UE](https://github.com/ysk424/Arrietty-UE) | Unreal Engine 5.8 C++ port of Arrietty for real-time VR cycling | 0 | MIT | 2026-09-01 | active |
| [Zapharaos/bicyclette](https://github.com/Zapharaos/bicyclette) | Ride real roads on your home trainer. Race with you friends. Link to Strava | 0 | MIT | 2026-12-28 | active |
| [zepicaljaz/CycleBuddy](https://github.com/zepicaljaz/CycleBuddy) | Low-poly 3D roads, climb races and a career season | 0 | none | 2026-12-31 | active |
| [zirrok80/gpx-ride](https://github.com/zirrok80/gpx-ride) | German Android map ride of own routes | 0 | none | 2027-01-01 | active |
| [zoeltea/TrainingBike](https://github.com/zoeltea/TrainingBike) | Offline-first indoor cycling desktop & web app with BLE Smart Trainer (FTMS/FE-C/Wahoo), Power/HR/Cadence sensors, 3D Virtual World, ERG/SIM/Free … | 0 | none | 2026-12-30 | active |
| [zortness/openride](https://github.com/zortness/openride) | A virtual cycling simulator that integrates with your trainer and prior ride data | 0 | MIT | 2026-10-22 | active |

### Rowing: 49 active

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [inonoob/pirowflo](https://github.com/inonoob/pirowflo) | Raspberry Pi rowing computer and bridge for WaterRower/SmartRow/FTMS/PM5, with its own rowing page | 173 | GPL-3.0 | 2027-01-01 | active |
| [tijmenvangulik/ErgometerJS](https://github.com/tijmenvangulik/ErgometerJS) | Java script ergometer driver for concept2 performance monitor with BLE/USB | 127 | custom | 2026-12-24 | active |
| [GoogleChromeLabs/rowing-monitor](https://github.com/GoogleChromeLabs/rowing-monitor) | The Rowing Monitor is a Progressive Web App that uses Web Bluetooth to connect to a PM5 Monitor and track exercises | 114 | Apache-2.0 | 2026-12-04 | active |
| [Abasz/ESPRowingMonitor](https://github.com/Abasz/ESPRowingMonitor) | ESP32 based ergometer performance monitor | 48 | none | 2026-12-30 | active |
| [ergarcade/pm5-base](https://github.com/ergarcade/pm5-base) | This application connects to a Concept2 PM5 monitor over Bluetooth and reports all variables made available on it's Bluetooth interface | 45 | MIT | 2027-01-01 | active |
| [tijmenvangulik/Ergometerspace](https://github.com/tijmenvangulik/Ergometerspace) | Documentation for ergometer-space | 22 | custom | 2027-01-01 | active |
| [intecsys/rowbox](https://github.com/intecsys/rowbox) | Box that gives WaterRower S4 a Bluetooth FTMS link plus display, force curve and a 3D river journey on the phone | 8 | GPL-3.0 | 2026-11-13 | active |
| [figuibej/rowmate-legacy](https://github.com/figuibej/rowmate-legacy) | Open-source Flutter app to connect your rowing machine via Bluetooth BLE (FTMS protocol), track real-time metrics and manage interval training … | 6 | MIT | 2026-10-02 | active |
| [dustin-gamble/wake](https://github.com/dustin-gamble/wake) | Rowing instruments, 21 games and a coastal flight, driven by a WaterRower S4 monitor over USB. Runs on the rower's own Android tablet. No root | 4 | MIT | 2026-12-29 | active |
| [figuibej/rowmate](https://github.com/figuibej/rowmate) | Unity 6 3D rowing app for FTMS rowers, aiming at an open-source rowing MMO; rewrite in progress | 3 | MIT | 2026-11-13 | active |
| [maximum-trainer/virtualrow](https://github.com/maximum-trainer/virtualrow) | Row real water routes in a WebGPU 3D scene with Concept2 PM5, FTMS rower or SmartRow over Web Bluetooth | 3 | MIT | 2027-01-01 | active |
| [turchinc/SyncRow](https://github.com/turchinc/SyncRow) | A powerful virtual rowing app designed for the Android ecosystem | 3 | custom | 2026-12-12 | active |
| [DylanBeMe/fellwater](https://github.com/DylanBeMe/fellwater) | Row through video on your own terms. Android app for Tunturi (iConsole) and FTMS rowing machines: pace-following video, racing your own rows, Strava … | 1 | none | 2026-10-28 | active |
| [molduras-e-companhia/pagaia-cam](https://github.com/molduras-e-companhia/pagaia-cam) | 3D kayak race controlled by webcam paddling | 1 | custom | 2026-12-03 | active |
| [oarlink/oarlink](https://github.com/oarlink/oarlink) | Your rowing machine, in every app: a Raspberry Pi bridge from SmartRow, WaterRower, Concept2, Echelon, ProForm and many other rowers to apps, watches … | 1 | GPL-3.0 | 2026-12-28 | active |
| [TDeGuy/openerg](https://github.com/TDeGuy/openerg) | Free Android companion app for the Concept2 PM5: live data, force curve, coxswain, workouts and logbook | 1 | GPL-3.0 | 2026-11-30 | active |
| [achimwinter/ruder-trainer](https://github.com/achimwinter/ruder-trainer) | German prototype: kayak on a 3D mountain lake | 0 | none | 2026-12-21 | active |
| [aepibailey/BikeErg-Race-Tracks](https://github.com/aepibailey/BikeErg-Race-Tracks) | BikeErg Racer: PM5 BLE connection works; the ghost race track is still planned (phase 1) | 0 | none | 2026-07-14 | active |
| [aknipe93/longwater](https://github.com/aknipe93/longwater) | Electron desktop game: row a single scull down a 3D river with a Concept2 PM5, alongside a rival or your best | 0 | none | 2027-01-02 | active |
| [AndyLnd/rowing_the_streets](https://github.com/AndyLnd/rowing_the_streets) | explore the street(view)s from the comfort of your rowing machine | 0 | none | 2026-09-12 | active |
| [bdeboer-x/row-bird](https://github.com/bdeboer-x/row-bird) | Rowing keeps a bird flying through gaps | 0 | none | 2026-10-23 | active |
| [bockboyz/shark-rowing](https://github.com/bockboyz/shark-rowing) | Shark-escape 3D rowing, experimental Bluetooth | 0 | none | 2027-01-01 | active |
| [cbaum228/OpenRow](https://github.com/cbaum228/OpenRow) | Offline rowing games for WaterRower S4 tablet, private alpha | 0 | MIT | 2026-11-02 | active |
| [charlesneedham/RowdyRowers](https://github.com/charlesneedham/RowdyRowers) | River Rivals: React Three Fiber rowing race with Python backend; incremental build, simulator-playable | 0 | custom | 2026-12-16 | active |
| [chippy-hub/ErgPulse](https://github.com/chippy-hub/ErgPulse) | Concept2 rowing app | 0 | none | 2026-12-20 | active |
| [craigloftus/poly-rower](https://github.com/craigloftus/poly-rower) | A relaxing rowing machine coach: a single scull on a quiet low-poly river, rowed from the space bar or a Bluetooth rowing machine | 0 | none | 2026-12-14 | active |
| [ergarcade/fireworks](https://github.com/ergarcade/fireworks) | Erg-powered fireworks display — watts set the size of each burst, stroke rate sets how often they launch | 0 | MIT | 2027-01-01 | active |
| [erik-metz/open-row-app](https://github.com/erik-metz/open-row-app) | German rowing game with coach boat and personal-best ghost | 0 | none | 2027-01-01 | active |
| [falkue/RowCoach](https://github.com/falkue/RowCoach) | Row a Concept2 PM5 through 3D landscapes built from open geodata – iPad/iPhone app in Swift, Android-ready core | 0 | Apache-2.0 | 2026-12-12 | active |
| [INTARYNX/xesync](https://github.com/INTARYNX/xesync) | A Bluetooth bridge between your Xebex rower and the web. Live FTMS metrics, automatic session saving, WebGL animation | 0 | MIT | 2026-12-26 | active |
| [Jimskalajim/RowDeck](https://github.com/Jimskalajim/RowDeck) | Rowing dashboard and game suite for a rooted console | 0 | MIT | 2027-01-01 | active |
| [Kohli80/OpenRowMap](https://github.com/Kohli80/OpenRowMap) | Turn your Bluetooth rowing machine into a trip on a real river: row through a 3D world made from open map and height data, in Linz, London, Sydney … | 0 | GPL-3.0 | 2027-01-01 | active |
| [krisstrong/rowing-app](https://github.com/krisstrong/rowing-app) | Sunrise-lake 3D scene driven by strokes | 0 | none | 2026-09-26 | active |
| [Manu01873/remo](https://github.com/Manu01873/remo) | Portuguese crew-boat game: solo, double, quad or eight on shared ergs | 0 | MIT | 2027-01-01 | active |
| [mbga9pgf/Scull3D](https://github.com/mbga9pgf/Scull3D) | Scull3D v1.1 — 3D Concept2 PM3/PM4/PM5 rowing game, 20-programme erg trainer, binary Ghost racer, and Windows 10 DX11 desktop/web app | 0 | none | 2026-12-20 | active |
| [merk4/super-herows](https://github.com/merk4/super-herows) | Two-rower head-to-head duel | 0 | none | 2026-11-11 | active |
| [mhsu2112/sweep](https://github.com/mhsu2112/sweep) | Sweep — an iPhone rowing simulator for the Concept2 PM5, with an open river editor and shared course library | 0 | MIT | 2026-12-21 | active |
| [middlepattern/VR_Row](https://github.com/middlepattern/VR_Row) | VR lake rowing by hand tracking, for any ergometer | 0 | none | 2026-11-10 | active |
| [mvantig/ORK-julegame](https://github.com/mvantig/ORK-julegame) | Christmas erg party game for 1 to 8 rowers | 0 | none | 2026-12-22 | active |
| [Nick-VdP/erg-game](https://github.com/Nick-VdP/erg-game) | Journey game played by rowing | 0 | none | 2026-12-31 | active |
| [playrowquest/playrowquest.github.io](https://github.com/playrowquest/playrowquest.github.io) | RowQuest: a music-free 3D rowing adventure for Bluetooth rowing machines | 0 | none | 2026-12-27 | active |
| [Sigfreid74/Rowing-Simulator](https://github.com/Sigfreid74/Rowing-Simulator) | Real-world rowing simulator for Concept2 indoor rowing machines | 0 | GPL-3.0 | 2026-12-10 | active |
| [softsrv/pixelpace](https://github.com/softsrv/pixelpace) | join your friends or randoms online to race on a rowing machine | 0 | MIT | 2026-12-16 | active |
| [swemarathonrowing/ErgCoach](https://github.com/swemarathonrowing/ErgCoach) | Rowing erg game for Concept2 PM5: force curves, coached workouts, TV coach screen | 0 | none | 2026-11-12 | active |
| [thegregstengel/crew](https://github.com/thegregstengel/crew) | Open-source low-poly 3D rowing game for Android tablets and connected indoor rowers with family leaderboards and custom waterways | 0 | MIT | 2027-01-02 | active |
| [ungood/super-tux-row](https://github.com/ungood/super-tux-row) | Rowing games and workouts for the WaterRower S4, starring Tux | 0 | none | 2026-12-31 | active |
| [woodardj/RowioKart](https://github.com/woodardj/RowioKart) | Copy of Google's PM5 rowing-monitor PWA renamed RowioKart; README describes no game yet | 0 | Apache-2.0 | 2026-11-04 | active |
| [ysk424/Arrietty-row](https://github.com/ysk424/Arrietty-row) | VR rowing on Lake Bled | 0 | MIT | 2026-09-10 | active |
| [ZYNOCODES/RowRace](https://github.com/ZYNOCODES/RowRace) | 3D race against pace boats and personal best | 0 | none | 2026-11-15 | active |

### Sensor layer: 117 active

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [OpenStrap/edge](https://github.com/OpenStrap/edge) | Subscription-free app for WHOOP and other devices (WHOOP, HR straps, Oura) | 1306 | AGPL-3.0 | 2027-01-01 | active |
| [cagnulein/qdomyos-zwift](https://github.com/cagnulein/qdomyos-zwift) | The largest equipment bridge: reads treadmills, bikes, ellipticals and rowers and passes the data to training apps | 960 | GPL-3.0 | 2027-01-01 | active |
| [polarofficial/polar-ble-sdk](https://github.com/polarofficial/polar-ble-sdk) | Official Polar SDK, with an RSC client in the code (Polar sensors and watches) | 793 | custom | 2026-12-11 | active |
| [OpenBikeControl/bikecontrol](https://github.com/OpenBikeControl/bikecontrol) | Trainer-app control from handlebar controllers (Zwift Click/Play/Ride, Di2) | 692 | custom | 2026-12-29 | active |
| [capacitor-community/bluetooth-le](https://github.com/capacitor-community/bluetooth-le) | BLE plugin for web-based mobile apps, with a web fallback (Any GATT) | 360 | MIT | 2026-12-16 | active |
| [saksham2001/PulseLoopiOS](https://github.com/saksham2001/PulseLoopiOS) | iPhone health app for cheap rings and bands (Affordable BLE wearables) | 355 | CC-BY-4.0 | 2026-12-27 | active |
| [doudar/SmartSpin2k](https://github.com/doudar/SmartSpin2k) | Turns a spin bike into a smart trainer (ESP32, FTMS, power) | 294 | GPL-2.0 | 2026-12-28 | active |
| [XiaochangXu/HeartRateMonitor](https://github.com/XiaochangXu/HeartRateMonitor) | Android and Windows HR display with network relay (BLE HR) | 243 | MIT | 2026-12-13 | active |
| [Tigge/openant](https://github.com/Tigge/openant) | ANT, ANT-FS and ANT+ profiles for Python (USB stick) | 227 | MIT | 2026-12-15 | active |
| [thegecko/webbluetooth](https://github.com/thegecko/webbluetooth) | Web Bluetooth for Node.js (Any GATT) | 203 | MIT | 2026-12-31 | active |
| [sellmair/pacemaker](https://github.com/sellmair/pacemaker) | Group-run heart-rate monitor (BLE HR) | 130 | none | 2026-10-25 | active |
| [samsonovss/ESPHome-Treadmill-FTMS](https://github.com/samsonovss/ESPHome-Treadmill-FTMS) | Replaces a treadmill console with ESPHome (ESP32-S3, FTMS) | 49 | none | 2026-12-31 | active |
| [ccc007ccc/HeartRateMonitorMobile](https://github.com/ccc007ccc/HeartRateMonitorMobile) | Android HR overlay (BLE HR) | 45 | none | 2026-10-19 | active |
| [keranm/strideApp](https://github.com/keranm/strideApp) | Replacement iFIT interface (NordicTrack/ProForm) | 43 | Apache-2.0 | 2027-01-02 | active |
| [xiaoyou5602/band-health-sync](https://github.com/xiaoyou5602/band-health-sync) | Chinese Gadgetbridge fork that uploads steps, HR and sleep to your own server | 43 | AGPL-3.0 | 2026-11-27 | active |
| [arii/hrm](https://github.com/arii/hrm) | BLE HR to a multi-client web dashboard over WebSockets (BLE HR) | 35 | none | 2026-12-29 | active |
| [OpenStrap/protocol](https://github.com/OpenStrap/protocol) | Pure Dart decoder used by OpenStrap/edge (WHOOP 4/5, HR, Oura) | 31 | AGPL-3.0 | 2027-01-02 | active |
| [stevennyman/webbt](https://github.com/stevennyman/webbt) | Web Bluetooth extension for Firefox (Any GATT) | 24 | MIT | 2027-01-02 | active |
| [miitang16-dot/huawei-band-bridge](https://github.com/miitang16-dot/huawei-band-bridge) | Android app and MCP server for Huawei bands, with live heartbeat (Huawei Band 7/10) | 16 | AGPL-3.0 | 2026-12-28 | active |
| [half2me/antgo](https://github.com/half2me/antgo) | Go library (ANT+) | 15 | MIT | 2026-09-15 | active |
| [mikepugh/NordicFTMS](https://github.com/mikepugh/NordicFTMS) | FTMS, RSC and DIRCON server on the iFIT console (NordicTrack/ProForm) | 15 | GPL-3.0 | 2026-12-14 | active |
| [nilsauf/FTMS.NET](https://github.com/nilsauf/FTMS.NET) | .NET client (FTMS) | 11 | GPL-3.0 | 2026-12-24 | active |
| [StephenHidem/AntPlus](https://github.com/StephenHidem/AntPlus) | .NET class library (ANT+) | 11 | MIT | 2026-12-23 | active |
| [winedarksea/RadiANT](https://github.com/winedarksea/RadiANT) | ANT+-compatible radio library and USB-stick firmware (ANT+) | 11 | Apache-2.0 | 2027-01-01 | active |
| [AyushSagar16/fitbit-air](https://github.com/AyushSagar16/fitbit-air) | Live HR over BLE with REST and WebSocket; steps only from the cloud API (Fitbit Air) | 10 | custom | 2026-08-10 | active |
| [ball2jh/Hyperborea](https://github.com/ball2jh/Hyperborea) | NordicTrack/ProForm to Zwift (Android console, USB, BLE) | 9 | MIT | 2026-11-18 | active |
| [Benjamin-Stefan/ant-plus-next](https://github.com/Benjamin-Stefan/ant-plus-next) | Modern TypeScript library for Node (USB) and the web; has a stride-based speed sensor (ANT+ incl. footpod) | 9 | MIT | 2026-11-14 | active |
| [brendangooden/j2208-band-tools](https://github.com/brendangooden/j2208-band-tools) | Protocol notes and a raw client for J2208 bands (Hume Band V2, 2301B, X3B) | 8 | MIT | 2026-12-09 | active |
| [hubwerk/smartfitness-bridge](https://github.com/hubwerk/smartfitness-bridge) | ESP32-S3 bridge for treadmills, bikes, ellipticals and rowers (FTMS and vendor protocols) | 6 | GPL-3.0 | 2026-12-18 | active |
| [HuskerMinion/hr-bridge](https://github.com/HuskerMinion/hr-bridge) | Lets a Pixel Watch feed gym equipment (ESP32-C6, Pixel Watch) | 6 | MIT | 2026-09-16 | active |
| [ciarancoffey/nordictrack-ftms-bridge](https://github.com/ciarancoffey/nordictrack-ftms-bridge) | FTMS bridge that runs on the console (NordicTrack, FTMS) | 5 | AGPL-3.0 | 2026-07-29 | active |
| [4o4R/gymnasticonV2](https://github.com/4o4R/gymnasticonV2) | Continuation of Gymnasticon (Keiser, Schwinn, Bowflex, Peloton, Flywheel to BLE and ANT+) | 4 | custom | 2026-12-24 | active |
| [morsela/beltcontrol](https://github.com/morsela/beltcontrol) | Browser control with live telemetry (KingSmith/WalkingPad) | 4 | Apache-2.0 | 2026-11-10 | active |
| [josedab/hrkit](https://github.com/josedab/hrkit) | TypeScript heart-rate SDK (HR 0x180D) | 3 | MIT | 2026-07-24 | active |
| [Berg0162/DirCon](https://github.com/Berg0162/DirCon) | DIRCON gateway library (ESP32, DIRCON) | 2 | GPL-3.0 | 2026-07-21 | active |
| [ChandraChaan/ble_device_simulator](https://github.com/ChandraChaan/ble_device_simulator) | Simulated devices for Dart/Flutter tests, including a foot pod (RSC, HR, power and others) | 2 | MIT | 2026-12-31 | active |
| [Dimlos-jp/HrBroadcast](https://github.com/Dimlos-jp/HrBroadcast) | Watch becomes a standard HR strap (Galaxy Watch, Wear OS) | 2 | MIT | 2026-11-21 | active |
| [friedrichwilken/cycling-ble](https://github.com/friedrichwilken/cycling-ble) | Rust parsers (Power, HR, CSC, FTMS bike) | 2 | Apache-2.0 | 2026-10-01 | active |
| [realranjan/OpenWrist](https://github.com/realranjan/OpenWrist) | Budget-watch toolkit; its web page streams live heart rate and step counts (Realtek RTL8762: Fire-Boltt, Noise, DaFit) | 2 | MIT | 2026-11-21 | active |
| [vinitgirdhar/NoiseRepOS](https://github.com/vinitgirdhar/NoiseRepOS) | Protocol, SDKs and a Web Bluetooth test app; documents a passive live telemetry mode (Noise REP Band, Luna Band) | 2 | MIT | 2026-12-30 | active |
| [WouterJN/TreadmillBridge](https://github.com/WouterJN/TreadmillBridge) | ESP32 bridge for many treadmill protocols (FTMS, FitShow, WalkingPad in; footpod out) | 2 | MIT | 2026-12-31 | active |
| [cemergin/open-trainer-ftms](https://github.com/cemergin/open-trainer-ftms) | Transport-independent TypeScript FTMS library and lab (FTMS) | 1 | MIT | 2027-01-02 | active |
| [Chreece/HA-Stryd-BLE](https://github.com/Chreece/HA-Stryd-BLE) | Home Assistant integration with on-demand live running metrics (Stryd over BLE) | 1 | MIT | 2026-10-05 | active |
| [daniel-weih/wrist-pulse-cast](https://github.com/daniel-weih/wrist-pulse-cast) | Apple Watch HR sent to bike computers (Apple Watch) | 1 | none | 2026-09-19 | active |
| [Fexiven/walkingpad-web](https://github.com/Fexiven/walkingpad-web) | Static page that reads speed and steps (KingSmith, FTMS) | 1 | MIT | 2026-12-08 | active |
| [fstanis/polar-h10-web](https://github.com/fstanis/polar-h10-web) | Browser library for HR, ECG and accelerometer (Polar H10) | 1 | custom | 2026-07-18 | active |
| [Jacobkmiller/echelon-connect-web](https://github.com/Jacobkmiller/echelon-connect-web) | Browser dashboard (Echelon, Web Bluetooth) | 1 | none | 2026-09-16 | active |
| [jorted-runner/treadpod-oss](https://github.com/jorted-runner/treadpod-oss) | iPhone companion reading COROS live HR, with Pi foot pod (COROS, RSC) | 1 | MIT | 2026-11-20 | active |
| [krishnakrsingh/h59-band-application](https://github.com/krishnakrsingh/h59-band-application) | Flutter app with reverse-engineered protocol (H59 band) | 1 | MIT | 2026-12-19 | active |
| [lukstei/zone2pad](https://github.com/lukstei/zone2pad) | Belt speed follows heart rate (UREVO pad, HR) | 1 | MIT | 2026-12-27 | active |
| [michidk/fitsim](https://github.com/michidk/fitsim) | ESP32 test bench with web sliders (FTMS bike, HR, power) | 1 | Apache-2.0 | 2026-12-28 | active |
| [mikeb747/PaceCast](https://github.com/mikeb747/PaceCast) | Android virtual foot pod; speed is set by hand (RSC peripheral) | 1 | none | 2026-12-23 | active |
| [mladimatija/garmin-treadmill-ftms-field](https://github.com/mladimatija/garmin-treadmill-ftms-field) | Data field that reads and drives an FTMS treadmill (Connect IQ BLE central, FTMS) | 1 | custom | 2026-12-02 | active |
| [omnibandbridge/omnibandbridge](https://github.com/omnibandbridge/omnibandbridge) | Issue tracker only, source closed: Android app that turns Mi Bands, Garmin watches and HOVR shoes into an RSC sensor | 1 | none | 2026-08-02 | active |
| [parvez/echelon_bike](https://github.com/parvez/echelon_bike) | Home Assistant integration with unlock and live metrics (Echelon BLE) | 1 | MIT | 2027-01-01 | active |
| [ryanmramos/ftms-treadmill](https://github.com/ryanmramos/ftms-treadmill) | Data field for the native Treadmill activity (Connect IQ, FTMS) | 1 | MIT | 2026-11-01 | active |
| [servolok84/smart-ring-dashboard](https://github.com/servolok84/smart-ring-dashboard) | Browser dashboard for generic rings (Jring 56ff, Colmi/Yawell rings) | 1 | MIT | 2026-09-15 | active |
| [sirfergy/ftmstorscble](https://github.com/sirfergy/ftmstorscble) | FTMS treadmill to RSC, with ANT+ footpod cadence (FTMS, ANT+, RSC) | 1 | MIT | 2026-12-09 | active |
| [tankbottoms/HeartRateBroadcaster](https://github.com/tankbottoms/HeartRateBroadcaster) | Apple Watch HR sent as a standard strap (Apple Watch, AirPods Pro 3) | 1 | custom | 2026-10-03 | active |
| [zieludev/phantomwatts](https://github.com/zieludev/phantomwatts) | Software-only trainer that needs no radio, for CI (FTMS bike, power, HR) | 1 | MIT | 2026-11-25 | active |
| [Abasz/esp-treadmill-sensor](https://github.com/Abasz/esp-treadmill-sensor) | DIY belt speed sensor (ESP32, IR, RSC) | 0 | GPL-3.0 | 2026-09-08 | active |
| [agunawijaya/zwift-treadmill-companion](https://github.com/agunawijaya/zwift-treadmill-companion) | Android virtual foot pod; speed is set by hand (RSC peripheral) | 0 | MIT | 2026-08-07 | active |
| [Altorru/cadensio](https://github.com/Altorru/cadensio) | Android phone as a simulated trainer (FTMS, power, cadence) | 0 | MIT | 2026-11-16 | active |
| [beytullahgol/m4-m6-band-tlsr8232-guide](https://github.com/beytullahgol/m4-m6-band-tlsr8232-guide) | Hardware and custom-firmware kit for the M4/M6 band (FitPro LT716) | 0 | GPL-3.0 | 2027-01-01 | active |
| [BH-Systems-Technologies/garmin-treadmill-bridge](https://github.com/BH-Systems-Technologies/garmin-treadmill-bridge) | Garmin workout changes treadmill speed (Android, Garmin) | 0 | AGPL-3.0 | 2026-12-29 | active |
| [bstuddard/echelon-zwift-bridge](https://github.com/bstuddard/echelon-zwift-bridge) | Echelon to Zwift bridge (Echelon Connect Sport/EX15) | 0 | GPL-3.0 | 2026-11-23 | active |
| [bucefal76/Esp32DecathlonConnect01](https://github.com/bucefal76/Esp32DecathlonConnect01) | Garmin to Decathlon treadmill bridge (ESP32, FTMS) | 0 | none | 2026-12-29 | active |
| [bytecollage/training-bricks](https://github.com/bytecollage/training-bricks) | Runs Intervals.icu workouts (NordicTrack EXP 5i, FTMS) | 0 | none | 2026-12-09 | active |
| [carlren/zwift-foot-pod](https://github.com/carlren/zwift-foot-pod) | DIY foot pod firmware that sends cadence to Zwift (XIAO nRF52840 Sense, RSC) | 0 | MIT | 2026-10-15 | active |
| [cbibbs/zwack-esp32](https://github.com/cbibbs/zwack-esp32) | ESP32 trainer simulator (FTMS, cycling power) | 0 | MIT | 2026-12-21 | active |
| [cblabs-org/echenon](https://github.com/cblabs-org/echenon) | Passive tap board that gives an Echelon EX3 native FTMS (ESP32-S3, FTMS, HR relay) | 0 | Apache-2.0 | 2026-12-31 | active |
| [ChandraChaan/ble_gatt_parser](https://github.com/ChandraChaan/ble_gatt_parser) | Dart parser for standard characteristics (HR, power, CSC, RSC and others) | 0 | MIT | 2026-12-31 | active |
| [chrisdfennell/HRPeripheral](https://github.com/chrisdfennell/HRPeripheral) | Watch becomes a standard HR strap (Wear OS) | 0 | MIT | 2026-12-27 | active |
| [cmiami/pelopower](https://github.com/cmiami/pelopower) | Headless Peloton bridge for Garmin (Peloton, BLE) | 0 | none | 2026-11-25 | active |
| [damszew/tread-pod](https://github.com/damszew/tread-pod) | FTMS treadmill shown to a watch as a foot pod (ESP32-S3, FTMS to RSC) | 0 | MIT | 2026-11-29 | active |
| [davenusbaum/walkingpad](https://github.com/davenusbaum/walkingpad) | DeerRun/PitPat pad to Zwift foot pod (PitPat, RSC) | 0 | MIT | 2026-12-05 | active |
| [deancochran/ftms](https://github.com/deancochran/ftms) | Protocol libraries with a TypeScript package (FTMS) | 0 | MIT | 2026-10-22 | active |
| [dncore/efferent-ble-simulator](https://github.com/dncore/efferent-ble-simulator) | Linux computer as a BLE fitness peripheral (FTMS, power, cadence, HR) | 0 | MIT | 2026-08-25 | active |
| [DudaLuk/CadenceToFootpodAndroid](https://github.com/DudaLuk/CadenceToFootpodAndroid) | Turns bike cadence into a foot pod for MyWhoosh (CSC/FTMS in, RSC out) | 0 | none | 2026-09-16 | active |
| [ElGoodBunny/Race-Tracker](https://github.com/ElGoodBunny/Race-Tracker) | Live race page with a Garmin watch field and a three.js course (Connect IQ, Supabase) | 0 | none | 2027-01-01 | active |
| [getbeacio/beacio-sdk](https://github.com/getbeacio/beacio-sdk) | Web Bluetooth through a Safari extension on iPhone, iPad and Mac (Any GATT) | 0 | MIT | 2026-12-31 | active |
| [gin-droid/moveer](https://github.com/gin-droid/moveer) | Fitness web app with RSC as a cadence fallback (RSC, custom IMU) | 0 | none | 2026-11-24 | active |
| [GoldstarOrbital/faithfit-platform](https://github.com/GoldstarOrbital/faithfit-platform) | Community fitness app whose web sensors file parses RSC (RSC, CSC, FTMS) | 0 | none | 2026-10-07 | active |
| [happyshoemedia/velospark](https://github.com/happyshoemedia/velospark) | Streams Peloton bike metrics to watches and apps (Peloton, BLE) | 0 | GPL-3.0 | 2026-12-29 | active |
| [Hejnas/hejnas-tripod-sensor](https://github.com/Hejnas/hejnas-tripod-sensor) | One sensor, three mounts: shoe, crank or wheel (XIAO MG24 Sense, RSC and CSC) | 0 | MIT | 2026-11-22 | active |
| [Herobr1ne/wearos-heart-rate-obs](https://github.com/Herobr1ne/wearos-heart-rate-obs) | Watch HR to OBS (Wear OS) | 0 | MIT | 2026-12-07 | active |
| [heyteacher/flutter_antplus](https://github.com/heyteacher/flutter_antplus) | Flutter plugin (ANT+) | 0 | BSD-3-Clause | 2026-12-31 | active |
| [JameChou/rpi-ble-zwift](https://github.com/JameChou/rpi-ble-zwift) | Photoelectric belt sensor to Zwift (Raspberry Pi, RSC) | 0 | none | 2026-08-26 | active |
| [jawello/garmin-treadmill-field](https://github.com/jawello/garmin-treadmill-field) | Field plus Raspberry Pi bridge for one treadmill (Connect IQ, Kingsmith R1 Pro, footpod) | 0 | none | 2026-12-09 | active |
| [john-occasionally-blogs/VirtualEchoBike](https://github.com/john-occasionally-blogs/VirtualEchoBike) | Echo Bike emulator for Swift (FTMS) | 0 | Apache-2.0 | 2026-12-23 | active |
| [Kashiyyy/TreadBridge](https://github.com/Kashiyyy/TreadBridge) | Treadmill to watch and phone, with display (ESP32-C6, BLE, RSC) | 0 | none | 2026-10-26 | active |
| [khushmevada1183/flash-watch](https://github.com/khushmevada1183/flash-watch) | Web Bluetooth and Python driver from a decompiled vendor app (boAt FLASH, CE K6 protocol) | 0 | none | 2026-12-23 | active |
| [knpwrs/mill.cat](https://github.com/knpwrs/mill.cat) | Browser controller and protocol reference (KingSmith) | 0 | CC0-1.0 | 2026-07-24 | active |
| [koreyamos-tech/koreyamos-tech-Forge](https://github.com/koreyamos-tech/koreyamos-tech-Forge) | Personal all-in-one training web app; uses Bluefy on iPhone (RSC, FTMS, Wahoo) | 0 | none | 2027-01-02 | active |
| [larrystrickland/echelon-ex4-controller](https://github.com/larrystrickland/echelon-ex4-controller) | Browser interval controller (Echelon EX-4/EX-5, Web Bluetooth) | 0 | none | 2026-08-21 | active |
| [lucamonegaglia/nanowear](https://github.com/lucamonegaglia/nanowear) | Ankle tracker that streams RSC and raw steps (Arduino Nano RP2040 Connect, RSC) | 0 | none | 2026-07-19 | active |
| [Lundal-ING/wireless-step-counter](https://github.com/Lundal-ING/wireless-step-counter) | Student nRF52 step counter that shows live steps on a web page (nRF52 + BMI160, BLE) | 0 | none | 2026-10-10 | active |
| [M0nteCarl0/ESP32-C6-pedometer-](https://github.com/M0nteCarl0/ESP32-C6-pedometer-) | DIY step-counter firmware with an RSC service and browser panel; its walk/run data is simulated (ESP32-C6, RSC) | 0 | none | 2026-10-06 | active |
| [magpern/classbeat-player](https://github.com/magpern/classbeat-player) | Indoor-class player; test fakes include a treadmill and a Stryd foot pod (RSC, FTMS, CSC, power, HR) | 0 | none | 2026-12-30 | active |
| [MatthiasBenaets/TrackRelay](https://github.com/MatthiasBenaets/TrackRelay) | Garmin data field that posts speed, cadence, HR, power and position to your own server over HTTPS (Connect IQ; built only for Enduro 2) | 0 | none | 2026-07-20 | active |
| [MatthiasBenaets/TrackRelay-Server](https://github.com/MatthiasBenaets/TrackRelay-Server) | Receives TrackRelay posts and draws live browser overlays (HTTP, OBS browser source) | 0 | none | 2026-07-25 | active |
| [merlinmb/esp32_Tachometer](https://github.com/merlinmb/esp32_Tachometer) | DIY belt speed sensor (ESP32, IR/Hall, BLE) | 0 | none | 2026-12-15 | active |
| [mikhalov/TreadPod](https://github.com/mikhalov/TreadPod) | KingSmith R2 to COROS watch bridge (ESP32 or Windows, RSC) | 0 | MIT | 2026-12-20 | active |
| [mulderdj/daft.fit](https://github.com/mulderdj/daft.fit) | Local-first training tracker for cyclists and runners (RSC foot pods, Stryd power, FTMS) | 0 | MIT | 2026-12-26 | active |
| [omrilotan/walk](https://github.com/omrilotan/walk) | Browser control of PitPat-family pads (PitPat/Superun/DeerRun) | 0 | Unlicense | 2026-12-18 | active |
| [ondrejhanak/blehr-sim](https://github.com/ondrejhanak/blehr-sim) | ESP32 HR simulator (HR) | 0 | MIT | 2026-11-13 | active |
| [piyushrajpandit/selfwatch](https://github.com/piyushrajpandit/selfwatch) | Web client with pedometer and heart-rate telemetry for Noise ColorFit Chrome | 0 | none | 2026-10-23 | active |
| [RunBridge/RunBridge](https://github.com/RunBridge/RunBridge) | Small FTMS-to-footpod bridge, with web tools (FTMS to RSC) | 0 | none | 2026-12-31 | active |
| [SebastienBatteur/trotalink](https://github.com/SebastienBatteur/trotalink) | Garmin watch to Domyos T900D box (ESP32-C3, FTMS, RSC) | 0 | AGPL-3.0 | 2026-12-29 | active |
| [simon44556/beltline](https://github.com/simon44556/beltline) | Chrome app with live speed and steps (PitPat, FTMS) | 0 | Unlicense | 2026-12-04 | active |
| [tobias74/ble-web-bridge](https://github.com/tobias74/ble-web-bridge) | Browser page reads standard sensors and relays them to games through a small Node server and HTTPS JSON API (RSC, FTMS and other GATT services) | 0 | MIT | 2026-11-03 | active |
| [tomaszkaliciak/footpod](https://github.com/tomaszkaliciak/footpod) | Zephyr foot pod that estimates step length, speed, cadence and distance (XIAO nRF54LM20A, RSC) | 0 | none | 2026-12-26 | active |
| [tossnet/TrailFtms](https://github.com/tossnet/TrailFtms) | Treadmill follows a YouTube video (FTMS) | 0 | MIT | 2026-10-24 | active |
| [warrenjb/footpod](https://github.com/warrenjb/footpod) | Foot pod at the raw-IMU-capture stage (XIAO nRF52840 Sense) | 0 | none | 2026-12-23 | active |
| [Zebradil/ftms-bridge](https://github.com/Zebradil/ftms-bridge) | FTMS treadmill to ANT+ and BLE in one Rust binary (FTMS, ANT+) | 0 | none | 2026-12-31 | active |
| [ZihuaGaoCHN/BeatCast](https://github.com/ZihuaGaoCHN/BeatCast) | Watch becomes a standard HR strap (Wear OS) | 0 | MIT | 2026-11-07 | active |
| [zuacaldeira/post-run](https://github.com/zuacaldeira/post-run) | Installable post-run web app; code reads RSC speed and cadence (RSC, running power) | 0 | none | 2026-08-21 | active |

## Complete list: slow repos

Last default-branch commit between 2026-01-01 and 2026-06-30.

### Running and walking: 15 slow

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [SuperLouis64/Joy-Cardio](https://github.com/SuperLouis64/Joy-Cardio) | Exercise on bike or treadmill presses W | 24 | GPL-3.0 | 2026-02-23 | slow |
| [GolfForge/golfforge](https://github.com/GolfForge/golfforge) | Golf simulator where you can walk the course on a treadmill | 18 | AGPL-3.0 | 2026-06-19 | slow |
| [basvandesande/Re-RunApp](https://github.com/basvandesande/Re-RunApp) | GPX routes and video simulated on a treadmill | 3 | MIT | 2026-02-12 | slow |
| [kauttoj/TreadmillApp](https://github.com/kauttoj/TreadmillApp) | Video player whose play rate follows treadmill speed | 3 | none | 2026-01-15 | slow |
| [lunelDev/RunToTheMoon](https://github.com/lunelDev/RunToTheMoon) | Story game: a space boy walks to the Moon with your steps | 1 | none | 2026-06-07 | slow |
| [TimStewartJ/vr-treadmill](https://github.com/TimStewartJ/vr-treadmill) | Mouse-to-Xbox controller app | 1 | none | 2026-06-01 | slow |
| [abel123code/SpillTeaLeh](https://github.com/abel123code/SpillTeaLeh) | 3D first-person Singapore run that unlocks gossip videos; README does not document a sensor | 0 | none | 2026-01-25 | slow |
| [duc-huy-1802/Hack-the-AM](https://github.com/duc-huy-1802/Hack-the-AM) | Hackathon XR treadmill run escaping a chaser | 0 | MIT | 2026-04-19 | slow |
| [jackxuhong/free_ride](https://github.com/jackxuhong/free_ride) | Plan a real route and run, walk or cycle it virtually with matching incline or resistance | 0 | none | 2026-04-19 | slow |
| [jigarjoshi0411/dead-air](https://github.com/jigarjoshi0411/dead-air) | 30-minute zombie radio thriller with heart-rate zone targets | 0 | MIT | 2026-06-24 | slow |
| [lilfire/PulseRealm](https://github.com/lilfire/PulseRealm) | Realms: race up to 8 with leaderboard, Street View walk, YouTube trail, route, co-op dungeon | 0 | none | 2026-03-24 | slow |
| [lizzyb72/Strolo](https://github.com/lizzyb72/Strolo) | Walks a chosen route street by street in Mapillary while you keep pace | 0 | MIT | 2026-04-26 | slow |
| [ozwicked/Fantasy-Run](https://github.com/ozwicked/Fantasy-Run) | One real metre equals one metre in a fantasy RPG world | 0 | none | 2026-06-28 | slow |
| [palintic/deltra](https://github.com/palintic/deltra) | Race your own or others' past runs as ghosts; proof of concept with replayed data | 0 | Apache-2.0 | 2026-06-13 | slow |
| [RCovington/VirtualTrailRun](https://github.com/RCovington/VirtualTrailRun) | Scenic YouTube trail videos with AI head-bob tracking of effort | 0 | none | 2026-02-06 | slow |

### Cycling: 19 slow

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [shinkisan/BikeCon](https://github.com/shinkisan/BikeCon) | Turns a Keep exercise bike into a standard gamepad | 5 | none | 2026-04-12 | slow |
| [masonwyatt23/globeride](https://github.com/masonwyatt23/globeride) | Rides any GPX on a Cesium photoreal 3D globe with FTMS gradient (SIM) and ERG control; no account or backend | 4 | MIT | 2026-05-28 | slow |
| [sanjoesan/tuscany-ride](https://github.com/sanjoesan/tuscany-ride) | Free 3D indoor cycling game - FTMS smart trainer, Tuscany world, Garmin Connect export | 2 | none | 2026-06-12 | slow |
| [johnjazzi/open-velo](https://github.com/johnjazzi/open-velo) | Open-source TUI for virtual cycling. Connect your smart trainer, ride structured workouts or GPX routes, and push to Strava — all from your terminal | 1 | GPL-3.0 | 2026-05-27 | slow |
| [kershvrc/OSCycle](https://github.com/kershvrc/OSCycle) | A lightweight ESP8266-based OSC controller for stationary bikes | 1 | GPL-3.0 | 2026-03-22 | slow |
| [obostjancic/smart-trainer-control](https://github.com/obostjancic/smart-trainer-control) | Control your smart trainer from a browser. Built for Van Rysel D100 | 1 | MIT | 2026-03-09 | slow |
| [alexkibler/spokes](https://github.com/alexkibler/spokes) | 2D Cycling Simulator built in Phaser (archived) | 0 | custom | 2026-02-25 | slow |
| [dmaher42/bike-trainer-dashboard](https://github.com/dmaher42/bike-trainer-dashboard) | Web dashboard for live indoor ride metrics and training analysis | 0 | none | 2026-04-25 | slow |
| [etiennelauzon/velox](https://github.com/etiennelauzon/velox) | React browser trainer: GPX/FIT route playback, workout builder, ERG control, live pace sharing, Strava | 0 | MIT | 2026-05-23 | slow |
| [Gwen-83/Home_Trainer](https://github.com/Gwen-83/Home_Trainer) | No README: French Unity trainer simulator | 0 | none | 2026-03-07 | slow |
| [jairsjunior/ride-together](https://github.com/jairsjunior/ride-together) | Bike ride simulator | 0 | custom | 2026-01-25 | slow |
| [MarcelMertens/zombie-cyclist](https://github.com/MarcelMertens/zombie-cyclist) | German 2D game fleeing a zombie horde at trainer speed | 0 | none | 2026-06-21 | slow |
| [mishannn/cycling-app](https://github.com/mishannn/cycling-app) | Web app for riding a Bluetooth FTMS exercise bike using a OpenStreetMap | 0 | none | 2026-05-28 | slow |
| [mitchobr/veloquest](https://github.com/mitchobr/veloquest) | Open-source indoor cycling trainer app — BLE smart trainer, GPX routes, automatic grade simulation, cinematic milestone reveals | 0 | none | 2026-06-23 | slow |
| [mostlyclicks/vectorvelo](https://github.com/mostlyclicks/vectorvelo) | No README: arcade trainer game | 0 | none | 2026-06-21 | slow |
| [oaustegard/osm-trainer](https://github.com/oaustegard/osm-trainer) | (Proof of concept of) interacting with a Wahoo bike trainer from a web app | 0 | none | 2026-01-12 | slow |
| [Robindavey/VeloWorld](https://github.com/Robindavey/VeloWorld) | VeloVerse: concept/early build turning GPX routes into LiDAR-based 3D cycling simulation | 0 | none | 2026-04-22 | slow |
| [tomgaa/power-ride](https://github.com/tomgaa/power-ride) | Godot .NET virtual bike project | 0 | none | 2026-01-24 | slow |
| [YuujiKamura/fujihc-trainer](https://github.com/YuujiKamura/fujihc-trainer) | Japanese recreation of the 24 km Fuji Subaru Line climb (Three.js) | 0 | none | 2026-05-22 | slow |

### Rowing: 7 slow

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [laberning/openrowingmonitor](https://github.com/laberning/openrowingmonitor) | Original Open Rowing Monitor; archived, README points to the JaapvanEkris fork | 183 | GPL-3.0 | 2026-04-05 | slow |
| [JaapvanEkris/openrowingmonitor](https://github.com/JaapvanEkris/openrowingmonitor) | Maintained Open Rowing Monitor: turns any rower into a smart trainer for games and apps (Raspberry Pi) (fork) | 143 | GPL-3.0 | 2026-05-08 | slow |
| [Double-A-92/RowState](https://github.com/Double-A-92/RowState) | YouTube video speed follows rowing pace | 2 | MIT | 2026-01-27 | slow |
| [BetterCodeGoblin/imagine](https://github.com/BetterCodeGoblin/imagine) | Imagine - Sisyphean Exercise Game Suite. Unity game integrating Concept 2 rowing/cycling machines, HR monitors, and strength equipment | 0 | none | 2026-04-21 | slow |
| [danielrich/rowing_funtime](https://github.com/danielrich/rowing_funtime) | Pixel-art canal deliveries by rowing | 0 | MIT | 2026-03-21 | slow |
| [ddrpa/rowinglink](https://github.com/ddrpa/rowinglink) | Chinese Minecraft mod: a real rower drives the boat | 0 | Apache-2.0 | 2026-04-21 | slow |
| [SebastianBoehler/rower_game_center](https://github.com/SebastianBoehler/rower_game_center) | Rowing game platform for PM5 | 0 | MIT | 2026-04-11 | slow |

### Sensor layer: 23 slow

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [argrento/huami-token](https://github.com/argrento/huami-token) | Gets the auth key that Mi Band/Amazfit projects need (Huami cloud) | 465 | MIT | 2026-02-24 | slow |
| [Loghorn/ant-plus](https://github.com/Loghorn/ant-plus) | Established Node module; has a stride-based speed sensor (ANT+ incl. footpod) | 147 | MIT | 2026-02-26 | slow |
| [cagnulein/QZCompanionNordictrackTreadmill](https://github.com/cagnulein/QZCompanionNordictrackTreadmill) | QZ companion on the console (NordicTrack) | 85 | AGPL-3.0 | 2026-01-09 | slow |
| [starryalley/CSC_BLE_Bridge](https://github.com/starryalley/CSC_BLE_Bridge) | Android bridge from ANT+ speed, cadence, HR and foot pods to BLE (ANT+ in; CSC, HR, RSC out) | 78 | MIT | 2026-06-23 | slow |
| [lefty01/ESP32_TTGO_FTMS](https://github.com/lefty01/ESP32_TTGO_FTMS) | Treadmill speed/incline sensor as FTMS (ESP32, FTMS) | 68 | MIT | 2026-01-23 | slow |
| [dudanov/python-pyftms](https://github.com/dudanov/python-pyftms) | Async Python client (FTMS) | 39 | Apache-2.0 | 2026-03-13 | slow |
| [a-vikulin/thud](https://github.com/a-vikulin/thud) | iFIT treadmill overlay with a Stryd reader and FTMS server (iFIT, Stryd, FTMS) | 26 | GPL-3.0 | 2026-03-12 | slow |
| [Malte2036/flutter_ftms](https://github.com/Malte2036/flutter_ftms) | Flutter package (FTMS) | 25 | BSD-3-Clause | 2026-01-12 | slow |
| [mrverrall/go-row](https://github.com/mrverrall/go-row) | Concept2 to Zwift as power and running speed (PM5, cycling power, RSC) | 25 | MIT | 2026-01-15 | slow |
| [PrintNow/ble-heart-broadcast-monitor](https://github.com/PrintNow/ble-heart-broadcast-monitor) | Browser HR display (Web Bluetooth) | 8 | none | 2026-02-24 | slow |
| [stm32-hotspot/STM32WBA-Web-Bluetooth-App-Interfaces](https://github.com/stm32-hotspot/STM32WBA-Web-Bluetooth-App-Interfaces) | ST's Web Bluetooth demo pages, including an RSC page (RSC, HR and others) | 8 | custom | 2026-05-13 | slow |
| [robinojw/openring](https://github.com/robinojw/openring) | Pure TypeScript ring client with Node, web and React Native adapters (Colmi R02/R03/R06/R10) | 6 | MIT | 2026-06-17 | slow |
| [nathanmarlor/treadlink](https://github.com/nathanmarlor/treadlink) | FTMS treadmill to Garmin foot pod (ESP32-S3, FTMS, RSC) | 5 | MIT | 2026-03-17 | slow |
| [arklnd/DaFitDesktop](https://github.com/arklnd/DaFitDesktop) | Windows dashboard with raw packet log (Da Fit/MoYoung) | 4 | none | 2026-04-15 | slow |
| [sushilks/treadmill-connect](https://github.com/sushilks/treadmill-connect) | iFIT treadmill to FTMS apps (iFIT, FTMS) | 3 | MIT | 2026-01-04 | slow |
| [Loukious/miband-7-pro-monitor](https://github.com/Loukious/miband-7-pro-monitor) | Browser page with live heart rate, steps and calories from Xiaomi Smart Band 7 Pro, Band 8 and some Redmi devices | 2 | none | 2026-04-01 | slow |
| [welshmike/echelon-ftms-bridge](https://github.com/welshmike/echelon-ftms-bridge) | Echelon rower to FTMS (ESP32) | 2 | none | 2026-02-12 | slow |
| [Mwea/walkingpad-js](https://github.com/Mwea/walkingpad-js) | TypeScript library (WalkingPad) | 1 | custom | 2026-02-12 | slow |
| [biomelabs/dashdash](https://github.com/biomelabs/dashdash) | Live dashboard for any RSC sensor; parses speed, cadence, stride length, distance and running flag (RSC 0x1814 over Web Bluetooth) | 0 | MIT | 2026-06-12 | slow |
| [DudaLuk/AndroidTreadmil](https://github.com/DudaLuk/AndroidTreadmil) | Android phone step counter converted to speed and sent as a foot pod (RSC peripheral, phone pedometer) | 0 | none | 2026-01-25 | slow |
| [LucasFrendorf/walkingpad-ble-footpod](https://github.com/LucasFrendorf/walkingpad-ble-footpod) | WalkingPad to foot pod (KingSmith, RSC) | 0 | GPL-3.0 | 2026-06-19 | slow |
| [pashkes/treadmill-pwa](https://github.com/pashkes/treadmill-pwa) | Offline treadmill workout tracker (FTMS) | 0 | none | 2026-06-29 | slow |
| [swiftraccoon/swiftcheetah](https://github.com/swiftraccoon/swiftcheetah) | macOS trainer simulator (FTMS, cycling power, RSC, DIRCON) | 0 | none | 2026-03-23 | slow |

## Complete list: dormant repos

Last default-branch commit before 2026-01-01.

### Running and walking: 16 dormant

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [Jamesun921/cam-run](https://github.com/Jamesun921/cam-run) | Infinite 3D scene controlled by your body through a webcam, with AI companion | 199 | custom | 2025-03-25 | dormant |
| [Moving-AI/virtual-walk](https://github.com/Moving-AI/virtual-walk) | Walk Google Street View by acting out walking in front of a webcam | 172 | MIT | 2020-10-02 | dormant |
| [fer-sler/VR-Treadmill](https://github.com/fer-sler/VR-Treadmill) | Mouse under a treadmill belt becomes joystick movement | 37 | none | 2025-10-04 | dormant |
| [NeoSpark314/VoxelWorksQuest](https://github.com/NeoSpark314/VoxelWorksQuest) | Jog in place through an infinite voxel world (archived) | 33 | MIT | 2020-12-10 | dormant |
| [azu/running-on-streetview](https://github.com/azu/running-on-streetview) | Run on the spot to move along Google Street View | 22 | MIT | 2020-09-13 | dormant |
| [ANT-Shane/AntPlus-Racer](https://github.com/ANT-Shane/AntPlus-Racer) | Animated race between ANT+ sources, e.g. rower vs treadmill vs bike | 16 | custom | 2014-10-14 | dormant |
| [reecedantin/ZombieRun](https://github.com/reecedantin/ZombieRun) | AR zombies you outrun; hackathon winner | 4 | none | 2019-03-28 | dormant |
| [FastDust11/treadmill-game-integration](https://github.com/FastDust11/treadmill-game-integration) | Walking speed mapped to the analog stick (Death Stranding) | 3 | custom | 2025-12-21 | dormant |
| [CASHamilton/AstroRunVR](https://github.com/CASHamilton/AstroRunVR) | VR run for ISS astronauts, FLL project | 1 | MPL-2.0 | 2019-02-02 | dormant |
| [luca-bianchiano/vr-fitness-treadmill](https://github.com/luca-bianchiano/vr-fitness-treadmill) | Claims VR multiplayer treadmill running; single commit, standard React scaffold | 1 | none | 2025-11-07 | dormant |
| [lukeephilips/Race-me](https://github.com/lukeephilips/Race-me) | Race along virtual Google Maps routes with Strava distances | 1 | none | 2017-10-21 | dormant |
| [ShreerakshaKalluraya/ARVR_MINI](https://github.com/ShreerakshaKalluraya/ARVR_MINI) | TredFit WebXR scene for treadmill exercise | 1 | none | 2024-11-19 | dormant |
| [andrewloable/treadmill-streetview](https://github.com/andrewloable/treadmill-streetview) | Street View walk from a treadmill tachometer | 0 | GPL-3.0 | 2018-05-27 | dormant |
| [ckemere/UnityTreadmillVR](https://github.com/ckemere/UnityTreadmillVR) | Unity software for treadmill VR (empty README) | 0 | none | 2019-03-23 | dormant |
| [maxscharwath/run-world](https://github.com/maxscharwath/run-world) | 3D runner on courses made from FIT files, driven by an RSC sensor; template README, checked from its code | 0 | none | 2025-03-18 | dormant |
| [Saodus/HikingSimulator](https://github.com/Saodus/HikingSimulator) | Immersive walking simulator, bachelor's thesis | 0 | none | 2025-09-09 | dormant |

### Cycling: 23 dormant

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [maicatheus/virtual-cycling-controller](https://github.com/maicatheus/virtual-cycling-controller) | Webcam/computer-vision controller: pedal and steer in front of a camera to play GTA V. No cycling sensor | 114 | MIT | 2023-11-17 | dormant |
| [Feeflak/4Form](https://github.com/Feeflak/4Form) | Comunity driven, opensource bike trainer app | 70 | GPL-3.0 | 2025-07-08 | dormant |
| [dmwnz/SimCycling](https://github.com/dmwnz/SimCycling) | Use your bike and your home trainer as a controller in racing simulation games | 56 | MIT | 2020-11-18 | dormant |
| [evanfarrar/opensprints](https://github.com/evanfarrar/opensprints) | Open-source goldsprints: bikes on rollers race each other with on-screen progress. Historic | 40 | custom | 2014-07-17 | dormant |
| [oldnapalm/zoffline-helper](https://github.com/oldnapalm/zoffline-helper) | Scripts to configure Zwift client to use zoffline, connect to Strava and download Zwift profile | 29 | GPL-3.0 | 2024-11-30 | dormant |
| [stefaandesmet2003/hometrainer](https://github.com/stefaandesmet2003/hometrainer) | ride indoor videos on interactive trainer | 18 | none | 2025-03-14 | dormant |
| [hungtruong/Zswift](https://github.com/hungtruong/Zswift) | POC Zwift clone | 17 | none | 2024-09-11 | dormant |
| [Holydh/BikeBinderVR](https://github.com/Holydh/BikeBinderVR) | A tool to physically control Riders Republic from a bike trainer and VR setup | 16 | none | 2023-04-22 | dormant |
| [Huawei-ClevelandStateUniv/Virtual-Cycling-Simulator](https://github.com/Huawei-ClevelandStateUniv/Virtual-Cycling-Simulator) | A project that create virtual cycling simulator | 16 | EPL-1.0 | 2019-01-24 | dormant |
| [jobeagle/roomsports](https://github.com/jobeagle/roomsports) | German indoor sports simulator (RoomSports) | 14 | GPL-3.0 | 2021-05-05 | dormant |
| [tensorturtle/cycarla](https://github.com/tensorturtle/cycarla) | Ride your bike in CARLA using zwift indoor cycling accessories | 13 | none | 2025-12-01 | dormant |
| [amcolash/BikeVR](https://github.com/amcolash/BikeVR) | Investigating VR + Biking using google street view and potentially ant+ bluetooth devices | 11 | MIT | 2022-10-28 | dormant |
| [laplante-sean/motivation](https://github.com/laplante-sean/motivation) | Stationary Bike "Smart" trainer gaming motivator. Connects to Bluetooth LE smart trainers and disables your game controller if you drop below a … | 11 | GPL-3.0 | 2020-03-01 | dormant |
| [oldnapalm/BicycleCity](https://github.com/oldnapalm/BicycleCity) | Replace cars by bikes (GTA V mod) | 8 | GPL-3.0 | 2024-01-31 | dormant |
| [floschnell/trainerjs](https://github.com/floschnell/trainerjs) | Trainer.js is a Typescript application that makes it possible to experience recorded or planned gpx tracks on your home trainer via WebUSB | 6 | MIT | 2022-01-11 | dormant |
| [tkn-tub/virtual-cycling-environment](https://github.com/tkn-tub/virtual-cycling-environment) | A Virtual Cycling Environment for interactive V2X experiments | 5 | GPL-3.0 | 2024-03-12 | dormant |
| [jsattler/wattsup](https://github.com/jsattler/wattsup) | WATTS UP Is a smart trainer-powered, arcade browser game | 3 | MIT | 2025-10-12 | dormant |
| [kadmuffin/bikesarepain-mod](https://github.com/kadmuffin/bikesarepain-mod) | A Minecraft mod that links real-world exercise bikes to in-game bicycles | 3 | MIT | 2025-06-15 | dormant |
| [markulon/BikeToSurvive](https://github.com/markulon/BikeToSurvive) | Exergame created for our Master thesis which explores the use of games to provide a fun way to exercise | 1 | none | 2025-04-10 | dormant |
| [arthare/btweb2](https://github.com/arthare/btweb2) | TourJS: older browser cycling game | 0 | none | 2024-10-22 | dormant |
| [boristsr/VirtualBikeRides](https://github.com/boristsr/VirtualBikeRides) | A replacement trip computer and video player to turn a mini exercise bike into a virtual bike riding video player | 0 | GPL-3.0 | 2024-06-15 | dormant |
| [tsuemura/cadence-dungeon](https://github.com/tsuemura/cadence-dungeon) | Japanese dungeon game moved by pedal cadence | 0 | none | 2025-09-21 | dormant |
| [wmzhai/zwift-offline](https://github.com/wmzhai/zwift-offline) | Copy of zoffline | 0 | AGPL-3.0 | 2025-09-07 | dormant |

### Rowing: 4 dormant

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [monsdar/dynrow](https://github.com/monsdar/dynrow) | DynRow connects to the Concept2 Ergometer and shows a birds-eye view of you rowing versus bots | 16 | GPL-3.0 | 2016-02-09 | dormant |
| [jamesfarrell97/GoRo](https://github.com/jamesfarrell97/GoRo) | GoRo is an Android mobile game that uses Bluetooth to integrate with Concept2 performance monitors to provide a fun, interactive, and challenging … | 14 | none | 2021-05-02 | dormant |
| [OpenRowingCommunity/OpenErgView](https://github.com/OpenRowingCommunity/OpenErgView) | An open source Flutter app for viewing data from a Concept2 indoor rowing machine. Inspired by the original ErgData app | 5 | AGPL-3.0 | 2023-12-19 | dormant |
| [cole-wilson/erg](https://github.com/cole-wilson/erg) | ErgVR: MapboxGL linked to a Concept2 erg via Py3Row; "HUGE work in progress" | 0 | none | 2023-10-27 | dormant |

### Sensor layer: 48 dormant

| Repo | What it is | Stars | Licence | Last commit | Tier |
|---|---|--:|---|---|---|
| [Freeyourgadget/Gadgetbridge](https://github.com/Freeyourgadget/Gadgetbridge) | GitHub copy is archived and points to Codeberg, where work continues (FitPro, Xiaomi, Huawei, Colmi and many others) | 4637 | AGPL-3.0 | 2024-12-22 | dormant |
| [tahnok/colmi_r02_client](https://github.com/tahnok/colmi_r02_client) | Python client and protocol documentation (Colmi R02) | 680 | MIT | 2025-12-25 | dormant |
| [satcar77/miband4](https://github.com/satcar77/miband4) | Python library the browser Mi Band 4 projects build on (Mi Band 4) | 506 | MIT | 2022-10-07 | dormant |
| [vshymanskyy/miband-js](https://github.com/vshymanskyy/miband-js) | Mi Band 2 library for Node and the browser; README documents heart rate and alerts, not steps (Mi Band 2) | 350 | GPL-3.0 | 2022-03-14 | dormant |
| [ptx2/gymnasticon](https://github.com/ptx2/gymnasticon) | Original Raspberry Pi bike bridge (Flywheel, Peloton and others to BLE/ANT+) | 330 | MIT | 2021-04-21 | dormant |
| [zacharyedwardbull/pycycling](https://github.com/zacharyedwardbull/pycycling) | Python package for trainers, meters, radars and HR (FTMS, power, HR) | 177 | MIT | 2025-01-25 | dormant |
| [WouterJD/FortiusANT](https://github.com/WouterJD/FortiusANT) | Makes old Tacx trainers usable (Tacx USB/ANT, ANT+, BLE) | 169 | GPL-3.0 | 2025-09-04 | dormant |
| [cujomalainey/antplus-arduino](https://github.com/cujomalainey/antplus-arduino) | Arduino library in maintenance mode; README cites the wind-down of the ANT ecosystem (ANT+) | 167 | GPL-2.0 | 2025-08-11 | dormant |
| [Tnze/miband-heart-rate](https://github.com/Tnze/miband-heart-rate) | Reads Xiaomi band heart-rate broadcasts (Smart Band 10; older tag for 4-7) | 144 | MIT | 2025-08-14 | dormant |
| [paixaop/zwack](https://github.com/paixaop/zwack) | Simulates a runner or a bike; the standard tool, usable as a library (RSC, cycling power, partial FTMS; macOS/Raspberry Pi) | 131 | MIT | 2021-07-17 | dormant |
| [ihaque/pelomon](https://github.com/ihaque/pelomon) | Peloton sensor relay and protocol decode (Peloton serial, BLE) | 110 | GPL-3.0 | 2024-03-10 | dormant |
| [LeMageDuRage/miband-5-heart-rate-monitor](https://github.com/LeMageDuRage/miband-5-heart-rate-monitor) | Shows heart rate in the browser (Mi Band 4/5; needs auth key) | 96 | none | 2021-02-08 | dormant |
| [dawsontoth/zwifit](https://github.com/dawsontoth/zwifit) | Joined iFIT treadmills to Zwift (iFIT over Wi-Fi/Bluetooth) (archived) | 89 | MIT | 2021-02-09 | dormant |
| [selalipop/grupetto](https://github.com/selalipop/grupetto) | Overlay that reads Gen 2 Peloton metrics (Peloton) | 74 | none | 2025-09-17 | dormant |
| [ajchellew/zwiftplay](https://github.com/ajchellew/zwiftplay) | Zwift Play protocol decoding (Zwift Play) | 71 | none | 2024-02-11 | dormant |
| [snowzach/echbt](https://github.com/snowzach/echbt) | Echelon display client (ESP32) | 57 | none | 2023-03-03 | dormant |
| [360manu/kettlerUSB2BLE](https://github.com/360manu/kettlerUSB2BLE) | Old Kettler bikes to FTMS (USB serial, FTMS) | 42 | MIT | 2022-01-12 | dormant |
| [dvmarinoff/WebANT](https://github.com/dvmarinoff/WebANT) | ANT+ in Chrome through a USB stick (WebUSB) | 34 | AGPL-3.0 | 2022-02-04 | dormant |
| [Decathlon/domyos-developers](https://github.com/Decathlon/domyos-developers) | Vendor examples, including a treadmill web console (Domyos, FTMS) (archived) | 28 | CC-BY-4.0 | 2025-02-05 | dormant |
| [Skiti/BreakMi](https://github.com/Skiti/BreakMi) | Security research toolkit for Xiaomi and Fitbit protocols (Mi Band 2-6, Fitbit) | 28 | MIT | 2023-04-13 | dormant |
| [gamma/FTMS-Bluetooth](https://github.com/gamma/FTMS-Bluetooth) | Swift package (FTMS) | 26 | none | 2019-09-30 | dormant |
| [imwitti/FootpodMimic](https://github.com/imwitti/FootpodMimic) | Early speed-sensor foot pod for Zwift (ESP32, RSC) | 26 | none | 2020-04-20 | dormant |
| [michallaskowski/FTMSTrainer](https://github.com/michallaskowski/FTMSTrainer) | Swift client (FTMS) | 26 | MIT | 2022-09-06 | dormant |
| [cujomalainey/ant-rs](https://github.com/cujomalainey/ant-rs) | Rust crate (ANT, ANT+) | 22 | Apache-2.0 | 2025-11-01 | dormant |
| [JuergenLeber/SHIFTR](https://github.com/JuergenLeber/SHIFTR) | BLE to Direct Connect bridge with virtual shifting (ESP32, DIRCON) | 21 | GPL-3.0 | 2025-02-17 | dormant |
| [grimsteel/miband4-web](https://github.com/grimsteel/miband4-web) | Web interface for Mi Band 4; reads the step total, calories and distance (Mi Band 4; needs auth key and MAC) | 13 | GPL-3.0 | 2024-09-29 | dormant |
| [KeiranY/PitPat-WebBT](https://github.com/KeiranY/PitPat-WebBT) | Web dashboard (PitPat) | 13 | Unlicense | 2025-07-03 | dormant |
| [KpG782/colmi-ring-webapp](https://github.com/KpG782/colmi-ring-webapp) | Next.js dashboard: live HR, daily steps, accelerometer stream (Colmi R02/R09 ring over Web Bluetooth) | 13 | MIT | 2025-12-19 | dormant |
| [200Tigersbloxed/FitbitHRtoWS](https://github.com/200Tigersbloxed/FitbitHRtoWS) | Fitbit HR to a WebSocket (Fitbit) | 12 | none | 2022-04-08 | dormant |
| [JiChao99/miband-heart-rate-web](https://github.com/JiChao99/miband-heart-rate-web) | Browser heart-rate reader based on Tnze/miband-heart-rate (Xiaomi Smart Band) | 12 | none | 2025-11-15 | dormant |
| [changer65535/Tread6](https://github.com/changer65535/Tread6) | Early watch app that reads and controls a treadmill (Connect IQ, Fenix 5S Plus) | 11 | none | 2019-12-06 | dormant |
| [mobilars/RSC](https://github.com/mobilars/RSC) | FootpodMimic derivative that hears footsteps for cadence (ESP32, Hall, sound sensor, RSC) | 11 | none | 2020-11-25 | dormant |
| [UCF-SDTeam13/echelon-bike](https://github.com/UCF-SDTeam13/echelon-bike) | Student project that mocks an Echelon bike on Nordic hardware (Echelon, nRF52) | 10 | none | 2019-08-20 | dormant |
| [elfrances/wahoo-fitness-tnp](https://github.com/elfrances/wahoo-fitness-tnp) | Unofficial written spec of DIRCON (Wahoo TNP) | 9 | GPL-3.0 | 2025-11-17 | dormant |
| [k0ff33/web-bluetooth-mi-band-1s](https://github.com/k0ff33/web-bluetooth-mi-band-1s) | Honours project giving real-time step tracking in the browser (Mi Band 1S, characteristic 0xFF06) | 9 | MIT | 2017-10-29 | dormant |
| [purpl3F0x/go-ant](https://github.com/purpl3F0x/go-ant) | Go protocol stack and USB driver (ANT, ANT+, ANT-FS) | 8 | GPL-3.0 | 2025-12-31 | dormant |
| [janposselt/treadmill-monitor](https://github.com/janposselt/treadmill-monitor) | Browser treadmill control (FTMS) | 6 | MIT | 2025-01-14 | dormant |
| [tao-j/Keiser2Garmin](https://github.com/tao-j/Keiser2Garmin) | Records Keiser bike broadcasts on the watch (Connect IQ, Keiser M series) | 5 | GPL-3.0 | 2023-03-30 | dormant |
| [camilom40/zwift-fake-powermeter](https://github.com/camilom40/zwift-fake-powermeter) | ESP32 power meter emulator (Cycling power) | 4 | none | 2025-07-16 | dormant |
| [ovirovkin/web-bluetooth-fitness-tracker](https://github.com/ovirovkin/web-bluetooth-fitness-tracker) | PWA demo reading step count from an early Mi Band (Mi Band 1, real-time steps characteristic ff06) | 3 | none | 2017-06-24 | dormant |
| [MariahSabioni/SmartGym](https://github.com/MariahSabioni/SmartGym) | Gym machine data page (FTMS, sensors) | 2 | none | 2022-08-25 | dormant |
| [olympum/footpod-power](https://github.com/olympum/footpod-power) | Cycling power service derived from a running foot pod (ANT+/BLE footpod) | 2 | MIT | 2016-01-02 | dormant |
| [danipindado/garmin-treadmill](https://github.com/danipindado/garmin-treadmill) | Early FTMS data field (Connect IQ, FTMS) | 1 | none | 2022-05-02 | dormant |
| [DjDeveloperr/Band](https://github.com/DjDeveloperr/Band) | TypeScript library for Mi Band 4 in the browser; README lists real-time steps and heart rate (Mi Band 4; needs auth key) | 1 | MIT | 2021-09-17 | dormant |
| [aco87/webmill](https://github.com/aco87/webmill) | Structured treadmill workouts (FTMS) | 0 | none | 2025-10-22 | dormant |
| [andyboeh/esphome-fitpro](https://github.com/andyboeh/esphome-fitpro) | ESPHome component for FitPro bands, based on Gadgetbridge; exposes battery and status only | 0 | none | 2022-10-18 | dormant |
| [tecafrik-git/vahana-connect-ftms-simulator](https://github.com/tecafrik-git/vahana-connect-ftms-simulator) | Zwack derivative with rower data (RSC, FTMS) | 0 | MIT | 2025-02-24 | dormant |
| [whunk/never-break-a-stride](https://github.com/whunk/never-break-a-stride) | React app with a hook for the Runn treadmill sensor; README is only the template (RSC, Runn) | 0 | none | 2025-11-19 | dormant |

## Your own repos, not counted as finds

The searches also turned up these QuinntyneBrown repos.

| Repo | What it is |
|---|---|
| [QuinntyneBrown/quinntyne-run](https://github.com/QuinntyneBrown/quinntyne-run) | Browser 3D running race driven by a fitness band |
| [QuinntyneBrown/telo-run](https://github.com/QuinntyneBrown/telo-run) | Running race against simulated runners; source of the band code |
| [QuinntyneBrown/ride-one](https://github.com/QuinntyneBrown/ride-one) | Telo Ride 1: smart-bike courses and a class video |
| [QuinntyneBrown/ride](https://github.com/QuinntyneBrown/ride) | Telo Ride: races, ghosts and video classes |
| [QuinntyneBrown/stride-link](https://github.com/QuinntyneBrown/stride-link) | Tests browser access to an Echelon Stride |
| [QuinntyneBrown/run-one](https://github.com/QuinntyneBrown/run-one) | Running product |
| [QuinntyneBrown/quest](https://github.com/QuinntyneBrown/quest) | Riding app; no product code yet |
| [QuinntyneBrown/haloop](https://github.com/QuinntyneBrown/haloop) | Movement coaching and wearable data in the browser |
| [QuinntyneBrown/gattsby](https://github.com/QuinntyneBrown/gattsby) | Identifies unknown Bluetooth fitness devices |

## Seen but not counted: 74 near misses

The notes also name these repos and leave them out of the main tables. They are listed so the record is complete. Awesome Indoor Cycling is the one to watch for new cycling finds.

| Why left out | Repos |
|---|---|
| Treadmill game or track with no sensor link, or speed not taken from the runner | [leochiu-a/marathon](https://github.com/leochiu-a/marathon) (active), [schwardo/treadorio](https://github.com/schwardo/treadorio) (active), [TrentSterling/milemark](https://github.com/TrentSterling/milemark) (active), [dnotario/stride-street-runner](https://github.com/dnotario/stride-street-runner) (active), [juangarciareuss/RUNADVENTURES](https://github.com/juangarciareuss/RUNADVENTURES) (active), [Ahmad47eo/RUNSYNC](https://github.com/Ahmad47eo/RUNSYNC) (active), [janeliss/treadmill](https://github.com/janeliss/treadmill) (slow), [teewill29/motiongames](https://github.com/teewill29/motiongames) (active), [chowdennis/dungeons-and-treadmills](https://github.com/chowdennis/dungeons-and-treadmills) (active), [Blueturboguy07/surfcam](https://github.com/Blueturboguy07/surfcam) (active), [tui2tone/running-with-w](https://github.com/tui2tone/running-with-w) (dormant), [leey00nsu/treadmill-arena](https://github.com/leey00nsu/treadmill-arena) (active), [DMorrisonASC/roblox-treadmill-race](https://github.com/DMorrisonASC/roblox-treadmill-race) (active), [Pandey-Shishir/neon-dash](https://github.com/Pandey-Shishir/neon-dash) (slow), [Mezee/pocket-runner](https://github.com/Mezee/pocket-runner) (active), [JamesWalton69/Kinetra](https://github.com/JamesWalton69/Kinetra) (active) |
| Shows or logs live data, no virtual run or race | [danishuzair/virtual-run-dashboard](https://github.com/danishuzair/virtual-run-dashboard) (active), [hammamnash/Runees](https://github.com/hammamnash/Runees) (active), [VirgilOvid/AeroStride](https://github.com/VirgilOvid/AeroStride) (active), [rgsanf/skyrim-runner](https://github.com/rgsanf/skyrim-runner) (active), [rhngla/treadmore](https://github.com/rhngla/treadmore) (dormant), [Otto23x/Tappy](https://github.com/Otto23x/Tappy) (active), [eddmann/pokehealth](https://github.com/eddmann/pokehealth) (slow), [fct-droid/WorldQuest](https://github.com/fct-droid/WorldQuest) (active), [idan100m/GoForIt](https://github.com/idan100m/GoForIt) (active) |
| Equipment control or training tool only | [peterbrek/runaway](https://github.com/peterbrek/runaway) (active), [Ninjaa009/treadmil](https://github.com/Ninjaa009/treadmil) (active), [walkflow-app/walkflow](https://github.com/walkflow-app/walkflow) (active), [alisenn/stridefree](https://github.com/alisenn/stridefree) (active), [jeffallen19/paincavelab](https://github.com/jeffallen19/paincavelab) (active), [kmoellenhoff/myrun_training](https://github.com/kmoellenhoff/myrun_training) (active), [Rick-Pro/stride-android](https://github.com/Rick-Pro/stride-android) (active), [VictorLev/sisyphus](https://github.com/VictorLev/sisyphus) (active), [digobh/elliptical](https://github.com/digobh/elliptical) (active), [hishizuka/pizero_bikecomputer](https://github.com/hishizuka/pizero_bikecomputer) (active), [openathleteorg/openathlete](https://github.com/openathleteorg/openathlete) (active), [TrackMyIndoorWorkout/TrackMyIndoorWorkout](https://github.com/TrackMyIndoorWorkout/TrackMyIndoorWorkout) (active) |
| Bridge, driver, home-dashboard integration or protocol note outside the sensor tables | [munoz0raul/treadmill](https://github.com/munoz0raul/treadmill) (active), [WouterStemgee/rowbridge](https://github.com/WouterStemgee/rowbridge) (active), [incyclist/devices](https://github.com/incyclist/devices) (active), [madmatah/hass-walkingpad](https://github.com/madmatah/hass-walkingpad) (slow), [dudanov/hassio-ftms](https://github.com/dudanov/hassio-ftms) (dormant), [datacompboy/nmskat](https://github.com/datacompboy/nmskat) (active), [kashban/KATVR-bridge](https://github.com/kashban/KATVR-bridge) (active), [KTibow/gadgetbridge-mirror](https://github.com/KTibow/gadgetbridge-mirror) (dormant), [decomontenegro/fusetech](https://github.com/decomontenegro/fusetech) (dormant), [T-REX-XP/superband-web-client-rnd](https://github.com/T-REX-XP/superband-web-client-rnd) (active) |
| Add-on for, or modified copy of, another app | [netbrain/zwift](https://github.com/netbrain/zwift) (active), [SauceLLC/sauce4zwift](https://github.com/SauceLLC/sauce4zwift) (active), [toro68/tacx](https://github.com/toro68/tacx) (active), [ZenScriptor/Auuki-mod](https://github.com/ZenScriptor/Auuki-mod) (slow), [ekyx/Flux](https://github.com/ekyx/Flux) (dormant) |
| Game with no real pedalling or rowing input | [StarKnightt/summer-cycle](https://github.com/StarKnightt/summer-cycle) (active), [mehmetkoyunco/GAZIANTEP3D](https://github.com/mehmetkoyunco/GAZIANTEP3D) (active), [limin411/cycle-racing](https://github.com/limin411/cycle-racing) (active), [gprata5/regatta-day](https://github.com/gprata5/regatta-day) (active), [NicSten/rowing-game](https://github.com/NicSten/rowing-game) (active) |
| No README, so known by its GitHub description only | [UCF-SDTeam13/echelon-tour](https://github.com/UCF-SDTeam13/echelon-tour) (dormant), [angelalvaroo/PUERTO-Simulador-rodillo-inteligente](https://github.com/angelalvaroo/PUERTO-Simulador-rodillo-inteligente) (active), [edwonedwon/VR-Row](https://github.com/edwonedwon/VR-Row) (dormant) |
| Too little to judge | [NyAndriaX/western-fury-convoy](https://github.com/NyAndriaX/western-fury-convoy) (slow), [florentchevallier/Micro-Rider](https://github.com/florentchevallier/Micro-Rider) (active), [Sabdel77450-blip/Mon-Zwift-perso](https://github.com/Sabdel77450-blip/Mon-Zwift-perso) (active), [agehret/trainer](https://github.com/agehret/trainer) (active), [perez247/snake_2000](https://github.com/perez247/snake_2000) (dormant), [jessicatsangg/Working-with-Data-and-Code](https://github.com/jessicatsangg/Working-with-Data-and-Code) (dormant) |
| Public placeholder for a closed product | [TibereJ/dead-pace](https://github.com/TibereJ/dead-pace) (active), [dekadem/virtualride-app](https://github.com/dekadem/virtualride-app) (active) |
| List, specification or media tool | [abordage/awesome-indoor-cycling](https://github.com/abordage/awesome-indoor-cycling) (active), [designer2k2/awesome-indoor-cycling-hacks](https://github.com/designer2k2/awesome-indoor-cycling-hacks) (active), [Dunky-Z/awesome-cycling](https://github.com/Dunky-Z/awesome-cycling) (active), [urish/awesome-web-bluetooth](https://github.com/urish/awesome-web-bluetooth) (active), [whatwg/bluetooth](https://github.com/whatwg/bluetooth) (active), [stdll00/Street2Ride](https://github.com/stdll00/Street2Ride) (active) |
