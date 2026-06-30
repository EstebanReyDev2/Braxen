"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import ParticleField from "./ParticleField";
import FloatingGeometry from "./FloatingGeometry";

function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <ParticleField />
      <FloatingGeometry />
      <Environment preset="night" />
    </>
  );
}

function LoadingFallback() {
  return null;
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
