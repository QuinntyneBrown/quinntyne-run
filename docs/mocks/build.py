#!/usr/bin/env python3
"""Wrap each fragment in a mock page, write manifest.json, and run the checker.

    python docs/mocks/build.py
"""
import html, json, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).parent
FRAGMENTS = ROOT / "fragments"
CHECKER = ROOT.parents[1] / ".claude" / "skills" / "writing-html-mocks" / "scripts" / "check_mocks.py"

NO_FETCH = "The app is a static page with its data in the browser: there is no request to wait for."
NO_FAILURE = "The app is a static page with its data in the browser: there is no request that can fail."
BUSY = "Every choice takes effect at once."


def reqs(*numbers):
    return [f"L2-{n:03d}" for n in numbers]


# id: (kind, title, route or page it opens from, L2 requirements, {state: description}, not applicable)
SCREENS = {
    "connect-band": ("page", "Connect your band", "/", reqs(1, 2, 3, 4, 5, 6, 7, 56), {
        "default": "Step 1, before a band is chosen.",
        "connecting": "Waiting for the band to answer, with a way to cancel.",
        "connected": "The band is connected and its numbers show it working.",
        "simulated": "The simulated band is connected.",
        "signal-lost": "The band dropped out and the app is trying again.",
        "not-chosen": "The browser's device list closed with nothing chosen.",
        "no-answer": "The chosen band did not answer.",
        "bluetooth-off": "Bluetooth is off or not allowed.",
        "no-bluetooth": "This browser cannot connect to a band.",
        "iphone": "An iPhone or iPad, which cannot connect from the browser.",
        "not-secure": "The page is not served over HTTPS or localhost.",
        "unnamed": "Connected to a band with no name.",
        "watch": "A Garmin watch in place of the band, before it is chosen.",
        "watch-connected": "The watch is connected and its numbers show it working.",
        "watch-no-speed": "The chosen device sends heart rate only.",
    }, {"empty": "No collection; the default state is the screen before a band exists.",
        "loading": "Covered by the connecting state.", "error": "Covered by the states that say why a band cannot connect."}),
    "choose-course": ("page", "Choose your course", "/courses", reqs(12, 13, 26, 52), {
        "default": "Today's goal, the laps, the leaderboard and the course.",
        "not-raced": "No races yet on this course.",
        "three-laps": "Three laps chosen.",
        "simulated": "Simulated band, ten laps.",
        "goal-met": "Today's goal is already met.",
        "no-goal": "No daily goal set.",
    }, {"empty": "Covered by the not-raced state.", "loading": NO_FETCH, "error": NO_FAILURE}),
    "race": ("page", "Race", "/race", reqs(15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 29, 39, 58), {
        "default": "Mid-race, chase camera.",
        "line": "On the start line.",
        "looking": "On the start line, waiting for the band.",
        "warming-up": "The countdown waits for speed and heart rate.",
        "no-heart": "Speed is coming in and heart rate is not.",
        "countdown": "The countdown.",
        "side": "Side camera.",
        "sky": "Sky camera.",
        "three-laps": "Lap two of three with the simulated band.",
        "band-lost": "The band's signal dropped mid-race.",
        "finish": "Over the line.",
        "goal-met": "The daily goal was met during the race.",
    }, {"empty": "A race always has a field.", "loading": NO_FETCH, "error": "A lost band is the band-lost state."}),
    "sound": ("dialog", "Sound", "race", reqs(28, 29, 30), {
        "default": "Choose what plays and which song.",
        "problem": "YouTube cannot play.",
    }, {"busy": BUSY, "invalid": "Only radio buttons, and one is always chosen."}),
    "race-over": ("page", "Race over", "/result", reqs(24, 25, 26, 27, 55), {
        "default": "A new best, with a badge and records.",
        "off-best": "Slower than the best.",
        "first-time": "The first race on this course.",
        "won": "First place.",
        "three-laps": "Three laps, with lap times.",
        "simulated": "A race on the simulated band.",
    }, {"empty": "Only reached after a finished race.", "loading": NO_FETCH, "error": NO_FAILURE}),
    "settings": ("page", "Settings", "/settings", reqs(9, 14, 31, 32, 33, 40, 52, 54), {
        "default": "Difficulty, daily goal, goal weight, weight and height.",
        "imperial": "Pounds, feet and inches.",
        "empty": "Nothing entered yet.",
        "starting-weight": "Only the starting weight.",
        "out-of-range": "A weight outside the allowed range.",
        "saved": "Saved, at level 10.",
        "goal-saved": "Daily goal saved.",
        "goal-out-of-range": "Daily goal outside the allowed range.",
        "too-fast": "A goal weight that asks for more than 1 kg a week.",
        "goal-reached": "Goal weight reached.",
        "goal-not-below": "Goal weight not below the current weight.",
        "goal-no-date": "Goal weight without a date.",
        "goal-no-weight": "Goal weight before any weight is saved.",
        "goal-date-passed": "The goal's date has passed.",
        "goal-too-low": "Goal weight below the healthy range.",
        "gained": "Weight gained.",
        "no-change": "No change in weight.",
        "not-kept": "The browser could not keep the change.",
    }, {"loading": NO_FETCH, "error": "Covered by the not-kept state."}),
    "trophy-case": ("page", "Trophy case", "/trophies", reqs(53, 55), {
        "default": "Trophies, badges close to being earned, and all the rest.",
        "nothing-yet": "Nothing earned yet.",
        "hundred-days": "A hundred days in.",
    }, {"empty": "Covered by the nothing-yet state.", "loading": NO_FETCH, "error": NO_FAILURE}),
}

# Intent that a still page cannot show.
NOTES = {
    "connect-band__connecting": "Connecting can take up to 45 seconds. The button stays disabled; Cancel stops it.",
    "race__countdown": "3, 2, 1, GO: one number a second. Speed counts from GO.",
    "race__default": "Your row slides up and down the running order as you pass or are passed, and news shows for 2.6 s.",
    "race__finish": "The result opens 4 seconds after the line.",
    "sound__default": "Focus starts on Done. Escape closes the dialog.",
}


def page(screen, state):
    kind, title, _, requirements, states, _ = SCREENS[screen]
    body = (FRAGMENTS / f"{screen}__{state}.html").read_text(encoding="utf-8").strip()
    body = re.sub(r'<img src="https://i\.ytimg\.com/[^>]*>', '<div class="video__stand-in">YouTube video</div>', body)
    body = body.replace("<main ", '<main id="main" ', 1)
    if "<h1" not in body:
        body = re.sub(r"(<main [^>]*>)", rf'\1<h1 class="visually-hidden">{"Race" if screen in ("race", "sound") else title}</h1>', body, count=1)
    if kind == "dialog":
        main, veil = body.split('<div class="sound-veil">')
        veil = '<div class="sound-veil">' + veil.removesuffix("</main>")
        veil = veil.replace('<button class="main" type="button">', '<button class="main" type="button" autofocus>')
        body = f'<div class="behind-dialog" inert aria-hidden="true">{main}</main></div>\n{veil}'
    key = f"{screen}__{state}"
    note = f'\n<aside class="mock-note" style="left: 1rem; bottom: 10rem;">{html.escape(NOTES[key])}</aside>' if key in NOTES else ""
    links = "".join(
        f'<li><a href="{s}.html"{" aria-current=\"page\"" if s == state else ""}>{s}</a></li>' for s in states
    )
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {state} — Quinntyne Run mocks</title>
<meta name="mock:kind" content="{kind}">
<meta name="mock:screen" content="{screen}">
<meta name="mock:state" content="{state}">
<meta name="mock:requirements" content="{' '.join(requirements)}">
<meta name="description" content="{html.escape(states[state])}">
<link rel="stylesheet" href="../../assets/tokens.css">
<link rel="stylesheet" href="../../assets/ui.css">
<link rel="stylesheet" href="../../assets/mock.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
{body}{note}
<nav class="mock-bar" aria-label="Mock navigation">
<a class="mock-bar__home" href="../../index.html" aria-label="All mocks">⌂</a>
<span class="mock-bar__screen">{title}</span>
<ul class="mock-bar__states">{links}</ul>
<button type="button" data-chrome-toggle aria-label="Hide mock chrome">×</button>
</nav>
<script src="../../assets/mock.js"></script>
</body>
</html>
"""


def main():
    manifest = {"project": "Quinntyne Run", "screens": []}
    for folder in ("pages", "dialogs"):
        shutil.rmtree(ROOT / folder, ignore_errors=True)
    for screen, (kind, title, where, requirements, states, not_applicable) in SCREENS.items():
        folder = ROOT / f"{kind}s" / screen
        folder.mkdir(parents=True)
        for state in states:
            (folder / f"{state}.html").write_text(page(screen, state), encoding="utf-8")
        entry = {"id": screen, "kind": kind, "title": title, "route" if kind == "page" else "opens_from": where,
                 "requirements": requirements, "states": list(states),
                 "not_applicable": {s: why for s, why in not_applicable.items() if s not in states}}
        manifest["screens"].append(entry)
    (ROOT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    result = subprocess.run([sys.executable, str(CHECKER), str(ROOT), "--write"])
    # The design has no dark theme, so the gallery offers no toggle.
    index = ROOT / "index.html"
    index.write_text(re.sub(r'\s*<button class="theme".*?</button>', "", index.read_text(encoding="utf-8")), encoding="utf-8")
    sys.exit(result.returncode)


if __name__ == "__main__":
    main()
