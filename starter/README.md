# Franka Panda · MuJoCo starter

Unzip the folder and open a terminal in it. If you are installing Python for
the first time, we suggest Python 3.12. No notebook, separate robot model,
training framework or dedicated GPU is needed.

**Windows (PowerShell)**

```powershell
py -m venv .venv
.\.venv\Scripts\python -m pip install mujoco
.\.venv\Scripts\python demo.py
```

**macOS and Linux**

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install mujoco
```

Launch the native MuJoCo viewer with `mjpython demo.py` on macOS or
`python demo.py` on Linux. If MuJoCo is already installed, skip setup
and run the demo in that environment. Drag with the left mouse button
to rotate the view and scroll to zoom. The script controls the joints.

On macOS, `mjpython` comes with MuJoCo. If an older version reports a
missing `libpython` or `OpenGL.framework`, try this in the active environment:

```sh
MUJOCO_GL=disable DYLD_LIBRARY_PATH="$(python -c 'import sys; print(sys.base_prefix + "/lib")')" mjpython demo.py
```

The arm moves its open gripper above an orange cube and resets every four seconds.
The green square marks a possible target for a pushing task.
Close the window to stop. The terminal prints the tip and cube positions in
meters. If a window cannot open, run `python demo.py --check` (Windows:
`.\.venv\Scripts\python demo.py --check`). This tests one reach without
creating a graphics window. A successful run ends with `OK`.

## Try a change

In `scene.xml`, change the cube's starting position from `0.415 0 0.03`
to `0.35 0 0.03`. Run again and compare the result. Restore the original
position before running the check again.

The first seven controls in `step()` set target joint angles in radians.
The last controls the gripper (0 closed, 255 open). This script follows
the same motion every time. It does not train a model. To collect examples,
record the positions in `report()` and the commands in `data.ctrl` before
each `mj_step`. Copy arrays with `.copy()` if you save them in a list.

## Model and compatibility

The `panda/` folder adapts the Franka Emika Panda from
[Google DeepMind MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie/tree/0b8773ab17a2472e819ac366cd9f73d4df352435/franka_emika_panda)
under Apache 2.0 (see `panda/LICENSE`). The XML reuses collision meshes for
display, adds a fingertip reference point, uses local paths and a 1 ms step,
and replaces the home keyframe with a Python reset. For simulation only.

Tested on Apple Silicon with Python/MuJoCo 3.11/2.3.7, 3.12/3.2.7 and 3.14/4.2.0.
