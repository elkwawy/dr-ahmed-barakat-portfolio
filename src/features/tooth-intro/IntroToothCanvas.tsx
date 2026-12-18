"use client";

import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Environment, Lightformer, Sparkles, useGLTF } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { getIntroStage } from "./toothPath";
import { placeTooth, type Box } from "./toothPlacement";

/** DOM elements the tooth must keep clear of. */
export interface IntroElements {
  intro: HTMLElement | null;
  cards: (HTMLElement | null)[];
  finale: HTMLElement | null;
}

export interface IntroToothCanvasProps {
  progress: MotionValue<number>;
  elements: RefObject<IntroElements>;
}

const MOLAR_PATH = "/models/mint/mint-molar-tooth.glb";
/** The model's bounding box is larger than its silhouette; shrink a little to fit the zone. */
const SILHOUETTE_FIT = 0.92;

function toBox(element: HTMLElement | null | undefined, origin: DOMRect): Box | null {
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  return {
    top: rect.top - origin.top,
    bottom: rect.bottom - origin.top,
    left: rect.left - origin.left,
    right: rect.right - origin.left,
  };
}

function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

function FloatingTooth({ progress, elements }: IntroToothCanvasProps) {
  const gltf = useGLTF(MOLAR_PATH);
  const moveRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const squashRef = useRef<THREE.Group>(null);
  const pointer = usePointer();

  const { root, fitScale } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    const size = new THREE.Box3().setFromObject(cloned).getSize(new THREE.Vector3());
    return { root: cloned, fitScale: 1 / Math.max(size.x, size.y, size.z, 0.001) };
  }, [gltf.scene]);

  useFrame((state, delta) => {
    const move = moveRef.current;
    const spin = spinRef.current;
    const squash = squashRef.current;
    if (!move || !spin || !squash) return;

    const p = progress.get();
    const t = state.clock.getElapsedTime();
    const ease = 1 - Math.exp(-delta * 7);
    const { size, viewport, gl } = state;
    const stage = getIntroStage(p);
    const origin = gl.domElement.getBoundingClientRect();
    const els = elements.current;
    const placement = placeTooth(stage, {
      width: size.width,
      height: size.height,
      intro: toBox(els.intro, origin),
      card: stage.kind === "chapter" ? toBox(els.cards[stage.index], origin) : null,
      finale: toBox(els.finale, origin),
    });

    // Pixels → world units on the z = 0 plane the tooth floats on.
    const worldPerPx = viewport.height / size.height;
    const toothSize = placement.size * worldPerPx * SILHOUETTE_FIT;
    const targetX = (placement.x - size.width / 2) * worldPerPx;
    const targetY = (size.height / 2 - placement.y) * worldPerPx;
    const bob = Math.sin(t * 1.6) * toothSize * 0.03;

    move.position.x = THREE.MathUtils.lerp(move.position.x, targetX, ease);
    move.position.y = THREE.MathUtils.lerp(move.position.y, targetY + bob, ease);
    move.scale.setScalar(THREE.MathUtils.lerp(move.scale.x, toothSize, ease));

    // Two playful turns over the journey, plus a gentle tilt toward the pointer.
    spin.rotation.y = THREE.MathUtils.lerp(spin.rotation.y, p * Math.PI * 4 + pointer.current.x * 0.35, ease);
    spin.rotation.x = THREE.MathUtils.lerp(spin.rotation.x, 0.12 + pointer.current.y * 0.18, ease);
    spin.rotation.z = Math.sin(t * 0.9) * 0.06;

    // Soft squash & stretch synced with the bob for a friendly, bouncy feel.
    const squish = Math.cos(t * 1.6) * 0.025;
    squash.scale.set(1 + squish, 1 - squish, 1 + squish);
  });

  return (
    <group ref={moveRef}>
      <group ref={spinRef}>
        <group ref={squashRef}>
          <Center>
            <group scale={fitScale}>
              <primitive object={root} />
            </group>
          </Center>
        </group>
      </group>
      <Sparkles count={18} scale={[1.8, 1.8, 1.4]} size={2.4} speed={0.35} color="#bff7ee" opacity={0.7} />
    </group>
  );
}

export default function IntroToothCanvas(props: IntroToothCanvasProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      className="pointer-events-none"
    >
      <hemisphereLight args={["#ffffff", "#0f2a33", 1.1]} />
      <directionalLight position={[3, 5, 5]} intensity={1.8} />
      <directionalLight position={[-4, 1, -3]} intensity={1.3} color="#2dd4bf" />
      <pointLight position={[2, -2, 3]} intensity={0.9} color="#f5c9b8" />

      <Environment resolution={256}>
        <Lightformer form="circle" intensity={3} position={[0, 5, -6]} scale={4} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#2dd4bf" />
        <Lightformer form="rect" intensity={1.4} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#f3d9a4" />
      </Environment>

      <Suspense fallback={null}>
        <FloatingTooth {...props} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MOLAR_PATH);
