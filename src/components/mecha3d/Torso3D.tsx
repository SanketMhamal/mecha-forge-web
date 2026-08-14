"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Torso — Gundam-style core block: trapezoidal chest with twin intake vents,
 * a collar ring, cockpit hatch, narrow waist and a multi-piece skirt.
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

  const chestW = heavy ? 2.2 : stealth ? 1.72 : 1.94;

  return (
    <group>
      {/* Collar ring under the neck */}
      <Cylinder
        radiusTop={0.26}
        radiusBottom={0.3}
        height={0.16}
        color={accent}
        position={[0, 2.06, 0.02]}
        metalness={0.6}
        roughness={0.4}
      />
      <Panel args={[0.9, 0.26, 0.66]} color={secondary} position={[0, 2.02, -0.04]} radius={0.05} />

      {/* Main chest */}
      <Panel args={[chestW, 1.0, 0.98]} color={primary} position={[0, 1.5, 0]} radius={0.12} />
      {/* Trapezoid shoulder bevels — angled panels widen the top toward the shoulders */}
      <Panel args={[0.5, 0.9, 0.9]} color={primary} position={[chestW / 2 - 0.02, 1.62, 0]} rotation={[0, 0, -0.32]} radius={0.08} />
      <Panel args={[0.5, 0.9, 0.9]} color={primary} position={[-(chestW / 2 - 0.02), 1.62, 0]} rotation={[0, 0, 0.32]} radius={0.08} />

      {/* Twin chest intake vents (iconic angled trapezoids) */}
      <Panel args={[0.44, 0.5, 0.16]} color={accent} position={[0.44, 1.52, 0.44]} rotation={[0.12, 0.2, 0.24]} radius={0.03} />
      <Panel args={[0.44, 0.5, 0.16]} color={accent} position={[-0.44, 1.52, 0.44]} rotation={[0.12, -0.2, -0.24]} radius={0.03} />
      {/* vent slats */}
      {[-0.12, 0, 0.12].map((dy) => (
        <React.Fragment key={dy}>
          <Panel args={[0.4, 0.03, 0.04]} color="#0a0e16" position={[0.44, 1.52 + dy, 0.53]} rotation={[0, 0.2, 0.24]} radius={0.005} />
          <Panel args={[0.4, 0.03, 0.04]} color="#0a0e16" position={[-0.44, 1.52 + dy, 0.53]} rotation={[0, -0.2, -0.24]} radius={0.005} />
        </React.Fragment>
      ))}

      {/* Central cockpit hatch */}
      <Panel args={[0.42, 0.6, 0.16]} color={secondary} position={[0, 1.46, 0.5]} radius={0.03} />
      <Panel args={[0.28, 0.4, 0.1]} color={accent} position={[0, 1.5, 0.58]} radius={0.02} />
      <Glow args={[0.14, 0.14, 0.05]} color={accent} position={[0, 1.5, 0.64]} intensity={1.1} radius={0.02} />

      {/* Abdomen (narrow waist) */}
      <Panel args={[0.92, 0.46, 0.78]} color={secondary} position={[0, 0.82, 0]} radius={0.06} />
      <Panel args={[0.5, 0.3, 0.08]} color={primary} position={[0, 0.82, 0.42]} radius={0.02} />
      {/* waist joint */}
      <Cylinder radiusTop={0.2} radiusBottom={0.2} height={0.36} color={secondary} position={[0, 0.55, 0]} metalness={0.7} roughness={0.35} />

      {/* Pelvis */}
      <Panel args={[1.42, 0.5, 0.86]} color={primary} position={[0, 0.28, 0]} radius={0.08} />

      {/* Multi-piece skirt armour */}
      {/* front */}
      <Panel args={[0.44, 0.62, 0.18]} color={secondary} position={[0.28, -0.14, 0.42]} radius={0.04} />
      <Panel args={[0.44, 0.62, 0.18]} color={secondary} position={[-0.28, -0.14, 0.42]} radius={0.04} />
      {/* crotch guard (V-shaped centerpiece) */}
      <Panel args={[0.3, 0.5, 0.2]} color={accent} position={[0, -0.16, 0.4]} radius={0.03} />
      {/* side */}
      <Panel args={[0.18, 0.64, 0.62]} color={secondary} position={[0.69, -0.12, 0]} radius={0.04} />
      <Panel args={[0.18, 0.64, 0.62]} color={secondary} position={[-0.69, -0.12, 0]} radius={0.04} />
      {/* rear */}
      <Panel args={[0.92, 0.58, 0.16]} color={secondary} position={[0, -0.14, -0.42]} radius={0.04} />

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
      <Cylinder
        radiusTop={0.22}
        radiusBottom={0.22}
        height={0.14}
        color={secondary}
        position={[0, 1.14, 0.46]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <Glow args={[0.16, 0.16, 0.16]} color={accent} position={[0, 1.14, 0.56]} intensity={1.8} radius={0.06} />
      <Panel args={[0.5, 0.75, 0.32]} color={primary} position={[1.05, 1.55, 0.28]} rotation={[0, -0.3, 0]} radius={0.05} />
      <Panel args={[0.5, 0.75, 0.32]} color={primary} position={[-1.05, 1.55, 0.28]} rotation={[0, 0.3, 0]} radius={0.05} />
    </>
  );
}

/** Angular low-profile paneling with faint sensor strips. */
function StealthExtras({ secondary, accent }: { secondary: string; accent: string }) {
  return (
    <>
      <Panel args={[0.7, 0.5, 0.14]} color={secondary} position={[0, 1.78, 0.46]} rotation={[0.35, 0, 0]} radius={0.02} />
      <Glow args={[0.03, 0.4, 0.04]} color={accent} position={[0.64, 1.5, 0.48]} intensity={1.2} radius={0.01} />
      <Glow args={[0.03, 0.4, 0.04]} color={accent} position={[-0.64, 1.5, 0.48]} intensity={1.2} radius={0.01} />
    </>
  );
}
