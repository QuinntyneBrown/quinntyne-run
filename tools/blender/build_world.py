"""Builds the world of a race: a strip of beach clubs at sunset round a lagoon, with the open sea outside it.

    blender -b --factory-startup -P tools/blender/build_world.py -- <course.json> <folder for the app> [scene.blend]

Writes `world.glb`, with each thing once, and `world.json`, with every place that it stands in.
"""
import json
import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import bpy  # noqa: E402
import kit  # noqa: E402
import numpy as np  # noqa: E402
from mesh import Shape, clear, export, hexa, mix, smooth, v  # noqa: E402
from pack import pack  # noqa: E402

ROAD = 10.5
EDGE = ROAD / 2 + 0.35
LAMP_GAP = 20
FLAGS = ["#ff5a3c", "#ffc63d", "#16b9bd"]
SHIRTS = ["#ff5a3c", "#ffc63d", "#16b9bd", "#ffffff", "#ff7fb0", "#7c5cff", "#2f9e5b", "#ff9440", "#3d7bff", "#f4e3c3", "#ffffff", "#f6f1e4"]


class Course:
    def __init__(self, file):
        kept = json.loads(Path(file).read_text())
        self.length, self.spots = kept["length"], np.array(kept["spots"])
        self.some = self.spots[:: max(self.length // 500, 1)]

    def at(self, d):
        i = math.floor(d)
        a, b = self.spots[i % self.length], self.spots[(i + 1) % self.length]
        x, z, dx, dz = mix(a, b, d - i)
        n = math.hypot(dx, dz)
        return x, z, dx / n, dz / n

    def beside(self, d, side, y=0.0):
        """A place beside the road. Outside the loop is above 0, which is to the right of a runner."""
        x, z, dx, dz = self.at(d)
        return v(x - dz * side, y, z + dx * side)

    def off(self, x, z):
        """How far places are from the middle of the road: below 0 inside the loop."""
        x, z = np.asarray(x, float), np.asarray(z, float)
        rx, rz = x[..., None] - self.some[:, 0], z[..., None] - self.some[:, 1]
        d = rx * rx + rz * rz
        i = d.argmin(-1)
        near = lambda a: np.take_along_axis(a, i[..., None], -1)[..., 0]
        side = near(rx) * -self.some[i, 3] + near(rz) * self.some[i, 2]
        return np.sqrt(near(d)) * np.where(side < 0, -1, 1)


def wander(x, z):
    return np.sin(x * 0.021 + 1.3) * np.cos(z * 0.027) + 0.5 * np.sin(x * 0.06 + z * 0.05)


def shore(n):
    return 46 + 11 * n


def height(off, n):
    a = -off
    inside = -2.8 * smooth(0, 1, (a - 7) / (18 + 4 * n)) - np.clip((a - 24) * 0.07, 0, 3.4)
    t = smooth(0, 1, (off - shore(n)) / 28)
    outside = 0.55 * smooth(0, 1, (off - 9) / 14) * (0.7 + 0.3 * n) * (1 - t) - 5 * t - np.clip((off - shore(n) - 28) * 0.15, 0, 14)
    return np.where(off < 0, inside, outside)


class World:
    def __init__(self, course):
        self.course, self.things, self.places = course, [], {}

    def ground(self, x, z):
        return float(height(self.course.off(x, z), wander(x, z)))

    def add(self, name, shapes):
        """Each material of a thing is a mesh of its own, called `Thing.material`."""
        for material, shape in shapes.items():
            thing = shape.build(f"{name}.{material}")
            if thing:
                self.things.append(thing)

    def stand(self, name, side, at, turn=0.0, size=1.0, *more):
        """`side` says which side of the road a thing is on, as what stands outside can be in a camera's way."""
        row = [*(round(float(c), 2) for c in at), round(turn % math.tau, 2), round(size, 2), *more]
        self.places.setdefault(name, {"in": [], "out": []})["out" if side > 0 else "in"].append(row)


# --- land ---------------------------------------------------------------------------------------------------------
def terrain(w):
    (x0, x1), (z0, z1), (nx, nz) = (-320, 370), (-390, 150), (300, 236)
    x, z = np.meshgrid(np.linspace(x0, x1, nx + 1), np.linspace(z0, z1, nz + 1))
    off, n = w.course.off(x, z), wander(x, z)
    h = height(off, n)
    # Low dunes outside the road, so that the beach is not a table.
    h = h + np.where(off > 12, 0.16 * np.sin(x * 0.21) * np.cos(z * 0.18), 0)
    fine = 0.5 + 0.5 * np.sin(x * 0.31 + np.sin(z * 0.23) * 2) * np.cos(z * 0.29)
    c = mix(hexa("#4f8f45"), hexa("#93b04c"), np.clip(0.25 + 0.3 * n + 0.4 * fine, 0, 1)[..., None])
    beach = np.where(off < 0, smooth(5, 6.5, -off), smooth(-9, -2, off - shore(n)))[..., None]
    # A terrace of pale stone lies between the road and the clubs.
    paved = (smooth(5.5, 6.5, off) * (1 - smooth(13.5, 15.5, off)))[..., None]
    c = mix(c, hexa("#f3d3a0"), beach)
    c = mix(c, hexa("#dcc08a"), beach * smooth(0, 1, (0.1 - h) / 0.7)[..., None] * 0.8)
    c = mix(c, hexa("#c9a58f") * (0.9 + 0.1 * fine[..., None]), paved)
    mesh = bpy.data.meshes.new("Land")
    at = lambda i, j: j * (nx + 1) + i
    # Faces far out under the sea are never seen.
    keep = [(i, j) for j in range(nz) for i in range(nx) if h[j : j + 2, i : i + 2].max() > -9]
    mesh.from_pydata(np.stack((x, -z, h), -1).reshape(-1, 3).tolist(), [], [(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)) for i, j in keep])
    colour = mesh.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    colour.data.foreach_set("color", np.concatenate((c, np.ones(c.shape[:2] + (1,))), -1).ravel())
    mesh.polygons.foreach_set("use_smooth", [True] * len(keep))
    thing = bpy.data.objects.new("Land.land", mesh)
    bpy.context.scene.collection.objects.link(thing)
    w.things.append(thing)
    # How deep the water is, for the app's sea: a small picture of the land's height.
    step = 2
    low = [round(float(a), 1) for a in h[::step, ::step].ravel()]
    w.depths = {"x": [x0, x1], "z": [z0, z1], "wide": h[::step, ::step].shape[1], "heights": low}


def ribbon(s, course, start, end, left, right, y, per, gap=2.0):
    """A strip of the road. Its picture repeats every `per` metres."""
    n = max(round((end - start) / gap), 1)
    for i in range(n):
        a, b = start + (end - start) * i / n, start + (end - start) * (i + 1) / n
        s.face(
            [course.beside(a, left, y), course.beside(a, right, y), course.beside(b, right, y), course.beside(b, left, y)],
            "#ffffff", [(0, a / per), (1, a / per), (1, b / per), (0, b / per)], True,
        )


def road(w):
    for k in range(10):
        s = Shape()
        ribbon(s, w.course, k * w.course.length / 10, (k + 1) * w.course.length / 10, -EDGE, EDGE, 0.02, 20)
        w.add(f"Road{k}", {"road": s})
    s = Shape()
    deep = ROAD / 14
    for row in range(3):
        for i in range(14):
            c = "#1a1842" if (i + row) % 2 else "#ffffff"
            x0, x1 = -ROAD / 2 + i * deep, -ROAD / 2 + (i + 1) * deep
            s.face([w.course.beside(row * deep, x0, 0.034), w.course.beside(row * deep, x1, 0.034), w.course.beside((row + 1) * deep, x1, 0.034), w.course.beside((row + 1) * deep, x0, 0.034)], c)
    w.add("Line", {"line": s})


# --- what stands beside the road ------------------------------------------------------------------------------------
def town(w):
    dice, course = random.Random(64), w.course
    made = {"Club": kit.club(), "Bar": kit.bar(), "Finca": kit.finca(), "Tower": kit.tower()}
    for name, (shapes, _, _) in made.items():
        w.add(name, shapes)
    order, built, d, k = ["Club", "Tower", "Bar", "Finca", "Bar", "Club", "Finca", "Tower"], [], 4.0, 0
    while d < course.length - 4:
        name = order[k % len(order)]
        _, wide, deep = made[name]
        side = 13.9 + deep / 2 + dice.random() * 1.2
        middle = d + wide / 2
        at = course.beside(middle, side)
        # On the inside of a bend, or where the beach is narrow, there is no room.
        clear_ = min(float(course.off(*(at[[0, 2]] + np.array((math.cos(a), math.sin(a))) * wide / 2))) for a in np.arange(8) * math.pi / 4)
        free = all(math.hypot(at[0] - x, at[2] - z) > r + wide / 2 - 0.5 for x, z, r in built)
        if clear_ > 8.6 and free and middle < course.length - 6:
            _, _, dx, dz = course.at(middle)
            w.stand(name, 1, (at[0], w.ground(at[0], at[2]) - 0.15, at[2]), math.atan2(dz, -dx), 0.97 + dice.random() * 0.08)
            built.append((at[0], at[2], wide / 2 + 0.4))
            d += wide + 1.0 + dice.random() * 1.6
            k += 1
            # A gap every few houses lets the sea and the sun through.
            if k % 4 == 0:
                d += 12
        else:
            d += 3
    return lambda x, z: any(math.hypot(x - a, z - b) < r + 0.8 for a, b, r in built)


def plants(w, built):
    dice, course = random.Random(77), w.course
    for i in range(4):
        w.add(f"Palm{i}", kit.palm(100 + i * 17))
    w.add("Bush0", kit.bush(5, False))
    w.add("Bush1", kit.bush(6, True))
    count = [0]

    def put(name, d, side, size, least):
        at = course.beside(d, side)
        off = float(course.off(at[0], at[2]))
        y = w.ground(at[0], at[2])
        # Far enough from the road that nothing ever stands between a camera and the runners.
        if abs(off) < least or y < (-0.5 if off < 0 else -0.15) or built(at[0], at[2]):
            return
        count[0] += 1
        if name == "Palm":
            w.stand(f"Palm{count[0] % 4}", off, (at[0], y - 0.1, at[2]), dice.random() * math.tau, size)
        else:
            flowers = dice.random() < 0.3
            tint = dice.choice(("#e0529a", "#d8408a", "#ff9d3c", "#f4f0ff") if flowers else ("#4f9a45", "#67ad48", "#3f8550", "#7fbb4a"))
            w.stand(f"Bush{int(flowers)}", off, (at[0], y - 0.1, at[2]), dice.random() * 6, size, tint)

    for i in range(int(course.length / 2.6)):
        d = i * 2.6
        put("Palm", d, 17 + dice.random() * dice.random() * 42, 0.8 + dice.random() * 0.55, 17)
        put("Bush", d, 14 + dice.random() * 34, 0.5 + dice.random(), 14)
        if dice.random() > 0.5:
            put("Bush", d, 15 + dice.random() * 30, 0.4 + dice.random() * 0.8, 14)
        # An avenue: tall palms at an even step on both sides of the road.
        if i % 5 == 0:
            put("Palm", d, 11.9 + dice.random() * 0.5, 1.0 + dice.random() * 0.3, 11)
        if i % 6 == 3:
            put("Palm", d, -10.6 - dice.random() * 0.5, 0.95 + dice.random() * 0.3, 10)


def sag(a, b, t, by):
    return mix(a, b, t) - np.array((0, by * 4 * t * (1 - t), 0))


def lights(w):
    """Lamps down both sides with bulbs strung from each to the next, and lines of pennants across the road."""
    course = w.course
    w.add("Lamp", kit.lamp())
    count = round(course.length / LAMP_GAP)
    wire, warm = hexa("#2c2750"), hexa((2.6, 1.6, 0.7))
    parts = {}

    def part(side, d):
        return parts.setdefault((side, int(d // 100)), ({"cloth": Shape(), "paint": Shape(), "glow": Shape()}))

    for side in (-1, 1):
        spots = []
        for i in range(count):
            d = (i + 0.5) * LAMP_GAP
            at = course.beside(d, side * 7.15)
            at[1] = w.ground(at[0], at[2])
            _, _, dx, dz = course.at(d)
            w.stand("Lamp", side, at, math.atan2(dx, dz))
            spots.append(at + v(0, 4.95, 0))
        # Not across the gate, which has lights of its own.
        for i in range(count - 1):
            p = part(side, (i + 0.5) * LAMP_GAP)
            p["paint"].tube([sag(spots[i], spots[i + 1], j / 10, 1.1) for j in range(11)], 0.012, wire, 3)
            for j in range(1, 16):
                p["glow"].ball(sag(spots[i], spots[i + 1], j / 16, 1.1) - v(0, 0.09, 0), 0.07, warm, 2, 4)
    colours = ["#ff5a3c", "#ffc63d", "#16b9bd", "#ffffff", "#ff7fb0", "#7c5cff"]
    for d in range(30, course.length - 15, 40):
        p = part(1, d)
        a, b = course.beside(d, -7.15, 6.1), course.beside(d, 7.15, 6.1)
        _, _, dx, dz = course.at(d)
        p["paint"].tube([sag(a, b, j / 12, 0.9) for j in range(13)], 0.014, wire, 3)
        for end in (a, b):
            p["paint"].tube([end * (1, 0, 1), end], 0.05, wire, 5)
        for i in range(26):
            q, r = sag(a, b, i / 26, 0.9), sag(a, b, (i + 1) / 26, 0.9)
            if i % 2:
                p["cloth"].face([q, r, mix(q, r, 0.5) + v(dx * 0.12, -0.52, dz * 0.12)], colours[i % 6])
            else:
                p["glow"].ball(mix(q, r, 0.5) - v(0, 0.1, 0), 0.075, hexa((2.4, 1.3, 0.45)), 2, 4)
    for (side, k), shapes in parts.items():
        w.add(f"Strings{'Out' if side > 0 else 'In'}{k}", shapes)


def boards(w):
    """Printed boards along the edge of the road, which the crowd leans on."""
    course = w.course
    for side in (-1, 1):
        for k in range(10):
            s = Shape()
            start, end = max(k * course.length / 10, 3), min((k + 1) * course.length / 10, course.length - 3)
            n = round((end - start) / 1.5)
            for i in range(n):
                a, b = (start + (end - start) * j / n for j in (i, i + 1))
                # The words run the way that they are read from the road.
                ua, ub = -side * a / 15.2, -side * b / 15.2
                low = [course.beside(a, side * 6.42, -0.1), course.beside(b, side * 6.42, -0.1)]
                high = [course.beside(b, side * 6.5, 0.95), course.beside(a, side * 6.5, 0.95)]
                face, uv = [*low, *high], [(ua, 0), (ub, 0), (ub, 1), (ua, 1)]
                s.face(face, "#ffffff", uv, True)
            w.add(f"Boards{'Out' if side > 0 else 'In'}{k}", {"board": s})


def signs(w):
    """One every 100 m, and the flags of the start straight."""
    course = w.course
    for k, d in enumerate(range(100, course.length, 100)):
        s, p = Shape(), Shape()
        s.tube([(0, 0, 0), (0, 2.2, 0)], 0.06, "#ffffff", 8)
        u, t = (k % 3) / 3, 1 - (k // 3) / 6
        # Its face looks back down the road, at those who are coming.
        p.face([v(1.15, 2.02, -0.1), v(-1.15, 2.02, -0.1), v(-1.15, 2.98, -0.1), v(1.15, 2.98, -0.1)], "#ffffff", [(u, t - 1 / 6), (u + 1 / 3, t - 1 / 6), (u + 1 / 3, t), (u, t)])
        name = f"Sign{k}"
        w.add(name, {"paint": s, "print": p})
        _, _, dx, dz = course.at(d)
        w.stand(name, 1, course.beside(d, ROAD / 2 + 1.8), math.atan2(dx, dz))
    for i, c in enumerate(FLAGS):
        w.add(f"Flag{i}", kit.flag(c))
    for i in range(12):
        d = -24 + i * 7 + (4 if i > 3 else 0)
        for side in (1, -1):
            _, _, dx, dz = course.at(d)
            w.stand(f"Flag{i % 3}", side, course.beside(d, side * (ROAD / 2 + 2.6)), math.atan2(dx, dz))


def gate(w):
    w.add("Gate", kit.gate(ROAD))
    p = Shape()
    for z, k in ((0.37, 1), (-0.37, -1)):
        p.face([v(-6.2 * k, 5.235, z), v(6.2 * k, 5.235, z), v(6.2 * k, 6.965, z), v(-6.2 * k, 6.965, z)], "#ffffff", [(0, 0), (1, 0), (1, 0.3), (0, 0.3)])
    w.add("Gate", {"print": p})
    x, z, dx, dz = w.course.at(0)
    w.stand("Gate", -1, (x, 0, z), math.atan2(dx, dz))


def crowd(w):
    """Packed at the line and on the bends, looser in between. Each has a number that the app draws their looks from."""
    dice, course = random.Random(311), w.course
    for i in range(5):
        w.add(f"Person{i}", kit.person(i))
    for side in (-1, 1):
        for row in range(3):
            d = dice.random()
            while d < course.length:
                line = min(d, course.length - d)
                near = line < 80
                # The gate's feet stand here.
                if line > 1.6 and (near or (math.sin(d * 0.11 + side) < 0.97 and (row < 2 or side < 0))):
                    at = course.beside(d, side * (7.75 + row * 0.72 + dice.random() * 0.25))
                    _, _, dx, dz = course.at(d)
                    size = (0.94 + dice.random() * 0.16 if dice.random() > 0.16 else 0.68) + row * 0.05
                    w.stand(f"Person{dice.randrange(5)}", side, (at[0], w.ground(at[0], at[2]) - 0.02, at[2]), math.atan2(dz * side, -dx * side) + (dice.random() - 0.5) * 0.8, size)
                d += 0.62 + dice.random() * (0.2 if near else 0.5)
    for i in range(5):
        w.add(f"Placard{i}", kit.placard(((i % 3) / 3, 0.3 + 0.1 * (1 - i // 3), (i % 3 + 1) / 3, 0.4 + 0.1 * (1 - i // 3))))
    for i in range(round(course.length / 7) * 2):
        side = 1 if i % 2 else -1
        d = 4 + (i // 2 + dice.random() * 0.7) * 6.95
        at = course.beside(d, side * (8.75 + dice.random() * 0.4))
        _, _, dx, dz = course.at(d)
        w.stand(f"Placard{(i // 2) % 5}", side, (at[0], w.ground(at[0], at[2]) + dice.random() * 0.15, at[2]), math.atan2(dz * side, -dx * side) + (dice.random() - 0.5) * 0.5)


def far(w):
    """Islands on the horizon, and boats at anchor."""
    s, dice = Shape(), random.Random(3)
    for k, (x, z, wide, tall) in enumerate(((1050, -260, 620, 210), (620, -1150, 760, 260), (-560, -1180, 560, 170), (-1250, -420, 700, 150), (-900, 760, 480, 150), (420, 1150, 640, 200), (1300, 480, 420, 120))):
        r = np.random.default_rng(k * 97 + 13)
        peaks = [((r.random() - 0.5) * 0.5, (r.random() - 0.5) * 0.3, 0.35 + r.random() * 0.65, 0.09 + r.random() * 0.09) for _ in range(5)]
        nu, nv = 40, 18
        u, t = np.meshgrid(np.linspace(-0.5, 0.5, nu + 1), np.linspace(-0.5, 0.5, nv + 1))
        h = np.max([high * np.exp(-((u - a) ** 2 + ((t - b) * 0.55) ** 2) / (broad * broad * 2)) for a, b, high, broad in peaks], 0)
        h = tall * h * smooth(0, 0.16, 0.5 - np.abs(u)) * smooth(0, 0.2, 0.5 - np.abs(t)) * (0.86 + 0.28 * r.random(u.shape)) - 4
        turn = -math.atan2(z, x) + math.pi / 2
        c, n = math.cos(turn), math.sin(turn)
        p = lambda i, j: v(x + u[j, i] * wide * c + t[j, i] * wide * 0.55 * n, h[j, i], z - u[j, i] * wide * n + t[j, i] * wide * 0.55 * c)
        for j in range(nv):
            for i in range(nu):
                if h[j : j + 2, i : i + 2].max() > -2:
                    tone = mix(hexa("#5d4b86"), hexa("#8a6a98"), min(max(h[j, i] / tall, 0), 1))
                    s.face([p(i, j), p(i, j + 1), p(i + 1, j + 1), p(i + 1, j)], tone)
    w.add("Islands", {"far": s})
    w.add("Yacht0", kit.yacht(0))
    w.add("Yacht1", kit.yacht(1))
    # In the lagoon and off the beach, where the water is deep enough.
    wanted = 15
    while wanted:
        x, z = dice.uniform(-260, 300), dice.uniform(-330, 130)
        off = float(w.course.off(x, z))
        if (off > 92 or off < -32) and w.ground(x, z) < -2.6:
            w.stand(f"Yacht{wanted % 2}", -1, (x, -0.6, z), dice.random() * math.tau, 0.9 + dice.random() * 0.5)
            wanted -= 1


def main(course, folder, blend=None):
    clear()
    w = World(Course(course))
    terrain(w)
    road(w)
    plants(w, town(w))
    lights(w)
    boards(w)
    signs(w)
    gate(w)
    crowd(w)
    far(w)
    for thing in w.things:
        name = thing.name
        if name.endswith(".001"):  # a second mesh of the same thing and material would hide the first
            raise SystemExit(f"Two things are called {name[:-4]}.")
    folder = Path(folder)
    export(folder / "world.glb", w.things)
    pack(folder / "world.glb")
    (folder / "world.json").write_text(json.dumps({"depths": w.depths, "places": w.places}, separators=(",", ":")))
    if blend:
        bpy.ops.wm.save_as_mainfile(filepath=str(Path(blend).resolve()))
    print("things", len(w.things), "corners", sum(len(t.data.vertices) for t in w.things), "places", {k: len(p["in"]) + len(p["out"]) for k, p in w.places.items()})


if __name__ == "__main__":
    main(*sys.argv[sys.argv.index("--") + 1 :])
