import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera } from "three";
import type { MotionValue } from "motion/react";
import { handoff, type Placement } from "./hero-timeline";

type Props = {
  progress: MotionValue<number>;
  rtl: boolean;
  time: () => number;
  destination: Placement;
};

export function HeroCamera({ progress, rtl, time, destination }: Props) {
  const { gl, invalidate, size } = useThree();
  const cursor = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const pointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || gl.domElement.clientWidth < 768)
        return;
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      cursor.current.x = (2 * event.clientX) / rect.width - 1;
      cursor.current.y = 1 - (2 * (event.clientY - rect.top)) / rect.height;
      invalidate();
    };
    window.addEventListener("pointermove", pointer);
    return () => window.removeEventListener("pointermove", pointer);
  }, [gl, invalidate]);

  useFrame(({ camera }) => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const t = time();
    const mobile = size.width < 768;
    const dive = MathUtils.smoothstep(t, 0, 0.44);
    const arrive = MathUtils.smoothstep(t, 0.38, 1);
    const pass = dive - arrive;
    const px = mobile ? 0 : cursor.current.x * 0.48;
    const py = mobile ? 0 : cursor.current.y * 0.32;
    const aspect = size.width / size.height;
    // Opening eye: (-1.85, 0.85, 11.3) or (0, 0.85, 11.7), facing the origin.
    const openingDistance = (mobile ? 1.7 : 1.3) * (1 - dive);
    camera.fov = MathUtils.radToDeg(
      2 *
        Math.atan(
          Math.max(mobile ? 0.54 : 0.31, (mobile ? 0.39 : 0.72) / aspect),
        ),
    );
    camera.setViewOffset(
      size.width,
      size.height,
      mobile ? 0 : (rtl ? 1 : -1) * size.width * 0.235,
      mobile ? size.height * 0.255 : 0,
      size.width,
      size.height,
    );
    camera.position.set(
      (mobile ? 0 : -1.85 + 4.6 * arrive) - pass * (mobile ? 2 : 1) + px,
      0.85 + arrive * 1.45 + py,
      10 - 7.5 * dive - 7.5 * arrive + openingDistance,
    );
    // The original shot ends at (2.75, 2.3, -5), or (0, 2.3, -5) on phones.
    const move = MathUtils.smoothstep(progress.get(), ...handoff);
    const [x, y, z] = destination;
    const eye = camera.position;
    // Swing outside the right edge before crossing the wall at z = -15.
    eye.x =
      MathUtils.lerp(eye.x, x + (mobile ? 0 : 1.6) + px, move) +
      6.5 * Math.sin(Math.PI * move);
    eye.y = MathUtils.lerp(eye.y, y + 1.1 + py, move);
    eye.z = MathUtils.lerp(eye.z, z + (mobile ? 12 : 9), move);
    camera.lookAt(
      MathUtils.lerp(-2.6 * pass, x, move),
      MathUtils.lerp(0.48 * pass, y + 0.18, move),
      MathUtils.lerp(-15 * arrive, z, move),
    );
  });
  return null;
}
