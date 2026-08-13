"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Arm units — rendered as a symmetric pair.
 * Variants: arms-balanced | arms-cannon | arms-blade
 */
export default function Arms3D({
  variant,
  colors,
}: {
  variant: string;
  colors: PartColors;
}) {
  return (
    <group>
      <Arm side={1} variant={variant} colors={colors} />
      <Arm side={-1} variant={variant} colors={colors} />
    </group>
  );
}

function Arm({
  side,
  variant,
  colors,
}: {
  side: number;
  variant: string;
  colors: PartColors;
}) {
  const { primary, secondary, accent } = colors;
  const x = side * 1.36;

  return (
    <group>
      {/* Shoulder pod */}
      <Panel
        args={[0.62, 0.6, 0.72]}
        color={primary}
        position={[x, 1.78, 0]}
        radius={0.12}
      />
      {/* Shoulder trim */}
      <Panel args={[0.66, 0.16, 0.76]} color={accent} position={[x, 2.0, 0]} radius={0.03} />

      {/* Shoulder joint */}
      <Cylinder
        radiusTop={0.16}
        radiusBottom={0.16}
        height={0.3}
        color={secondary}
        position={[x - side * 0.36, 1.72, 0]}
        rotation={[0, 0, Math.PI / 2]}
        metalness={0.75}
        roughness={0.3}
      />

      {/* Upper arm */}
      <Panel args={[0.4, 0.7, 0.42]} color={secondary} position={[x, 1.16, 0]} radius={0.08} />

      {/* Elbow */}
      <Cylinder
        radiusTop={0.16}
        radiusBottom={0.16}
        height={0.34}
        color={secondary}
        position={[x, 0.78, 0]}
        rotation={[0, 0, Math.PI / 2]}
        metalness={0.75}
        roughness={0.3}
      />

      {/* Forearm */}
      <Panel args={[0.46, 0.8, 0.48]} color={primary} position={[x, 0.35, 0]} radius={0.09} />
      {/* Forearm guard */}
      <Panel args={[0.5, 0.3, 0.12]} color={accent} position={[x, 0.55, 0.28]} radius={0.02} />

      {/* Hand */}
      <Panel args={[0.28, 0.3, 0.34]} color={secondary} position={[x, -0.12, 0]} radius={0.05} />
      {/* fingers block */}
      <Panel args={[0.26, 0.16, 0.34]} color={primary} position={[x, -0.32, 0.02]} radius={0.03} />

      {variant === "arms-cannon" && <Cannon x={x} side={side} secondary={secondary} accent={accent} />}
      {variant === "arms-blade" && <BeamBlade x={x} accent={accent} secondary={secondary} />}
    </group>
  );
}

/** Forearm-mounted ordnance. */
function Cannon({
  x,
  side,
  secondary,
  accent,
}: {
  x: number;
  side: number;
  secondary: string;
  accent: string;
}) {
  return (
    <group>
      <Panel args={[0.3, 0.4, 0.4]} color={secondary} position={[x + side * 0.3, 0.4, 0.1]} radius={0.04} />
      <Cylinder
        radiusTop={0.11}
        radiusBottom={0.13}
        height={0.9}
        color={secondary}
        position={[x + side * 0.34, 0.4, 0.55]}
        rotation={[Math.PI / 2, 0, 0]}
        metalness={0.8}
        roughness={0.3}
      />
      <Glow args={[0.12, 0.12, 0.06]} color={accent} position={[x + side * 0.34, 0.4, 1.0]} intensity={2} radius={0.05} />
    </group>
  );
}

/** Retractable beam-edge emitter on the forearm. */
function BeamBlade({
  x,
  accent,
  secondary,
}: {
  x: number;
  accent: string;
  secondary: string;
}) {
  return (
    <group>
      {/* emitter housing */}
      <Panel args={[0.2, 0.24, 0.5]} color={secondary} position={[x, 0.4, 0.42]} radius={0.03} />
      {/* beam edge */}
      <Glow args={[0.06, 0.06, 1.3]} color={accent} position={[x, 0.4, 1.25]} intensity={2.6} radius={0.03} />
      <Glow args={[0.14, 0.14, 0.14]} color={accent} position={[x, 0.4, 0.65]} intensity={2} radius={0.06} />
    </group>
  );
}
