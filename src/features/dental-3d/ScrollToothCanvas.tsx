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

export interface ScrollToothCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

interface ScrollMolarSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function ScrollMolarModel({ scrollProgressRef }: ScrollMolarSceneProps) {
  const gltf = useGLTF("/models/01-molar-layered-xray.glb");
  const containerRef = useRef<THREE.Group>(null);

  const { root, normalizedScale } = useMemo(() => {
    const cloned = gltf.scene.clone(true);

    cloned.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      node.castShadow = true;
      node.receiveShadow = true;

      if (node.geometry instanceof THREE.BufferGeometry) {
        node.geometry = node.geometry.clone();
        node.geometry.computeVertexNormals();
      }

      const hasVertexColors = Boolean(node.geometry.attributes.color);
      const lowerName = node.name.toLowerCase();

      if (lowerName.includes("enamel")) {
        node.material = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          vertexColors: hasVertexColors,
          roughness: 0.14,
          metalness: 0.02,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
          ior: 1.52,
          reflectivity: 0.9,
          transparent: false,
          opacity: 1,
          depthWrite: true,
        });
      } else if (lowerName.includes("dentin")) {
        node.material = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          vertexColors: hasVertexColors,
          roughness: 0.28,
          metalness: 0.0,
          clearcoat: 0.3,
          transparent: false,
          opacity: 1,
          depthWrite: true,
        });
      } else if (lowerName.includes("pulp")) {
        node.material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          vertexColors: hasVertexColors,
          emissive: 0x4d0a0d,
          emissiveIntensity: 0.3,
          roughness: 0.25,
          transparent: false,
          opacity: 1,
          depthWrite: true,
        });
      } else {
        node.material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          vertexColors: hasVertexColors,
          roughness: 0.4,
        });
      }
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

    const targetRotY = progress * Math.PI * 2.4 - 0.4;
    const targetRotX = Math.sin(progress * Math.PI * 2) * 0.2;
    const targetRotZ = Math.cos(progress * Math.PI) * 0.08;
    const targetY = Math.sin(t * 1.35) * 0.06 + (0.5 - progress) * 0.22;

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

    // Smooth X-Ray transparency bell curve peaking during middle scroll phase (0.25..0.75)
    const xrayWeight = Math.max(
      0,
      Math.sin(THREE.MathUtils.clamp((progress - 0.22) / 0.56, 0, 1) * Math.PI)
    );
    const isTranslucent = xrayWeight > 0.05;

    group.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const mat = node.material;
      if (!(mat instanceof THREE.MeshStandardMaterial)) return;

      const lowerName = node.name.toLowerCase();
      const hasVertexColors = Boolean(node.geometry.attributes.color);

      if (lowerName.includes("enamel")) {
        mat.transparent = isTranslucent;
        mat.opacity = THREE.MathUtils.lerp(1, 0.17, xrayWeight);
        mat.depthWrite = !isTranslucent;
        mat.emissive.setHex(0x0d9488);
        mat.emissiveIntensity = xrayWeight * 0.25;
        mat.needsUpdate = true;
      } else if (lowerName.includes("dentin")) {
        mat.transparent = isTranslucent;
        mat.opacity = THREE.MathUtils.lerp(1, 0.24, xrayWeight);
        mat.depthWrite = !isTranslucent;
        mat.needsUpdate = true;
      } else if (lowerName.includes("pulp")) {
        if (xrayWeight > 0.18) {
          mat.vertexColors = false;
          mat.color.setHex(0x2dd4bf);
          mat.emissive.setHex(0x2dd4bf);
          mat.emissiveIntensity = 0.4 + xrayWeight * 1.4;
        } else {
          mat.vertexColors = hasVertexColors;
          mat.color.setHex(0xffffff);
          mat.emissive.setHex(0x4d0a0d);
          mat.emissiveIntensity = 0.3;
        }
        mat.needsUpdate = true;
      }
    });
  });

  return (
    <group ref={containerRef}>
      <Center>
        <group scale={normalizedScale}>
          <primitive object={root} />
        </group>
      </Center>
    </group>
  );
}

export default function ScrollToothCanvas({
  scrollProgressRef,
}: ScrollToothCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0.35, 4.5], fov: 36 }}
      className="h-full w-full pointer-events-none"
    >
      <hemisphereLight args={["#ffffff", "#1e293b", 0.95]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.7}
        color="#ffffff"
        castShadow
      />
      <directionalLight
        position={[-4, 2, -3]}
        intensity={1.2}
        color="#2dd4bf"
      />
      <pointLight position={[2, -2, 3]} intensity={0.75} color="#e2be6d" />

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
        <ScrollMolarModel scrollProgressRef={scrollProgressRef} />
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
