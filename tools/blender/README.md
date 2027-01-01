# The 3D world, made in Blender

```
npm run world
```

Builds everything in `src/world/assets/` again. It takes about a minute, and needs [Blender](https://www.blender.org) 5. Set `BLENDER` to the program if it is not on your path. Commit what it makes: the app's own build does not run Blender.

| File | Role |
| --- | --- |
| `course.mjs` | Takes the line of the course from `src/course/`, so that the world always follows it |
| `build_world.py` | The island, track, clubs, palms, lights, gate and crowd, and where each stands. Makes `world.glb` and `world.json` |
| `build_runner.py` | The runner: soft volumes round a skeleton, in three finishes. Makes `runner.glb` |
| `paint_sky.py` | The sky at golden hour. Makes `sky.webp` |
| `kit.py` | The single things: a palm, a club, a lamp, a person |
| `mesh.py` | Shapes and colours the others are made with |
| `pack.py` | Makes the files smaller |

- Change the scripts, not a Blender file. A change made by hand is lost on the next build.
- To look at a result in Blender, give `build_world.py` or `build_runner.py` a last argument, `something.blend`.
- A mesh is called `Thing.material`. `src/world/materials.ts` has the materials by name.
- Lettering is drawn by the app in its own font, in `src/world/prints.ts` and `src/world/kit.ts`. Both hold places that match the ones in these scripts.
