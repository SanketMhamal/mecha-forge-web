"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Lightformer,
} from "@react-three/drei";
import MechaModel from "./MechaModel";

/**
 * The 3D stage. Real lights + shadows + a self-contained reflection
 * environment are what give the metal armour genuine depth — the model can
 * now be orbited a full 360° because every part is solid geometry.
 */
export default function MechaScene() {
  return (
    <div className="w-full h-full min-h-[520px] absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        camera={{ position: [3, 1.6, 8], fov: 42 }}
      >
        {/* Base fill */}
        <ambientLight intensity={0.45} />
        <hemisphereLight args={["#bcd4ff", "#0a0e17", 0.5]} />

        {/* Key light — casts the shadow */}
        <directionalLight
          position={[5, 8, 6]}
          intensity={2.4}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0002}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
        />
        {/* Cool fill from the left */}
        <directionalLight position={[-6, 3, 2]} intensity={0.6} color="#7dd3fc" />
        {/* Cyan rim from behind for the sci-fi edge glow */}
        <directionalLight position={[0, 4, -8]} intensity={1.1} color="#22d3ee" />

        <MechaModel />

        {/* Grounded soft shadow beneath the feet */}
        <ContactShadows
          position={[0, -2.74, 0]}
          opacity={0.55}
          scale={12}
          blur={2.4}
          far={5}
          color="#010409"
        />

        {/* Self-contained reflection environment (no external HDRI fetch) */}
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 5, -5]} scale={[12, 12, 1]} color="#dbeafe" />
          <Lightformer intensity={1.4} position={[-5, 2, 3]} scale={[6, 8, 1]} color="#38bdf8" />
          <Lightformer intensity={1.2} position={[5, 1, 3]} scale={[6, 8, 1]} color="#ffffff" />
          <Lightformer intensity={0.8} position={[0, -3, 2]} scale={[10, 4, 1]} color="#1e293b" />
        </Environment>

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom
          minDistance={5}
          maxDistance={13}
          target={[0, 0.2, 0]}
          minPolarAngle={0.25}
          maxPolarAngle={Math.PI / 1.9}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
