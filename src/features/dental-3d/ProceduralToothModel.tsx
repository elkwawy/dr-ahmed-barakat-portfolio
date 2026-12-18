"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SpecialtyId } from "@/shared/i18n/types";

interface ProceduralToothModelProps {
  mode: SpecialtyId;
  xrayMode: boolean;
}

export function ProceduralToothModel({
  mode,
  xrayMode,
}: ProceduralToothModelProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const crownCapRef = useRef<THREE.Group>(null);
  const removableArchRef = useRef<THREE.Group>(null);
  const curingLightRef = useRef<THREE.Mesh>(null);
  const surgeryRingRef = useRef<THREE.Mesh>(null);

  const isXrayActive = xrayMode || mode === "endodontic";

  // Procedural lathe profile for the main molar body (cervical neck to occlusal base)
  const crownBodyGeo = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -0.35),
      new THREE.Vector2(0.55, -0.32),
      new THREE.Vector2(0.68, -0.1),
      new THREE.Vector2(0.84, 0.25),
      new THREE.Vector2(0.92, 0.65),
      new THREE.Vector2(0.86, 0.96),
      new THREE.Vector2(0.62, 1.06),
      new THREE.Vector2(0.01, 0.96),
    ];
    return new THREE.LatheGeometry(points, 48);
  }, []);

  // Tapered curved root geometry
  const rootGeo = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -1.35),
      new THREE.Vector2(0.07, -1.25),
      new THREE.Vector2(0.14, -0.9),
      new THREE.Vector2(0.24, -0.45),
      new THREE.Vector2(0.34, -0.05),
      new THREE.Vector2(0.01, 0.05),
    ];
    return new THREE.LatheGeometry(points, 32);
  }, []);

  // Inner root canal filament geometry
  const canalGeo = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.01, -1.22),
      new THREE.Vector2(0.03, -0.95),
      new THREE.Vector2(0.06, -0.5),
      new THREE.Vector2(0.11, -0.05),
      new THREE.Vector2(0.01, 0.15),
    ];
    return new THREE.LatheGeometry(points, 20);
  }, []);

  // Ceramic crown cap geometry for Fixed Prosthetics mode
  const zirconiaCapGeo = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.93, 0.18),
      new THREE.Vector2(0.99, 0.62),
      new THREE.Vector2(0.92, 1.04),
      new THREE.Vector2(0.66, 1.15),
      new THREE.Vector2(0.01, 1.04),
    ];
    return new THREE.LatheGeometry(points, 48);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (rootGroupRef.current) {
      const targetY = mode === "surgery" ? Math.sin(t * 2) * 0.14 + 0.22 : 0;
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(
        rootGroupRef.current.position.y,
        targetY,
        delta * 4
      );
    }

    if (crownCapRef.current) {
      const targetCapY =
        mode === "fixed" ? Math.sin(t * 2.2) * 0.12 + 0.22 : 1.4;
      crownCapRef.current.position.y = THREE.MathUtils.lerp(
        crownCapRef.current.position.y,
        targetCapY,
        delta * 4.5
      );
      const targetScale = mode === "fixed" ? 1 : 0.001;
      crownCapRef.current.scale.setScalar(
        THREE.MathUtils.lerp(crownCapRef.current.scale.x, targetScale, delta * 6)
      );
    }

    if (removableArchRef.current) {
      const targetArchY =
        mode === "removable" ? Math.sin(t * 1.8) * 0.06 - 0.55 : -1.8;
      removableArchRef.current.position.y = THREE.MathUtils.lerp(
        removableArchRef.current.position.y,
        targetArchY,
        delta * 4
      );
      const targetScale = mode === "removable" ? 1 : 0.001;
      removableArchRef.current.scale.setScalar(
        THREE.MathUtils.lerp(
          removableArchRef.current.scale.x,
          targetScale,
          delta * 5
        )
      );
    }

    if (curingLightRef.current) {
      curingLightRef.current.rotation.y += delta * 0.8;
    }

    if (surgeryRingRef.current) {
      const pulse = 1 + Math.sin(t * 3) * 0.08;
      surgeryRingRef.current.scale.set(pulse, pulse, 1);
    }
  });

  const enamelOpacity = isXrayActive ? 0.26 : 1;

  return (
    <group ref={rootGroupRef} position={[0, 0.1, 0]}>
      {/* Main Enamel Crown Body */}
      <mesh geometry={crownBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={isXrayActive ? "#7dd3fc" : "#f5f2eb"}
          roughness={isXrayActive ? 0.12 : 0.16}
          metalness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.08}
          ior={1.54}
          transparent={isXrayActive}
          opacity={enamelOpacity}
          depthWrite={!isXrayActive}
        />
      </mesh>

      {/* Four Anatomical Molar Cusps */}
      {[
        [0.42, 0.96, 0.4],
        [-0.42, 0.98, 0.4],
        [0.42, 0.94, -0.4],
        [-0.42, 0.96, -0.4],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow receiveShadow>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshPhysicalMaterial
            color={isXrayActive ? "#7dd3fc" : "#f7f4ed"}
            roughness={isXrayActive ? 0.12 : 0.15}
            clearcoat={1}
            clearcoatRoughness={0.07}
            transparent={isXrayActive}
            opacity={enamelOpacity}
            depthWrite={!isXrayActive}
          />
        </mesh>
      ))}

      {/* Three Anatomical Roots */}
      <group position={[0, -0.22, 0]}>
        <mesh
          geometry={rootGeo}
          position={[0.36, 0, 0.22]}
          rotation={[0.08, 0, -0.14]}
          castShadow
        >
          <meshPhysicalMaterial
            color={isXrayActive ? "#38bdf8" : "#ebe4d3"}
            roughness={0.28}
            clearcoat={0.4}
            transparent={isXrayActive}
            opacity={isXrayActive ? 0.24 : 1}
            depthWrite={!isXrayActive}
          />
        </mesh>
        <mesh
          geometry={rootGeo}
          position={[-0.36, 0, 0.22]}
          rotation={[0.08, 0, 0.14]}
          castShadow
        >
          <meshPhysicalMaterial
            color={isXrayActive ? "#38bdf8" : "#ebe4d3"}
            roughness={0.28}
            clearcoat={0.4}
            transparent={isXrayActive}
            opacity={isXrayActive ? 0.24 : 1}
            depthWrite={!isXrayActive}
          />
        </mesh>
        <mesh
          geometry={rootGeo}
          position={[0, 0, -0.34]}
          rotation={[-0.14, 0, 0]}
          castShadow
        >
          <meshPhysicalMaterial
            color={isXrayActive ? "#38bdf8" : "#ebe4d3"}
            roughness={0.28}
            clearcoat={0.4}
            transparent={isXrayActive}
            opacity={isXrayActive ? 0.24 : 1}
            depthWrite={!isXrayActive}
          />
        </mesh>

        {/* Internal Pulp Chamber & Endodontic Root Canals */}
        <mesh position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial
            color={mode === "endodontic" ? "#2dd4bf" : "#fb7185"}
            emissive={mode === "endodontic" ? "#14b8a6" : "#e11d48"}
            emissiveIntensity={isXrayActive ? 1.8 : 0.4}
            roughness={0.2}
          />
        </mesh>
        <mesh
          geometry={canalGeo}
          position={[0.36, 0, 0.22]}
          rotation={[0.08, 0, -0.14]}
        >
          <meshStandardMaterial
            color={mode === "endodontic" ? "#2dd4bf" : "#f43f5e"}
            emissive={mode === "endodontic" ? "#2dd4bf" : "#e11d48"}
            emissiveIntensity={isXrayActive ? 2.2 : 0.3}
          />
        </mesh>
        <mesh
          geometry={canalGeo}
          position={[-0.36, 0, 0.22]}
          rotation={[0.08, 0, 0.14]}
        >
          <meshStandardMaterial
            color={mode === "endodontic" ? "#2dd4bf" : "#f43f5e"}
            emissive={mode === "endodontic" ? "#2dd4bf" : "#e11d48"}
            emissiveIntensity={isXrayActive ? 2.2 : 0.3}
          />
        </mesh>
        <mesh
          geometry={canalGeo}
          position={[0, 0, -0.34]}
          rotation={[-0.14, 0, 0]}
        >
          <meshStandardMaterial
            color={mode === "endodontic" ? "#2dd4bf" : "#f43f5e"}
            emissive={mode === "endodontic" ? "#2dd4bf" : "#e11d48"}
            emissiveIntensity={isXrayActive ? 2.2 : 0.3}
          />
        </mesh>
      </group>

      {/* Conservative Treatment: Sculpted Composite Inlay & Curing Light */}
      {mode === "conservative" && (
        <group>
          <mesh position={[0, 1.05, 0]} rotation={[0.05, 0.4, 0]}>
            <cylinderGeometry args={[0.32, 0.22, 0.22, 24]} />
            <meshPhysicalMaterial
              color="#2dd4bf"
              emissive="#0d9488"
              emissiveIntensity={0.85}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>
          <mesh
            ref={curingLightRef}
            position={[0, 1.65, 0]}
            rotation={[Math.PI, 0, 0]}
          >
            <coneGeometry args={[0.55, 1.1, 32, 1, true]} />
            <meshBasicMaterial
              color="#2dd4bf"
              transparent
              opacity={0.18}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* Fixed Prosthetics: Floating Zirconia Crown Cap */}
      <group ref={crownCapRef} position={[0, 1.4, 0]} scale={0.001}>
        <mesh geometry={zirconiaCapGeo} castShadow>
          <meshPhysicalMaterial
            color="#e2be6d"
            metalness={0.15}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
            transparent
            opacity={0.86}
          />
        </mesh>
        <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.93, 0.025, 16, 48]} />
          <meshStandardMaterial
            color="#2dd4bf"
            emissive="#2dd4bf"
            emissiveIntensity={1.4}
          />
        </mesh>
      </group>

      {/* Removable Prosthetics: Precision Acrylic Saddle & Clasp Ring */}
      <group ref={removableArchRef} position={[0, -1.8, 0]} scale={0.001}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.35, 0.14, 24, 64, Math.PI * 1.15]} />
          <meshPhysicalMaterial
            color="#fb7185"
            roughness={0.25}
            clearcoat={0.8}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh position={[1.15, 0.22, 0.65]}>
          <boxGeometry args={[0.38, 0.36, 0.38]} />
          <meshPhysicalMaterial color="#f8fafc" roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh position={[-1.15, 0.22, 0.65]}>
          <boxGeometry args={[0.38, 0.36, 0.38]} />
          <meshPhysicalMaterial color="#f8fafc" roughness={0.15} clearcoat={1} />
        </mesh>
      </group>

      {/* Oral Surgery: Atraumatic Healing Socket Ring */}
      {mode === "surgery" && (
        <mesh
          ref={surgeryRingRef}
          position={[0, -1.55, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.75, 0.95, 48]} />
          <meshBasicMaterial
            color="#2dd4bf"
            transparent
            opacity={0.65}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}
