"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Blob({ position, color, emissive, size = 1.6, speed = 2, distort = 0.4 }: {
  position: [number, number, number]; color: string; emissive: string;
  size?: number; speed?: number; distort?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.15;
    ref.current.rotation.z = Math.cos(clock.elapsedTime * 0.2) * 0.1;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={ref} position={position} scale={size}>
        <icosahedronGeometry args={[1, 16]} />
        <MeshDistortMaterial color={color} emissive={emissive} emissiveIntensity={0.15}
          roughness={0.35} metalness={0.1} distort={distort} speed={speed} transparent opacity={0.65} />
      </mesh>
    </Float>
  );
}

export default function BlobScene({ className = "" }: { className?: string }) {
  return (
    <div className={`blob-scene ${className}`} aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Suspense fallback={null}>
          <color attach="background" args={["#fff8f1"]} />
          <ambientLight intensity={1.2} />
          <directionalLight position={[3, 4, 5]} intensity={1.5} />
          <pointLight position={[-3, 0, 2]} intensity={0.8} color="#ff9fc8" />
          <Blob position={[-1.5, 0.5, 0]} color="#ffb4d0" emissive="#ff6fa8" size={1.4} speed={2.5} distort={0.45} />
          <Blob position={[1.8, -0.3, -0.5]} color="#97f2c5" emissive="#4de89a" size={1.1} speed={1.8} distort={0.35} />
          <Blob position={[0, 1.2, -1]} color="#8ee8ff" emissive="#4ab8e0" size={0.8} speed={3} distort={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
