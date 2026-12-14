import type { CompanyShot } from "./hero-timeline";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";

const scrap = [
  {
    position: [-0.32, -1.61, 0.08],
    rotation: [0.2, 0.8, 0.4],
    size: [0.55, 0.16, 0.31],
  },
  {
    position: [0.02, -1.52, 0.24],
    rotation: [0.5, 0.1, -0.2],
    size: [0.39, 0.21, 0.43],
  },
  {
    position: [0.29, -1.62, -0.09],
    rotation: [0.1, -0.7, 0.25],
    size: [0.49, 0.15, 0.32],
  },
] as const;

export function AlwaznAlthamin({ time, position }: CompanyShot) {
  const grapple = useRef<Group>(null);
  const leftJaw = useRef<Group>(null);
  const rightJaw = useRef<Group>(null);
  const load = useRef<Group>(null);

  useFrame(() => {
    const progress = time();
    const lower = MathUtils.smoothstep(progress, 0, 0.38);
    const grip = MathUtils.smoothstep(progress, 0.38, 0.61);
    const lift = MathUtils.smoothstep(progress, 0.64, 0.94);
    const rise = lift * 1.65;

    if (grapple.current) {
      // Closed tips sit just above the floor. The load shares only the lift.
      grapple.current.position.y = 1.5 - lower * 2.09 + rise;
    }

    const jawAngle = MathUtils.lerp(-0.55, 0.13, grip);

    if (leftJaw.current) leftJaw.current.rotation.z = jawAngle;
    if (rightJaw.current) rightJaw.current.rotation.z = -jawAngle;
    if (load.current) load.current.position.y = rise;
  });

  return (
    <group position={position}>
      <pointLight position={[-3, 3, 3]} color="#d1e3ff" intensity={52} />
      <pointLight position={[3, 1, -2]} color="#ffb6a4" intensity={24} />

      <group ref={grapple} position={[0, 1.5, 0]}>
        <mesh position={[0, 7.65, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 14, 12]} />
          <meshStandardMaterial
            color="#555d63"
            metalness={0.75}
            roughness={0.42}
          />
        </mesh>

        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.23, 0.7, 20]} />
          <meshStandardMaterial
            color="#8b969e"
            metalness={0.72}
            roughness={0.33}
          />
        </mesh>

        <mesh castShadow>
          <boxGeometry args={[1.34, 0.42, 0.64]} />
          <meshStandardMaterial
            color="#30383e"
            metalness={0.65}
            roughness={0.4}
          />
        </mesh>

        <group
          ref={leftJaw}
          position={[-0.57, -0.08, 0]}
          rotation={[0, 0, -0.55]}
        >
          <GrappleJaw />
        </group>

        <group
          ref={rightJaw}
          position={[0.57, -0.08, 0]}
          rotation={[0, 0, 0.55]}
        >
          <group rotation={[0, Math.PI, 0]}>
            <GrappleJaw />
          </group>
        </group>
      </group>

      <group ref={load}>
        {scrap.map(({ position, rotation, size }, index) => (
          <mesh key={index} position={position} rotation={rotation} castShadow>
            <boxGeometry args={[...size]} />
            <meshStandardMaterial
              color={index === 1 ? "#79634f" : "#626d76"}
              metalness={0.68}
              roughness={0.58}
            />
          </mesh>
        ))}
      </group>

      <mesh
        position={[0, -1.79, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[20, 14]} />
        <meshStandardMaterial color="#24282b" roughness={0.92} />
      </mesh>
    </group>
  );
}

function GrappleJaw() {
  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0.0]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.5, 16]} />
        <meshStandardMaterial
          color="#8e979e"
          metalness={0.75}
          roughness={0.36}
        />
      </mesh>

      <mesh position={[-0.04, -0.36, 0]} rotation={[0, 0, -0.12]} castShadow>
        <boxGeometry args={[0.23, 0.77, 0.44]} />
        <meshStandardMaterial
          color="#c82b20"
          metalness={0.42}
          roughness={0.38}
        />
      </mesh>

      <mesh position={[0.13, -0.82, 0]} rotation={[0, 0, 0.65]} castShadow>
        <boxGeometry args={[0.19, 0.53, 0.42]} />
        <meshStandardMaterial
          color="#a91d17"
          metalness={0.46}
          roughness={0.4}
        />
      </mesh>
    </>
  );
}
