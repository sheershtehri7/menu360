"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import * as THREE from "three";

function Donut({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = clock.elapsedTime * 0.3;
    ref.current.rotation.y = clock.elapsedTime * 0.5;
  });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} position={position} castShadow>
        <torusGeometry args={[0.3, 0.14, 16, 32]} />
        <meshStandardMaterial color={color} roughness={0.4} />
        {/* Frosting */}
        <mesh position={[0, 0.08, 0]}>
          <torusGeometry args={[0.3, 0.1, 16, 32]} />
          <meshStandardMaterial color="#ffe1ef" roughness={0.3} />
        </mesh>
      </mesh>
    </Float>
  );
}

function Bowl({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.3;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={ref} position={position}>
        <mesh castShadow>
          <sphereGeometry args={[0.35, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#fffaf1" roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        {/* Food inside */}
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.5]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

function Cherry({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.6) * 0.2;
  });
  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={ref} position={position}>
        <mesh castShadow>
          <sphereGeometry args={[0.15, 24, 24]} />
          <meshStandardMaterial color="#ef4444" roughness={0.3} />
        </mesh>
        {/* Stem */}
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.01, 0.015, 0.18, 8]} />
          <meshStandardMaterial color="#4a2c2a" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function IceCream({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.4;
  });
  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.7}>
      <group ref={ref} position={position}>
        {/* Cone */}
        <mesh position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.16, 0.35, 16]} />
          <meshStandardMaterial color="#d4a574" roughness={0.6} />
        </mesh>
        {/* Scoop */}
        <mesh position={[0, 0.1, 0]} castShadow>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial color="#ffb4d0" roughness={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

export default function FloatingFoodElements({ variant = "full" }: { variant?: "full" | "minimal" }) {
  return (
    <div className="floating-food" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.4} />
          <directionalLight position={[3, 5, 4]} intensity={1.8} />
          <pointLight position={[-3, 1, 3]} intensity={0.8} color="#ff9fc8" />
          <Donut position={[-2.5, 1.2, 0]} color="#ffb36e" />
          <Cherry position={[2.8, 0.8, 0.5]} />
          <IceCream position={[-1.8, -1.3, 0.3]} />
          {variant === "full" && (
            <>
              <Bowl position={[2.2, -0.8, -0.3]} color="#97f2c5" />
              <Donut position={[0.5, 1.8, -0.5]} color="#8ee8ff" />
            </>
          )}
          <Sparkles count={30} scale={[8, 5, 3]} size={2} speed={0.3} color="#ffe889" />
        </Suspense>
      </Canvas>
    </div>
  );
}
