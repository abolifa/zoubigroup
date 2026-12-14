import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ExtrudeGeometry, Group, MathUtils, Mesh, Shape } from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import mark from "@/assets/meta/wordmark.svg?raw";

function relief() {
  const [letters, accent] = new SVGLoader().parse(mark).paths;
  const body = letters.subPaths.map((path) => path.getPoints(24));
  const shapes = body.slice(0, -1).map((points) => new Shape(points));
  shapes[1].holes.push(letters.subPaths.at(-1)!);
  const options = {
    depth: 62,
    curveSegments: 24,
    bevelSize: 1.1,
    bevelThickness: 1.6,
    bevelSegments: 3,
  };
  return [
    new ExtrudeGeometry(shapes, options)
      .translate(-550, -235, 0)
      .scale(0.007, -0.007, 0.007),
    new ExtrudeGeometry(new Shape(accent.subPaths[0].getPoints(24)), {
      ...options,
      depth: 78,
    })
      .translate(-146, -184, 0)
      .scale(0.007, -0.007, 0.007),
  ];
}

export function Zoubi({ time }: { time: () => number }) {
  const logo = useRef<Group>(null);
  const gold = useRef<Mesh>(null);
  const [body, accent] = useMemo(() => relief(), []);
  useFrame(({ size }) => {
    if (!logo.current || !gold.current) return;
    const t = time();
    const mobile = size.width < 768;
    const arrive = MathUtils.smoothstep(t, 0.38, 1);
    const shift = MathUtils.smoothstep(t, 0.24, 0.54);
    const reach = MathUtils.smoothstep(t, 0, 0.32);
    const openingLift = 0.22 * (1 - reach);
    const openingFront = 0.25 * (1 - reach);

    logo.current.position.x = shift * 12;
    logo.current.rotation.y = -0.43 + 0.18 * reach;
    logo.current.rotation.x = 0.09;
    gold.current.position.set(
      -2.57 + 2.57 * arrive + (mobile ? 0.52 * reach * (1 - arrive) : 0),
      0.46 + openingLift + 0.36 * reach - 1.1 * arrive,
      -1.14 +
        openingFront +
        3.09 * reach -
        13 * MathUtils.smoothstep(t, 0.28, 0.84),
    );
    gold.current.rotation.set(0.09 + t * 2, -0.43 + t * 5, -t * 2);
    gold.current.scale.setScalar(1 - MathUtils.smoothstep(t, 0.58, 0.79));
  });

  return (
    <>
      <group ref={logo}>
        <mesh geometry={body} castShadow receiveShadow>
          <meshStandardMaterial
            color="#fff5df"
            metalness={0.25}
            roughness={0.38}
          />
        </mesh>
        <mesh position={[0, 0, -0.18]} receiveShadow>
          <boxGeometry args={[15, 11, 0.24]} />
          <meshStandardMaterial
            color="#23241f"
            roughness={0.76}
            metalness={0.45}
          />
        </mesh>
      </group>
      <mesh ref={gold} geometry={accent} castShadow>
        <meshStandardMaterial
          color="#ffb849"
          metalness={0.84}
          roughness={0.2}
        />
      </mesh>
    </>
  );
}
