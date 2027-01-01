"""Shapes for the world, gathered face by face and handed to Blender.

Everything here is in the app's own axes: metres, x to the right, y up, z towards you. `Shape.build` turns them into
Blender's, and the glTF exporter turns them back.
"""
import math

import bpy
import numpy as np

X, Y, Z = np.eye(3)


def v(x, y, z):
    return np.array((x, y, z), float)


def unit(a):
    return a / (np.linalg.norm(a) or 1)


def hexa(colour):
    """A CSS colour as linear light."""
    if not isinstance(colour, str):
        return np.array(colour, float)
    c = [int(colour[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return np.array([x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c])


def mix(a, b, t):
    return a + (b - a) * t


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


class Shape:
    """One mesh. Each face has its own corners, which Blender welds where place, colour and picture agree."""

    def __init__(self):
        self.points, self.colours, self.uvs, self.faces, self.soft = [], [], [], [], []

    def face(self, points, colour, uv=None, soft=False):
        first = len(self.points)
        colours = colour if isinstance(colour, list) else [colour] * len(points)
        self.points += [np.asarray(p, float) for p in points]
        self.colours += [hexa(c) for c in colours]
        self.uvs += uv or [(0, 0)] * len(points)
        self.faces.append(tuple(range(first, first + len(points))))
        self.soft.append(soft)

    def add(self, other, at=(0, 0, 0), turn=0.0, scale=1.0):
        """Another shape, stood at a place and turned about the upright."""
        first = len(self.points)
        c, s = math.cos(turn), math.sin(turn)
        for p in other.points:
            x, y, z = p * scale
            self.points.append(np.array((at[0] + x * c + z * s, at[1] + y, at[2] - x * s + z * c)))
        self.colours += other.colours
        self.uvs += other.uvs
        self.faces += [tuple(i + first for i in f) for f in other.faces]
        self.soft += other.soft

    def box(self, size, at, colour, turn=0.0, low=None):
        """A box by its middle. `low` is the colour at its foot."""
        w, h, d = (k / 2 for k in size)
        c, s = math.cos(turn), math.sin(turn)
        low = colour if low is None else low

        def p(x, y, z):
            return v(at[0] + x * c + z * s, at[1] + y, at[2] - x * s + z * c)

        for a, b in (((-w, d), (w, d)), ((w, d), (w, -d)), ((w, -d), (-w, -d)), ((-w, -d), (-w, d))):
            self.face([p(a[0], -h, a[1]), p(b[0], -h, b[1]), p(b[0], h, b[1]), p(a[0], h, a[1])], [low, low, colour, colour])
        self.face([p(-w, h, d), p(w, h, d), p(w, h, -d), p(-w, h, -d)], colour)
        self.face([p(-w, -h, -d), p(w, -h, -d), p(w, -h, d), p(-w, -h, d)], low)

    def tube(self, path, radii, colour, sides=6, closed=False, caps=False, uv=None, flat=1.0):
        """A tube along a path, as thick at each point as `radii` says. `flat` squeezes it front to back."""
        path = [np.asarray(p, float) for p in path]
        n = len(path)
        radii = radii if isinstance(radii, (list, tuple, np.ndarray)) else [radii] * n
        colours = colour if isinstance(colour, list) else [colour] * n
        rings, side = [], None
        for i, p in enumerate(path):
            a, b = path[i - 1 if i or closed else 0], path[(i + 1) % n if i < n - 1 or closed else i]
            along = unit(b - a)
            if side is None:
                side = unit(np.cross(along, Z if abs(along[2]) < 0.8 else X))
            side = unit(side - along * (side @ along))
            up = np.cross(along, side)
            rings.append([p + radii[i] * (side * math.cos(t) + up * math.sin(t) * flat) for t in np.arange(sides) * math.tau / sides])
        for i in range(n if closed else n - 1):
            j = (i + 1) % n
            for k in range(sides):
                m = (k + 1) % sides
                self.face([rings[i][k], rings[i][m], rings[j][m], rings[j][k]], [colours[i], colours[i], colours[j], colours[j]], [uv] * 4 if uv else None, True)
        if caps and not closed:
            self.face(rings[0][::-1], colours[0], [uv] * sides if uv else None)
            self.face(rings[-1], colours[-1], [uv] * sides if uv else None)

    def ball(self, at, radii, colour, rows=5, sides=8, uv=None, part=(0, 1)):
        """A ball, or the slice of it between two shares of the way from its top to its foot."""
        r = np.broadcast_to(radii, 3)
        at = np.asarray(at, float)

        def p(i, k):
            a, b = math.pi * mix(part[0], part[1], i / rows), math.tau * k / sides
            return at + r * v(math.sin(a) * math.sin(b), math.cos(a), math.sin(a) * math.cos(b))

        for i in range(rows):
            for k in range(sides):
                corners = [p(i, k), p(i + 1, k), p(i + 1, k + 1), p(i, k + 1)]
                if i == 0 and part[0] == 0:
                    corners = corners[:3]
                elif i == rows - 1 and part[1] == 1:
                    corners = [corners[0], corners[1], corners[3]]
                self.face(corners, colour, [uv] * len(corners) if uv else None, True)

    def build(self, name, collection=None):
        if not self.faces:
            return None
        mesh = bpy.data.meshes.new(name)
        p = np.array(self.points)
        mesh.from_pydata(np.stack((p[:, 0], -p[:, 2], p[:, 1]), 1).tolist(), [], self.faces)
        colour = mesh.color_attributes.new("Color", "FLOAT_COLOR", "CORNER")
        # Lights are brighter than white. They are kept as a third of what they are, and the app's material puts it back.
        bright = 1 / 3 if name.endswith(".glow") else 1
        colour.data.foreach_set("color", np.concatenate((np.array(self.colours) * bright, np.ones((len(p), 1))), 1).ravel())
        layer = mesh.uv_layers.new(name="UVMap")
        # Blender counts a picture from its foot, and so does everything here. glTF counts from the top.
        layer.data.foreach_set("uv", np.array(self.uvs, float).ravel())
        mesh.polygons.foreach_set("use_smooth", self.soft)
        mesh.update()
        thing = bpy.data.objects.new(name, mesh)
        (collection or bpy.context.scene.collection).objects.link(thing)
        # Corners at one place become one, which is what lets soft faces share their light.
        bpy.context.view_layer.objects.active = thing
        thing.select_set(True)
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.mesh.remove_doubles(threshold=0.0004)
        bpy.ops.object.mode_set(mode="OBJECT")
        thing.select_set(False)
        mesh.color_attributes.active_color_index = 0
        mesh.color_attributes.render_color_index = 0
        return thing


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def export(path, things, **more):
    for o in bpy.context.scene.objects:
        o.select_set(o in things)
    bpy.ops.export_scene.gltf(
        filepath=str(path), export_format="GLB", use_selection=True, export_yup=True, export_apply=True,
        export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_materials="NONE", export_animations=False, **more,
    )
