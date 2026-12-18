"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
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

export type GlbModelId = "molar" | "arch" | "implant";
export type XrayPulpStyle = "teal" | "crimson";

export interface GlbTestCanvasProps {
  modelId: GlbModelId;
  xrayMode: boolean;
  xrayStyle: XrayPulpStyle;
  hideSampleTooth: boolean;
  explodedView: boolean;
}

const MODEL_PATHS: Record<GlbModelId, string> = {
  molar: "/models/01-molar-layered-xray.glb",
  arch: "/models/02-dental-arch-upper-lower.glb",
  implant: "/models/03-zirconia-crown-implant.glb",
};

interface ClonedModelData {
  root: THREE.Group;
  normalizedScale: number;
  baseYMap: Map<string, number>;
  unitScale: number;
}

function createCorrectedMaterial(
  lowerName: string,
  hasVertexColors: boolean
): THREE.MeshStandardMaterial {
  const isPorcelainTooth =
    lowerName.includes("enamel") ||
    lowerName.includes("crown") ||
    lowerName.includes("upper_") ||
    lowerName.includes("lower_") ||
    lowerName.includes("tooth");

  if (isPorcelainTooth) {
    return new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      vertexColors: hasVertexColors,
      roughness: 0.16,
      metalness: 0.02,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      ior: 1.52,
      transparent: false,
      opacity: 1,
      depthWrite: true,
    });
  }

  if (lowerName.includes("abutment") || lowerName.includes("implant")) {
    return new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: hasVertexColors,
      roughness: 0.28,
      metalness: 0.85,
      transparent: false,
      opacity: 1,
      depthWrite: true,
    });
  }

  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: hasVertexColors,
    roughness: 0.45,
    metalness: 0.0,
    transparent: false,
    opacity: 1,
    depthWrite: true,
  });
}

function cloneAndNormalizeScene(source: THREE.Group): ClonedModelData {
  const cloned = source.clone(true);
  const baseYMap = new Map<string, number>();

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
    node.material = createCorrectedMaterial(lowerName, hasVertexColors);

    baseYMap.set(node.name, node.position.y);
  });

  const box = new THREE.Box3().setFromObject(cloned);
  const size = new THREE.Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const normalizedScale = 2.4 / maxDim;

  return {
    root: cloned,
    normalizedScale,
    baseYMap,
    unitScale: maxDim,
  };
}

interface ModelRendererProps {
  modelId: GlbModelId;
  xrayMode: boolean;
  xrayStyle: XrayPulpStyle;
  hideSampleTooth: boolean;
  explodedView: boolean;
}

function ModelRenderer({
  modelId,
  xrayMode,
  xrayStyle,
  hideSampleTooth,
  explodedView,
}: ModelRendererProps) {
  const gltf = useGLTF(MODEL_PATHS[modelId]);
  const groupRef = useRef<THREE.Group>(null);

  const modelData = useMemo(
    () => cloneAndNormalizeScene(gltf.scene),
    [gltf.scene]
  );

  // Apply X-ray / arch / material highlights cleanly on the cloned materials
  useEffect(() => {
    modelData.root.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const mat = node.material;
      if (!(mat instanceof THREE.MeshStandardMaterial)) return;

      const lowerName = node.name.toLowerCase();
      const hasVertexColors = Boolean(node.geometry.attributes.color);

      if (modelId === "molar") {
        if (lowerName.includes("enamel")) {
          mat.transparent = xrayMode;
          mat.opacity = xrayMode ? 0.18 : 1;
          mat.depthWrite = !xrayMode;
          mat.roughness = xrayMode ? 0.14 : 0.16;
          mat.emissive.setHex(xrayMode ? 0x0d9488 : 0x000000);
          mat.emissiveIntensity = xrayMode ? 0.25 : 0;
          mat.needsUpdate = true;
        } else if (lowerName.includes("dentin")) {
          mat.transparent = xrayMode;
          mat.opacity = xrayMode ? 0.24 : 1;
          mat.depthWrite = !xrayMode;
          mat.needsUpdate = true;
        } else if (lowerName.includes("pulp")) {
          if (xrayMode && xrayStyle === "teal") {
            mat.vertexColors = false;
            mat.color.setHex(0x2dd4bf);
            mat.emissive.setHex(0x2dd4bf);
            mat.emissiveIntensity = 1.4;
          } else if (xrayMode && xrayStyle === "crimson") {
            mat.vertexColors = hasVertexColors;
            mat.color.setHex(0xffffff);
            mat.emissive.setHex(0xf43f5e);
            mat.emissiveIntensity = 1.1;
          } else {
            mat.vertexColors = hasVertexColors;
            mat.color.setHex(0xffffff);
            mat.emissive.setHex(0x4d0a0d);
            mat.emissiveIntensity = 0.25;
          }
          mat.needsUpdate = true;
        }
      }

      if (modelId === "arch") {
        const isTargetTooth =
          lowerName.includes("upper_16") || lowerName === "tooth_16";
        if (isTargetTooth) {
          if (hideSampleTooth) {
            mat.emissive.setHex(0x2dd4bf);
            mat.emissiveIntensity = 1.25;
            mat.transparent = true;
            mat.opacity = 0.45;
          } else {
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
            mat.transparent = false;
            mat.opacity = 1;
          }
          mat.needsUpdate = true;
        }
      }
    });
  }, [modelData, modelId, xrayMode, xrayStyle, hideSampleTooth]);

  // Smooth frame animations for Exploded View (implant) and target tooth lift (arch)
  useFrame((_, delta) => {
    const step = Math.min(delta * 5, 1);

    modelData.root.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const baseY = modelData.baseYMap.get(node.name) ?? 0;
      const lowerName = node.name.toLowerCase();

      if (modelId === "implant") {
        let offset = 0;
        if (explodedView) {
          const span = modelData.unitScale * 0.26;
          if (
            lowerName.includes("zirconiacrown") ||
            lowerName.includes("crown") ||
            lowerName.includes("screwchannel")
          ) {
            offset = span * 1.15;
          } else if (lowerName.includes("abutment")) {
            offset = span * 0.25;
          } else if (lowerName.includes("implant")) {
            offset = -span * 0.65;
          }
        }
        node.position.y = THREE.MathUtils.lerp(
          node.position.y,
          baseY + offset,
          step
        );
      } else if (modelId === "arch") {
        const isTargetTooth =
          lowerName.includes("upper_16") || lowerName === "tooth_16";
        if (isTargetTooth) {
          const lift = hideSampleTooth ? modelData.unitScale * 0.14 : 0;
          node.position.y = THREE.MathUtils.lerp(
            node.position.y,
            baseY + lift,
            step
          );
        }
      }
    });
  });

  return (
    <Center>
      <group ref={groupRef} scale={modelData.normalizedScale}>
        <primitive object={modelData.root} />
      </group>
    </Center>
  );
}

export default function GlbTestCanvas(props: GlbTestCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0.8, 0.75, 4.4], fov: 38 }}
      className="h-full w-full touch-none"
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
        intensity={1.05}
        color="#2dd4bf"
      />
      <pointLight position={[2, -2, 3]} intensity={0.65} color="#e2be6d" />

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
        <Float speed={1.35} rotationIntensity={0.16} floatIntensity={0.22}>
          <ModelRenderer {...props} />
        </Float>
      </Suspense>

      <Sparkles
        count={28}
        scale={5}
        size={1.6}
        speed={0.25}
        color="#2dd4bf"
        opacity={0.35}
      />

      <ContactShadows
        position={[0, -1.75, 0]}
        opacity={0.42}
        scale={5.5}
        blur={2.4}
        far={4}
        color="#020617"
      />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={2.4}
        maxDistance={7.5}
        autoRotate
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={(Math.PI * 3.8) / 5}
      />
    </Canvas>
  );
}

useGLTF.preload("/models/01-molar-layered-xray.glb");
useGLTF.preload("/models/02-dental-arch-upper-lower.glb");
useGLTF.preload("/models/03-zirconia-crown-implant.glb");
