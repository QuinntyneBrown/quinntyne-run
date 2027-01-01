"""The things that the strip is made of, each made once and stood in many places. They face +z unless it says otherwise.

`paint` is lit by the sun. `glow` gives light of its own, in colours that may be brighter than white.
"""
import math
import random

import numpy as np
from mesh import X, Y, Shape, hexa, mix, smooth, unit, v

WHITE, CREAM, SHADE = "#f7efe2", "#efe2cf", "#8d7aa6"
WOOD, DARK_WOOD, IRON = "#7a4b2e", "#4f3022", "#26234f"
SHUTTERS = "#2f7f93"
WARM = (2.3, 1.15, 0.38)
NEONS = {"pink": (2.4, 0.22, 0.9), "aqua": (0.1, 1.5, 1.9), "gold": (2.2, 1.0, 0.12), "coral": (2.4, 0.3, 0.12)}


def palm(seed):
    """Feathered: each frond is a spine with leaflets that hang from both sides of it."""
    dice, s = random.Random(seed), Shape()
    tall, lean = 6.8 + dice.random() * 2.6, 0.7 + dice.random() * 1.7

    def middle(t):
        return v(lean * t * t, tall * t, 0)

    bark = [mix(hexa("#6f4e39"), hexa("#b28d67"), (i % 2) * 0.55 + i / 40) for i in range(15)]
    s.tube([middle(i / 14) for i in range(15)], [0.25 * (1 - i / 14 * 0.5) + (0.14 if i == 0 else 0) + (i % 2) * 0.018 for i in range(15)], bark, 7)
    top = middle(1)
    dark, light = hexa("#1f6a35"), hexa("#9ccb42")
    fronds = 17
    for f in range(fronds):
        turn = f * 2.39996 + dice.random() * 0.25
        age = f / fronds  # the oldest hang lowest
        reach, rise, fall = 3.3 + dice.random() * 0.8, 2.3 - 2.0 * age, 1.2 + 2.3 * age
        out = v(math.cos(turn), 0, math.sin(turn))
        side = v(-out[2], 0, out[0])

        def spine(t):
            return top + out * reach * math.sin(t * 1.4) + Y * (rise * math.sin(t * 2.1) - fall * t**3)

        s.tube([spine(i / 5) for i in range(6)], [0.045, 0.036, 0.028, 0.02, 0.013, 0.005], mix(dark, light, 0.75), 3)
        leaves = 17
        for i in range(leaves):
            t = 0.1 + 0.9 * i / (leaves - 1)
            here, along = spine(t), unit(spine(t + 0.02) - spine(t - 0.02))
            long = 0.98 * math.sin(math.pi * min(0.14 + t * 0.84, 1)) ** 0.7 + 0.1
            tint = mix(dark, light, 0.15 + 0.6 * t + 0.2 * (1 - age) + 0.1 * dice.random())
            for k in (-1, 1):
                tip = here + (side * k * 0.86 + along * 0.62) * long - Y * long * (0.34 + 0.3 * age)
                wide = along * 0.085
                mid = mix(here, tip, 0.5) + Y * 0.05 * long
                s.face([here - wide, here + wide, mid + wide * 1.1, mid - wide * 0.8], [tint * 0.62, tint * 0.62, tint, tint])
                s.face([mid - wide * 0.8, mid + wide * 1.1, tip], [tint, tint, mix(tint, light, 0.4)])
    for i in range(4):
        s.ball(top + v(math.cos(i * 1.7) * 0.27, -0.27, math.sin(i * 1.7) * 0.27), 0.16, "#7b5634", 4, 6)
    return {"leaf": s}


def bush(seed, flowers):
    """A heap of leaves, with flowers over it where there are any."""
    dice, s = random.Random(seed), Shape()
    for i in range(210):
        up, a = dice.random() ** 0.8, dice.random() * math.tau
        r = math.sqrt(max(1 - (up * 0.95) ** 2, 0)) * (0.84 + 0.2 * dice.random())
        at = v(math.cos(a) * r, up * 0.95 * (0.85 + 0.2 * dice.random()), math.sin(a) * r)
        out = unit(at + v(0, 0.25, 0))
        side = unit(np.cross(out, v(dice.random() - 0.5, dice.random() - 0.5, dice.random() - 0.5)))
        over = np.cross(side, out)
        size = 0.15 + 0.11 * dice.random()
        bloom = flowers and dice.random() < 0.6
        # Brighter than their neighbours, so that the colour each bush is given still shows.
        tint = hexa("#ffffff") * (0.35 + 0.65 * up) * (0.7 + 0.3 * dice.random())
        c = tint if flowers and bloom else tint * hexa("#5f9a46") if flowers else tint
        tip = at + out * size * 0.7 + over * size
        s.face([at - side * size * 0.6, at - over * size * 0.5, at + side * size * 0.6, tip], [c * 0.55, c * 0.5, c * 0.55, c])
    return {"leaf": s}


def arch_wall(s, wide, bays, foot, high, z, colour, low, pier=0.45, spring=0.5, deep=0.5):
    """A wall with a row of round arches through it. `spring` is how far up the arches begin."""
    bay = wide / bays
    r = (bay - pier) / 2
    top = foot + high
    start = foot + (high - r) * spring + 0.0
    start = min(start, top - r - 0.35)
    for b in range(bays):
        mid = -wide / 2 + (b + 0.5) * bay
        for k in (-1, 1):
            x0, x1 = sorted((mid + k * r, mid + k * bay / 2))
            s.face([v(x0, foot, z), v(x1, foot, z), v(x1, start, z), v(x0, start, z)], [low, low, colour, colour])
            # How deep the wall is, seen in the sides of each opening.
            at = mid + k * r
            side = [v(at, foot, z), v(at, foot, z - deep), v(at, start, z - deep), v(at, start, z)]
            s.face(side if k > 0 else side[::-1], [low, low, CREAM, CREAM] if k > 0 else [CREAM, CREAM, low, low])
        n = 12
        for i in range(n):
            a, c = math.pi * i / n, math.pi * (i + 1) / n
            p, q = v(mid + r * math.cos(a), start + r * math.sin(a), z), v(mid + r * math.cos(c), start + r * math.sin(c), z)
            edge = lambda t: mid + (bay / 2) * max(-1, min(1, math.cos(t) * 1.45))
            s.face([p, v(edge(a), top, z), v(edge(c), top, z), q], colour)
            s.face([q, q - v(0, 0, deep), p - v(0, 0, deep), p], CREAM)
        for k, a in ((1, 0), (-1, math.pi)):
            corner = [v(mid + k * r, start, z), v(mid + k * bay / 2, start, z), v(mid + k * bay / 2, top, z)]
            s.face(corner if k > 0 else corner[::-1], colour)
    return start, r, bay


def window(s, g, x, y, z, w, h, lit, shutters=True):
    s.box((w + 0.28, h + 0.28, 0.12), (x, y, z + 0.03), WHITE)
    pane = [v(x - w / 2, y - h / 2, z + 0.1), v(x + w / 2, y - h / 2, z + 0.1), v(x + w / 2, y + h / 2, z + 0.1), v(x - w / 2, y + h / 2, z + 0.1)]
    if lit:
        low, high = hexa((1.25, 0.46, 0.11)), hexa((2.0, 1.0, 0.36))
        g.face(pane, [low, low, high, high])
    else:
        s.face(pane, ["#2e2b57", "#2e2b57", "#6d5f93", "#6d5f93"])
    s.box((0.06, h, 0.05), (x, y, z + 0.12), WHITE)
    s.box((w, 0.05, 0.05), (x, y + h * 0.12, z + 0.12), WHITE)
    if shutters:
        for k in (-1, 1):
            s.box((w * 0.42, h + 0.1, 0.07), (x + k * (w * 0.73 + 0.1), y, z + 0.08), SHUTTERS, low="#235f72")
            for i in range(5):
                s.box((w * 0.34, 0.035, 0.03), (x + k * (w * 0.73 + 0.1), y - h * 0.38 + i * h * 0.19, z + 0.125), "#236577")


def doorway(s, g, x, foot, z, w, h, warm=1.0):
    """An arched doorway with the light of a room behind it."""
    r = w / 2
    low, high = hexa((1.5, 0.5, 0.1)) * warm, hexa((2.5, 1.35, 0.5)) * warm
    g.face([v(x - r, foot, z), v(x + r, foot, z), v(x + r, foot + h - r, z), v(x - r, foot + h - r, z)], [low, low, high, high])
    for i in range(8):
        a, c = math.pi * i / 8, math.pi * (i + 1) / 8
        mid = foot + h - r
        g.face([v(x, mid, z), v(x + r * math.cos(a), mid + r * math.sin(a), z), v(x + r * math.cos(c), mid + r * math.sin(c), z)], high)
    s.box((0.07, h - r, 0.05), (x, foot + (h - r) / 2, z + 0.03), DARK_WOOD)
    # Somebody in there, and the shelves behind the bar.
    for k in (-0.28, 0.24):
        s.box((w * 0.16, h * 0.46, 0.04), (x + w * k, foot + h * 0.23, z + 0.02), "#5b2c22")


def awning(s, wide, y, z, colour, deep=1.5, drop=0.6):
    n = max(6, round(wide / 0.42))
    for i in range(n):
        x0, x1 = -wide / 2 + wide * i / n, -wide / 2 + wide * (i + 1) / n
        c = "#fff6e6" if i % 2 else colour
        s.face([v(x0, y - drop, z + deep), v(x1, y - drop, z + deep), v(x1, y, z), v(x0, y, z)], c)
        s.face([v(x0, y, z - 0.02), v(x1, y, z - 0.02), v(x1, y - drop, z + deep - 0.02), v(x0, y - drop, z + deep - 0.02)], "#b98f86")
        s.face([v(x0, y - drop - 0.24, z + deep), v(x1, y - drop - 0.24, z + deep), v(x1, y - drop, z + deep), v(x0, y - drop, z + deep)], c)


def balcony(s, x, y, z, wide=2.0, flowers=True):
    s.box((wide, 0.14, 0.95), (x, y, z + 0.47), WHITE, low=SHADE)
    s.box((wide, 0.06, 0.06), (x, y + 0.98, z + 0.92), IRON)
    for i in range(9):
        s.box((0.035, 0.95, 0.035), (x - wide / 2 + 0.03 + i * (wide - 0.06) / 8, y + 0.5, z + 0.92), IRON)
    if flowers:
        for i in range(5):
            s.ball((x - wide * 0.4 + i * wide * 0.2, y + 0.3, z + 1.06), (0.24, 0.2, 0.17), ("#c8327c", "#e0529a", "#4f8f45")[i % 3], 3, 6)


def ring_sign(s, g, x, y, z, r, colour, second):
    """A round neon sign that stands out from the wall, so that runners see it as they come."""
    s.box((0.1, 0.1, 1.1), (x, y + r * 0.6, z + 0.5), IRON)
    at = v(x, y, z + 1.0)
    for k, (radius, c) in enumerate(((r, colour), (r * 0.72, second))):
        ring = [at + v(0, math.cos(a) * radius, math.sin(a) * radius) for a in np.arange(20) * math.tau / 20]
        g.tube(ring, 0.05, [hexa(c)] * 20, 5, closed=True)
    for i in range(7):
        a = math.pi * i / 6
        d = v(0, math.sin(a), math.cos(a))
        g.tube([at + d * r * 0.14 - Y * r * 0.2, at + d * r * 0.52 - Y * r * 0.2], 0.04, hexa(second), 4)


def parapet(s, wide, deep, y, high=0.8):
    for k in (-1, 1):
        s.box((0.24, high, deep), (k * (wide / 2 - 0.12), y + high / 2, 0), WHITE, low=CREAM)
        s.box((wide, high, 0.24), (0, y + high / 2, k * (deep / 2 - 0.12)), WHITE, low=CREAM)


def sail(s, wide, deep, y, colour):
    """A striped cloth over a roof terrace, on four posts."""
    for a in (-1, 1):
        for b in (-1, 1):
            s.box((0.12, 2.5, 0.12), (a * wide / 2, y + 1.25, b * deep / 2), DARK_WOOD)
    n = round(wide / 0.55)
    for i in range(n):
        x0, x1 = -wide / 2 - 0.3 + (wide + 0.6) * i / n, -wide / 2 - 0.3 + (wide + 0.6) * (i + 1) / n
        c = "#fff6e6" if i % 2 else colour
        for j in range(4):
            z0, z1 = (-0.5 + j / 4) * (deep + 0.6), (-0.5 + (j + 1) / 4) * (deep + 0.6)
            h = lambda z: y + 2.55 - 0.35 * (1 - (2 * z / (deep + 0.6)) ** 2)
            s.face([v(x0, h(z1), z1), v(x1, h(z1), z1), v(x1, h(z0), z0), v(x0, h(z0), z0)], c)
            s.face([v(x0, h(z0) - 0.02, z0), v(x1, h(z0) - 0.02, z0), v(x1, h(z1) - 0.02, z1), v(x0, h(z1) - 0.02, z1)], "#c79a8c")


def walls(s, wide, tall, deep, back=True):
    """Whitewash, cooler and darker towards its foot."""
    s.box((wide, tall, deep), (0, tall / 2, 0), WHITE, low="#b39fb4")


def planters(s, wide, z):
    for k in (-1, 1):
        x = k * (wide / 2 - 0.55)
        s.tube([(x, 0, z), (x, 0.6, z)], [0.28, 0.38], "#b8674a", 8)
        s.ball((x, 0.95, z), (0.5, 0.45, 0.5), "#3f8a45", 4, 7)
        s.ball((x + 0.1, 1.2, z + 0.12), (0.36, 0.28, 0.36), "#d8408a", 4, 7)


def club():
    """A beach club: an arcade with a party behind it, and another on its roof."""
    s, g, dice = Shape(), Shape(), random.Random(4)
    wide, deep = 18.0, 9.0
    front = deep / 2
    s.box((wide, 7.2, deep - 3.0), (0, 3.6, -1.5), WHITE, low="#b39fb4")
    arch_wall(s, wide, 5, 0, 4.1, front, WHITE, "#c4b0bb")
    for k in (-1, 1):
        side = Shape()
        arch_wall(side, 3.0, 1, 0, 4.1, 0.0, WHITE, "#c4b0bb")
        s.add(side, (k * wide / 2, 0, front - 1.5), k * math.pi / 2)
    s.box((wide + 0.5, 0.28, 3.4), (0, 4.24, front - 1.4), CREAM, low=SHADE)
    s.box((wide + 0.6, 0.12, 0.12), (0, 4.42, front + 0.3), WOOD)
    for i in range(5):
        doorway(s, g, -wide / 2 + (i + 0.5) * wide / 5, 0, front - 2.98, 1.9, 2.9)
    # Tables under the arches.
    for i in range(4):
        x = -6.8 + i * 4.5
        s.tube([(x, 0, front - 1.2), (x, 0.85, front - 1.2)], 0.05, IRON, 5)
        s.tube([(x, 0.85, front - 1.2), (x, 0.9, front - 1.2)], 0.42, "#f2d9b0", 9, caps=True)
    for i in range(4):
        window(s, g, -6.6 + i * 4.4, 5.75, front - 3.0, 1.15, 1.6, i % 3 != 1)
    for i in range(33):
        x = -wide / 2 + 0.1 + i * (wide - 0.2) / 32
        s.box((0.04, 0.85, 0.04), (x, 4.85, front + 0.05), IRON)
    s.box((wide, 0.07, 0.07), (0, 5.3, front + 0.05), IRON)
    sail_ = Shape()
    sail(sail_, 9.0, 2.2, 4.38, "#e5533d")
    s.add(sail_, (-3.4, 0, front - 1.6))
    parapet(s, wide, deep - 3.0, 7.2)
    s.box((7.0, 2.6, 3.6), (2.2, 8.5, -2.2), WHITE, low=CREAM)
    window(s, g, 1.0, 8.6, -0.4, 1.2, 1.5, True)
    window(s, g, 3.9, 8.6, -0.4, 1.2, 1.5, False)
    # A string of bulbs along the edge of the roof, and neon along the arcade.
    g.tube([(-wide / 2, 4.02, front + 0.06), (wide / 2, 4.02, front + 0.06)], 0.045, hexa(NEONS["pink"]), 5)
    for i in range(28):
        x = -wide / 2 + 0.3 + i * (wide - 0.6) / 27
        g.ball((x, 5.34 - 0.12 * math.sin(i * math.pi / 3) ** 2, front + 0.14), 0.07, hexa(WARM), 3, 5)
    ring_sign(s, g, -wide / 2 + 0.3, 5.9, front + 0.1, 0.95, NEONS["aqua"], NEONS["pink"])
    planters(s, wide, front + 0.5)
    return {"paint": s, "glow": g}, wide, deep


def bar():
    """Three floors over an open bar, with balconies and a roof garden."""
    s, g = Shape(), Shape()
    wide, deep, floor = 13.0, 9.0, 3.35
    front = deep / 2
    s.box((wide, floor * 3, deep - 1.6), (0, floor * 1.5, -0.8), WHITE, low="#b39fb4")
    arch_wall(s, wide, 4, 0, floor - 0.1, front, "#ffe3c2", "#caa6a4", deep=0.4)
    for k in (-1, 1):
        s.box((0.4, floor - 0.1, 1.6), (k * (wide / 2 - 0.2), (floor - 0.1) / 2, front - 0.8), "#ffe3c2", low="#caa6a4")
    s.box((wide + 0.3, 0.22, 1.9), (0, floor, front - 0.75), CREAM, low=SHADE)
    for i in range(4):
        doorway(s, g, -wide / 2 + (i + 0.5) * wide / 4, 0, front - 1.58, 1.8, 2.5)
    awning(s, wide * 0.94, floor - 0.25, front + 0.02, "#1e9aa0")
    for f in (1, 2):
        for i in range(4):
            x = -wide / 2 + (i + 0.5) * wide / 4
            window(s, g, x, floor * f + 1.55, front - 1.6, 1.05, 1.75, (i * 3 + f * 2) % 4 != 0)
            if (i + f) % 2 and f == 2:
                balcony(s, x, floor * f + 0.45, front - 1.6)
    for i in range(24):
        s.box((0.04, 0.85, 0.04), (-wide / 2 + 0.1 + i * (wide - 0.2) / 23, floor + 0.55, front + 0.1), IRON)
    s.box((wide, 0.06, 0.06), (0, floor + 1.0, front + 0.1), IRON)
    parapet(s, wide, deep - 1.6, floor * 3)
    for i in range(6):
        s.ball((-4.5 + i * 1.8, floor * 3 + 1.0, front - 2.2), (0.8, 0.6, 0.6), ("#3f8a45", "#d8408a", "#5a9c48")[i % 3], 4, 7)
    g.tube([(-wide / 2, floor + 0.0, front + 0.24), (wide / 2, floor + 0.0, front + 0.24)], 0.04, hexa(NEONS["gold"]), 5)
    ring_sign(s, g, wide / 2 - 0.3, floor * 2 + 0.2, front - 1.5, 0.8, NEONS["coral"], NEONS["gold"])
    planters(s, wide, front + 0.5)
    return {"paint": s, "glow": g}, wide, deep


def finca():
    """White cubes, one on another, with steps up the side."""
    s, g = Shape(), Shape()
    wide, deep = 11.0, 8.0
    front = deep / 2
    s.box((wide, 3.7, deep), (0, 1.85, 0), WHITE, low="#b39fb4")
    s.box((6.2, 3.4, 5.6), (-2.3, 5.3, -1.0), WHITE, low=CREAM)
    s.box((3.4, 2.5, 3.6), (-3.4, 8.2, -1.8), WHITE, low=CREAM)
    parapet(s, wide, deep, 3.7, 0.7)
    doorway(s, g, 1.9, 0, front + 0.02, 1.7, 2.7)
    doorway(s, g, 4.0, 0, front + 0.02, 1.2, 2.4)
    window(s, g, -1.2, 1.9, front, 1.1, 1.3, True)
    window(s, g, -3.8, 1.9, front, 1.1, 1.3, False)
    window(s, g, -3.6, 5.6, 1.8, 1.0, 1.4, True)
    window(s, g, -1.2, 5.6, 1.8, 1.0, 1.4, True)
    window(s, g, -3.4, 8.3, 0.0, 0.9, 1.1, True)
    for i in range(10):
        s.box((1.2, 0.37 * (i + 1), 0.42), (wide / 2 + 0.6, 0.185 * (i + 1), front - 0.3 - i * 0.42), WHITE, low=CREAM)
    # Beams stand out of the wall, as the old houses' do, and carry a vine.
    for i in range(8):
        s.box((0.16, 0.16, 2.6), (-0.4 + i * 0.78, 3.05, front + 1.2), DARK_WOOD)
    for x in (-0.3, 5.0):
        s.box((0.2, 3.0, 0.2), (x, 1.5, front + 2.3), WHITE)
    s.box((5.8, 0.18, 0.2), (2.35, 2.95, front + 2.3), DARK_WOOD)
    dice = random.Random(9)
    for i in range(26):
        s.ball((-0.5 + dice.random() * 5.9, 3.2 + dice.random() * 0.2, front + dice.random() * 2.4), (0.55, 0.22, 0.45), ("#d8408a", "#e667ab", "#3f8a45")[i % 3], 3, 6)
    for i in range(9):
        g.ball((-0.2 + i * 0.66, 2.72, front + 2.4), 0.065, hexa(WARM), 3, 5)
    sail_ = Shape()
    sail(sail_, 3.6, 3.0, 3.7, "#f0b43a")
    s.add(sail_, (3.2, 0, 1.2))
    planters(s, wide, front + 0.45)
    return {"paint": s, "glow": g}, wide + 1.2, deep


def tower():
    """Tall and narrow, with a balcony at every other window and a lit crown."""
    s, g = Shape(), Shape()
    wide, deep, floor, floors = 8.4, 8.0, 3.25, 5
    front = deep / 2
    s.box((wide, floor * floors, deep), (0, floor * floors / 2, 0), WHITE, low="#ab96b2")
    for i in range(2):
        doorway(s, g, -2.0 + i * 4.0, 0, front + 0.02, 2.3, 2.7)
    awning(s, wide * 0.98, floor - 0.12, front, "#7c5cd0", 1.3)
    for f in range(1, floors):
        s.box((wide + 0.16, 0.14, deep + 0.16), (0, floor * f, 0), CREAM)
        for i in range(3):
            x = (i - 1) * 2.7
            window(s, g, x, floor * f + 1.6, front, 1.0, 1.7, (i * 2 + f * 3) % 5 > 1, shutters=(i + f) % 2 == 0)
            if (i + f) % 2:
                balcony(s, x, floor * f + 0.42, front, 1.9)
    parapet(s, wide + 0.3, deep + 0.3, floor * floors, 0.9)
    s.box((3.4, 2.2, 3.2), (0.8, floor * floors + 1.1, -1.4), WHITE, low=CREAM)
    for y, c in ((0.95, "aqua"), (0.3, "pink")):
        g.tube([(-wide / 2 - 0.2, floor * floors + y, front + 0.2), (wide / 2 + 0.2, floor * floors + y, front + 0.2)], 0.045, hexa(NEONS[c]), 5)
    planters(s, wide, front + 0.45)
    return {"paint": s, "glow": g}, wide, deep


def lamp():
    s, g = Shape(), Shape()
    s.tube([(0, 0, 0), (0, 0.5, 0), (0, 0.52, 0), (0, 5, 0)], [0.2, 0.15, 0.085, 0.055], IRON, 8)
    s.box((1.5, 0.07, 0.07), (0, 4.75, 0), IRON)
    s.tube([(0, 5.0, 0), (0, 5.35, 0)], [0.1, 0.004], "#ffc63d", 8)
    for k in (-0.72, 0.72):
        s.tube([(k, 4.62, 0), (k, 4.84, 0)], [0.26, 0.03], IRON, 10)
        g.ball((k, 4.5, 0), 0.19, hexa((3.4, 2.0, 0.85)), 6, 10)
    return {"paint": s, "glow": g}


def flag(colour):
    """A feather flag, seen from both sides."""
    s = Shape()
    s.tube([(0, 0, 0), (0, 4.5, 0)], [0.05, 0.03], "#ffffff", 6)
    edge = [(1.05, 3.4), (1.13, 4.05), (0.95, 4.5), (0.5, 4.68), (0.12, 4.5), (0, 4.1)]
    rows = 9
    for i in range(rows):
        a, b = i / rows, (i + 1) / rows
        x = lambda t: 0.72 + 0.4 * smooth(0, 0.75, t) - 0.75 * smooth(0.82, 1, t)
        bow = lambda t, k: 0.1 * math.sin(t * 7 + k * 2)
        y = lambda t: 0.95 + 3.7 * t
        c = mix(hexa(colour), hexa("#211d5c"), 0.35 * (1 - a))
        corners = [v(0, y(a), 0), v(x(a), y(a) + 0.15, bow(a, 1)), v(x(b), y(b) + 0.15, bow(b, 1)), v(0, y(b), 0)]
        s.face(corners, c, soft=True)
        s.face([p - v(0, 0, 0.012) for p in corners[::-1]], c, soft=True)
    return {"paint": s}


def person(pose):
    """Someone in the crowd. The picture's place says which part of them it is, and how much of a wave it takes.

    Parts: 0 top, 1 skin, 2 legs, 3 hair. The app gives each person colours of their own for these.
    """
    s, white = Shape(), hexa("#ffffff")
    top, skin, legs, hair = (0, 0), (1, 0), (2, 0), (3, 0)
    for k in (-1, 1):
        s.tube([(k * 0.1, 0.05, 0.02), (k * 0.095, 0.48, 0.025), (k * 0.085, 0.9, 0)], [0.045, 0.062, 0.092], white, 6, uv=legs)
        s.box((0.095, 0.08, 0.25), (k * 0.1, 0.04, 0.06), white * 0.25)
        s.uvs[-20:] = [(3, 0)] * 20
    s.tube([(0, 0.84, 0), (0, 0.98, 0), (0, 1.2, 0.01), (0, 1.36, 0), (0, 1.43, -0.01)], [0.155, 0.142, 0.172, 0.178, 0.07], white, 8, uv=top, flat=0.64)
    s.tube([(0, 1.4, -0.01), (0, 1.53, 0)], [0.056, 0.05], white, 6, uv=skin)
    s.ball((0, 1.63, 0.012), (0.097, 0.128, 0.108), white, 6, 8, uv=skin)
    s.ball((0, 1.655, -0.014), (0.108, 0.126, 0.116), white, 4, 8, uv=hair, part=(0, 0.52))
    if pose == 3:
        # Long hair down the back.
        s.tube([(0, 1.7, -0.07), (0, 1.5, -0.1), (0, 1.32, -0.11)], [0.09, 0.1, 0.06], white, 6, uv=hair, flat=0.5)
    for k in (-1, 1):
        up = pose == 0 or (pose in (1, 4) and k == 1)
        shoulder = (k * 0.165, 1.36, 0)
        elbow = (k * 0.31, 1.56, 0.06) if up else (k * 0.25, 1.12, 0.06)
        hand = (k * 0.23, 1.86, 0.07) if up else (k * 0.03, 1.27, 0.3) if pose == 2 else (k * 0.15, 1.06, 0.26)
        s.tube([shoulder, elbow], [0.058, 0.044], white, 5, uv=(0, 0.4 if up else 0))
        s.tube([elbow, hand], [0.04, 0.028], white, 5, uv=(1, 1 if up else 0))
        s.ball(hand, 0.046, white, 3, 5, uv=(1, 1 if up else 0))
    if pose == 1:
        s.tube([(0.23, 1.78, 0.07), (0.3, 2.5, 0.1)], 0.012, white, 3, uv=(3, 1))
        for i in range(4):
            x = lambda t: 0.3 + 0.52 * t
            z = lambda t: 0.1 + 0.05 * math.sin(t * 6)
            a, b = i / 4, (i + 1) / 4
            low = [v(x(a), 2.18, z(a)), v(x(b), 2.18, z(b)), v(x(b), 2.49, z(b)), v(x(a), 2.49, z(a))]
            for quad in (low, low[::-1]):
                s.face(quad, white, [(0, 1.3)] * 4)
    return {"crowd": s}


def gate(road):
    """The landmark: two bowed ribs over the road, edged in light, with the name hung between them and a sun on top."""
    s, g, beams = Shape(), Shape(), Shape()
    violet, night = "#3a2c8c", "#1a1650"
    coral, gold, aqua = hexa((2.6, 0.2, 0.08)), hexa((2.2, 0.9, 0.08)), hexa((0.06, 1.5, 1.9))

    def bow(half, tall, z, n=48):
        out = []
        for i in range(n + 1):
            a = math.pi * i / n
            out.append(v(-math.cos(a) * half * (1 + 0.1 * math.sin(a)), tall * max(math.sin(a), 0) ** 0.62, z * (1 - 0.35 * math.sin(a))))
        return out

    for z in (-0.95, 0.95):
        k = math.copysign(1, z)
        g.tube(bow(7.3, 9.6, z), 0.27, hexa((0.8, 0.13, 0.14)), 12)
        g.tube(bow(7.3, 9.6, z + k * 0.27), 0.075, hexa((2.6, 0.85, 0.5)), 7)
        g.tube(bow(6.85, 9.15, z + k * 0.1), 0.05, gold, 6)
    a, b = bow(7.3, 9.6, 0.95, 72), bow(7.3, 9.6, -0.95, 72)
    for i in range(3, 70, 3):
        (g if i % 2 else s).tube([a[i], b[i]], 0.05, aqua if i % 2 else violet, 6)
    for x in (-7.3, 7.3):
        s.tube([(x, 0, 0), (x, 0.5, 0)], [1.25, 1.0], night, 24, caps=True)
        g.tube([v(x + math.cos(t) * 1.05, 0.46, math.sin(t) * 1.05) for t in np.arange(32) * math.tau / 32], 0.05, [coral] * 32, 5, closed=True)
        lean = -math.copysign(0.2, x)
        foot, tip = v(x, 0.4, 0), v(x + math.sin(-lean) * 46, 0.4 + math.cos(lean) * 46, 0)
        for i in range(20):
            t0, t1 = math.tau * i / 20, math.tau * (i + 1) / 20
            ring = lambda at, r, t: at + v(math.cos(t) * r, 0, math.sin(t) * r)
            beams.face([ring(foot, 0.3, t0), ring(foot, 0.3, t1), ring(tip, 3.4, t1), ring(tip, 3.4, t0)], "#ffffff", [(0, 0), (0, 0), (0, 1), (0, 1)], True)
    crown = v(0, 10.55, 0)
    g.ball(crown, 0.55, gold, 10, 16)
    for turn in (0.4, -0.5):
        g.tube([crown + v(math.cos(t) * 0.86, math.cos(t) * math.sin(turn) * 0.86, math.sin(t) * 0.86) for t in np.arange(36) * math.tau / 36], 0.045, [coral] * 36, 5, closed=True)
    for i in range(9):
        d = v(math.cos(math.pi * i / 8), math.sin(math.pi * i / 8), 0)
        g.tube([crown + d * 1.02, crown + d * 1.6], [0.1, 0.01], gold, 6)
    for x in (-4.6, 4.6):
        s.tube([(x, 6.8, 0), (x, 9.0, 0)], 0.03, night, 6)
    s.box((road + 2, 1.75, 0.7), (0, 6.1, 0), night)
    for z in (-0.37, 0.37):
        for y in (5.19, 7.01):
            g.box((road + 2.1, 0.07, 0.07), (0, y, z), coral)
    return {"paint": s, "glow": g, "beams": beams}


def yacht(seed):
    s, g = Shape(), Shape()
    for i, (x0, x1, half0, half1) in enumerate(((-6, -2, 1.5, 1.9), (-2, 3, 1.9, 1.5), (3, 7.5, 1.5, 0.05))):
        for k in (-1, 1):
            side = [v(x0, -0.2, k * half0 * 0.7), v(x1, -0.2, k * half1 * 0.7), v(x1, 1.5 + 0.06 * x1, k * half1), v(x0, 1.5 + 0.06 * x0, k * half0)]
            s.face(side if k > 0 else side[::-1], ["#26306b", "#26306b", "#ffffff", "#ffffff"] if k > 0 else ["#ffffff", "#ffffff", "#26306b", "#26306b"])
        s.face([v(x0, 1.5 + 0.06 * x0, half0), v(x1, 1.5 + 0.06 * x1, half1), v(x1, 1.5 + 0.06 * x1, -half1), v(x0, 1.5 + 0.06 * x0, -half0)], "#d8b48a")
    s.box((5.0, 1.2, 2.3), (-1.4, 2.1, 0), "#ffffff", low=CREAM)
    for z in (-1.17, 1.17):
        g.box((4.0, 0.34, 0.04), (-1.4, 2.25, z), hexa((1.6, 0.85, 0.3)))
    if seed % 2:
        s.tube([(1.2, 1.5, 0), (1.2, 13, 0)], [0.1, 0.05], "#f5f2ea", 6)
        for a, b, c in (((1.0, 3.2, 0), (-5.2, 3.4, 0.5), (1.1, 12.6, 0)), ((1.5, 12.0, 0), (1.9, 3.2, 0.5), (6.6, 2.4, 0))):
            s.face([v(*a), v(*b), v(*c)], ["#ffe9cf", "#ffd9b8", "#fff6ea"])
            s.face([v(*c), v(*b), v(*a)], ["#fff6ea", "#ffd9b8", "#ffe9cf"])
    else:
        s.box((2.8, 0.9, 1.9), (-1.8, 3.1, 0), "#ffffff", low=CREAM)
        g.ball((-2, 4.2, 0), 0.14, hexa(WARM), 4, 6)
    return {"paint": s, "glow": g}


def placard(cell):
    """A painted sign on a stick. Its picture is one cell of the app's sheet of prints."""
    s, p = Shape(), Shape()
    s.tube([(0, 1.35, -0.03), (0, 2.8, -0.03)], 0.018, "#b98a5a", 5)
    u0, v0, u1, v1 = cell
    front = [v(-0.46, 2.3, 0), v(0.46, 2.3, 0), v(0.46, 2.84, 0), v(-0.46, 2.84, 0)]
    p.face(front, "#ffffff", [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    s.face([q - v(0, 0, 0.012) for q in front[::-1]], "#d8c3a2")
    return {"paint": s, "print": p}
