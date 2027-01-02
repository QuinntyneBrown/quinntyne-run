# Sensor and connection layer for virtual running and riding apps

Snapshot taken 2027-01-01 (local). Metadata comes from the GitHub GraphQL API. 199 repositories are listed: 127 active, 23 slow, 49 dormant.

- **Tiers:** active = default-branch commit since 2026-07-01; slow = commit in 2026 H1; dormant = older.
- **Commits** are counted on the default branch. Some very high counts reflect imported or automated history.
- **Checks:** each README was fetched, and at least its opening was read. Nine repos have almost no README text (trisport-gimnasio, RunningLudique, web-bluetooth-mi-band-1s, Tread6, footpod-power, FootpodMimic, pirowflo, FTMS-Bluetooth, antgo); for these, the row rests on source code (the first three) or the GitHub description. No code was run, so "works" means "the README or code says so".
- **Licence:** "none detected" means GitHub found no licence file it recognises. Treat that code as not reusable without asking.

## Which repos get live running pace or steps from a wearable into a browser?

### Takeaway
Two routes are real. The easy one is a device that speaks the standard Running Speed and Cadence (RSC) service, which many small browser apps already read. The hard one is a cheap band with a private protocol: for FitPro, the only browser code found is the user's own ([telo-run](https://github.com/QuinntyneBrown/telo-run), which quinntyne-run's band code is ported from), and the closest outside equivalents are Xiaomi projects.

### Cited Findings

**Route A: browser pages that read RSC**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [GoldstarOrbital/faithfit-platform](https://github.com/GoldstarOrbital/faithfit-platform) | Community fitness app whose web sensors file parses RSC | RSC, CSC, FTMS | JavaScript | 0 | none detected | 2026-10-07 | 574 | 2026-10-07 | active | not fork, not archived |
| [MelvicMario/trisport-gimnasio](https://github.com/MelvicMario/trisport-gimnasio) | Static virtual-gym site with a running BLE module; no README, confirmed from code | RSC over Web Bluetooth | JavaScript | 0 | none detected | 2026-11-26 | 4 | 2026-11-26 | active | not fork, not archived |
| [bfasula/Virtual-Road](https://github.com/bfasula/Virtual-Road) | Plays route video at the speed of a run pod or trainer, in Chrome | RSC, FTMS, cycling power, CSC, HR over Web Bluetooth | JavaScript | 0 | GPL-3.0 | 2027-01-01 | 114 | 2027-01-01 | active | not fork, not archived |
| [checkmydev/RunningLudique](https://github.com/checkmydev/RunningLudique) | Running game project; no README, confirmed from code; reads a Runn sensor with reconnect | FTMS treadmill data, RSC, Runn | TypeScript | 0 | none detected | 2026-11-28 | 102 | 2026-11-28 | active | not fork, not archived |
| [gin-droid/moveer](https://github.com/gin-droid/moveer) | Fitness web app with RSC as a cadence fallback | RSC, custom IMU | JavaScript | 0 | none detected | 2026-11-24 | 1 | 2026-12-23 | active | not fork, not archived |
| [koreyamos-tech/koreyamos-tech-Forge](https://github.com/koreyamos-tech/koreyamos-tech-Forge) | Personal all-in-one training web app; uses Bluefy on iPhone | RSC, FTMS, Wahoo | JavaScript | 0 | none detected | 2027-01-02 | 279 | 2027-01-02 | active | not fork, not archived |
| [magpern/classbeat-player](https://github.com/magpern/classbeat-player) | Indoor-class player; test fakes include a treadmill and a Stryd foot pod | RSC, FTMS, CSC, power, HR | TypeScript | 0 | none detected | 2026-12-30 | 766 | 2026-12-30 | active | not fork, not archived |
| [mulderdj/daft.fit](https://github.com/mulderdj/daft.fit) | Local-first training tracker for cyclists and runners | RSC foot pods, Stryd power, FTMS | JavaScript | 0 | MIT | 2026-12-26 | 500 | 2026-12-27 | active | not fork, not archived |
| [pgodlews/neve-motion](https://github.com/pgodlews/neve-motion) | Run or cycle real routes in a WebGL browser world | FTMS treadmill/trainer; footpod service 0x1814 in code | JavaScript | 0 | MIT | 2026-12-28 | 5 | 2026-12-28 | active | not fork, not archived |
| [tobias74/ble-web-bridge](https://github.com/tobias74/ble-web-bridge) | Browser page reads standard sensors and relays them to games through a small Node server and HTTPS JSON API | RSC, FTMS and other GATT services | JavaScript | 0 | MIT | 2026-11-03 | 10 | 2026-11-03 | active | not fork, not archived |
| [zuacaldeira/post-run](https://github.com/zuacaldeira/post-run) | Installable post-run web app; code reads RSC speed and cadence | RSC, running power | HTML | 0 | none detected | 2026-08-21 | 46 | 2026-11-22 | active | not fork, not archived |
| [stm32-hotspot/STM32WBA-Web-Bluetooth-App-Interfaces](https://github.com/stm32-hotspot/STM32WBA-Web-Bluetooth-App-Interfaces) | ST's Web Bluetooth demo pages, including an RSC page | RSC, HR and others | JavaScript | 8 | custom/unrecognised | 2026-05-13 | 0 | 2026-05-13 | slow | not fork, not archived |
| [biomelabs/dashdash](https://github.com/biomelabs/dashdash) | Live dashboard for any RSC sensor; parses speed, cadence, stride length, distance and running flag | RSC 0x1814 over Web Bluetooth | TypeScript | 0 | MIT | 2026-06-12 | 0 | 2026-06-12 | slow | not fork, not archived |
| [maxscharwath/run-world](https://github.com/maxscharwath/run-world) | Small React running game reading RSC; README is only the Vite template | RSC over Web Bluetooth | TypeScript | 0 | none detected | 2025-03-18 | 0 | 2025-03-18 | dormant | not fork, not archived |
| [whunk/never-break-a-stride](https://github.com/whunk/never-break-a-stride) | React app with a hook for the Runn treadmill sensor; README is only the template | RSC, Runn | TypeScript | 0 | none detected | 2025-11-19 | 0 | 2025-11-19 | dormant | not fork, not archived |

- `dashdash` is the cleanest small reference: its parser handles speed, cadence, optional stride length, optional distance and the running flag — [src/rsc.ts](https://github.com/biomelabs/dashdash/blob/HEAD/src/rsc.ts)
- `ble-web-bridge` is the only one found that is built as a reusable browser-to-game relay, rather than an app — [README](https://github.com/tobias74/ble-web-bridge)
- `RunningLudique` accepts either FTMS or RSC and has connection timeouts and reconnect — [runn.ts](https://github.com/checkmydev/RunningLudique/blob/HEAD/src/capteurs/runn.ts)
- `Virtual-Road` explicitly supports a run pod on a treadmill and has been tested in Chrome — [README](https://github.com/bfasula/Virtual-Road)

**Route B: bands, watches and rings read directly by the browser**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [realranjan/OpenWrist](https://github.com/realranjan/OpenWrist) | Python toolkit; its phone_bridge.html subscribes to a step characteristic in the browser | Realtek RTL8762 watches (Fire-Boltt, DaFit etc.), 0xFEEA/0xFEE1 | Python | 2 | MIT | 2026-11-21 | 15 | 2026-11-21 | active | not fork, not archived |
| [vinitgirdhar/NoiseRepOS](https://github.com/vinitgirdhar/NoiseRepOS) | Protocol, SDKs and a Web Bluetooth test app; documents a passive live telemetry mode | Noise REP Band, Luna Band | JavaScript | 2 | MIT | 2026-12-30 | 43 | 2026-12-30 | active | not fork, not archived |
| [servolok84/smart-ring-dashboard](https://github.com/servolok84/smart-ring-dashboard) | Browser dashboard for generic rings | Jring 56ff, Colmi/Yawell rings | TypeScript | 1 | MIT | 2026-09-15 | 5 | 2026-09-15 | active | not fork, not archived |
| [Lundal-ING/wireless-step-counter](https://github.com/Lundal-ING/wireless-step-counter) | Student nRF52 step counter that shows live steps on a web page | nRF52 + BMI160, BLE | C | 0 | none detected | 2026-10-10 | 4 | 2026-10-10 | active | not fork, not archived |
| [M0nteCarl0/ESP32-C6-pedometer-](https://github.com/M0nteCarl0/ESP32-C6-pedometer-) | DIY step-counter firmware with an RSC service and browser panel; its walk/run data is simulated | ESP32-C6, RSC | C++ | 0 | none detected | 2026-10-06 | 15 | 2026-10-06 | active | not fork, not archived |
| [QuinntyneBrown/telo-run](https://github.com/QuinntyneBrown/telo-run) | The user's own sister app: tested FitPro frame decoders and a step tracker in an Angular front end | FitPro band over Web Bluetooth | TypeScript | 0 | MIT | 2027-01-01 | 223 | 2027-01-01 | active | not fork, not archived |
| [khushmevada1183/flash-watch](https://github.com/khushmevada1183/flash-watch) | Web Bluetooth and Python driver from a decompiled vendor app | boAt FLASH, CE K6 protocol | HTML | 0 | none detected | 2026-12-23 | 33 | 2026-12-23 | active | not fork, not archived |
| [piyushrajpandit/selfwatch](https://github.com/piyushrajpandit/selfwatch) | Web client with pedometer and heart-rate telemetry | Noise ColorFit Chrome (Apricot protocol) | Python | 0 | none detected | 2026-10-23 | 1 | 2026-10-23 | active | not fork, not archived |
| [robinojw/openring](https://github.com/robinojw/openring) | Pure TypeScript ring client with Node, web and React Native adapters | Colmi R02/R03/R06/R10 | TypeScript | 6 | MIT | 2026-06-17 | 0 | 2026-06-17 | slow | not fork, not archived |
| [Loukious/miband-7-pro-monitor](https://github.com/Loukious/miband-7-pro-monitor) | Browser page that authenticates and streams live heart rate, with steps and calories in the same real-time packets | Xiaomi encrypted BLE V1: Smart Band 7 Pro, Smart Band 8, Redmi Band 2 and others; needs auth key | JavaScript | 2 | none detected | 2026-04-01 | 0 | 2026-04-01 | slow | not fork, not archived |
| [vshymanskyy/miband-js](https://github.com/vshymanskyy/miband-js) | Mi Band 2 library for Node and the browser; README documents heart rate and alerts, not steps | Mi Band 2 | JavaScript | 350 | GPL-3.0 | 2022-03-14 | 0 | 2022-03-14 | dormant | not fork, not archived |
| [LeMageDuRage/miband-5-heart-rate-monitor](https://github.com/LeMageDuRage/miband-5-heart-rate-monitor) | Shows heart rate in the browser | Mi Band 4/5; needs auth key | JavaScript | 96 | none detected | 2021-02-08 | 0 | 2021-02-08 | dormant | not fork, not archived |
| [KpG782/colmi-ring-webapp](https://github.com/KpG782/colmi-ring-webapp) | Next.js dashboard: live HR, daily steps, accelerometer stream | Colmi R02/R09 ring over Web Bluetooth | TypeScript | 13 | MIT | 2025-12-19 | 0 | 2025-12-19 | dormant | not fork, not archived |
| [grimsteel/miband4-web](https://github.com/grimsteel/miband4-web) | Web interface for Mi Band 4; reads the step total, calories and distance | Mi Band 4; needs auth key and MAC | Vue | 13 | GPL-3.0 | 2024-09-29 | 0 | 2024-11-06 | dormant | not fork, not archived |
| [JiChao99/miband-heart-rate-web](https://github.com/JiChao99/miband-heart-rate-web) | Browser heart-rate reader based on Tnze/miband-heart-rate | Xiaomi Smart Band | JavaScript | 12 | none detected | 2025-11-15 | 0 | 2025-11-15 | dormant | not fork, not archived |
| [k0ff33/web-bluetooth-mi-band-1s](https://github.com/k0ff33/web-bluetooth-mi-band-1s) | Honours project giving real-time step tracking in the browser | Mi Band 1S, characteristic 0xFF06 | JavaScript | 9 | MIT | 2017-10-29 | 0 | 2017-10-29 | dormant | not fork, not archived |
| [ovirovkin/web-bluetooth-fitness-tracker](https://github.com/ovirovkin/web-bluetooth-fitness-tracker) | PWA demo reading step count from an early Mi Band | Mi Band 1, real-time steps characteristic ff06 | JavaScript | 3 | none detected | 2017-06-24 | 0 | 2017-06-24 | dormant | not fork, not archived |
| [DjDeveloperr/Band](https://github.com/DjDeveloperr/Band) | TypeScript library for Mi Band 4 in the browser; README lists real-time steps and heart rate | Mi Band 4; needs auth key | TypeScript | 1 | MIT | 2021-09-17 | 0 | 2021-09-17 | dormant | not fork, not archived |

- `miband-7-pro-monitor` is the strongest outside example of live heart rate **and** steps from a modern band. It lists Smart Band 7 Pro, Smart Band 8 and several Redmi devices, needs a 16-byte auth key, and does not support Xiaomi BLE V2 devices — [README](https://github.com/Loukious/miband-7-pro-monitor)
- `OpenWrist` subscribes to characteristic 0xFEE1 and reads steps as a 16-bit value in the browser — [phone_bridge.html](https://github.com/realranjan/OpenWrist/blob/HEAD/src/watchgesture/telemetry/web/phone_bridge.html)
- `telo-run` holds FitPro frame, assembler and command-gate modules with tests, plus a step tracker. Its README still says there is "no real band" yet, so the README and the code disagree — [fitpro folder](https://github.com/QuinntyneBrown/telo-run/tree/HEAD/frontend/projects/domain/src/fitpro); [README](https://github.com/QuinntyneBrown/telo-run)
- The early Mi Band demos (1, 1S) read real-time steps from characteristic ff06 — [k0ff33](https://github.com/k0ff33/web-bluetooth-mi-band-1s), [ovirovkin](https://github.com/ovirovkin/web-bluetooth-fitness-tracker)

**Route C: watch to server to browser, or watch to RSC**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [mladimatija/garmin-treadmill-ftms-field](https://github.com/mladimatija/garmin-treadmill-ftms-field) | Data field that reads and drives an FTMS treadmill | Connect IQ BLE central, FTMS | Python | 1 | custom/unrecognised | 2026-12-02 | 44 | 2026-12-04 | active | not fork, not archived |
| [omnibandbridge/omnibandbridge](https://github.com/omnibandbridge/omnibandbridge) | Issue tracker only, source closed: Android app that turns bands and watches into an RSC sensor or TCP stream | Mi Band 8/9/10, Garmin Virtual Run watches, UA HOVR footpods | none | 1 | none detected | 2026-08-02 | 24 | 2026-10-13 | active | not fork, not archived |
| [ryanmramos/ftms-treadmill](https://github.com/ryanmramos/ftms-treadmill) | Data field for the native Treadmill activity | Connect IQ, FTMS | Monkey C | 1 | MIT | 2026-11-01 | 11 | 2026-11-01 | active | not fork, not archived |
| [ElGoodBunny/Race-Tracker](https://github.com/ElGoodBunny/Race-Tracker) | Live race page with a Garmin watch field and a three.js course | Connect IQ, Supabase | TypeScript | 0 | none detected | 2027-01-01 | 672 | 2027-01-01 | active | not fork, not archived |
| [MatthiasBenaets/TrackRelay-Server](https://github.com/MatthiasBenaets/TrackRelay-Server) | Receives TrackRelay posts and draws live browser overlays | HTTP, OBS browser source | Svelte | 0 | none detected | 2026-07-25 | 16 | 2026-07-25 | active | not fork, not archived |
| [MatthiasBenaets/TrackRelay](https://github.com/MatthiasBenaets/TrackRelay) | Garmin data field that posts speed, cadence, HR, power and position to your own server over HTTPS | Connect IQ; built only for Enduro 2 | Monkey C | 0 | none detected | 2026-07-20 | 3 | 2026-07-20 | active | not fork, not archived |
| [jawello/garmin-treadmill-field](https://github.com/jawello/garmin-treadmill-field) | Field plus Raspberry Pi bridge for one treadmill | Connect IQ, Kingsmith R1 Pro, footpod | Python | 0 | none detected | 2026-12-09 | 69 | 2026-12-09 | active | not fork, not archived |
| [changer65535/Tread6](https://github.com/changer65535/Tread6) | Early watch app that reads and controls a treadmill | Connect IQ, Fenix 5S Plus | none | 11 | none detected | 2019-12-06 | 0 | 2019-12-06 | dormant | not fork, not archived |
| [tao-j/Keiser2Garmin](https://github.com/tao-j/Keiser2Garmin) | Records Keiser bike broadcasts on the watch | Connect IQ, Keiser M series | Monkey C | 5 | GPL-3.0 | 2023-03-30 | 0 | 2023-08-12 | dormant | not fork, not archived |
| [danipindado/garmin-treadmill](https://github.com/danipindado/garmin-treadmill) | Early FTMS data field | Connect IQ, FTMS | Monkey C | 1 | none detected | 2022-05-02 | 0 | 2022-05-02 | dormant | not fork, not archived |

- OmniBandBridge claims exactly the hard piece: live cadence, speed and stride from Mi Bands 8, 9 and 10, resent as BLE RSC or TCP. It is **closed source**, in closed beta, and its repo says it "has no source code" — [README](https://github.com/omnibandbridge/omnibandbridge)
- TrackRelay posts speed, cadence, heart rate and power as JSON from a Garmin data field. It is built and tested only for the Enduro 2, and its author gives no support — [README](https://github.com/MatthiasBenaets/TrackRelay)
- Connect IQ apps cannot broadcast as a BLE sensor: the module covers the central role only — [Garmin API docs](https://developer.garmin.com/connect-iq/api-docs/Toybox/BluetoothLowEnergy.html); an advertising request is open on the [Garmin forum](https://forums.garmin.com/developer/connect-iq/f/discussion/444504/feature-request-support-ble-gap-advertising-broadcaster-in-connect-iq-for-camera-wake-iot)
- Garmin's own Virtual Run activity broadcasts pace, cadence and heart rate over standard Bluetooth, with no app needed. The source is from January 2020, when it was a beta for the FR245 and FR945 — [DC Rainmaker](https://www.dcrainmaker.com/2020/01/bluetooth-running-broadcasting.html)

**Route D: foot pods and phones that send running speed or cadence**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [Chreece/HA-Stryd-BLE](https://github.com/Chreece/HA-Stryd-BLE) | Home Assistant integration with on-demand live running metrics | Stryd over BLE | Python | 1 | MIT | 2026-10-05 | 40 | 2026-10-05 | active | not fork, not archived |
| [mikeb747/PaceCast](https://github.com/mikeb747/PaceCast) | Android virtual foot pod; speed is set by hand | RSC peripheral | Kotlin | 1 | none detected | 2026-12-23 | 50 | 2026-12-23 | active | not fork, not archived |
| [DudaLuk/CadenceToFootpodAndroid](https://github.com/DudaLuk/CadenceToFootpodAndroid) | Turns bike cadence into a foot pod for MyWhoosh | CSC/FTMS in, RSC out | Kotlin | 0 | none detected | 2026-09-16 | 4 | 2026-09-16 | active | not fork, not archived |
| [Hejnas/hejnas-tripod-sensor](https://github.com/Hejnas/hejnas-tripod-sensor) | One sensor, three mounts: shoe, crank or wheel | XIAO MG24 Sense, RSC and CSC | none | 0 | MIT | 2026-11-22 | 9 | 2026-11-22 | active | not fork, not archived |
| [agunawijaya/zwift-treadmill-companion](https://github.com/agunawijaya/zwift-treadmill-companion) | Android virtual foot pod; speed is set by hand | RSC peripheral | Kotlin | 0 | MIT | 2026-08-07 | 3 | 2026-08-07 | active | not fork, not archived |
| [carlren/zwift-foot-pod](https://github.com/carlren/zwift-foot-pod) | DIY foot pod firmware that sends cadence to Zwift | XIAO nRF52840 Sense, RSC | Python | 0 | MIT | 2026-10-15 | 16 | 2026-10-15 | active | not fork, not archived |
| [lucamonegaglia/nanowear](https://github.com/lucamonegaglia/nanowear) | Ankle tracker that streams RSC and raw steps | Arduino Nano RP2040 Connect, RSC | C | 0 | none detected | 2026-07-19 | 86 | 2026-07-19 | active | not fork, not archived |
| [tomaszkaliciak/footpod](https://github.com/tomaszkaliciak/footpod) | Zephyr foot pod that estimates step length, speed, cadence and distance | XIAO nRF54LM20A, RSC | C | 0 | none detected | 2026-12-26 | 17 | 2026-12-26 | active | not fork, not archived |
| [warrenjb/footpod](https://github.com/warrenjb/footpod) | Foot pod at the raw-IMU-capture stage | XIAO nRF52840 Sense | G-code | 0 | none detected | 2026-12-23 | 26 | 2026-12-23 | active | not fork, not archived |
| [starryalley/CSC_BLE_Bridge](https://github.com/starryalley/CSC_BLE_Bridge) | Android bridge from ANT+ speed, cadence, HR and foot pods to BLE | ANT+ in; CSC, HR, RSC out | Kotlin | 78 | MIT | 2026-06-23 | 0 | 2026-06-23 | slow | not fork, not archived |
| [DudaLuk/AndroidTreadmil](https://github.com/DudaLuk/AndroidTreadmil) | Android phone step counter converted to speed and sent as a foot pod | RSC peripheral, phone pedometer | Kotlin | 0 | none detected | 2026-01-25 | 0 | 2026-01-25 | slow | not fork, not archived |
| [olympum/footpod-power](https://github.com/olympum/footpod-power) | Cycling power service derived from a running foot pod | ANT+/BLE footpod | JavaScript | 2 | MIT | 2016-01-02 | 0 | 2016-01-02 | dormant | not fork, not archived |

- PaceCast and zwift-treadmill-companion take a speed typed by hand, so they do not measure the runner — [PaceCast](https://github.com/mikeb747/PaceCast), [companion](https://github.com/agunawijaya/zwift-treadmill-companion)
- AndroidTreadmil does measure the runner: it uses the phone's step counter and a calibrated stride length to get speed — [README](https://github.com/DudaLuk/AndroidTreadmil)

**Route E: no wearable, motion sensed by the browser**

- [pano-runner](https://github.com/cheyuan1115/pano-runner) (active, 3 stars, last commit 2026-09-19) can set speed from a microphone listening to footsteps, or from qdomyos-zwift over OSC.
- [Tappy](https://github.com/Otto23x/Tappy) (active, 0 stars, last commit 2026-12-17) counts steps in the browser with the phone's `devicemotion` event — [index.html](https://github.com/Otto23x/Tappy/blob/HEAD/index.html)
- [cam-run](https://github.com/Jamesun921/cam-run) (dormant, 199 stars, last commit 2025-03-25) detects running with a webcam, using MediaPipe Pose and three.js.

### Inferences
- An app that supports RSC in addition to its band would accept Garmin Virtual Run watches, Stryd-type pods, DIY pods and most treadmill bridges with one small parser.
- No actively maintained, open-source JavaScript package was found that turns a cheap band's steps into pace. That is a gap, not a solved problem.
- Most bands report a running step total. Pace then needs a cadence estimate and a stride model; RSC devices do that work themselves.

### Gaps
- I did not test any device. Update rate and delay for live steps on Xiaomi, Colmi and Noise devices are not stated in the READMEs I read.
- I did not confirm which current Garmin models have Virtual Run, or that it uses the RSC profile by name. OmniBandBridge's README implies both.
- No open-source Apple Watch or Wear OS app that broadcasts running speed or cadence turned up. The watch broadcasters found send heart rate only.

## Which fitness equipment bridges exist?

### Takeaway
[qdomyos-zwift](https://github.com/cagnulein/qdomyos-zwift) is the centre of this field, by stars, device coverage and activity. Around it is a wave of small treadmill-to-footpod bridges, many with commits in late 2026.

### Cited Findings

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [cagnulein/qdomyos-zwift](https://github.com/cagnulein/qdomyos-zwift) | The largest equipment bridge: reads treadmills, bikes, ellipticals and rowers and re-presents them to training apps | Many vendor protocols in; FTMS, RSC, DIRCON and others out | C++ | 960 | GPL-3.0 | 2027-01-01 | 5023 | 2027-01-01 | active | not fork, not archived |
| [OpenBikeControl/bikecontrol](https://github.com/OpenBikeControl/bikecontrol) | Trainer-app control from handlebar controllers | Zwift Click/Play/Ride, Di2 | Dart | 692 | custom/unrecognised | 2026-12-29 | 2381 | 2027-01-01 | active | not fork, not archived |
| [doudar/SmartSpin2k](https://github.com/doudar/SmartSpin2k) | Turns a spin bike into a smart trainer | ESP32, FTMS, power | C++ | 294 | GPL-2.0 | 2026-12-28 | 246 | 2026-12-29 | active | not fork, not archived |
| [inonoob/pirowflo](https://github.com/inonoob/pirowflo) | WaterRower/SmartRow data interface | WaterRower S4, BLE, ANT+ | Python | 173 | GPL-3.0 | 2027-01-01 | 248 | 2027-01-01 | active | not fork, not archived |
| [samsonovss/ESPHome-Treadmill-FTMS](https://github.com/samsonovss/ESPHome-Treadmill-FTMS) | Replaces a treadmill console with ESPHome | ESP32-S3, FTMS | C++ | 49 | none detected | 2026-12-31 | 79 | 2026-12-31 | active | not fork, not archived |
| [keranm/strideApp](https://github.com/keranm/strideApp) | Replacement iFIT interface | NordicTrack/ProForm | Kotlin | 43 | Apache-2.0 | 2027-01-02 | 151 | 2027-01-02 | active | not fork, not archived |
| [mikepugh/NordicFTMS](https://github.com/mikepugh/NordicFTMS) | FTMS, RSC and DIRCON server on the iFIT console | NordicTrack/ProForm | Java | 15 | GPL-3.0 | 2026-12-14 | 20 | 2026-12-14 | active | not fork, not archived |
| [ball2jh/Hyperborea](https://github.com/ball2jh/Hyperborea) | NordicTrack/ProForm to Zwift | Android console, USB, BLE | Kotlin | 9 | MIT | 2026-11-18 | 67 | 2026-11-18 | active | not fork, not archived |
| [hubwerk/smartfitness-bridge](https://github.com/hubwerk/smartfitness-bridge) | ESP32-S3 bridge for treadmills, bikes, ellipticals and rowers | FTMS and vendor protocols | C++ | 6 | GPL-3.0 | 2026-12-18 | 309 | 2026-12-18 | active | not fork, not archived |
| [ciarancoffey/nordictrack-ftms-bridge](https://github.com/ciarancoffey/nordictrack-ftms-bridge) | FTMS bridge that runs on the console | NordicTrack, FTMS | Java | 5 | AGPL-3.0 | 2026-07-29 | 2 | 2026-07-29 | active | not fork, not archived |
| [4o4R/gymnasticonV2](https://github.com/4o4R/gymnasticonV2) | Continuation of Gymnasticon | Keiser, Schwinn, Bowflex, Peloton, Flywheel to BLE and ANT+ | JavaScript | 4 | custom/unrecognised | 2026-12-24 | 130 | 2026-12-24 | active | not fork, not archived |
| [Berg0162/DirCon](https://github.com/Berg0162/DirCon) | DIRCON gateway library | ESP32, DIRCON | C++ | 2 | GPL-3.0 | 2026-07-21 | 1 | 2026-07-21 | active | not fork, not archived |
| [WouterJN/TreadmillBridge](https://github.com/WouterJN/TreadmillBridge) | ESP32 bridge for many treadmill protocols | FTMS, FitShow, WalkingPad in; footpod out | C++ | 2 | MIT | 2026-12-31 | 65 | 2026-12-31 | active | not fork, not archived |
| [jorted-runner/treadpod-oss](https://github.com/jorted-runner/treadpod-oss) | iPhone companion reading COROS live HR, with Pi foot pod | COROS, RSC | Swift | 1 | MIT | 2026-11-20 | 1 | 2026-11-20 | active | not fork, not archived |
| [oarlink/oarlink](https://github.com/oarlink/oarlink) | Raspberry Pi rower bridge | SmartRow, WaterRower, Concept2, Echelon, ProForm | Python | 1 | GPL-3.0 | 2026-12-28 | 246 | 2027-01-01 | active | not fork, not archived |
| [sirfergy/ftmstorscble](https://github.com/sirfergy/ftmstorscble) | FTMS treadmill to RSC, with ANT+ footpod cadence | FTMS, ANT+, RSC | TypeScript | 1 | MIT | 2026-12-09 | 3 | 2026-12-09 | active | not fork, not archived |
| [Abasz/esp-treadmill-sensor](https://github.com/Abasz/esp-treadmill-sensor) | DIY belt speed sensor | ESP32, IR, RSC | C++ | 0 | GPL-3.0 | 2026-09-08 | 10 | 2026-09-08 | active | not fork, not archived |
| [BH-Systems-Technologies/garmin-treadmill-bridge](https://github.com/BH-Systems-Technologies/garmin-treadmill-bridge) | Garmin workout changes treadmill speed | Android, Garmin | Java | 0 | AGPL-3.0 | 2026-12-29 | 2 | 2026-12-29 | active | not fork, not archived |
| [JameChou/rpi-ble-zwift](https://github.com/JameChou/rpi-ble-zwift) | Photoelectric belt sensor to Zwift | Raspberry Pi, RSC | JavaScript | 0 | none detected | 2026-08-26 | 2 | 2026-08-26 | active | not fork, not archived |
| [Kashiyyy/TreadBridge](https://github.com/Kashiyyy/TreadBridge) | Treadmill to watch and phone, with display | ESP32-C6, BLE, RSC | C++ | 0 | none detected | 2026-10-26 | 9 | 2026-10-26 | active | not fork, not archived |
| [RunBridge/RunBridge](https://github.com/RunBridge/RunBridge) | Small FTMS-to-footpod bridge, with web tools | FTMS to RSC | HTML | 0 | none detected | 2026-12-31 | 21 | 2026-12-31 | active | not fork, not archived |
| [SebastienBatteur/trotalink](https://github.com/SebastienBatteur/trotalink) | Garmin watch to Domyos T900D box | ESP32-C3, FTMS, RSC | C | 0 | AGPL-3.0 | 2026-12-29 | 27 | 2027-01-01 | active | not fork, not archived |
| [Zebradil/ftms-bridge](https://github.com/Zebradil/ftms-bridge) | FTMS treadmill to ANT+ and BLE in one Rust binary | FTMS, ANT+ | Rust | 0 | none detected | 2026-12-31 | 38 | 2026-12-31 | active | not fork, not archived |
| [bucefal76/Esp32DecathlonConnect01](https://github.com/bucefal76/Esp32DecathlonConnect01) | Garmin to Decathlon treadmill bridge | ESP32, FTMS | C++ | 0 | none detected | 2026-12-29 | 13 | 2026-12-29 | active | not fork, not archived |
| [damszew/tread-pod](https://github.com/damszew/tread-pod) | FTMS treadmill shown to a watch as a foot pod | ESP32-S3, FTMS to RSC | Rust | 0 | MIT | 2026-11-29 | 43 | 2026-12-10 | active | not fork, not archived |
| [davenusbaum/walkingpad](https://github.com/davenusbaum/walkingpad) | DeerRun/PitPat pad to Zwift foot pod | PitPat, RSC | Python | 0 | MIT | 2026-12-05 | 2 | 2026-12-05 | active | not fork, not archived |
| [merlinmb/esp32_Tachometer](https://github.com/merlinmb/esp32_Tachometer) | DIY belt speed sensor | ESP32, IR/Hall, BLE | C | 0 | none detected | 2026-12-15 | 4 | 2026-12-15 | active | not fork, not archived |
| [mikhalov/TreadPod](https://github.com/mikhalov/TreadPod) | KingSmith R2 to COROS watch bridge | ESP32 or Windows, RSC | C# | 0 | MIT | 2026-12-20 | 39 | 2026-12-20 | active | not fork, not archived |
| [cagnulein/QZCompanionNordictrackTreadmill](https://github.com/cagnulein/QZCompanionNordictrackTreadmill) | QZ companion on the console | NordicTrack | Java | 85 | AGPL-3.0 | 2026-01-09 | 0 | 2026-05-26 | slow | not fork, not archived |
| [lefty01/ESP32_TTGO_FTMS](https://github.com/lefty01/ESP32_TTGO_FTMS) | Treadmill speed/incline sensor as FTMS | ESP32, FTMS | C++ | 68 | MIT | 2026-01-23 | 0 | 2026-01-23 | slow | not fork, not archived |
| [a-vikulin/thud](https://github.com/a-vikulin/thud) | iFIT treadmill overlay with a Stryd reader and FTMS server | iFIT, Stryd, FTMS | Kotlin | 26 | GPL-3.0 | 2026-03-12 | 0 | 2026-03-12 | slow | not fork, not archived |
| [mrverrall/go-row](https://github.com/mrverrall/go-row) | Concept2 to Zwift as power and running speed | PM5, cycling power, RSC | Go | 25 | MIT | 2026-01-15 | 0 | 2026-01-15 | slow | not fork, not archived |
| [nathanmarlor/treadlink](https://github.com/nathanmarlor/treadlink) | FTMS treadmill to Garmin foot pod | ESP32-S3, FTMS, RSC | C | 5 | MIT | 2026-03-17 | 0 | 2026-03-17 | slow | not fork, not archived |
| [sushilks/treadmill-connect](https://github.com/sushilks/treadmill-connect) | iFIT treadmill to FTMS apps | iFIT, FTMS | C++ | 3 | MIT | 2026-01-04 | 0 | 2026-01-04 | slow | not fork, not archived |
| [LucasFrendorf/walkingpad-ble-footpod](https://github.com/LucasFrendorf/walkingpad-ble-footpod) | WalkingPad to foot pod | KingSmith, RSC | Python | 0 | GPL-3.0 | 2026-06-19 | 0 | 2026-06-19 | slow | not fork, not archived |
| [ptx2/gymnasticon](https://github.com/ptx2/gymnasticon) | Original Raspberry Pi bike bridge | Flywheel, Peloton and others to BLE/ANT+ | JavaScript | 330 | MIT | 2021-04-21 | 0 | 2022-09-08 | dormant | not fork, not archived |
| [WouterJD/FortiusANT](https://github.com/WouterJD/FortiusANT) | Makes old Tacx trainers usable | Tacx USB/ANT, ANT+, BLE | Python | 169 | GPL-3.0 | 2025-09-04 | 0 | 2025-09-04 | dormant | not fork, not archived |
| [dawsontoth/zwifit](https://github.com/dawsontoth/zwifit) | Joined iFIT treadmills to Zwift | iFIT over Wi-Fi/Bluetooth | JavaScript | 89 | MIT | 2021-02-09 | 0 | 2022-06-24 | dormant | archived |
| [ajchellew/zwiftplay](https://github.com/ajchellew/zwiftplay) | Zwift Play protocol decoding | Zwift Play | Kotlin | 71 | none detected | 2024-02-11 | 0 | 2024-02-11 | dormant | not fork, not archived |
| [360manu/kettlerUSB2BLE](https://github.com/360manu/kettlerUSB2BLE) | Old Kettler bikes to FTMS | USB serial, FTMS | JavaScript | 42 | MIT | 2022-01-12 | 0 | 2022-01-12 | dormant | not fork, not archived |
| [imwitti/FootpodMimic](https://github.com/imwitti/FootpodMimic) | Early speed-sensor foot pod for Zwift | ESP32, RSC | C++ | 26 | none detected | 2020-04-20 | 0 | 2020-04-20 | dormant | not fork, not archived |
| [JuergenLeber/SHIFTR](https://github.com/JuergenLeber/SHIFTR) | BLE to Direct Connect bridge with virtual shifting | ESP32, DIRCON | C++ | 21 | GPL-3.0 | 2025-02-17 | 0 | 2025-11-02 | dormant | not fork, not archived |
| [mobilars/RSC](https://github.com/mobilars/RSC) | FootpodMimic derivative that hears footsteps for cadence | ESP32, Hall, sound sensor, RSC | C++ | 11 | none detected | 2020-11-25 | 0 | 2020-11-25 | dormant | not fork, not archived |
| [elfrances/wahoo-fitness-tnp](https://github.com/elfrances/wahoo-fitness-tnp) | Unofficial written spec of DIRCON | Wahoo TNP | none | 9 | GPL-3.0 | 2025-11-17 | 0 | 2025-11-17 | dormant | not fork, not archived |

**Echelon and Peloton**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [nathanbrittin/BikeStation](https://github.com/nathanbrittin/BikeStation) | Windows dashboard | Echelon EX-5 BLE | Python | 6 | GPL-3.0 | 2026-08-23 | 11 | 2026-08-23 | active | not fork, not archived |
| [Jacobkmiller/echelon-connect-web](https://github.com/Jacobkmiller/echelon-connect-web) | Browser dashboard | Echelon, Web Bluetooth | TypeScript | 1 | none detected | 2026-09-16 | 3 | 2026-09-16 | active | not fork, not archived |
| [QuinntyneBrown/stride-link](https://github.com/QuinntyneBrown/stride-link) | The user's own: page that tests browser access to an Echelon Stride treadmill | Echelon Stride, Web Bluetooth | TypeScript | 1 | MIT | 2026-11-21 | 22 | 2026-11-21 | active | not fork, not archived |
| [parvez/echelon_bike](https://github.com/parvez/echelon_bike) | Home Assistant integration with unlock and live metrics | Echelon BLE | Python | 1 | MIT | 2027-01-01 | 36 | 2027-01-01 | active | not fork, not archived |
| [bstuddard/echelon-zwift-bridge](https://github.com/bstuddard/echelon-zwift-bridge) | Echelon to Zwift bridge | Echelon Connect Sport/EX15 | Python | 0 | GPL-3.0 | 2026-11-23 | 8 | 2026-11-23 | active | not fork, not archived |
| [cblabs-org/echenon](https://github.com/cblabs-org/echenon) | Passive tap board that gives an Echelon EX3 native FTMS | ESP32-S3, FTMS, HR relay | nesC | 0 | Apache-2.0 | 2026-12-31 | 523 | 2026-12-31 | active | not fork, not archived |
| [cmiami/pelopower](https://github.com/cmiami/pelopower) | Headless Peloton bridge for Garmin | Peloton, BLE | Java | 0 | none detected | 2026-11-25 | 9 | 2026-11-26 | active | not fork, not archived |
| [happyshoemedia/velospark](https://github.com/happyshoemedia/velospark) | Streams Peloton bike metrics to watches and apps | Peloton, BLE | Kotlin | 0 | GPL-3.0 | 2026-12-29 | 57 | 2026-12-29 | active | not fork, not archived |
| [larrystrickland/echelon-ex4-controller](https://github.com/larrystrickland/echelon-ex4-controller) | Browser interval controller | Echelon EX-4/EX-5, Web Bluetooth | HTML | 0 | none detected | 2026-08-21 | 3 | 2026-08-21 | active | not fork, not archived |
| [welshmike/echelon-ftms-bridge](https://github.com/welshmike/echelon-ftms-bridge) | Echelon rower to FTMS | ESP32 | C++ | 2 | none detected | 2026-02-12 | 0 | 2026-02-12 | slow | not fork, not archived |
| [ihaque/pelomon](https://github.com/ihaque/pelomon) | Peloton sensor relay and protocol decode | Peloton serial, BLE | C++ | 110 | GPL-3.0 | 2024-03-10 | 0 | 2024-03-10 | dormant | not fork, not archived |
| [selalipop/grupetto](https://github.com/selalipop/grupetto) | Overlay that reads Gen 2 Peloton metrics | Peloton | Kotlin | 74 | none detected | 2025-09-17 | 0 | 2025-09-17 | dormant | not fork, not archived |
| [snowzach/echbt](https://github.com/snowzach/echbt) | Echelon display client | ESP32 | C | 57 | none detected | 2023-03-03 | 0 | 2023-03-03 | dormant | not fork, not archived |
| [UCF-SDTeam13/echelon-bike](https://github.com/UCF-SDTeam13/echelon-bike) | Student project that mocks an Echelon bike on Nordic hardware | Echelon, nRF52 | C | 10 | none detected | 2019-08-20 | 0 | 2019-08-20 | dormant | not fork, not archived |

- qdomyos-zwift's code includes an RSC (0x1814) service as well as FTMS — [ftms_treadmill.ino](https://github.com/cagnulein/qdomyos-zwift/blob/HEAD/QZ_ESP32/ftms_treadmill/ftms_treadmill.ino)
- echelon_bike's README says a firmware update stopped Echelon bikes streaming to third-party apps until they check in with Echelon's servers; the project performs that unlock locally — [README](https://github.com/parvez/echelon_bike)

### Inferences
- Treadmill bridges matter to a band-only app only as proof that RSC is the common language; they carry belt speed, not the runner's own pace.

### Gaps
- Bridges with zero or one star are numerous, so this list is broad but cannot be complete.

## Which browser apps and libraries read FTMS, RSC, CSC, power and heart rate?

### Takeaway
FTMS libraries exist in every major language, and several are active. No dedicated RSC library for the browser was found; apps write the few lines themselves.

### Cited Findings

**Browser treadmill and trainer code**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [dvmarinoff/Auuki](https://github.com/dvmarinoff/Auuki) | Best-known browser smart-trainer app | FTMS, FE-C over BLE, HR | JavaScript | 946 | AGPL-3.0 | 2026-11-06 | 17 | 2027-01-01 | active | not fork, not archived |
| [morsela/beltcontrol](https://github.com/morsela/beltcontrol) | Browser control with live telemetry | KingSmith/WalkingPad | TypeScript | 4 | Apache-2.0 | 2026-11-10 | 78 | 2026-11-10 | active | not fork, not archived |
| [Fexiven/walkingpad-web](https://github.com/Fexiven/walkingpad-web) | Static page that reads speed and steps | KingSmith, FTMS | JavaScript | 1 | MIT | 2026-12-08 | 1 | 2026-12-08 | active | not fork, not archived |
| [lukstei/zone2pad](https://github.com/lukstei/zone2pad) | Belt speed follows heart rate | UREVO pad, HR | TypeScript | 1 | MIT | 2026-12-27 | 7 | 2026-12-27 | active | not fork, not archived |
| [bytecollage/training-bricks](https://github.com/bytecollage/training-bricks) | Runs Intervals.icu workouts | NordicTrack EXP 5i, FTMS | JavaScript | 0 | none detected | 2026-12-09 | 174 | 2026-12-16 | active | not fork, not archived |
| [knpwrs/mill.cat](https://github.com/knpwrs/mill.cat) | Browser controller and protocol reference | KingSmith | HTML | 0 | CC0-1.0 | 2026-07-24 | 5 | 2026-07-24 | active | not fork, not archived |
| [omrilotan/walk](https://github.com/omrilotan/walk) | Browser control of PitPat-family pads | PitPat/Superun/DeerRun | JavaScript | 0 | Unlicense | 2026-12-18 | 39 | 2026-12-18 | active | not fork, not archived |
| [simon44556/beltline](https://github.com/simon44556/beltline) | Chrome app with live speed and steps | PitPat, FTMS | JavaScript | 0 | Unlicense | 2026-12-04 | 22 | 2026-12-04 | active | not fork, not archived |
| [tossnet/TrailFtms](https://github.com/tossnet/TrailFtms) | Treadmill follows a YouTube video | FTMS | C# | 0 | MIT | 2026-10-24 | 60 | 2026-10-24 | active | not fork, not archived |
| [Mwea/walkingpad-js](https://github.com/Mwea/walkingpad-js) | TypeScript library | WalkingPad | TypeScript | 1 | custom/unrecognised | 2026-02-12 | 0 | 2026-02-12 | slow | not fork, not archived |
| [pashkes/treadmill-pwa](https://github.com/pashkes/treadmill-pwa) | Offline treadmill workout tracker | FTMS | TypeScript | 0 | none detected | 2026-06-29 | 0 | 2026-06-29 | slow | not fork, not archived |
| [Decathlon/domyos-developers](https://github.com/Decathlon/domyos-developers) | Vendor examples, including a treadmill web console | Domyos, FTMS | JavaScript | 28 | CC-BY-4.0 | 2025-02-05 | 0 | 2025-02-05 | dormant | archived |
| [KeiranY/PitPat-WebBT](https://github.com/KeiranY/PitPat-WebBT) | Web dashboard | PitPat | JavaScript | 13 | Unlicense | 2025-07-03 | 0 | 2025-07-03 | dormant | not fork, not archived |
| [janposselt/treadmill-monitor](https://github.com/janposselt/treadmill-monitor) | Browser treadmill control | FTMS | JavaScript | 6 | MIT | 2025-01-14 | 0 | 2025-01-14 | dormant | not fork, not archived |
| [MariahSabioni/SmartGym](https://github.com/MariahSabioni/SmartGym) | Gym machine data page | FTMS, sensors | JavaScript | 2 | none detected | 2022-08-25 | 0 | 2022-08-25 | dormant | not fork, not archived |
| [aco87/webmill](https://github.com/aco87/webmill) | Structured treadmill workouts | FTMS | TypeScript | 0 | none detected | 2025-10-22 | 0 | 2026-02-16 | dormant | not fork, not archived |

**BLE libraries**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [polarofficial/polar-ble-sdk](https://github.com/polarofficial/polar-ble-sdk) | Official Polar SDK, with an RSC client in the code | Polar sensors and watches | Swift | 793 | custom/unrecognised | 2026-12-11 | 37 | 2026-12-11 | active | not fork, not archived |
| [capacitor-community/bluetooth-le](https://github.com/capacitor-community/bluetooth-le) | BLE plugin for web-based mobile apps, with a web fallback | Any GATT | TypeScript | 360 | MIT | 2026-12-16 | 43 | 2026-12-16 | active | not fork, not archived |
| [thegecko/webbluetooth](https://github.com/thegecko/webbluetooth) | Web Bluetooth for Node.js | Any GATT | TypeScript | 203 | MIT | 2026-12-31 | 39 | 2026-12-31 | active | not fork, not archived |
| [stevennyman/webbt](https://github.com/stevennyman/webbt) | Web Bluetooth extension for Firefox | Any GATT | JavaScript | 24 | MIT | 2027-01-01 | 56 | 2027-01-01 | active | not fork, not archived |
| [nilsauf/FTMS.NET](https://github.com/nilsauf/FTMS.NET) | .NET client | FTMS | C# | 11 | GPL-3.0 | 2026-12-24 | 66 | 2026-12-24 | active | not fork, not archived |
| [josedab/hrkit](https://github.com/josedab/hrkit) | TypeScript heart-rate SDK | HR 0x180D | TypeScript | 3 | MIT | 2026-07-24 | 8 | 2026-07-25 | active | not fork, not archived |
| [friedrichwilken/cycling-ble](https://github.com/friedrichwilken/cycling-ble) | Rust parsers | Power, HR, CSC, FTMS bike | Rust | 2 | Apache-2.0 | 2026-10-01 | 12 | 2026-10-01 | active | not fork, not archived |
| [cemergin/open-trainer-ftms](https://github.com/cemergin/open-trainer-ftms) | Transport-independent TypeScript FTMS library and lab | FTMS | TypeScript | 1 | MIT | 2027-01-02 | 60 | 2027-01-02 | active | not fork, not archived |
| [fstanis/polar-h10-web](https://github.com/fstanis/polar-h10-web) | Browser library for HR, ECG and accelerometer | Polar H10 | TypeScript | 1 | custom/unrecognised | 2026-07-18 | 3 | 2026-07-18 | active | not fork, not archived |
| [ChandraChaan/ble_gatt_parser](https://github.com/ChandraChaan/ble_gatt_parser) | Dart parser for standard characteristics | HR, power, CSC, RSC and others | Dart | 0 | MIT | 2026-12-31 | 6 | 2026-12-31 | active | not fork, not archived |
| [deancochran/ftms](https://github.com/deancochran/ftms) | Protocol libraries with a TypeScript package | FTMS | Python | 0 | MIT | 2026-10-22 | 164 | 2026-10-28 | active | not fork, not archived |
| [getbeacio/beacio-sdk](https://github.com/getbeacio/beacio-sdk) | Web Bluetooth through a Safari extension on iPhone, iPad and Mac | Any GATT | TypeScript | 0 | MIT | 2026-12-31 | 59 | 2026-12-31 | active | not fork, not archived |
| [dudanov/python-pyftms](https://github.com/dudanov/python-pyftms) | Async Python client | FTMS | Python | 39 | Apache-2.0 | 2026-03-13 | 0 | 2026-06-18 | slow | not fork, not archived |
| [Malte2036/flutter_ftms](https://github.com/Malte2036/flutter_ftms) | Flutter package | FTMS | Dart | 25 | BSD-3-Clause | 2026-01-12 | 0 | 2026-01-12 | slow | not fork, not archived |
| [zacharyedwardbull/pycycling](https://github.com/zacharyedwardbull/pycycling) | Python package for trainers, meters, radars and HR | FTMS, power, HR | Python | 177 | MIT | 2025-01-25 | 0 | 2025-01-25 | dormant | not fork, not archived |
| [gamma/FTMS-Bluetooth](https://github.com/gamma/FTMS-Bluetooth) | Swift package | FTMS | Swift | 26 | none detected | 2019-09-30 | 0 | 2019-09-30 | dormant | not fork, not archived |
| [michallaskowski/FTMSTrainer](https://github.com/michallaskowski/FTMSTrainer) | Swift client | FTMS | Swift | 26 | MIT | 2022-09-06 | 0 | 2022-09-06 | dormant | not fork, not archived |

- The Web Bluetooth Community Group's [web-bluetooth](https://github.com/WebBluetoothCG/web-bluetooth) repo holds the specification, and [awesome-web-bluetooth](https://github.com/urish/awesome-web-bluetooth) is a maintained list with several cycling apps.
- [awesome-indoor-cycling](https://github.com/abordage/awesome-indoor-cycling) is an active, automatically ranked list of FTMS and FitShow tools.

### Inferences
- iPhone support needs help from outside Safari: READMEs point to the Bluefy browser, and beacio offers a Safari extension.

### Gaps
- npm download counts were not checked.

## Which ANT+ libraries exist?

### Takeaway
Python, Node, .NET, Go, Rust and Flutter all have a library. In the browser, ANT+ needs a USB stick and WebUSB.

### Cited Findings

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [Tigge/openant](https://github.com/Tigge/openant) | ANT, ANT-FS and ANT+ profiles for Python | USB stick | Python | 227 | MIT | 2026-12-15 | 5 | 2026-12-15 | active | not fork, not archived |
| [half2me/antgo](https://github.com/half2me/antgo) | Go library | ANT+ | Go | 15 | MIT | 2026-09-15 | 2 | 2026-09-15 | active | not fork, not archived |
| [StephenHidem/AntPlus](https://github.com/StephenHidem/AntPlus) | .NET class library | ANT+ | C# | 11 | MIT | 2026-12-23 | 111 | 2026-12-23 | active | not fork, not archived |
| [winedarksea/RadiANT](https://github.com/winedarksea/RadiANT) | ANT+-compatible radio library and USB-stick firmware | ANT+ | C | 11 | Apache-2.0 | 2027-01-01 | 3687 | 2027-01-01 | active | not fork, not archived |
| [Benjamin-Stefan/ant-plus-next](https://github.com/Benjamin-Stefan/ant-plus-next) | Modern TypeScript library for Node (USB) and the web; has a stride-based speed sensor | ANT+ incl. footpod | TypeScript | 9 | MIT | 2026-11-14 | 6 | 2026-12-06 | active | not fork, not archived |
| [heyteacher/flutter_antplus](https://github.com/heyteacher/flutter_antplus) | Flutter plugin | ANT+ | Dart | 0 | BSD-3-Clause | 2026-12-31 | 170 | 2026-12-31 | active | not fork, not archived |
| [Loghorn/ant-plus](https://github.com/Loghorn/ant-plus) | Established Node module; has a stride-based speed sensor | ANT+ incl. footpod | TypeScript | 147 | MIT | 2026-02-26 | 0 | 2026-02-26 | slow | not fork, not archived |
| [cujomalainey/antplus-arduino](https://github.com/cujomalainey/antplus-arduino) | Arduino library in maintenance mode; README cites the wind-down of the ANT ecosystem | ANT+ | C++ | 167 | GPL-2.0 | 2025-08-11 | 0 | 2025-08-11 | dormant | not fork, not archived |
| [dvmarinoff/WebANT](https://github.com/dvmarinoff/WebANT) | ANT+ in Chrome through a USB stick | WebUSB | JavaScript | 34 | AGPL-3.0 | 2022-02-04 | 0 | 2022-02-04 | dormant | not fork, not archived |
| [cujomalainey/ant-rs](https://github.com/cujomalainey/ant-rs) | Rust crate | ANT, ANT+ | Rust | 22 | Apache-2.0 | 2025-11-01 | 0 | 2025-11-01 | dormant | not fork, not archived |
| [purpl3F0x/go-ant](https://github.com/purpl3F0x/go-ant) | Go protocol stack and USB driver | ANT, ANT+, ANT-FS | Go | 8 | GPL-3.0 | 2025-12-31 | 0 | 2025-12-31 | dormant | not fork, not archived |

- Both Node libraries include a stride-based speed and distance (footpod) sensor — [ant-plus](https://github.com/Loghorn/ant-plus), [ant-plus-next](https://github.com/Benjamin-Stefan/ant-plus-next)
- antplus-arduino is in maintenance mode, and its README says Garmin has signalled the end of the ANT/ANT+ ecosystem — [README](https://github.com/cujomalainey/antplus-arduino)

### Gaps
- Garmin's own statement about the future of ANT+ was not checked.

## Which cheap-band and heart-rate projects expose live data?

### Takeaway
Gadgetbridge is the reference for FitPro and most other band protocols, but its live home is Codeberg, not GitHub. Heart rate is easy because many watches and bands can broadcast it in a standard form; steps are not.

### Cited Findings

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [OpenStrap/edge](https://github.com/OpenStrap/edge) | Subscription-free app for WHOOP and other devices | WHOOP, HR straps, Oura | Dart | 1306 | AGPL-3.0 | 2027-01-01 | 6692 | 2027-01-01 | active | not fork, not archived |
| [saksham2001/PulseLoopiOS](https://github.com/saksham2001/PulseLoopiOS) | iPhone health app for cheap rings and bands | Affordable BLE wearables | Swift | 355 | CC-BY-4.0 | 2026-12-27 | 366 | 2026-12-28 | active | not fork, not archived |
| [xiaoyou5602/band-health-sync](https://github.com/xiaoyou5602/band-health-sync) | Gadgetbridge fork that uploads steps, HR and sleep to your own server; contains the FitPro code | Huawei and others | Java | 43 | AGPL-3.0 | 2026-11-27 | 35 | 2026-11-27 | active | not fork, not archived |
| [OpenStrap/protocol](https://github.com/OpenStrap/protocol) | Pure Dart decoder for the above | WHOOP 4/5, HR, Oura | Dart | 31 | AGPL-3.0 | 2027-01-02 | 405 | 2027-01-02 | active | not fork, not archived |
| [miitang16-dot/huawei-band-bridge](https://github.com/miitang16-dot/huawei-band-bridge) | Android app and MCP server for Huawei bands, with live heartbeat | Huawei Band 7/10 | Java | 16 | AGPL-3.0 | 2026-12-28 | 84 | 2027-01-01 | active | not fork, not archived |
| [brendangooden/j2208-band-tools](https://github.com/brendangooden/j2208-band-tools) | Protocol notes and a raw client for stored and live data | J2208 bands (Hume Band V2, 2301B, X3B) | Python | 8 | MIT | 2026-12-09 | 3 | 2026-12-09 | active | not fork, not archived |
| [krishnakrsingh/h59-band-application](https://github.com/krishnakrsingh/h59-band-application) | Flutter app with reverse-engineered protocol | H59 band | Dart | 1 | MIT | 2026-12-19 | 57 | 2026-12-19 | active | not fork, not archived |
| [beytullahgol/m4-m6-band-tlsr8232-guide](https://github.com/beytullahgol/m4-m6-band-tlsr8232-guide) | Hardware and custom-firmware kit for the M4/M6 band | FitPro LT716 | Python | 0 | GPL-3.0 | 2027-01-01 | 5 | 2027-01-01 | active | not fork, not archived |
| [argrento/huami-token](https://github.com/argrento/huami-token) | Gets the auth key that Mi Band/Amazfit projects need | Huami cloud | Python | 465 | MIT | 2026-02-24 | 0 | 2026-11-01 | slow | not fork, not archived |
| [arklnd/DaFitDesktop](https://github.com/arklnd/DaFitDesktop) | Windows dashboard with raw packet log | Da Fit/MoYoung | C++ | 4 | none detected | 2026-04-15 | 0 | 2026-04-15 | slow | not fork, not archived |
| [Freeyourgadget/Gadgetbridge](https://github.com/Freeyourgadget/Gadgetbridge) | GitHub copy is archived and points to Codeberg, where work continues | FitPro, Xiaomi, Huawei, Colmi and many others | Java | 4637 | AGPL-3.0 | 2024-12-22 | 0 | 2024-12-23 | dormant | archived |
| [tahnok/colmi_r02_client](https://github.com/tahnok/colmi_r02_client) | Python client and protocol documentation | Colmi R02 | Python | 680 | MIT | 2025-12-25 | 0 | 2026-07-10 | dormant | not fork, not archived |
| [satcar77/miband4](https://github.com/satcar77/miband4) | Python library the browser Mi Band 4 projects build on | Mi Band 4 | Python | 506 | MIT | 2022-10-07 | 0 | 2023-04-17 | dormant | not fork, not archived |
| [Tnze/miband-heart-rate](https://github.com/Tnze/miband-heart-rate) | Reads Xiaomi band heart-rate broadcasts | Smart Band 10; older tag for 4-7 | Rust | 144 | MIT | 2025-08-14 | 0 | 2025-08-14 | dormant | not fork, not archived |
| [Skiti/BreakMi](https://github.com/Skiti/BreakMi) | Security research toolkit for Xiaomi and Fitbit protocols | Mi Band 2-6, Fitbit | JavaScript | 28 | MIT | 2023-04-13 | 0 | 2023-04-13 | dormant | not fork, not archived |
| [andyboeh/esphome-fitpro](https://github.com/andyboeh/esphome-fitpro) | ESPHome component for FitPro bands, based on Gadgetbridge | FitPro | C++ | 0 | none detected | 2022-10-18 | 0 | 2023-12-11 | dormant | not fork, not archived |

- Gadgetbridge on Codeberg had a commit on 2027-01-01 and 2,136 stars; the GitHub copy is archived — [Codeberg](https://codeberg.org/Freeyourgadget/Gadgetbridge), [GitHub](https://github.com/Freeyourgadget/Gadgetbridge)
- Gadgetbridge documents the FitPro packet layout: header, length, command group, version, command, payload length, payload. The page gives no characteristic UUIDs and does not mention live steps — [FitPro protocol](https://gadgetbridge.org/internals/specifics/fitpro-protocol/)
- FitPro command codes, including several step requests, are in Gadgetbridge's constants file, readable in this old GitHub mirror — [FitProConstants.java](https://github.com/KTibow/gadgetbridge-mirror/blob/HEAD/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/devices/fitpro/FitProConstants.java)
- j2208 bands use no encryption and no authentication, so any BLE client can read them — [README](https://github.com/brendangooden/j2208-band-tools)

**Heart rate: displays and watch broadcasters**

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [XiaochangXu/HeartRateMonitor](https://github.com/XiaochangXu/HeartRateMonitor) | Android and Windows HR display with network relay | BLE HR | Kotlin | 243 | MIT | 2026-12-13 | 114 | 2026-12-13 | active | not fork, not archived |
| [sellmair/pacemaker](https://github.com/sellmair/pacemaker) | Group-run heart-rate monitor | BLE HR | Kotlin | 130 | none detected | 2026-10-25 | 21 | 2026-10-25 | active | not fork, not archived |
| [ccc007ccc/HeartRateMonitorMobile](https://github.com/ccc007ccc/HeartRateMonitorMobile) | Android HR overlay | BLE HR | Kotlin | 45 | none detected | 2026-10-19 | 23 | 2026-10-19 | active | not fork, not archived |
| [arii/hrm](https://github.com/arii/hrm) | BLE HR to a multi-client web dashboard over WebSockets | BLE HR | TypeScript | 35 | none detected | 2026-12-29 | 143 | 2026-12-29 | active | not fork, not archived |
| [AyushSagar16/fitbit-air](https://github.com/AyushSagar16/fitbit-air) | Live HR over BLE with REST and WebSocket; steps only from the cloud API | Fitbit Air | JavaScript | 10 | custom/unrecognised | 2026-08-10 | 2 | 2026-08-10 | active | not fork, not archived |
| [HuskerMinion/hr-bridge](https://github.com/HuskerMinion/hr-bridge) | Lets a Pixel Watch feed gym equipment | ESP32-C6, Pixel Watch | C++ | 6 | MIT | 2026-09-16 | 4 | 2026-09-16 | active | not fork, not archived |
| [Dimlos-jp/HrBroadcast](https://github.com/Dimlos-jp/HrBroadcast) | Watch becomes a standard HR strap | Galaxy Watch, Wear OS | Kotlin | 2 | MIT | 2026-11-21 | 6 | 2026-11-21 | active | not fork, not archived |
| [daniel-weih/wrist-pulse-cast](https://github.com/daniel-weih/wrist-pulse-cast) | Apple Watch HR sent to bike computers | Apple Watch | Swift | 1 | none detected | 2026-09-19 | 2 | 2026-09-19 | active | not fork, not archived |
| [tankbottoms/HeartRateBroadcaster](https://github.com/tankbottoms/HeartRateBroadcaster) | Apple Watch HR sent as a standard strap | Apple Watch, AirPods Pro 3 | Swift | 1 | custom/unrecognised | 2026-10-03 | 3 | 2026-10-09 | active | not fork, not archived |
| [Herobr1ne/wearos-heart-rate-obs](https://github.com/Herobr1ne/wearos-heart-rate-obs) | Watch HR to OBS | Wear OS | Python | 0 | MIT | 2026-12-07 | 3 | 2026-12-07 | active | not fork, not archived |
| [ZihuaGaoCHN/BeatCast](https://github.com/ZihuaGaoCHN/BeatCast) | Watch becomes a standard HR strap | Wear OS | Dart | 0 | MIT | 2026-11-07 | 5 | 2026-11-07 | active | not fork, not archived |
| [chrisdfennell/HRPeripheral](https://github.com/chrisdfennell/HRPeripheral) | Watch becomes a standard HR strap | Wear OS | C# | 0 | MIT | 2026-12-27 | 1 | 2026-12-27 | active | not fork, not archived |
| [PrintNow/ble-heart-broadcast-monitor](https://github.com/PrintNow/ble-heart-broadcast-monitor) | Browser HR display | Web Bluetooth | TypeScript | 8 | none detected | 2026-02-24 | 0 | 2026-02-24 | slow | not fork, not archived |
| [200Tigersbloxed/FitbitHRtoWS](https://github.com/200Tigersbloxed/FitbitHRtoWS) | Fitbit HR to a WebSocket | Fitbit | JavaScript | 12 | none detected | 2022-04-08 | 0 | 2022-04-08 | dormant | not fork, not archived |

### Inferences
- Code copied from Gadgetbridge or its forks brings AGPL-3.0 duties; protocol facts can be re-implemented.

### Gaps
- Codeberg and GitLab were not searched, apart from Gadgetbridge itself.

## Which sensor simulators exist?

### Takeaway
For running, [zwack](https://github.com/paixaop/zwack) is still the one to know, though dormant since 2021. Newer active simulators are mostly for bikes.

### Cited Findings

| Repo | What it does | Devices / protocols | Language | Stars | Licence | Last default-branch commit | Commits since 2026-07-01 | Last push | Tier | Flags |
|---|---|---|---|--:|---|---|--:|---|---|---|
| [ChandraChaan/ble_device_simulator](https://github.com/ChandraChaan/ble_device_simulator) | Simulated devices for Dart/Flutter tests, including a foot pod | RSC, HR, power and others | Dart | 2 | MIT | 2026-12-31 | 4 | 2026-12-31 | active | not fork, not archived |
| [michidk/fitsim](https://github.com/michidk/fitsim) | ESP32 test bench with web sliders | FTMS bike, HR, power | Rust | 1 | Apache-2.0 | 2026-12-28 | 37 | 2027-01-02 | active | not fork, not archived |
| [zieludev/phantomwatts](https://github.com/zieludev/phantomwatts) | Software-only trainer that needs no radio, for CI | FTMS bike, power, HR | Python | 1 | MIT | 2026-11-25 | 12 | 2026-11-25 | active | not fork, not archived |
| [Altorru/cadensio](https://github.com/Altorru/cadensio) | Android phone as a simulated trainer | FTMS, power, cadence | Java | 0 | MIT | 2026-11-16 | 6 | 2026-11-16 | active | not fork, not archived |
| [cbibbs/zwack-esp32](https://github.com/cbibbs/zwack-esp32) | ESP32 trainer simulator | FTMS, cycling power | C++ | 0 | MIT | 2026-12-21 | 50 | 2026-12-21 | active | not fork, not archived |
| [dncore/efferent-ble-simulator](https://github.com/dncore/efferent-ble-simulator) | Linux computer as a BLE fitness peripheral | FTMS, power, cadence, HR | TypeScript | 0 | MIT | 2026-08-25 | 2 | 2026-08-25 | active | not fork, not archived |
| [john-occasionally-blogs/VirtualEchoBike](https://github.com/john-occasionally-blogs/VirtualEchoBike) | Echo Bike emulator for Swift | FTMS | Swift | 0 | Apache-2.0 | 2026-12-23 | 2 | 2026-12-23 | active | not fork, not archived |
| [ondrejhanak/blehr-sim](https://github.com/ondrejhanak/blehr-sim) | ESP32 HR simulator | HR | C++ | 0 | MIT | 2026-11-13 | 4 | 2026-11-13 | active | not fork, not archived |
| [swiftraccoon/swiftcheetah](https://github.com/swiftraccoon/swiftcheetah) | macOS trainer simulator | FTMS, cycling power, RSC, DIRCON | Swift | 0 | none detected | 2026-03-23 | 0 | 2026-03-23 | slow | not fork, not archived |
| [paixaop/zwack](https://github.com/paixaop/zwack) | Simulates a runner or a bike; the standard tool, usable as a library | RSC, cycling power, partial FTMS; macOS/Raspberry Pi | JavaScript | 131 | MIT | 2021-07-17 | 0 | 2026-07-12 | dormant | not fork, not archived |
| [camilom40/zwift-fake-powermeter](https://github.com/camilom40/zwift-fake-powermeter) | ESP32 power meter emulator | Cycling power | C++ | 4 | none detected | 2025-07-16 | 0 | 2025-07-16 | dormant | not fork, not archived |
| [tecafrik-git/vahana-connect-ftms-simulator](https://github.com/tecafrik-git/vahana-connect-ftms-simulator) | Zwack derivative with rower data | RSC, FTMS | JavaScript | 0 | MIT | 2025-02-24 | 0 | 2025-02-26 | dormant | not fork, not archived |

- Zwack's README documents a simulated runner sending speed and cadence over RSC — [README](https://github.com/paixaop/zwack)

### Gaps
- No active, open-source simulator of a cheap band's step protocol was found.

## Near-misses, warnings and search terms

### Takeaway
A cluster of "2026" repos looks like search spam and should not be recommended or downloaded.

### Cited Findings

**Avoid: suspected spam**

The repos below share the same signs: all eight were created on one of two days (2026-08-25 or 2026-09-21), have about 55 stars each, are HTML only, have keyword-stuffed "2026" descriptions, and names close to real projects. In the one I inspected, the file tree holds only a README, a web page, images and oddly named workflow files, with no bridge code.

- yasmimteaching/fortius-bridge-lite (57 stars) — [inspected](https://github.com/yasmimteaching/fortius-bridge-lite)
- guimrsanto-crypto/DirCon-Gateway-ESP32 (56 stars)
- appfunoonmedia-create/simcline-terrain-forge (55 stars)
- mrazafi/Tacx-Legacy-Shift-Emulator (55 stars)
- omnieditor1000-prog/bfree-adaptive-workouts (55 stars)
- a20190137/Legacy-Kickr-Virtual-Gearbox (55 stars)
- mbmohit01/antfs-wire-go (54 stars)
- Jasminmiftaroski/stryde-insight (54 stars)

**Excluded, with the reason**

- [Keiser, WalkingPad and Home Assistant integrations](https://github.com/madmatah/hass-walkingpad) such as hass-walkingpad and [hassio-ftms](https://github.com/dudanov/hassio-ftms): they feed home dashboards, not running or riding apps.
- [sauce4zwift](https://github.com/SauceLLC/sauce4zwift) and [netbrain/zwift](https://github.com/netbrain/zwift): Zwift add-ons, not sensor connections.
- [stride-android](https://github.com/Rick-Pro/stride-android) and similar phone remotes: they control a pad and do not pass data on.
- [haloop](https://github.com/QuinntyneBrown/haloop) and [gattsby](https://github.com/QuinntyneBrown/gattsby): the user's own related projects, so not outside evidence.
- [fusetech](https://github.com/decomontenegro/fusetech): has an RSC demo, but its foot pod parser is marked as simplified and reads cadence from byte 0, which is the flags byte in RSC — [device-integration.js](https://github.com/decomontenegro/fusetech/blob/HEAD/demos-html/js/device-integration.js)
- [superband-web-client-rnd](https://github.com/T-REX-XP/superband-web-client-rnd): mentions FitPro, but pushes pictures to electronic badges.
- "ant plus" and "FTM/FTMS" searches mostly return Ant Design, ant-colony and Wi-Fi timing repos; these were dropped.

**Search terms: repositories** (each sorted by stars and by updated)

`FTMS`; `FTMS bluetooth`; `FTMS treadmill`; `web bluetooth fitness`; `web bluetooth treadmill`; `web bluetooth heart rate`; `web bluetooth cycling`; `web bluetooth running`; `running speed cadence`; `RSC bluetooth running speed`; `footpod`; `stryd`; `garmin connect iq broadcast`; `connect iq BLE peripheral`; `connect iq zwift`; `garmin watch zwift run`; `ant+ web`; `ant-plus`; `ant+ python`; `antplus`; `zwift bridge`; `zwift ble`; `treadmill bluetooth bridge`; `treadmill zwift`; `echelon bluetooth`; `peloton bluetooth`; `peloton bike zwift`; `mi band web bluetooth`; `mi band javascript`; `miband heart rate`; `fitpro band`; `fitpro bluetooth`; `smart band steps BLE`; `colmi ring`; `colmi web bluetooth`; `gadgetbridge`; `smartwatch web bluetooth`; `heart rate broadcast BLE`; `heart rate OBS bluetooth`; `cycling power bluetooth`; `cycling power simulator BLE`; `ble heart rate simulator`; `fitness machine service`; `smart trainer bluetooth`; `zwift click protocol`; `wear os heart rate ble`; `apple watch heart rate websocket`; `phone sensor cadence zwift`; `qdomyos`; `ifit bluetooth`; `walkingpad`; `kettler bike bluetooth`; `keiser m3`; `schwinn ic4`; `wahoo kickr bluetooth`; `direct connect wahoo dircon`; `topic:ftms`; `topic:web-bluetooth fitness`; `topic:ant-plus`; `topic:zwift`; `topic:heart-rate bluetooth`; `topic:miband`; `topic:treadmill`; `topic:connectiq bluetooth`; `polar sdk ble`; `polar h10 web bluetooth`; `zwack`; `gymnasticon`; `bike bluetooth ANT+ bridge ESP32`; `fitness machine ESP32 zwift`; `treadmill ESP32 BLE running speed`; `treadmill speed sensor zwift arduino`; `nordictrack zwift`; `proform treadmill bluetooth`; `domyos bluetooth`; `horizon treadmill bluetooth`; `peloton tread speed`; `peloton grupetto`; `concept2 pm5 web bluetooth`; `rowing machine bluetooth FTMS`; `OpenRowingMonitor`; `ant+ typescript`; `ant+ rust`; `ant+ golang`; `ant+ webusb`; `ant+ android`; `ant+ ble bridge`; `CSC BLE bridge android garmin`; `garmin cadence ble peripheral`; `garmin health sdk realtime steps`; `garmin live data websocket`; `connect iq running web server live`; `pebble zwift cadence`; `bangle.js running bluetooth`; `infinitime web bluetooth`; `wear os running speed cadence`; `android footpod bluetooth cadence`; `iphone running cadence bluetooth peripheral`; `phone accelerometer running game browser`; `treadmill running web app three.js bluetooth`; `virtual running web bluetooth`; `step counter web bluetooth`; `step sensor BLE ESP32 running game`; `huawei band ble protocol`; `amazfit web bluetooth`; `xiaomi smart band 8 heart rate`; `xiaomi band heart rate BLE`; `fitbit live heart rate websocket`; `whoop ble`; `mi band steps realtime`; `dafit smartwatch protocol`; `moyoung watch protocol`; `jyou band BLE`; `yawell ring`; `h59 smart band`; `smart ring web bluetooth`; `hr broadcast VRChat OSC bluetooth`; `pulsoid`; `heart rate monitor chrome extension bluetooth`; `bleak FTMS`; `pyftms`; `pycycling`; `react native FTMS`; `flutter FTMS`; `swift FTMS`; `kotlin FTMS`; `rust FTMS`; `noble FTMS`; `web bluetooth ant+ sensors npm`; `tacx bluetooth`; `tacx ant+`; `elite sterzo steering zwift`; `zwift play controller`; `swiftcontrol`; `kickr emulator`; `ftms simulator`; `treadmill simulator bluetooth`; `bluetooth heart rate emulator`; `bowflex bluetooth`; `mobi treadmill web bluetooth`; `urevo treadmill`; `pitpat treadmill`; `kingsmith treadmill BLE`; `runn npe treadmill`; `coros pace ble`; `polar running cadence ble`; `bluetooth foot pod ESP32 accelerometer`; `stride sensor cadence BLE nrf52`; `topic:running-speed-and-cadence`; `topic:cycling-power`; `topic:indoor-cycling bluetooth`; `topic:fitness-tracker ble`; `topic:smart-ring`; `topic:smartband`; `topic:qdomyos-zwift`; `topic:peloton bluetooth`; `awesome web bluetooth`; `awesome zwift`; `devicemotion step detection running game`; `treadmill webcam cadence pose running game`; `microphone footsteps cadence treadmill`; `phone pedometer websocket game`; `topic:rsc bluetooth`; `zwift running footpod`

**Search terms: code**

`running_speed_and_cadence language:TypeScript`; `running_speed_and_cadence language:JavaScript`; `running_speed_and_cadence language:HTML`; `rsc_measurement navigator.bluetooth`; `requestDevice 0x1814`; `00002a53-0000-1000-8000-00805f9b34fb`; `00002acd-0000-1000-8000-00805f9b34fb language:JavaScript`; `00002acd-0000-1000-8000-00805f9b34fb language:TypeScript`; `treadmill_data getCharacteristic`; `BluetoothLowEnergy language:"Monkey C"`; `BluetoothLowEnergy registerProfile treadmill language:"Monkey C"`; `fee7 steps navigator.bluetooth`; `navigator.bluetooth steps band`; `navigator.bluetooth 6e40fff0`; `navigator.bluetooth miband`; `navigator.bluetooth pedometer`; `"6e400001-b5a3-f393-e0a9-e50e24dcca9d" steps navigator.bluetooth fitpro`; `FitPro 6e400001 steps band`; `0000fee7 steps smartband javascript`; `navigator.bluetooth cadence running stride accelerometer`; `DeviceMotionEvent cadence running zwift`; `makeWebRequest currentSpeed currentCadence language:"Monkey C"`; `running speed cadence peripheral advertise 0x1814 language:C++`; `RSC 2A53 notify treadmill language:C++`; `CoreBluetooth CBPeripheralManager 1814 2A53 language:Swift`; `BluetoothGattServer 00002a53 language:Kotlin`; `navigator.bluetooth infinitime steps`; `navigator.bluetooth bangle steps`; `navigator.bluetooth colmi`; `navigator.bluetooth 00000007-0000-3512-2118-0009af100700`; `makeWebRequest currentCadence language:"Monkey C"`; `makeWebRequest currentSpeed heartRate live language:"Monkey C"`; `GenericChannel CHANNEL_TYPE_TX cadence language:"Monkey C"`; `GenericChannel footpod language:"Monkey C"`; `Communications transmit cadence steps language:"Monkey C"`; `navigator.bluetooth running_speed_and_cadence instantaneousCadence`; `navigator.bluetooth strideLength cadence 0x2A53`; `getCharacteristic rsc_measurement`; `navigator.bluetooth 0x2a53 speed cadence running`; `navigator.bluetooth stryd`; `navigator.bluetooth footpod`; `RscMeasurement web bluetooth treadmill virtual run`; `navigator.bluetooth colmi steps realtime`; `navigator.bluetooth smartwatch steps heart rate FEEA`; `navigator.bluetooth moyoung`; `navigator.bluetooth fee7 fee1 steps`; `navigator.bluetooth jyou`; `navigator.bluetooth 0000ffd0 OR 000055ff steps`; `navigator.bluetooth huawei band steps`; `navigator.bluetooth 00001530 huami realtime steps`; `navigator.bluetooth whoop`; `navigator.usb ANT+ footpod`; `navigator.usb ant-plus heart rate`; `StrideSpeedDistanceSensor`; `requestLEScan heart rate running`; `PassiveMonitoringClient steps per minute websocket language:Kotlin`; `ExerciseClient SPEED websocket language:Kotlin wear`; `STEPS_PER_MINUTE BluetoothGattServer wear language:Kotlin`; `HKWorkoutSession runningSpeed websocket language:Swift`; `HKLiveWorkoutBuilder CBPeripheralManager language:Swift`

### Gaps
- Code search returns at most 50 files per query here, and some terms had hundreds of matches, so small repos may be missed.
- GitHub search requires every word to match, so several long queries returned nothing.
