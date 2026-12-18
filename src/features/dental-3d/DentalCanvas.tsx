"use client";

import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import type { SpecialtyId } from "@/shared/i18n/types";
import { ProceduralToothModel } from "./ProceduralToothModel";

interface DentalCanvasProps {
  mode: SpecialtyId;
  xrayMode: boolean;
}

export default function DentalCanvas({ mode, xrayMode }: DentalCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0.4, 0.85, 5.1], fov: 38 }}
      className="h-full w-full touch-none"
    >
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.6}
        color="#ffffff"
        castShadow
      />
      <directionalLight
        position={[-4, 2, -3]}
        intensity={1.1}
        color="#2dd4bf"
      />
      <pointLight position={[2, -2, 3]} intensity={0.65} color="#e2be6d" />

      {/* Self-contained procedural studio reflections (no external HDRI network calls) */}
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
            intensity={1.5}
            rotation-y={-Math.PI / 2}
            position={[5, 1, 1]}
            scale={[8, 2, 1]}
            color="#e2be6d"
          />
        </group>
      </Environment>

      <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.32}>
        <ProceduralToothModel mode={mode} xrayMode={xrayMode} />
      </Float>

      <Sparkles
        count={34}
        scale={5.2}
        size={1.7}
        speed={0.3}
        color="#2dd4bf"
        opacity={0.4}
      />

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.42}
        scale={5.5}
        blur={2.4}
        far={4}
        color="#020617"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={(Math.PI * 3) / 4}
      />
    </Canvas>
  );
}
