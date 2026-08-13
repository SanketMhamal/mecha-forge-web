"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Leg units — symmetric pair. The lower leg changes drastically by variant.
 * Variants: legs-bipedal | legs-tank | legs-hover
 */
export default function Legs3D({
  variant,
  colors,
}: {
  variant: string;
  colors: PartColors;
}) {
  return (
    <group>
      <Leg side={1} variant={variant} colors={colors} />
      <Leg side={-1} variant={variant} colors={colors} />
    </group>
  );
}

function Leg({
  side,
  variant,
  colors,
}: {
  side: number;
  variant: string;
  colors: PartColors;
}) {
  const { primary, secondary, accent } = colors;
  const x = side * 0.5;

  return (
    <group>
      {/* Hip joint */}
      <Cylinder
        radiusTop={0.18}
        radiusBottom={0.18}
        height={0.34}
        color={secondary}
        position={[x, -0.1, 0]}
        rotation={[0, 0, Math.PI / 2]}
        metalness={0.75}
        roughness={0.3}
      />

      {/* Thigh */}
      <Panel args={[0.52, 0.9, 0.58]} color={secondary} position={[x, -0.6, 0]} radius={0.1} />
      <Panel args={[0.4, 0.5, 0.1]} color={primary} position={[x, -0.6, 0.32]} radius={0.03} />

      {variant === "legs-tank" ? (
        <Tread x={x} side={side} primary={primary} secondary={secondary} accent={accent} />
      ) : (
        <>
          {/* Knee joint + guard */}
          <Cylinder
            radiusTop={0.17}
            radiusBottom={0.17}
            height={0.32}
            color={secondary}
            position={[x, -1.14, 0]}
            rotation={[0, 0, Math.PI / 2]}
            metalness={0.75}
            roughness={0.3}
          />
          <Panel args={[0.34, 0.3, 0.2]} color={accent} position={[x, -1.1, 0.28]} radius={0.03} />

          {/* Shin */}
          <Panel args={[0.56, 1.05, 0.6]} color={primary} position={[x, -1.75, 0]} radius={0.11} />
          {/* Shin vent */}
          <Panel args={[0.3, 0.5, 0.1]} color={secondary} position={[x, -1.8, 0.34]} radius={0.03} />

          {variant === "legs-hover" ? (
            <HoverPod x={x} secondary={secondary} accent={accent} />
          ) : (
            <Foot x={x} primary={primary} secondary={secondary} />
          )}
        </>
      )}
    </group>
  );
}

function Foot({ x, primary, secondary }: { x: number; primary: string; secondary: string }) {
  return (
    <group>
      {/* ankle */}
      <Cylinder
        radiusTop={0.13}
        radiusBottom={0.13}
        height={0.26}
        color={secondary}
        position={[x, -2.32, 0]}
        rotation={[0, 0, Math.PI / 2]}
        metalness={0.75}
        roughness={0.3}
      />
      {/* foot — projects forward */}
      <Panel args={[0.56, 0.3, 1.1]} color={secondary} position={[x, -2.55, 0.2]} radius={0.06} />
      {/* toe cap */}
      <Panel args={[0.5, 0.22, 0.3]} color={primary} position={[x, -2.5, 0.72]} radius={0.04} />
    </group>
  );
}

/** Anti-gravity repulsor pod replacing the foot. */
function HoverPod({ x, secondary, accent }: { x: number; secondary: string; accent: string }) {
  return (
    <group>
      <Cylinder
        radiusTop={0.34}
        radiusBottom={0.42}
        height={0.4}
        color={secondary}
        position={[x, -2.4, 0.05]}
        metalness={0.7}
        roughness={0.35}
      />
      {/* repulsor glow underneath */}
      <Glow args={[0.5, 0.08, 0.5]} color={accent} position={[x, -2.62, 0.05]} intensity={2.4} radius={0.06} />
      <pointLight position={[x, -2.8, 0.05]} color={accent} intensity={2} distance={2} />
    </group>
  );
}

/** Heavy tracked drive unit replacing the lower leg. */
function Tread({
  x,
  side,
  primary,
  secondary,
  accent,
}: {
  x: number;
  side: number;
  primary: string;
  secondary: string;
  accent: string;
}) {
  const tx = x + side * 0.12;
  return (
    <group position={[tx, -1.85, 0.1]}>
      {/* track housing */}
      <Panel args={[0.5, 0.9, 1.9]} color={primary} position={[0, 0, 0]} radius={0.16} />
      {/* outer plate */}
      <Panel args={[0.12, 0.7, 1.7]} color={secondary} position={[side * 0.3, 0, 0]} radius={0.05} />
      {/* road wheels */}
      {[-0.6, 0, 0.6].map((z) => (
        <Cylinder
          key={z}
          radiusTop={0.26}
          radiusBottom={0.26}
          height={0.18}
          color={secondary}
          position={[side * 0.34, -0.18, z]}
          rotation={[0, 0, Math.PI / 2]}
          metalness={0.8}
          roughness={0.4}
        />
      ))}
      {/* drive light */}
      <Glow args={[0.06, 0.18, 0.18]} color={accent} position={[side * 0.36, 0.28, -0.7]} intensity={1.6} />
    </group>
  );
}
