"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Lightformer,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

export interface MintScrollToothCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const MINT_MOLAR_PATH = "/models/mint/mint-molar-tooth.glb";

const TEAL_COLOR = new THREE.Color("#2dd4bf");
const GOLD_COLOR = new THREE.Color("#e2be6d");
const WHITE_COLOR = new THREE.Color("#f8fafc");

function MintScrollMolarModel({
  scrollProgressRef,
}: MintScrollToothCanvasProps) {
  const gltf = useGLTF(MINT_MOLAR_PATH);
  const containerRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const { root, normalizedScale } = useMemo(() => {
    const cloned = gltf.scene.clone(true);

    cloned.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      node.castShadow = true;
      node.receiveShadow = true;
    });

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);

    return {
      root: cloned,
      normalizedScale: 2.55 / maxDim,
    };
  }, [gltf.scene]);

  useFrame((state, delta) => {
    const group = containerRef.current;
    if (!group) return;

    const progress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const t = state.clock.getElapsedTime();
    const smooth = Math.min(delta * 6, 1);

    const targetRotY = progress * Math.PI * 2.5 - 0.35;
    const targetRotX = Math.sin(progress * Math.PI * 2) * 0.18;
    const targetRotZ = Math.cos(progress * Math.PI) * 0.07;
    const targetY = Math.sin(t * 1.4) * 0.06 + (0.5 - progress) * 0.2;

    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetRotY,
      smooth
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetRotX,
      smooth
    );
    group.rotation.z = THREE.MathUtils.lerp(
      group.rotation.z,
      targetRotZ,
      smooth
    );
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      targetY,
      smooth
    );

    if (rimLightRef.current) {
      if (progress < 0.5) {
        rimLightRef.current.color.lerpColors(
          WHITE_COLOR,
          TEAL_COLOR,
          progress * 2
        );
      } else {
        rimLightRef.current.color.lerpColors(
          TEAL_COLOR,
          GOLD_COLOR,
          (progress - 0.5) * 2
        );
      }
      rimLightRef.current.intensity = 1.4 + Math.sin(progress * Math.PI) * 0.8;
    }
  });

  return (
    <>
      <pointLight
        ref={rimLightRef}
        position={[-2.4, 0.8, 2.2]}
        intensity={1.4}
        color="#2dd4bf"
      />
      <group ref={containerRef}>
        <Center>
          <group scale={normalizedScale}>
            <primitive object={root} />
          </group>
        </Center>
      </group>
    </>
  );
}

export default function MintScrollToothCanvas({
  scrollProgressRef,
}: MintScrollToothCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0.35, 4.5], fov: 36 }}
      className="h-full w-full pointer-events-none"
    >
      <hemisphereLight args={["#ffffff", "#1e293b", 1.0]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.65}
        color="#ffffff"
        castShadow
      />
      <directionalLight
        position={[-4, 2, -3]}
        intensity={1.15}
        color="#2dd4bf"
      />
      <pointLight position={[2.2, -1.8, 3]} intensity={0.75} color="#e2be6d" />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={3.2}
            rotation-x={Math.PI / 2}
            position={[0, 5, -9]}
            scale={3}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            rotation-y={Math.PI / 2}
            position={[-5, 1, -1]}
            scale={[10, 2, 1]}
            color="#2dd4bf"
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            rotation-y={-Math.PI / 2}
            position={[5, 1, 1]}
            scale={[8, 2, 1]}
            color="#e2be6d"
          />
        </group>
      </Environment>

      <Suspense fallback={null}>
        <MintScrollMolarModel scrollProgressRef={scrollProgressRef} />
      </Suspense>

      <Sparkles
        count={24}
        scale={4.5}
        size={1.5}
        speed={0.22}
        color="#2dd4bf"
        opacity={0.35}
      />

      <ContactShadows
        position={[0, -1.75, 0]}
        opacity={0.4}
        scale={5}
        blur={2.4}
        far={4}
        color="#020617"
      />
    </Canvas>
  );
}

useGLTF.preload(MINT_MOLAR_PATH);
