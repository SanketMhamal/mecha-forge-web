"use client";

import React from "react";
import { RoundedBox } from "@react-three/drei";

/**
 * Shared low-level building blocks for the procedural mecha.
 *
 * Everything is real geometry with a physically-lit `meshStandardMaterial`,
 * so parts have genuine volume, catch light, and cast/receive shadows —
 * that is what reads as "3D" instead of flat cut-outs.
 */

export interface SurfaceProps {
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}

const DEFAULT_METALNESS = 0.55;
const DEFAULT_ROUGHNESS = 0.4;

interface PanelProps extends SurfaceProps {
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** Corner rounding. Kept small so armour edges stay crisp. */
  radius?: number;
}

/** A rounded armour panel — the workhorse for most of the frame. */
export function Panel({
  args,
  color,
  position,
  rotation,
  radius = 0.035,
  metalness = DEFAULT_METALNESS,
  roughness = DEFAULT_ROUGHNESS,
  emissive = "#000000",
  emissiveIntensity = 0,
}: PanelProps) {
  // RoundedBox needs radius < half of the smallest dimension.
  const minHalf = Math.min(...args) / 2;
  const safeRadius = Math.min(radius, minHalf * 0.9);

  return (
    <RoundedBox
      args={args}
      radius={safeRadius}
      smoothness={4}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
      />
    </RoundedBox>
  );
}

interface CylinderProps extends SurfaceProps {
  radiusTop: number;
  radiusBottom: number;
  height: number;
  radialSegments?: number;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

/** Barrels, thrusters, joints, mono-eyes. */
export function Cylinder({
  radiusTop,
  radiusBottom,
  height,
  radialSegments = 24,
  color,
  position,
  rotation,
  metalness = DEFAULT_METALNESS,
  roughness = DEFAULT_ROUGHNESS,
  emissive = "#000000",
  emissiveIntensity = 0,
}: CylinderProps) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <cylinderGeometry
        args={[radiusTop, radiusBottom, height, radialSegments]}
      />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
}

interface GlowProps {
  args: [number, number, number];
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  intensity?: number;
  radius?: number;
}

/**
 * A self-lit accent surface — eyes, beam edges, thruster cores.
 * `toneMapped={false}` keeps the colour punchy so it reads as an emitter.
 */
export function Glow({
  args,
  color,
  position,
  rotation,
  intensity = 2.2,
  radius = 0.02,
}: GlowProps) {
  const minHalf = Math.min(...args) / 2;
  const safeRadius = Math.min(radius, minHalf * 0.9);
  return (
    <RoundedBox
      args={args}
      radius={safeRadius}
      smoothness={3}
      position={position}
      rotation={rotation}
    >
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={intensity}
        toneMapped={false}
        metalness={0}
        roughness={0.3}
      />
    </RoundedBox>
  );
}
