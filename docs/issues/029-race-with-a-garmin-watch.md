# 029 — Race with a Garmin watch

**Status:** Completed · **Type:** Slice · **Journey:** J18 · **Effort:** 1 day

## Goal

The racer can connect their Garmin Forerunner 165 in place of the smart band. The app then works the same, with speed and heart rate from the watch as they happen.

## Requirements

- [L2-056](../specs/L2.md#l2-056-connect-a-garmin-watch-in-place-of-the-band) — Connect a Garmin watch in place of the band
- [L2-057](../specs/L2.md#l2-057-speed-from-the-watch) — Speed from the watch
- [L2-001](../specs/L2.md#l2-001-no-race-without-a-band) — No race without a band

## Design

- [Use a Garmin watch](../detailed-designs/band/use-garmin-watch/README.md)

## Definition of done

- [x] 1. L1-001, L1-002 and L2-001 updated; L2-056 and L2-057 added
- [x] 2. Journeys: J18 added
- [x] 3. Magic Patterns design: N/A, no new look. The band screen's own parts are used with other words
- [x] 4. HTML mocks: three states added to [connect-band](../mocks/pages/connect-band/watch.html), and the new button to the others
- [x] 5. Design system: N/A, there is none, and there are no new styles
- [x] 6. Detailed design written
- [x] 7. Acceptance tests: N/A as automated tests, which this repo has none of. Checked by `npm run build` and with a stand-in, see the notes
- [x] 8. Requirements, journeys and this issue updated; pushed to `main`

## Notes

- The owner's words: "User shall be able to optionally connect their Garmin Forerunner 165 watch instead of the smart band and quinntyne-run shall be able to function the same getting the heart rate and speed derived from the watch real time data".
- **How the watch talks:** the [Forerunner 165 manual](https://www8.garmin.com/manuals/webhelp/GUID-607F08F6-33FC-40BF-9727-84E54043D82D/EN-US/Forerunner_165_Series_OM_EN-US.pdf) has the activity Virtual Run, which sends pace, heart rate and cadence to another app. The owner's [virtual-run](https://github.com/QuinntyneBrown/virtual-run), a fork of [akusters/virtual-run](https://github.com/akusters/virtual-run), reads a Garmin watch that way. Three things it had learnt are used here, without its code: full-length Bluetooth ids, a second look for the running service, and watches that count one leg.
- **Checked** with a stand-in for the watch's Bluetooth, in the real app in Chromium: choosing, a first link that fails, a running service that comes late, heart rate only, broken messages, a whole 1 km race at 8 m/s with three losses of signal (125.6 s, against 125 s at a steady speed from GO), a signal that never comes back, a silent link, and six screen sizes.
- The band's connecting and reconnecting moved to `BluetoothBand`, which both use. A stand-in for the band gave the same speeds before and after, through the same losses.
- **Not yet seen:** the watch itself. Only the owner can do that.
