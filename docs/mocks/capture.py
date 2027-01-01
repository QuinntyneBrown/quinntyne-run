#!/usr/bin/env python3
"""Snapshot every state of the Magic Patterns design into fragments/, assets/img/ and assets/ui.css.

    python docs/mocks/capture.py <build link> [screen__state-prefix ...]
    python docs/mocks/build.py

The build link comes from Magic Patterns (preview_design with link: true, on the "Quinntyne Run"
design). Anyone who has it can open the design, so don't save it in the repository.
Needs the Python `playwright` package with Chromium, and a GPU for the 3D scenes.
"""
import base64, hashlib, json, re, sys, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).parent
FRAGMENTS, IMG = ROOT / "fragments", ROOT / "assets" / "img"

CONNECT, COURSE, RACE, OVER, SETTINGS, TROPHIES = (
    "aj7NeocDw84XAo2G7jqohx", "mKtkNCCCUsMQQXD4PCtMfE", "vPX3Mo23LYfpewLekgiW9W",
    "aimb6mJRbNpzp8f2XgMHRZ", "juBSV4YaHshfic4GnDJiuV", "pHJVRi9YgTxCRPboVYqWkX",
)
BAND = dict(speed=6.4, heart=96, stepRate=142, steps=4386)

# screen -> (frame in the design, {state: the args that the "Every state" canvas gives it})
SCREENS = {
    "connect-band": (CONNECT, {
        "default": {}, "connecting": {"state": "connecting"}, "connected": {"state": "connected", **BAND},
        "simulated": {"state": "simulated"}, "signal-lost": {"state": "signalLost"}, "not-chosen": {"state": "notChosen"},
        "no-answer": {"state": "noAnswer"}, "bluetooth-off": {"state": "bluetoothOff"}, "no-bluetooth": {"state": "noBluetooth"},
        "iphone": {"state": "iPhone"}, "not-secure": {"state": "notSecure"}, "unnamed": {"state": "unnamed", **BAND},
    }),
    "choose-course": (COURSE, {
        "default": {}, "not-raced": {"state": "notRaced"}, "three-laps": {"laps": 3},
        "simulated": {"laps": 10, "simulated": True}, "goal-met": {"state": "goalMet"}, "no-goal": {"state": "noGoal"},
    }),
    "race": (RACE, {
        "default": {}, "line": {"state": "line"}, "looking": {"state": "looking"}, "countdown": {"state": "countdown"},
        "side": {"camera": "Side", "metres": 220}, "sky": {"camera": "Sky", "metres": 640},
        "three-laps": {"laps": 3, "metres": 1480, "simulated": True}, "band-lost": {"state": "bandLost", "metres": 730},
        "finish": {"state": "finish"}, "goal-met": {"state": "goalMet", "metres": 560},
    }),
    "sound": (RACE, {"default": {"state": "sound"}, "problem": {"state": "soundProblem"}}),
    "race-over": (OVER, {
        "default": {}, "off-best": {"state": "offBest"}, "first-time": {"state": "firstTime"}, "won": {"state": "won"},
        "three-laps": {"state": "threeLaps"}, "simulated": {"state": "simulated"},
    }),
    "settings": (SETTINGS, {
        "default": {}, "imperial": {"units": "imperial"}, "empty": {"state": "empty", "level": 0},
        "starting-weight": {"state": "startingWeight", "level": 5}, "out-of-range": {"state": "outOfRange"},
        "saved": {"state": "saved", "level": 10}, "goal-saved": {"state": "goalSaved"},
        "goal-out-of-range": {"state": "goalOutOfRange"}, "too-fast": {"state": "tooFast"},
        "goal-reached": {"state": "goalReached"}, "goal-not-below": {"state": "goalNotBelow"},
        "goal-no-date": {"state": "goalNoDate"}, "goal-no-weight": {"state": "goalNoWeight"},
        "goal-date-passed": {"state": "goalDatePassed"}, "goal-too-low": {"state": "goalTooLow"},
        "gained": {"state": "gained"}, "no-change": {"state": "noChange"}, "not-kept": {"state": "notKept"},
    }),
    "trophy-case": (TROPHIES, {"default": {}, "nothing-yet": {"state": "nothingYet"}, "hundred-days": {"state": "hundredDays"}}),
}

# Serialises <main>: form values become attributes, canvases become pictures.
DUMP = """() => {
  document.querySelectorAll('input').forEach(i => { i.setAttribute('value', i.value); i.toggleAttribute('checked', i.checked) });
  const main = document.querySelector('main'), copy = main.cloneNode(true);
  const live = [...main.querySelectorAll('canvas')];
  [...copy.querySelectorAll('canvas')].forEach((canvas, n) => {
    const source = live[n];
    if (getComputedStyle(source).opacity === '0') return canvas.remove();
    const img = document.createElement('img');
    img.src = source.toDataURL(source.closest('.race__view') ? 'image/jpeg' : 'image/png', 0.86);
    img.alt = source.getAttribute('aria-label') || '';
    if (source.style.aspectRatio) img.style.aspectRatio = source.style.aspectRatio;
    canvas.replaceWith(img);
  });
  for (const el of [copy, ...copy.querySelectorAll('*')]) { el.removeAttribute('data-mp'); el.removeAttribute('data-mpi'); }
  return copy.outerHTML;
}"""


def download(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request) as response:
        return response.read().decode("utf-8")


def patch(js):
    """Let window.__start pick the screen and window.__o give it its args."""
    js, screens = re.subn(r"(function [\w$]+\(e\)\{let\{state:[^}]*?\}=\{\.\.\.[\w$]+,\.\.\.e)\}", r"\1,...window.__o}", js)
    js, app = re.subn(r"(\{band:[\w$]+,racedBefore:[\w$]+,raceTime:[\w$]+,start:[\w$]+\}=\{\.\.\.[\w$]+,\.\.\.e)\}", r"\1,start:window.__start}", js)
    js, drawing = re.subn(r"preserveDrawingBuffer:[\w$]+!==null", "preserveDrawingBuffer:!0", js)
    if (screens, app, drawing) != (6, 1, 1):
        sys.exit(f"The bundle has changed shape: {screens} screens, {app} app and {drawing} renderer matches.")
    return js


def pretty(css):
    out, depth, quote, parens, line = [], 0, "", 0, ""
    def flush():
        nonlocal line
        if line.strip():
            out.append("  " * depth + line.strip())
        line = ""
    for i, char in enumerate(css):
        if quote:
            line += char
            if char == quote and css[i - 1] != "\\":
                quote = ""
        elif char in "\"'":
            quote = char
            line += char
        elif char == "{":
            line += " {"
            flush()
            depth += 1
        elif char == "}":
            flush()
            depth -= 1
            out.append("  " * depth + "}")
        else:
            parens += (char == "(") - (char == ")")
            line += char
            if char == ";" and not parens:
                flush()
    flush()
    return "\n".join(out) + "\n"


def stylesheet(css):
    """The design's compiled CSS, with local fonts, and its :root moved to tokens.css."""
    css, fonts = re.subn(r'@import\s*(url\()?"https://fonts\.googleapis\.com[^"]*"\)?;', "", css)
    css, theme = re.subn(r":root\{--night:[^}]*\}", "", css)
    if (fonts, theme) != (1, 1):
        sys.exit("The stylesheet has changed shape: check the font import and :root.")
    faces = (ROOT / "assets" / "fonts" / "faces.css").read_text(encoding="utf-8")
    extra = (ROOT / "ui-extra.css").read_text(encoding="utf-8")
    head = "/* Generated by capture.py from the Magic Patterns design. Edit ui-extra.css, not this file. */\n"
    return head + faces + pretty(css) + extra


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    url, only = sys.argv[1], sys.argv[2:]
    page_html = download(url)
    bundle = {kind: re.search(r'(https://cdn\.magicpatterns\.com/[^"\']+/index\.%s)' % kind, page_html).group(1) for kind in ("js", "css")}
    js = patch(download(bundle["js"]))
    (ROOT / "assets" / "ui.css").write_text(stylesheet(download(bundle["css"])), encoding="utf-8")
    FRAGMENTS.mkdir(exist_ok=True)
    IMG.mkdir(parents=True, exist_ok=True)

    def picture(match):
        kind, data = match.group(1), base64.b64decode(match.group(2))
        name = f"{hashlib.sha1(data).hexdigest()[:10]}.{'jpg' if kind == 'jpeg' else 'png'}"
        (IMG / name).write_bytes(data)
        return f"../../assets/img/{name}"

    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--use-gl=angle", "--ignore-gpu-blocklist"])
        for screen, (frame, states) in SCREENS.items():
            for state, args in states.items():
                key = f"{screen}__{state}"
                if only and not any(key.startswith(prefix) for prefix in only):
                    continue
                context = browser.new_context(viewport={"width": 1280, "height": 900}, locale="en-GB")
                context.route(re.compile(r"/index\.js$"), lambda route: route.fulfill(body=js, content_type="application/javascript"))
                context.route(re.compile(r"ytimg|cloudflareinsights|cdn\.jsdelivr"), lambda route: route.abort())
                context.add_init_script(f"window.__start = {json.dumps(frame)}; window.__o = {json.dumps(args)};")
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)[:200]))
                page.goto(url, wait_until="load", timeout=90000)
                page.wait_for_selector("main", timeout=90000)
                if screen in ("race", "sound"):
                    page.wait_for_timeout(9000)
                else:
                    if screen != "trophy-case":
                        page.wait_for_selector(".backdrop img, .course__map img", timeout=60000)
                    page.wait_for_timeout(1500)
                html = re.sub(r"data:image/(jpeg|png);base64,([A-Za-z0-9+/=]+)", picture, page.evaluate(DUMP))
                (FRAGMENTS / f"{key}.html").write_text(html + "\n", encoding="utf-8")
                print(key, len(html), errors[:2], flush=True)
                context.close()
        browser.close()

    used = set(re.findall(r"assets/img/([\w.]+)", "".join(f.read_text(encoding="utf-8") for f in FRAGMENTS.glob("*.html"))))
    for file in IMG.iterdir():
        if file.name not in used:
            file.unlink()


if __name__ == "__main__":
    main()
