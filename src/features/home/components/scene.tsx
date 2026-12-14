import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { type MotionValue, useMotionValueEvent } from "motion/react";
import { Group, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { HeroCamera } from "./hero-camera";
import { chapters, handoff, localTime, type Placement } from "./hero-timeline";
import { Zoubi } from "./zoubi";
import { AlwaznAlthamin } from "./alwazn-althamin";
import { Albarka } from "./albarka";

const yard: Placement = [0, 0, -30];

type Shot = { progress: MotionValue<number>; rtl: boolean; failed: () => void };

function Studio({ progress, rtl, failed }: Shot) {
  const { gl, scene, invalidate, size } = useThree();
  const yardStage = useRef<Group>(null);
  useFrame(() => {
    if (yardStage.current)
      yardStage.current.visible = progress.get() > handoff[0];
  });
  const [wall, scrap] = chapters;
  const opening = () => localTime(progress.get(), wall.start, wall.end);
  const grapple = () => localTime(progress.get(), scrap.start, scrap.end);
  useMotionValueEvent(progress, "change", () => invalidate());
  useEffect(() => {
    const room = new RoomEnvironment();
    const generator = new PMREMGenerator(gl);
    const target = generator.fromScene(room);
    Object.assign(scene, { environment: target.texture });
    room.dispose();
    generator.dispose();
    gl.domElement.addEventListener("webglcontextlost", failed);
    invalidate();
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", failed);
      Object.assign(scene, { environment: null });
      target.dispose();
    };
  }, [gl, scene, invalidate, failed]);

  return (
    <>
      <ambientLight intensity={0.22} />
      <directionalLight
        position={[-5, 8, 5]}
        intensity={2.6}
        color="#ffe4c5"
        castShadow
        shadow-mapSize-width={size.width < 768 ? 512 : 1024}
        shadow-mapSize-height={size.width < 768 ? 512 : 1024}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-normalBias={0.025}
      />
      <pointLight position={[3, 3, 2]} intensity={55} color="#ffdbac" />
      <pointLight position={[-3, 4, -13]} intensity={50} color="#ffe4ce" />
      <HeroCamera
        progress={progress}
        rtl={rtl}
        time={opening}
        destination={yard}
      />
      <Zoubi time={opening} />
      <Albarka time={opening} position={[0, 0, -15]} />
      <group ref={yardStage} visible={false}>
        <AlwaznAlthamin time={grapple} position={yard} />
      </group>
    </>
  );
}

export default function Scene(props: Shot) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      shadows
      gl={{ antialias: true, alpha: true }}
    >
      <Studio {...props} />
    </Canvas>
  );
}
