"""Packs a glb smaller: Blender writes every number in four bytes, and most of them need only one or two."""
import json
import struct
from pathlib import Path

import numpy as np

TYPES = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
WIDTH = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}


def pack(path, span=None):
    """With a `span`, places are kept as shares of it, in metres, and the app has to multiply them by it."""
    raw = Path(path).read_bytes()
    size = struct.unpack_from("<I", raw, 12)[0]
    doc = json.loads(raw[20 : 20 + size])
    blob = raw[28 + size :]
    what = {}
    for mesh in doc["meshes"]:
        for prim in mesh["primitives"]:
            what.update({at: name for name, at in prim["attributes"].items()})
    out, views = bytearray(), []
    for index, a in enumerate(doc["accessors"]):
        view = doc["bufferViews"][a["bufferView"]]
        width = WIDTH[a["type"]]
        v = np.frombuffer(blob, TYPES[a["componentType"]], a["count"] * width, view.get("byteOffset", 0) + a.get("byteOffset", 0)).reshape(-1, width)
        name, stride = what.get(index, ""), None
        shares = lambda v, most, kind, code: (np.round(np.clip(v, -1, 1) * most).astype(kind), code)
        code = None
        if name.startswith("COLOR") and v.dtype == np.float32:
            v, code = shares(np.maximum(v, 0), 255, np.uint8, 5121)
        elif name == "WEIGHTS_0":
            w = np.round(v * 255).astype(int)
            w[np.arange(len(w)), w.argmax(1)] += 255 - w.sum(1)
            v, code = w.astype(np.uint8), 5121
        elif name == "NORMAL":
            v, code = shares(v, 127, np.int8, 5120)
            v, stride = np.pad(v, ((0, 0), (0, 1))), 4
        elif name == "POSITION" and span:
            v, code = shares(v / span, 32767, np.int16, 5122)
            a["min"], a["max"] = v.min(0).tolist(), v.max(0).tolist()
            v, stride = np.pad(v, ((0, 0), (0, 1))), 8
        elif name.startswith("TEXCOORD") and span:
            v, code = shares(np.maximum(v, 0), 65535, np.uint16, 5123)
        if code:
            a.update(componentType=code, normalized=True)
        out += b"\0" * (-len(out) % 4)
        new = {"buffer": 0, "byteOffset": len(out), "byteLength": v.nbytes, **({"target": view["target"]} if "target" in view else {})}
        if stride:
            new["byteStride"] = stride
        out += v.tobytes()
        views.append(new)
        a["bufferView"] = index
        a.pop("byteOffset", None)
    for key in ("extensionsUsed", "extensionsRequired"):
        doc[key] = sorted({*doc.get(key, []), "KHR_mesh_quantization"})
    out += b"\0" * (-len(out) % 4)
    doc["bufferViews"], doc["buffers"] = views, [{"byteLength": len(out)}]
    text = json.dumps(doc, separators=(",", ":")).encode()
    text += b" " * (-len(text) % 4)
    Path(path).write_bytes(struct.pack("<4sIII4s", b"glTF", 2, 28 + len(text) + len(out), len(text), b"JSON") + text + struct.pack("<I4s", len(out), b"BIN\0") + out)
