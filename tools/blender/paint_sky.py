"""Paints the sky of the last hour of the day, once, as a picture that wraps round the world.

The app shows it, lights the world with it and mirrors it in the water, so the three always agree.
Left to right is a turn from -z through +x; the picture starts a little below the horizon.
"""
import sys

import bpy
import numpy as np

SUN = np.array((-0.98, 0.185, 0.03))
SUN /= np.linalg.norm(SUN)
# What white is worth in the picture: the brightest cloud is brighter than paper.
BRIGHT = 2.0


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return a + (b - a) * t


def hash3(x, y, z):
    x, y, z = ((c * 0.3183099 + 0.1) % 1 * 17 for c in (x, y, z))
    return (x * y * z * (x + y + z)) % 1


def noise(x, y, z):
    i, j, k = np.floor(x), np.floor(y), np.floor(z)
    f, g, h = (c - np.floor(c) for c in (x, y, z))
    f, g, h = (c * c * (3 - 2 * c) for c in (f, g, h))

    def row(a, b):
        return mix(hash3(i, j + a, k + b), hash3(i + 1, j + a, k + b), f)

    return mix(mix(row(0, 0), row(1, 0), g), mix(row(0, 1), row(1, 1), g), h)


def fbm(x, y, z):
    s, a = 0, 0.5
    for _ in range(5):
        s = s + a * noise(x, y, z)
        x, y, z, a = x * 2.03 + 3.1, y * 2.03 + 1.7, z * 2.03 + 5.3, a / 2
    return s


def normal(d):
    return d / np.linalg.norm(d, axis=-1, keepdims=True)


def bank(d):
    """Heaped clouds that stand on the horizon."""
    flat = d[..., (0, 2)] / np.linalg.norm(d[..., (0, 2)], axis=-1, keepdims=True)
    x, y, z = flat[..., 0], d[..., 1], flat[..., 1]
    heap = noise(x * 2.3, z * 2.3, np.full_like(x, 4)) * 0.34
    p = (x * 5.5, z * 5.5, y * 13)
    more = 0.6 * fbm(*(c * 1.7 for c in p))
    return fbm(*(c + more for c in p)) + heap - 0.40 - y * 1.55


def streaks(d):
    """Long brushed streaks, high up."""
    x, z = d[..., 0] / (np.maximum(d[..., 1], 0) + 0.16) * 0.55, d[..., 2] / (np.maximum(d[..., 1], 0) + 0.16) * 1.5
    bend = 0.9 * (fbm(x * 1.3, z * 1.3, np.zeros_like(x)) - 0.5)
    return fbm((x + bend) * 1.25, (z + bend) * 1.25, np.zeros_like(x)) - 0.47


def c3(*rgb):
    return np.array(rgb)


def colour(d):
    y = np.maximum(d[..., 1:2], 0)
    flat = d[..., (0, 2)] / np.linalg.norm(d[..., (0, 2)], axis=-1, keepdims=True)
    toward = ((flat @ (SUN[[0, 2]] / np.linalg.norm(SUN[[0, 2]])))[..., None] * 0.5 + 0.5) ** 2
    horizon = mix(c3(0.80, 0.40, 0.42), c3(0.92, 0.36, 0.11), toward)
    middle = mix(c3(0.40, 0.28, 0.56), c3(0.46, 0.22, 0.36), toward)
    high = mix(c3(0.08, 0.12, 0.40), c3(0.10, 0.13, 0.46), toward)
    c = mix(mix(horizon, middle, step(0, 0.24, y)), high, step(0.12, 0.62, y))
    s = np.maximum(d @ SUN, 0)[..., None]
    c = c + c3(1, 0.56, 0.2) * (s**9 * 0.16 + s**90 * 0.6)
    thin = streaks(d)[..., None]
    lift = thin - streaks(normal(d + SUN * 0.07))[..., None]
    rose = mix(c3(0.50, 0.27, 0.50), c3(1.10, 0.48, 0.34), s**2)
    lit = mix(c3(1, 0.56, 0.46), c3(1.08, 0.46, 0.25), s**3)
    c = mix(c, mix(rose, lit, step(-0.06, 0.12, lift + 0.03)), step(0, 0.17, thin) * step(0.1, 0.26, y) * 0.85)
    thick = bank(d)[..., None]
    rim = thick - bank(normal(d + c3(SUN[0], 0.55, SUN[2]) * 0.045))[..., None]
    tone = step(-0.02, 0.03, rim) * 0.5 + step(0.045, 0.085, rim) * 0.5
    body = mix(c3(0.30, 0.20, 0.44), c3(0.40, 0.18, 0.32), s**2)
    crest = mix(c3(1, 0.60, 0.50), c3(1.18, 0.56, 0.31), s**2.5)
    cover = step(0, 0.05, thick)
    c = mix(c, mix(body, crest, tone), cover * 0.94)
    c = c + c3(1.5, 0.85, 0.35) * step(0, 0.03, thick) * step(0.09, 0.03, thick) * s**5 * 0.6
    across = np.cross((0, 1, 0), SUN)
    across /= np.linalg.norm(across)
    fan = np.stack((d @ across, d @ np.cross(SUN, across)), -1) + 1e-5
    fan /= np.linalg.norm(fan, axis=-1, keepdims=True)
    beams = noise(fan[..., 0] * 5, fan[..., 1] * 5, np.zeros(fan.shape[:-1])) * 0.65 + noise(fan[..., 0] * 13, fan[..., 1] * 13, np.full(fan.shape[:-1], 3.0)) * 0.35
    return c + c3(1, 0.50, 0.18) * step(0.42, 0.78, beams)[..., None] * s**4 * 0.34


def paint(path, wide=4096, low=-0.06):
    """Only the sky above `low`, as the sine of the height, is kept: the sea hides the rest."""
    tall = wide // 4
    turn = (np.arange(wide) + 0.5) / wide * 2 * np.pi
    # More rows near the horizon, where the clouds are: the height goes with the square of the way up.
    up = low + (1 - low) * (((np.arange(tall) + 0.5) / tall) ** 2)
    t, y = np.meshgrid(turn, up)
    flat = np.sqrt(np.maximum(1 - y * y, 1e-6))
    c = colour(np.stack((np.sin(t) * flat, y, -np.cos(t) * flat), -1))
    c = np.clip(c / BRIGHT, 0, 1)
    c = np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)
    image = bpy.data.images.new("sky", wide, tall)
    image.pixels.foreach_set(np.concatenate((c, np.ones((tall, wide, 1))), -1).astype(np.float32).ravel())
    image.filepath_raw = str(path)
    image.file_format = "WEBP"
    bpy.context.scene.render.image_settings.quality = 88
    image.save(quality=88)


if __name__ == "__main__":
    paint(sys.argv[sys.argv.index("--") + 1])
