"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Torso: chest block, cockpit, waist and pelvis with skirt armour.
 * Variants: torso-standard | torso-heavy | torso-stealth
 */
export default function Torso3D({
  variant,
  colors,
}: {
  variant: string;
  colors: PartColors;
}) {
  const { primary, secondary, accent } = colors;

  const heavy = variant === "torso-heavy";
  const stealth = variant === "torso-stealth";

  const chestW = heavy ? 2.15 : stealth ? 1.7 : 1.9;
  const chestH = heavy ? 1.25 : 1.15;

  return (
    <group>
      {/* Collar / neck base */}
      <Panel args={[0.9, 0.28, 0.7]} color={secondary} position={[0, 2.12, 0]} radius={0.06} />

      {/* Main chest */}
      <Panel args={[chestW, chestH, 1.0]} color={primary} position={[0, 1.45, 0]} radius={0.12} />
      {/* Upper chest bevel */}
      <Panel args={[chestW * 0.82, 0.3, 1.02]} color={primary} position={[0, 1.92, 0.02]} radius={0.06} />

      {/* Shoulder collar mounts */}
      <Panel args={[0.34, 0.5, 0.7]} color={secondary} position={[chestW / 2 + 0.02, 1.6, 0]} radius={0.06} />
      <Panel args={[0.34, 0.5, 0.7]} color={secondary} position={[-(chestW / 2 + 0.02), 1.6, 0]} radius={0.06} />

      {/* Chest intake vents */}
      <Panel args={[0.4, 0.34, 0.12]} color={accent} position={[0.5, 1.5, 0.48]} rotation={[0, 0, 0.15]} radius={0.02} />
      <Panel args={[0.4, 0.34, 0.12]} color={accent} position={[-0.5, 1.5, 0.48]} rotation={[0, 0, -0.15]} radius={0.02} />

      {/* Cockpit block */}
      <Panel args={[0.5, 0.5, 0.16]} color={accent} position={[0, 1.42, 0.52]} radius={0.03} />
      <Glow args={[0.18, 0.18, 0.06]} color={accent} position={[0, 1.42, 0.61]} intensity={1.1} radius={0.02} />

      {/* Abdomen */}
      <Panel args={[1.0, 0.5, 0.8]} color={secondary} position={[0, 0.75, 0]} radius={0.06} />
      <Panel args={[0.6, 0.34, 0.06]} color={primary} position={[0, 0.75, 0.42]} radius={0.02} />

      {/* Pelvis */}
      <Panel args={[1.4, 0.5, 0.85]} color={primary} position={[0, 0.28, 0]} radius={0.08} />

      {/* Front skirt armour */}
      <Panel args={[0.42, 0.6, 0.18]} color={secondary} position={[0.28, -0.12, 0.42]} radius={0.04} />
      <Panel args={[0.42, 0.6, 0.18]} color={secondary} position={[-0.28, -0.12, 0.42]} radius={0.04} />
      {/* Crotch guard */}
      <Panel args={[0.3, 0.5, 0.2]} color={accent} position={[0, -0.14, 0.4]} radius={0.03} />
      {/* Side skirts */}
      <Panel args={[0.18, 0.62, 0.6]} color={secondary} position={[0.68, -0.1, 0]} radius={0.04} />
      <Panel args={[0.18, 0.62, 0.6]} color={secondary} position={[-0.68, -0.1, 0]} radius={0.04} />
      {/* Rear skirt */}
      <Panel args={[0.9, 0.55, 0.16]} color={secondary} position={[0, -0.12, -0.42]} radius={0.04} />

      {variant === "torso-heavy" && <HeavyExtras primary={primary} secondary={secondary} accent={accent} />}
      {variant === "torso-stealth" && <StealthExtras secondary={secondary} accent={accent} />}
    </group>
  );
}

/** Reinforced shoulder shield generators + reactor core. */
function HeavyExtras({
  primary,
  secondary,
  accent,
}: {
  primary: string;
  secondary: string;
  accent: string;
}) {
  return (
    <>
      {/* central reactor */}
      <Cylinder
        radiusTop={0.22}
        radiusBottom={0.22}
        height={0.14}
        color={secondary}
        position={[0, 1.55, 0.5]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <Glow args={[0.16, 0.16, 0.16]} color={accent} position={[0, 1.55, 0.6]} intensity={1.8} radius={0.06} />
      {/* extra chest plating */}
      <Panel args={[0.5, 0.7, 0.3]} color={primary} position={[0.95, 1.5, 0.3]} rotation={[0, -0.3, 0]} radius={0.05} />
      <Panel args={[0.5, 0.7, 0.3]} color={primary} position={[-0.95, 1.5, 0.3]} rotation={[0, 0.3, 0]} radius={0.05} />
    </>
  );
}

/** Angular low-profile paneling with faint sensor strips. */
function StealthExtras({ secondary, accent }: { secondary: string; accent: string }) {
  return (
    <>
      <Panel args={[0.7, 0.5, 0.14]} color={secondary} position={[0, 1.7, 0.5]} rotation={[0.35, 0, 0]} radius={0.02} />
      <Glow args={[0.44, 0.03, 0.04]} color={accent} position={[0, 1.62, 0.6]} intensity={1.4} radius={0.01} />
      <Glow args={[0.03, 0.4, 0.04]} color={accent} position={[0.62, 1.45, 0.5]} intensity={1.2} radius={0.01} />
      <Glow args={[0.03, 0.4, 0.04]} color={accent} position={[-0.62, 1.45, 0.5]} intensity={1.2} radius={0.01} />
    </>
  );
}
