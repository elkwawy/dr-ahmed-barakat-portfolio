"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import type { SpecialtyId } from "@/shared/i18n/types";

export interface MintSpecialtyCanvasProps {
  specialtyId: SpecialtyId;
}

const SPECIALTY_MODEL_PATHS: Record<SpecialtyId, string> = {
  conservative: "/models/mint/mint-filling.glb",
  endodontic: "/models/mint/mint-root-canal.glb",
  fixed: "/models/mint/mint-crown.glb",
  removable: "/models/mint/mint-removable-denture.glb",
  surgery: "/models/mint/mint-wisdom-tooth.glb",
};

function MintSpecialtyModel({ specialtyId }: MintSpecialtyCanvasProps) {
  const gltf = useGLTF(SPECIALTY_MODEL_PATHS[specialtyId]);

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
      normalizedScale: 2.35 / maxDim,
    };
  }, [gltf.scene]);

  return (
    <Center>
      <group scale={normalizedScale}>
        <primitive object={root} />
      </group>
    </Center>
  );
}

export default function MintSpecialtyCanvas({
  specialtyId,
}: MintSpecialtyCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0.6, 0.75, 4.4], fov: 38 }}
      className="h-full w-full touch-none"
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
        intensity={1.1}
        color="#2dd4bf"
      />
      <pointLight position={[2, -2, 3]} intensity={0.7} color="#e2be6d" />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={3}
            rotation-x={Math.PI / 2}
            position={[0, 5, -9]}
            scale={3}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, 1, -1]}
            scale={[10, 2, 1]}
            color="#2dd4bf"
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            rotation-y={-Math.PI / 2}
            position={[5, 1, 1]}
            scale={[8, 2, 1]}
            color="#e2be6d"
          />
        </group>
      </Environment>

      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.25}>
          <MintSpecialtyModel specialtyId={specialtyId} />
        </Float>
      </Suspense>

      <Sparkles
        count={24}
        scale={4.8}
        size={1.5}
        speed={0.25}
        color="#2dd4bf"
        opacity={0.35}
      />

      <ContactShadows
        position={[0, -1.75, 0]}
        opacity={0.42}
        scale={5.2}
        blur={2.4}
        far={4}
        color="#020617"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.1}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={(Math.PI * 3) / 4}
      />
    </Canvas>
  );
}

useGLTF.preload("/models/mint/mint-filling.glb");
useGLTF.preload("/models/mint/mint-root-canal.glb");
useGLTF.preload("/models/mint/mint-crown.glb");
useGLTF.preload("/models/mint/mint-removable-denture.glb");
useGLTF.preload("/models/mint/mint-wisdom-tooth.glb");
