"""Run with mjpython demo.py on macOS, python demo.py elsewhere."""
import os
import sys
import time
from pathlib import Path

if "--check" in sys.argv or sys.platform == "darwin":
    # Avoid importing the legacy macOS offscreen renderer. The viewer uses GLFW.
    os.environ.setdefault("MUJOCO_GL", "disable")

import mujoco


model = mujoco.MjModel.from_xml_path(str(Path(__file__).with_name("scene.xml")))
data = mujoco.MjData(model)


def reset():
    mujoco.mj_resetData(model, data)
    data.qpos[:9] = [-0.6, 0, 0, -1.57, 0, 1.57, 0.785, 0.04, 0.04]
    mujoco.mj_forward(model, data)


def step():
    # Move above the cube over two seconds, then hold.
    progress = min(1.0, max(0.0, (data.time - 0.5) / 2.0))
    # Seven joint angles (radians), then gripper opening (0 to 255).
    bend = 1.57 + 1.1 * progress
    data.ctrl[:] = [-0.6 * (1 - progress), 0, 0, -bend, 0, bend, 0.785, 255]
    mujoco.mj_step(model, data)


def report():
    print("Tip:", data.site("tip").xpos.round(3),
          " Cube:", data.body("cube").xpos.round(3), flush=True)


def check():
    reset()
    report()
    for _ in range(round(3 / model.opt.timestep)):
        step()
    report()
    dx, dy, dz = data.site("tip").xpos - data.body("cube").xpos
    if not (dx**2 + dy**2 < 0.02**2 and 0.04 < dz < 0.16):
        raise SystemExit("The gripper missed the cube.")
    print("OK: the gripper reached above the cube.")


def show():
    import mujoco.viewer

    reset()
    with mujoco.viewer.launch_passive(model, data) as viewer:
        with viewer.lock():
            viewer.cam.lookat[:] = [0.24, 0, 0.30]
            viewer.cam.azimuth = 115
            viewer.cam.elevation = -26
            viewer.cam.distance = 1.32
        while viewer.is_running():
            start = time.monotonic()
            if data.time >= 4:
                report()
                reset()
            for _ in range(16):
                step()
            viewer.sync()
            time.sleep(max(0, 16 * model.opt.timestep - (time.monotonic() - start)))


if __name__ == "__main__":
    if "--check" in sys.argv:
        check()
    else:
        show()
