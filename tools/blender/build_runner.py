"""Sculpts the runner from soft volumes round a skeleton, and skins them to it so that they bend without seams.

    blender -b --factory-startup -P tools/blender/build_runner.py -- <runner.glb> [scene.blend]

Metres, standing at the origin, facing +z, with y up and the arms a little out from the sides. Left is -x.
Each part is made three times: `fine` for you, `plain` for the others, and `far` for when they are far off.
The stride is not in here. The app works it out, so that a foot stays where it lands at any speed the band gives.
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
from mesh import clear, export  # noqa: E402
from pack import pack  # noqa: E402

BONES = ["hips", "waist", "chest", "neck", "head", "armL", "armR", "foreL", "foreR", "handL", "handR", "thighL", "thighR", "shinL", "shinR", "footL", "footR", "tail"]
SPLAY, UPPER, LOWER = 0.5, 0.285, 0.25
SHOULDER = (0.172, 1.425, -0.012)


def out(start, length, front=0.0, side=0.0):
    """A place down the arm from a joint."""
    s, c = math.sin(SPLAY), math.cos(SPLAY)
    return (start[0] + s * length + c * side, start[1] - c * length + s * side, start[2] + front)


ELBOW = out(SHOULDER, UPPER)
WRIST = out(ELBOW, LOWER)
HIP, KNEE, ANKLE = (0.088, 0.925, 0), (0.09, 0.505, 0.008), (0.088, 0.088, -0.018)
mirror = lambda p: (-p[0], p[1], p[2])
same = lambda p: p
JOINTS = [
    (-1, (0, 0.955, 0)), (0, (0, 1.06, -0.005)), (1, (0, 1.2, -0.01)), (2, (0, 1.475, -0.015)), (3, (0, 1.585, 0.005)),
    (2, mirror(SHOULDER)), (2, SHOULDER), (5, mirror(ELBOW)), (6, ELBOW), (7, mirror(WRIST)), (8, WRIST),
    (0, mirror(HIP)), (0, HIP), (11, mirror(KNEE)), (12, KNEE), (13, mirror(ANKLE)), (14, ANKLE), (4, (0, 1.735, -0.1)),
]


# --- volumes: each gives how far places are from a surface, below 0 inside it -------------------------------------
def ball(c, r):
    def d(x, y, z):
        a, b, e = (x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]
        k = np.sqrt(a * a + b * b + e * e)
        g = np.sqrt((a / r[0]) ** 2 + (b / r[1]) ** 2 + (e / r[2]) ** 2)
        return np.where(k < 1e-4, -min(r), k * (k - 1) / np.maximum(g, 1e-9))

    return d


def cone(a, b, r1, r2):
    a, b = np.array(a, float), np.array(b, float)
    ba = b - a
    l2 = ba @ ba
    rr = r1 - r2
    a2, il2 = l2 - rr * rr, 1 / l2

    def d(x, y, z):
        px, py, pz = x - a[0], y - a[1], z - a[2]
        q = px * ba[0] + py * ba[1] + pz * ba[2]
        w = q - l2
        x2 = (px * l2 - ba[0] * q) ** 2 + (py * l2 - ba[1] * q) ** 2 + (pz * l2 - ba[2] * q) ** 2
        y2, z2 = q * q * l2, w * w * l2
        k = np.sign(rr) * rr * rr * x2
        side = (np.sqrt(np.maximum(x2 * a2 * il2, 0)) + q * rr) * il2 - r1
        return np.where(np.sign(w) * a2 * z2 > k, np.sqrt(x2 + z2) * il2 - r2, np.where(np.sign(q) * a2 * y2 < k, np.sqrt(x2 + y2) * il2 - r1, side))

    return d


def smin(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * 0.25


def smax(a, b, k):
    return -smin(-a, -b, k)


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


part = lambda bone, d, k=0.03: (bone, d, k)
pair = lambda bone, twin, make, k=0.03: [part(bone, make(mirror), k), part(twin, make(same), k)]
limb = lambda bone, make, k=0.03: pair(bone, bone + 1, make, k)
both = lambda bone, make, k=0.03: pair(bone, bone, make, k)

TRUNK = [
    part(0, ball((0, 0.96, -0.004), (0.15, 0.11, 0.1))),
    *both(0, lambda m: ball(m((0.072, 0.915, -0.055)), (0.08, 0.088, 0.076)), 0.04),
    part(1, ball((0, 1.085, 0.002), (0.128, 0.16, 0.09)), 0.05),
    part(2, ball((0, 1.27, -0.008), (0.148, 0.19, 0.108)), 0.06),
    *both(2, lambda m: ball(m((0.072, 1.335, 0.055)), (0.082, 0.062, 0.048)), 0.05),
    *both(2, lambda m: ball(m((0.1, 1.29, -0.045)), (0.062, 0.13, 0.06)), 0.05),
    *both(2, lambda m: ball(m((0.075, 1.38, -0.075)), (0.07, 0.075, 0.035)), 0.04),
    *both(2, lambda m: cone(m((0.03, 1.44, -0.025)), m((0.15, 1.432, -0.018)), 0.052, 0.046), 0.05),
    *both(2, lambda m: cone(m((0.02, 1.53, -0.03)), m((0.12, 1.455, -0.03)), 0.036, 0.028), 0.05),
]
LIMBS = [
    part(3, cone((0, 1.44, -0.022), (0, 1.61, 0.006), 0.06, 0.053), 0.035),
    *both(3, lambda m: cone(m((0.012, 1.455, 0.04)), m((0.046, 1.6, -0.01)), 0.011, 0.016), 0.02),
    # The cords at the back of the neck, the point of each elbow, and the bones of each wrist.
    *both(3, lambda m: cone(m((0.02, 1.47, -0.055)), m((0.022, 1.615, -0.036)), 0.02, 0.016), 0.022),
    *limb(7, lambda m: ball(m(out(ELBOW, -0.004, -0.026)), (0.017, 0.022, 0.016)), 0.018),
    *limb(9, lambda m: ball(m(out(WRIST, 0.004, -0.008, 0.016)), (0.01, 0.013, 0.011)), 0.012),
    *limb(5, lambda m: ball(m((0.186, 1.415, -0.01)), (0.053, 0.074, 0.056)), 0.055),
    *limb(5, lambda m: cone(m(SHOULDER), m(ELBOW), 0.045, 0.034), 0.03),
    *limb(5, lambda m: cone(m(out(SHOULDER, 0.12, 0.016)), m(out(SHOULDER, 0.2, 0.014)), 0.035, 0.03), 0.02),
    *limb(5, lambda m: cone(m(out(SHOULDER, 0.1, -0.022)), m(out(SHOULDER, 0.19, -0.016)), 0.035, 0.028), 0.02),
    *limb(7, lambda m: cone(m(ELBOW), m(WRIST), 0.035, 0.0235), 0.02),
    *limb(7, lambda m: cone(m(out(ELBOW, 0.035, 0.004, 0.008)), m(out(ELBOW, 0.185, 0.001, 0.001)), 0.0375, 0.0235), 0.03),
    # The arm runs on into the hand, so that no seam shows at the wrist.
    *limb(9, lambda m: cone(m(WRIST), m(out(WRIST, 0.036, 0, 0.002)), 0.0232, 0.02), 0.02),
    *limb(11, lambda m: cone(m(HIP), m(KNEE), 0.083, 0.047), 0.035),
    *limb(11, lambda m: cone(m((0.1, 0.8, 0.022)), m((0.1, 0.62, 0.022)), 0.066, 0.042), 0.03),
    *limb(11, lambda m: cone(m((0.07, 0.62, 0.022)), m((0.074, 0.565, 0.022)), 0.04, 0.032), 0.02),
    *limb(11, lambda m: cone(m((0.09, 0.8, -0.03)), m((0.09, 0.6, -0.022)), 0.056, 0.034), 0.03),
    *limb(13, lambda m: ball(m((0.09, 0.508, 0.03)), (0.034, 0.038, 0.028)), 0.02),
    *limb(13, lambda m: cone(m(KNEE), m(ANKLE), 0.044, 0.029), 0.03),
    *limb(13, lambda m: ball(m((0.103, 0.385, -0.024)), (0.039, 0.115, 0.041)), 0.035),
    *limb(13, lambda m: ball(m((0.075, 0.37, -0.026)), (0.038, 0.12, 0.042)), 0.035),
    *limb(15, lambda m: cone(m(ANKLE), m((0.088, 0.05, 0.05)), 0.033, 0.028), 0.02),
]
HANDS = [
    *limb(9, lambda m: cone(m(out(WRIST, 0.02, 0.008, 0.002)), m(out(WRIST, 0.068, 0.016, 0.003)), 0.021, 0.0165), 0.02),
    *limb(9, lambda m: cone(m(out(WRIST, 0.02, -0.008, 0.002)), m(out(WRIST, 0.066, -0.018, 0.002)), 0.021, 0.0155), 0.02),
]
# A loose fist: each finger folds in at its joints, and the thumb lies over the first.
for f, long in ((-0.0265, 0.9), (-0.0095, 0.98), (0.0085, 1), (0.0255, 0.94)):
    bends = [(0.07, 0.007), (0.07 + 0.036 * long, 0.005), (0.07 + 0.044 * long, -0.018), (0.07 + 0.018 * long, -0.033), (0.07 + 0.002 * long, -0.026)]
    for i, (a, b) in enumerate(zip(bends, bends[1:])):
        HANDS += limb(9, lambda m: cone(m(out(WRIST, a[0], f, a[1])), m(out(WRIST, b[0], f, b[1])), 0.0102 - i * 0.0006, 0.0098 - i * 0.0006), 0.003 if i else 0.0055)
HANDS += limb(9, lambda m: cone(m(out(WRIST, 0.016, 0.022, -0.006)), m(out(WRIST, 0.05, 0.038, -0.018)), 0.0155, 0.0122), 0.014)
HANDS += limb(9, lambda m: cone(m(out(WRIST, 0.05, 0.038, -0.018)), m(out(WRIST, 0.078, 0.03, -0.036)), 0.0115, 0.0092), 0.004)
HEAD = [
    part(4, ball((0, 1.7, -0.01), (0.077, 0.094, 0.096))),
    part(4, ball((0, 1.655, 0.027), (0.061, 0.082, 0.064)), 0.03),
    *both(4, lambda m: cone(m((0.048, 1.628, 0.004)), m((0.016, 1.585, 0.058)), 0.021, 0.02), 0.03),
    part(4, cone((0, 1.584, 0.066), (0, 1.588, 0.062), 0.02, 0.02), 0.02),
    *both(4, lambda m: ball(m((0.041, 1.652, 0.058)), (0.022, 0.019, 0.02)), 0.02),
    part(4, cone((0, 1.69, 0.082), (0, 1.655, 0.1), 0.0085, 0.0125), 0.014),
    *both(4, lambda m: ball(m((0.0115, 1.65, 0.09)), (0.0095, 0.008, 0.011)), 0.008),
    *both(4, lambda m: cone(m((0.012, 1.701, 0.083)), m((0.047, 1.701, 0.064)), 0.0095, 0.009), 0.014),
    part(4, ball((0, 1.6185, 0.076), (0.026, 0.0115, 0.0125)), 0.01),
    *both(4, lambda m: ball(m((0.077, 1.667, -0.006)), (0.0095, 0.03, 0.018)), 0.008),
    part(3, cone((0, 1.55, -0.008), (0, 1.61, 0.006), 0.046, 0.048), 0.03),
]
SOCKETS = [ball((0.0305 * s, 1.681, 0.094), (0.0155, 0.0088, 0.016)) for s in (-1, 1)]
BODY = TRUNK + LIMBS


def join(parts):
    def d(x, y, z):
        got = parts[0][1](x, y, z)
        for _, f, k in parts[1:]:
            got = smin(got, f(x, y, z), k)
        return got

    return d


arms = join([p for p in LIMBS if 7 <= p[0] <= 10] + HANDS)


def hand(x, y, z):
    """Hands have a finer surface than the rest, and start just inside the wrist."""
    along = (np.abs(x) - WRIST[0]) * math.sin(SPLAY) - (y - WRIST[1]) * math.cos(SPLAY)
    return np.maximum(arms(x, y, z) + 0.0045 * (1 - step(-0.034, 0.016, along)), -0.03 - along)


def wave(x, y, z):
    return np.sin(x * 31 + y * 17) * np.sin(y * 43 - z * 23 + x * 9) + 0.5 * np.sin(y * 71 + x * 37 + z * 29)


# --- what they wear: the body's own shape, let out a little and cut -----------------------------------------------
trunk = join(TRUNK)
scoop = ball((0, 1.535, 0.03), (0.086, 0.1, 0.14))


def armhole(y):
    return 0.103 + 0.09 * (1 - step(1.27, 1.43, y))


def vest(x, y, z):
    ease = 0.0105 + 0.003 * step(1.0, 1.06, y) + 0.011 * (1 - step(1.08, 1.27, y)) * step(1.0, 1.075, y)
    d = trunk(x, y, z) - ease - 0.0021 * wave(x, y, z) * (1 - step(1.25, 1.4, y) * 0.75)
    # The hollow of the spine, and cloth pulled between the shoulder blades.
    spine = np.where(z < 0, 0.0055 * np.exp(-((x / 0.02) ** 2)) * step(1.02, 1.1, y) * (1 - step(1.36, 1.45, y)), 0)
    return smax(smax(d + spine, np.abs(x) - armhole(y), 0.013), smax(-scoop(x, y, z), 0.97 - y, 0.004), 0.013)


LEGHOLES = [cone((0.09 * s, 0.92, -0.004), (0.104 * s, 0.7, 0.002), 0.096, 0.1) for s in (-1, 1)]


def shorts(x, y, z):
    s = np.abs(x)
    d = trunk(x, y, z) - 0.0235 - 0.009 * step(0.975, 1.01, y)
    d = smin(d, np.minimum(LEGHOLES[0](x, y, z), LEGHOLES[1](x, y, z)), 0.03) - 0.0026 * wave(x * 0.8, y * 0.6, z * 0.8) * (1 - step(0.95, 1.0, y))
    d = smax(d, y - 1.022, 0.006)
    d = smax(d, np.minimum(0.007 - s, 0.835 - y), 0.008)
    # The split up each side.
    d = np.maximum(d, np.where(s > 0.13, 0.04 * (0.765 - y) / 0.1 * 0.35 - np.abs(z + 0.004), -1))
    return smax(d, 0.69 + 0.1 * np.maximum(0, s - 0.1) - y, 0.004)


leg = join([p for p in LIMBS if 13 <= p[0] <= 16])


def sock(x, y, z):
    return smax(leg(x, y, z) - 0.0045 - 0.0014 * np.sin(y * 420), smax(y - 0.215, 0.05 - y, 0.003), 0.003)


# --- shoes, each on its own foot ----------------------------------------------------------------------------------
def upper(x, y, z):
    s = np.abs(x) - 0.088
    d = cone((0, 0.07, -0.04), (0.002, 0.05, 0.1), 0.037, 0.036)(s, y, z)
    d = smin(d, cone((0, 0.1, -0.022), (0, 0.072, 0.045), 0.034, 0.031)(s, y, z), 0.025)
    d = smin(d, ball((-0.002, 0.045, 0.128), (0.041, 0.03, 0.052))(s, y, z), 0.025)
    d = smin(d, cone((0, 0.075, -0.07), (0, 0.118, -0.064), 0.013, 0.008)(s, y, z), 0.02)
    return smax(smax(d, -cone((0, 0.125, -0.02), (0, 0.17, -0.02), 0.03, 0.05)(s, y, z), 0.008), 0.03 - y, 0.004)


def under(z):
    """How high the ground side of the sole is: up at the toe, and a little at the heel."""
    t = (z + 0.085) / 0.27
    return 0.022 * step(0.72, 1.05, t) + 0.012 * (1 - step(0, 0.14, t))


def sole(x, y, z):
    s, t = np.abs(x) - 0.088, (z + 0.085) / 0.27
    half = 0.037 + 0.011 * step(0.35, 0.72, t) - np.where(t < 0.62, 0.006 * np.sin(np.pi * np.clip(t * 1.6, 0, 1)), 0)
    long = np.maximum(np.abs(z - 0.045) - 0.094, 0)
    high = 0.049 - 0.012 * step(0.2, 0.8, t) + 0.008 * step(0.85, 1.05, t)
    return smax(smax(np.sqrt(s * s + long * long) - half, y - high, 0.01), 0.003 + under(z) - y, 0.008)


LACES = [cone((s * 0.088 - 0.019, 0.1195 - i * 0.0082, 0.022 + i * 0.017), (s * 0.088 + 0.019, 0.1195 - i * 0.0082, 0.028 + i * 0.017), 0.0034, 0.0034) for i in range(5) for s in (-1, 1)]


def lace(x, y, z):
    return np.min([d(x, y, z) for d in LACES], 0)


def trim(x, y, z):
    s = np.abs(np.abs(x) - 0.088)
    slab = lambda at, half: np.abs((z - at + (y - 0.06)) * 0.75) - half
    return np.maximum.reduce([upper(x, y, z) - 0.0018, np.minimum(slab(0.018, 0.0105), slab(0.046, 0.0035)), 0.021 - s, 0.046 - y])


def dark(x, y, z):
    u, s = upper(x, y, z), np.abs(np.abs(x) - 0.088)
    heel = np.maximum.reduce([u - 0.002, z + 0.052 + (y - 0.05) * 0.25, 0.046 - y, y - 0.105])
    lugs = sole(x, y, z) - 0.0016 + 0.0034 * step(0.1, 0.7, np.sin(z * 290 + s * 160)) * (1 - step(0.008, 0.02, y - under(z)))
    return np.minimum.reduce([heel, np.maximum(lugs, y - 0.014 - under(z)), np.maximum.reduce([u - 0.003, 0.098 - y, z - 0.03])])


# --- head and hair ------------------------------------------------------------------------------------------------
skull = ball((0, 1.702, -0.01), (0.083, 0.1, 0.103))


def hairline(x, y, z):
    return (np.maximum(1.748 + 0.75 * (z - 0.075) - 1.6 * np.maximum(0, np.abs(x) - 0.045), 1.632) - y) * 0.75


def curls(x, y, z):
    """Coils of every size and lean, so that no pattern shows."""
    a, b, c = x + 0.012 * np.sin(y * 83 + z * 47), y + 0.012 * np.sin(z * 91 + x * 59), z + 0.012 * np.sin(x * 77 + y * 67)
    return 0.6 * np.sin(a * 235 + c * 90) * np.sin(b * 250 - a * 60) * np.sin(c * 240 + b * 70) + 0.4 * np.sin(a * 390 + b * 130) * np.sin(c * 410 - b * 170)


def cropped(x, y, z):
    h = hairline(x, y, z)
    return smax(skull(x, y, z) - 0.0035 * step(0, 0.05, -h) - 0.0026 * curls(x, y, z), h, 0.008)


def combed(x, y, z):
    return smax(skull(x, y, z) - 0.006 - 0.0025 * np.sin(x * 260 + z * 30) * step(1.66, 1.72, y), hairline(x, y, z), 0.01)


def swept(x, y, z):
    return smax(skull(x, y, z) - 0.001 - 0.0016 * np.sin(np.arctan2(x, 1.77 - y) * 46), hairline(x, y, z), 0.008)


def bunned(x, y, z):
    return smin(swept(x, y, z), ball((0, 1.775, -0.1), (0.046, 0.044, 0.042))(x, y, z) - 0.003 * curls(x, y, z), 0.012)


def tailed(x, y, z):
    d = np.minimum(cone((0, 1.735, -0.1), (0, 1.69, -0.155), 0.018, 0.029)(x, y, z), cone((0, 1.69, -0.155), (0, 1.53, -0.165), 0.03, 0.01)(x, y, z))
    return d - 0.002 * np.sin(x * 330 + y * 40)


BROWS = [cone((0.014 * s, 1.702, 0.0935), (0.045 * s, 1.705, 0.075), 0.0042, 0.0026) for s in (-1, 1)]
brow = lambda x, y, z: np.minimum(BROWS[0](x, y, z), BROWS[1](x, y, z))
face = join(HEAD)
head = lambda x, y, z: smax(smax(face(x, y, z), -SOCKETS[0](x, y, z), 0.007), -SOCKETS[1](x, y, z), 0.007)


def band(x, y, z):
    """The band on the left wrist, which is what this race is run with."""
    c = out(WRIST, -0.022)
    px, py, pz = -x - c[0], y - c[1], z - c[2]
    along, side = px * math.sin(SPLAY) - py * math.cos(SPLAY), px * math.cos(SPLAY) + py * math.sin(SPLAY)
    ring = np.maximum(np.hypot(side, pz) - 0.0285, np.abs(along) - 0.0085)
    screen = np.maximum.reduce([np.abs(side - 0.027) - 0.0045, np.abs(along) - 0.0165, np.abs(pz) - 0.011])
    return np.minimum(ring, screen) - 0.0015


body = join(BODY)


def clad(x, y, z):
    """All that is in the way of the light: the body and its clothes."""
    got = body(x, y, z)
    got = np.minimum(got, np.where((y > 0.96) & (np.abs(x) < 0.24), vest(x, y, z), 1))
    return np.minimum(got, np.where((y > 0.66) & (y < 1.05) & (np.abs(x) < 0.26), shorts(x, y, z), 1))


# --- from volumes to a skinned surface ----------------------------------------------------------------------------
def surface(d, low, high, size):
    """The surface where the volume ends, as evenly spaced points joined in fours."""
    axes = [np.arange(math.ceil((b - a) / size) + 1) * size + a for a, b in zip(low, high)]
    x, y, z = np.meshgrid(*axes, indexing="ij")
    f = d(x, y, z)
    n = f.shape
    cells = tuple(k - 1 for k in n)
    total, many = np.zeros(cells + (3,)), np.zeros(cells)
    corner = lambda c: f[c[0] : n[0] - 1 + c[0], c[1] : n[1] - 1 + c[1], c[2] : n[2] - 1 + c[2]]
    for axis in range(3):
        for p in range(4):
            a = [0, 0, 0]
            a[(axis + 1) % 3], a[(axis + 2) % 3] = p & 1, p >> 1
            b = a.copy()
            b[axis] = 1
            va, vb = corner(a), corner(b)
            cut = (va < 0) != (vb < 0)
            t = np.where(cut, va / np.where(cut, va - vb, 1), 0)
            for k in range(3):
                total[..., k] += cut * (a[k] + (t if k == axis else 0))
            many += cut
    used = many > 0
    ids = np.full(cells, -1)
    ids[used] = np.arange(used.sum())
    points = np.array(low) + (np.argwhere(used) + total[used] / many[used][:, None]) * size
    faces = []
    for axis in range(3):
        j, k = (axis + 1) % 3, (axis + 2) % 3
        a = [slice(1, n[i] - 1) for i in range(3)]
        b = a.copy()
        a[axis], b[axis] = slice(0, n[axis] - 1), slice(1, n[axis])
        into, beyond = f[tuple(a)] < 0, f[tuple(b)] < 0
        at = np.argwhere(into != beyond)
        flip = ~into[into != beyond]
        where = at.copy()
        where[:, j] += 1
        where[:, k] += 1
        quad = []
        for dj, dk in ((1, 1), (0, 1), (0, 0), (1, 0)):
            c = where.copy()
            c[:, j] -= dj
            c[:, k] -= dk
            quad.append(ids[c[:, 0], c[:, 1], c[:, 2]])
        quad = np.stack(quad, 1)
        quad[flip] = quad[flip][:, ::-1]
        faces.append(quad)
    faces = np.concatenate(faces)
    return points, faces[(faces >= 0).all(1)]


CHILDREN = [[i, p] + [k for k, (q, _) in enumerate(JOINTS) if q == i] for i, (p, _) in enumerate(JOINTS)]
KIN = [[b for b in kin if b >= 0] for kin in CHILDREN]
BY_BONE = [[d for b, d, _ in BODY + HANDS + HEAD if b == i] for i in range(len(JOINTS))]


def weigh(p, only=None):
    """How much each joint carries each point: the nearest one, shared with its neighbours round a bend."""
    x, y, z = p.T
    near = np.stack([np.min([d(x, y, z) for d in ds], 0) if ds and (not only or i in only) else np.full(len(p), 9.0) for i, ds in enumerate(BY_BONE)], 1)
    first = near.argmin(1)
    soft = np.array([0.085, 0.085, 0.085, 0.06, 0.06, 0.1, 0.1, 0.06, 0.06, 0.06, 0.06, 0.085, 0.085, 0.09, 0.09, 0.09, 0.09, 0.09])[first]
    kin = np.zeros((len(JOINTS), len(JOINTS)), bool)
    for i in range(len(JOINTS)):
        kin[i, [0, 1, i, i + 2] if i in (11, 12) else KIN[i]] = True
    w = 1 - (near - near[np.arange(len(p)), first][:, None]) / soft[:, None]
    # The waistband stays on the hips however high a knee comes.
    w[:, 0] = np.maximum(w[:, 0], np.where((y > 0.8) & (first >= 11), step(0.86, 0.975, y), 0))
    w = np.where(kin[first] & (near < 9), np.maximum(w, 0) ** 2, 0)
    w[:, 11:13] *= (1 - step(0.875, 0.975, y))[:, None]
    # A knee shares its bend evenly above and below.
    knee = np.isin(first, (11, 12, 13, 14)) & (y < 0.64) & (y > 0.3)
    t = step(KNEE[1] - 0.075, KNEE[1] + 0.065, y)
    for side in (11, 12):
        mine = knee & (first % 2 == side % 2)
        w[mine] = 0
        w[mine, side], w[mine, side + 2] = t[mine], 1 - t[mine]
    small = np.sort(w, 1)[:, -4][:, None]
    w = np.where(w >= small, w, 0)
    return w / w.sum(1, keepdims=True)


def build(name, rig, d, low, high, size, bone=None, only=None, paint=None, ao=None, soft=0.95, even=None, under=None):
    points, faces = surface(d, low, high, size)
    if under:
        # What its clothes hide is left out.
        seen = ~under(*points.T)
        faces = faces[seen[faces].any(1)]
        kept = np.unique(faces)
        again = np.zeros(len(points), int)
        again[kept] = np.arange(len(kept))
        points, faces = points[kept], again[faces]
    x, y, z = points.T
    e = even or size * 0.55  # how wide the surface is read, so that fine relief does not glitter
    normal = np.stack((d(x + e, y, z) - d(x - e, y, z), d(x, y + e, z) - d(x, y - e, z), d(x, y, z + e) - d(x, y, z - e)), 1)
    normal /= np.maximum(np.linalg.norm(normal, axis=1, keepdims=True), 1e-9)
    # Folds and hollows are darker, where less of the sky reaches.
    shut = 0
    for h, w in ((0.012, 0.5), (0.03, 0.3), (0.06, 0.2)):
        shut = shut + np.maximum(0, 1 - (ao or d)(*(points + normal * h).T) / h) * w
    colour = np.ones((len(points), 4))
    if paint:
        colour[:, :3] *= paint(x, y, z)
    colour[:, :3] *= (1 - np.minimum(0.8 if soft > 1 else 0.72, shut * soft))[:, None]

    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(np.stack((x, -z, y), 1).tolist(), [], faces.tolist())
    layer = mesh.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
    layer.data.foreach_set("color", colour.ravel())
    # Each side takes its own half of the picture: the front, then the back.
    back = normal[faces].sum(1)[:, 2] < 0
    u = (x[faces] - low[0]) / (high[0] - low[0])
    u = np.where(back[:, None], 1 - u / 2, u / 2)
    uv = mesh.uv_layers.new(name="UVMap")
    uv.data.foreach_set("uv", np.stack((u, (y[faces] - low[1]) / (high[1] - low[1])), -1).ravel())
    mesh.polygons.foreach_set("use_smooth", [True] * len(faces))
    mesh.normals_split_custom_set_from_vertices(np.stack((normal[:, 0], -normal[:, 2], normal[:, 1]), 1).tolist())
    thing = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(thing)
    if bone is None:
        weights = weigh(points, only)
    else:
        weights = np.zeros((len(points), len(JOINTS)))
        weights[np.arange(len(points)), bone(x)] = 1
    for i in range(len(JOINTS)):
        group = thing.vertex_groups.new(name=BONES[i])
        for k in np.flatnonzero(weights[:, i] > 0.002):
            group.add([int(k)], float(weights[k, i]), "REPLACE")
    thing.parent = rig
    thing.modifiers.new("Skeleton", "ARMATURE").object = rig
    return thing


def skeleton():
    """Every bone points straight up, so that a joint at rest has no turn of its own and the app's sums stay plain."""
    data = bpy.data.armatures.new("Runner")
    rig = bpy.data.objects.new("Runner", data)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")
    made = []
    for (parent, (x, y, z)), name in zip(JOINTS, BONES):
        b = data.edit_bones.new(name)
        b.head, b.tail, b.roll = (x, -z, y), (x, -z, y + 0.05), 0
        if parent >= 0:
            b.parent = made[parent]
        made.append(b)
    bpy.ops.object.mode_set(mode="OBJECT")
    return rig


def sculpt(finish, rig):
    size = {"fine": 0.0105, "plain": 0.016, "far": 0.027}[finish]
    small = {"fine": 0.0045, "plain": 0.0075, "far": 0.0135}[finish]
    hair = ((-0.1, 1.6, -0.15), (0.1, 1.85, 0.12))
    feet = ((-0.15, -0.01, -0.1), (0.15, 0.15, 0.21))
    foot = lambda x: np.where(x < 0, 15, 16)
    on = lambda bone: lambda x: np.full(len(x), bone)
    grey = lambda k: np.repeat(k[:, None], 3, 1)
    knees = lambda x, y, z: np.where(((y > 0.47) & (y < 0.55) & (z > 0.02))[:, None], (0.9, 0.84, 0.82), 1)
    # Bound edges at the neck and arms, a shade darker.
    bound = lambda x, y, z: grey(0.62 + 0.38 * step(0.004, 0.013, np.minimum(armhole(y) - np.abs(x), scoop(x, y, z))))
    ends = lambda x, y, z: grey(1 + 0.9 * (1 - step(0.002, 0.022, -hairline(x, y, z))))
    covered = lambda x, y, z: (
        ((y > 0.96) & (np.abs(x) < 0.24) & (vest(x, y, z) < -0.008)) | ((y > 0.67) & (y < 1.04) & (np.abs(x) < 0.26) & (shorts(x, y, z) < -0.008))
        | (upper(x, y, z) < -0.008)
    )
    made = {
        "body": dict(d=body, low=(-0.56, 0.02, -0.19), high=(0.56, 1.7, 0.15), size=size, ao=clad, paint=knees, under=covered),
        "hand": dict(d=hand, low=(-0.53, 0.83, -0.06), high=(0.53, 0.98, 0.06), size=small * 0.8, only=(7, 8, 9, 10), ao=arms, soft=1.5),
        "head": dict(d=head, low=(-0.1, 1.5, -0.13), high=(0.1, 1.82, 0.13), size=small, only=(3, 4), soft=0.55),
        "vest": dict(d=vest, low=(-0.24, 0.95, -0.17), high=(0.24, 1.53, 0.17), size=size * 0.6, only=(0, 1, 2), ao=clad, paint=bound),
        "shorts": dict(d=shorts, low=(-0.26, 0.66, -0.2), high=(0.26, 1.05, 0.19), size=size * 0.9, only=(0, 1, 11, 12), ao=clad),
        "sock": dict(d=sock, low=(-0.15, 0.04, -0.07), high=(0.15, 0.23, 0.09), size=small * 1.1, only=(13, 14, 15, 16)),
        "shoe": dict(d=upper, low=feet[0], high=feet[1], size=small, bone=foot),
        "sole": dict(d=sole, low=feet[0], high=feet[1], size=small, bone=foot),
        "trim": dict(d=trim, low=feet[0], high=feet[1], size=small * 0.8, bone=foot),
        "dark": dict(d=dark, low=feet[0], high=feet[1], size=small * 0.8, bone=foot),
        "lace": dict(d=lace, low=feet[0], high=feet[1], size=small * 0.72, bone=foot),
        "band": dict(d=band, low=(-0.5, 0.94, -0.06), high=(-0.34, 1.06, 0.05), size=small * 0.7, bone=on(7)),
        "brow": dict(d=brow, low=(-0.06, 1.68, 0.05), high=(0.06, 1.72, 0.11), size=small * 0.6, bone=on(4)),
        "short": dict(d=cropped, low=hair[0], high=hair[1], size=small * 0.72, bone=on(4), soft=0.6, even=0.0055, paint=ends),
        "combed": dict(d=combed, low=hair[0], high=hair[1], size=small, bone=on(4)),
        "bun": dict(d=bunned, low=hair[0], high=hair[1], size=small, bone=on(4)),
        "swept": dict(d=swept, low=hair[0], high=hair[1], size=small, bone=on(4)),
        "tail": dict(d=tailed, low=(-0.06, 1.5, -0.21), high=(0.06, 1.77, -0.06), size=small, bone=on(17)),
    }
    # From far off, nobody can make these out.
    if finish == "far":
        for name in ("trim", "lace", "band", "brow"):
            del made[name]
    # You are the only one drawn finely, so only your hair is.
    if finish == "fine":
        for name in ("combed", "bun", "swept", "tail"):
            del made[name]
    return [build(f"{finish}.{name}", rig, **how) for name, how in made.items()]


def main(path, blend=None):
    clear()
    rig = skeleton()
    things = [thing for finish in ("fine", "plain", "far") for thing in sculpt(finish, rig)]
    export(path, [rig, *things], export_skins=True, export_def_bones=False)
    pack(path, 2)
    if blend:
        bpy.ops.wm.save_as_mainfile(filepath=str(Path(blend).resolve()))
    print("points", {f: sum(len(t.data.vertices) for t in things if t.name.startswith(f)) for f in ("fine", "plain", "far")})


if __name__ == "__main__":
    main(*sys.argv[sys.argv.index("--") + 1 :])
