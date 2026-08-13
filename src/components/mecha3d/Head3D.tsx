"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Head unit. Sits on top of the neck at roughly y = 2.6.
 * Variants: head-command | head-sniper | head-berserker
 */
export default function Head3D({
  variant,
  colors,
}: {
  variant: string;
  colors: PartColors;
}) {
  const { primary, secondary, accent } = colors;
  const y = 2.62;

  return (
    <group position={[0, y, 0]}>
      {/* Neck */}
      <Cylinder
        radiusTop={0.16}
        radiusBottom={0.18}
        height={0.28}
        color={secondary}
        position={[0, -0.42, 0]}
        metalness={0.7}
        roughness={0.35}
      />

      {/* Helmet crown */}
      <Panel args={[0.66, 0.52, 0.62]} color={primary} position={[0, 0, 0]} radius={0.09} />
      {/* Rear skull */}
      <Panel args={[0.5, 0.42, 0.28]} color={secondary} position={[0, 0.02, -0.32]} radius={0.06} />

      {/* Faceplate / mouth guard */}
      <Panel args={[0.4, 0.22, 0.14]} color={secondary} position={[0, -0.2, 0.34]} radius={0.03} />
      {/* Chin vent */}
      <Panel args={[0.24, 0.05, 0.06]} color={accent} position={[0, -0.28, 0.4]} radius={0.01} />

      {/* Visor recess (dark) */}
      <Panel args={[0.52, 0.14, 0.1]} color="#0b0f17" position={[0, 0.02, 0.32]} radius={0.02} metalness={0.2} />

      {/* Cheek vents */}
      <Panel args={[0.06, 0.16, 0.16]} color={accent} position={[0.32, -0.04, 0.2]} radius={0.01} />
      <Panel args={[0.06, 0.16, 0.16]} color={accent} position={[-0.32, -0.04, 0.2]} radius={0.01} />

      {variant === "head-sniper" ? (
        <SniperFeatures accent={accent} secondary={secondary} />
      ) : (
        <TwinEyes accent={accent} />
      )}

      {variant === "head-command" && <VFin accent={accent} secondary={secondary} />}
      {variant === "head-berserker" && <BerserkerFin accent={accent} primary={primary} />}
      {variant === "head-sniper" && <BladeAntenna secondary={secondary} />}
    </group>
  );
}

function TwinEyes({ accent }: { accent: string }) {
  return (
    <>
      <Glow args={[0.12, 0.07, 0.05]} color={accent} position={[0.14, 0.03, 0.37]} intensity={2.6} />
      <Glow args={[0.12, 0.07, 0.05]} color={accent} position={[-0.14, 0.03, 0.37]} intensity={2.6} />
    </>
  );
}

function SniperFeatures({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <>
      {/* single mono-eye track */}
      <Panel args={[0.5, 0.1, 0.06]} color="#05070c" position={[0, 0.03, 0.35]} radius={0.02} />
      <Glow args={[0.09, 0.09, 0.06]} color={accent} position={[0.1, 0.03, 0.38]} intensity={3} radius={0.04} />
      {/* sensor dome on the side */}
      <Cylinder
        radiusTop={0.11}
        radiusBottom={0.13}
        height={0.14}
        color={secondary}
        position={[0.36, 0.16, -0.05]}
        rotation={[0, 0, Math.PI / 2]}
      />
      <Glow args={[0.05, 0.1, 0.1]} color={accent} position={[0.45, 0.16, -0.05]} intensity={1.6} />
    </>
  );
}

/** Classic twin-blade V-fin. */
function VFin({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <group position={[0, 0.28, 0.18]}>
      {/* center crest */}
      <Panel args={[0.1, 0.14, 0.08]} color={secondary} position={[0, 0.02, 0]} radius={0.01} />
      <Panel args={[0.05, 0.34, 0.03]} color={accent} position={[0.16, 0.18, 0]} rotation={[0, 0, 0.5]} radius={0.008} />
      <Panel args={[0.05, 0.34, 0.03]} color={accent} position={[-0.16, 0.18, 0]} rotation={[0, 0, -0.5]} radius={0.008} />
    </group>
  );
}

/** Heavier, sharper assault crest. */
function BerserkerFin({ accent, primary }: { accent: string; primary: string }) {
  return (
    <group position={[0, 0.3, 0.16]}>
      <Panel args={[0.14, 0.2, 0.1]} color={accent} position={[0, 0, 0]} radius={0.01} />
      <Panel args={[0.07, 0.46, 0.04]} color={accent} position={[0.2, 0.2, 0]} rotation={[0, 0, 0.7]} radius={0.008} />
      <Panel args={[0.07, 0.46, 0.04]} color={accent} position={[-0.2, 0.2, 0]} rotation={[0, 0, -0.7]} radius={0.008} />
      {/* forehead spike */}
      <Panel args={[0.05, 0.22, 0.05]} color={primary} position={[0, 0.16, 0.02]} radius={0.008} />
    </group>
  );
}

/** Single tall communications blade for the sniper. */
function BladeAntenna({ secondary }: { secondary: string }) {
  return (
    <Panel args={[0.04, 0.5, 0.03]} color={secondary} position={[-0.2, 0.5, 0]} rotation={[0, 0, 0.25]} radius={0.008} />
  );
}
