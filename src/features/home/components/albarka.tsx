import type { CompanyShot } from "./hero-timeline";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  ExtrudeGeometry,
  Group,
  MathUtils,
  Path,
  Shape,
  DataTexture,
  RepeatWrapping,
} from "three";

function clayBlock() {
  const shape = new Shape();
  shape.moveTo(-0.69, -0.43);
  shape.lineTo(0.69, -0.43);
  shape.lineTo(0.69, 0.43);
  shape.lineTo(-0.69, 0.43);
  shape.closePath();
  for (const x of [-0.43, 0, 0.43]) {
    for (const y of [-0.19, 0.19]) {
      const hole = new Path();
      hole.moveTo(x - 0.15, y - 0.13);
      hole.lineTo(x - 0.15, y + 0.13);
      hole.lineTo(x + 0.15, y + 0.13);
      hole.lineTo(x + 0.15, y - 0.13);
      hole.closePath();
      shape.holes.push(hole);
    }
  }
  return new ExtrudeGeometry(shape, {
    depth: 0.55,
    bevelSegments: 2,
    bevelSize: 0.018,
    bevelThickness: 0.018,
  })
    .center()
    .rotateX(-Math.PI / 2);
}

function clayGrain() {
  const data = new Uint8Array(128 * 128 * 4);
  let seed = 17;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const shade = 172 + (seed % 84);
    data.set([shade, shade, shade, 255], i);
  }
  const texture = new DataTexture(data, 128, 128);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

const courses = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: 4 - (row % 2) }, (_, column) => ({
    x: (column - 1.5 + (row % 2) * 0.5) * 1.47,
    y: (row - 2) * 0.63,
    delay: row * 0.055 + column * 0.026,
  })),
).flat();

export function Albarka({ time, position }: CompanyShot) {
  const wall = useRef<Group>(null);
  const geometry = useMemo(() => clayBlock(), []);
  const grain = useMemo(() => clayGrain(), []);
  useFrame(() => {
    const t = time();
    if (!wall.current) return;
    wall.current.visible = t > 0.31;
    wall.current.children.forEach((brick, i) => {
      const { x, y, delay } = courses[i];
      const loose = 1 - MathUtils.smoothstep(t, 0.32 + delay, 0.68 + delay);
      brick.position.set(
        x * (1 + loose * 0.65),
        y + loose * (1.6 + (i % 3)),
        loose * (i % 2 ? 3 : -2),
      );
      brick.rotation.set(
        loose * 0.65,
        loose * (i % 2 ? -0.9 : 0.8),
        loose * 0.18,
      );
      brick.scale.setScalar(
        MathUtils.smoothstep(t, 0.31 + delay * 0.4, 0.55 + delay * 0.4),
      );
    });
  });
  return (
    <group position={position}>
      <group ref={wall} rotation={[0.12, -0.28, 0]}>
        {courses.map(({ x, y }, i) => (
          <mesh key={x + "/" + y} geometry={geometry} castShadow receiveShadow>
            <meshStandardMaterial
              color={["#ce6440", "#b85232", "#d57149", "#c95c38"][i % 4]}
              roughness={0.88}
              map={grain}
              bumpMap={grain}
              bumpScale={0.012}
            />
          </mesh>
        ))}
      </group>
      <mesh
        position={[0, -1.98, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 15]} />
        <meshStandardMaterial color="#34312c" />
      </mesh>
    </group>
  );
}
