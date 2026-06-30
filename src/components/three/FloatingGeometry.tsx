"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingShapeProps {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
  speed?: number;
  geometry: "torus" | "octahedron" | "icosahedron" | "box";
}

function FloatingShape({
  position,
  rotation,
  scale = 1,
  speed = 0.5,
  geometry,
}: FloatingShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialRotation = useRef(rotation);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed;
      meshRef.current.rotation.x = initialRotation.current[0] + t * 0.3;
      meshRef.current.rotation.y = initialRotation.current[1] + t * 0.2;
      meshRef.current.position.y =
        position[1] + Math.sin(t * 0.8) * 0.3;
    }
  });

  const geo = (() => {
    switch (geometry) {
      case "torus":
        return <torusGeometry args={[1, 0.3, 16, 32]} />;
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[1, 0]} />;
      case "box":
        return <boxGeometry args={[1, 1, 1]} />;
    }
  })();

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geo}
      <meshBasicMaterial
        color="#00f0ff"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function FloatingGeometry() {
  return (
    <group>
      <FloatingShape
        position={[-4, 2, -3]}
        rotation={[0.5, 0.3, 0]}
        scale={0.8}
        speed={0.3}
        geometry="torus"
      />
      <FloatingShape
        position={[4, -1, -4]}
        rotation={[0.2, 0.7, 0.1]}
        scale={0.6}
        speed={0.4}
        geometry="octahedron"
      />
      <FloatingShape
        position={[-2, -2, -2]}
        rotation={[0.8, 0.1, 0.3]}
        scale={0.5}
        speed={0.5}
        geometry="icosahedron"
      />
      <FloatingShape
        position={[3, 2.5, -5]}
        rotation={[0.1, 0.4, 0.6]}
        scale={1}
        speed={0.25}
        geometry="box"
      />
    </group>
  );
}
