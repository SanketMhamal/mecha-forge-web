"use client";

import React, { RefObject } from "react";
import * as THREE from "three";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Head unit — sculpted toward the classic Gundam face:
 * T-shaped dark mask, twin eyes, central forehead sensor, side ear-ducts,
 * chin/mouth vent and a prominent V-fin. Sits on the neck at ~y = 2.6.
 * The root group is exposed via `groupRef` so the rig can turn the head.
 * Variants: head-command | head-sniper | head-berserker
 */
export default function Head3D({
  variant,
  colors,
  groupRef,
}: {
  variant: string;
  colors: PartColors;
  groupRef?: RefObject<THREE.Group | null>;
}) {
  const { primary, secondary, accent } = colors;
  const y = 2.6;

  return (
    <group ref={groupRef} position={[0, y, 0]}>
      {/* Neck */}
      <Cylinder
        radiusTop={0.15}
        radiusBottom={0.17}
        height={0.3}
        color={secondary}
        position={[0, -0.42, 0]}
        metalness={0.7}
        roughness={0.35}
      />

      {/* Helmet crown */}
      <Panel args={[0.6, 0.5, 0.58]} color={primary} position={[0, 0.03, 0]} radius={0.11} />
      {/* Central crown ridge */}
      <Panel args={[0.14, 0.16, 0.5]} color={primary} position={[0, 0.3, -0.02]} radius={0.04} />
      {/* Rear skull */}
      <Panel args={[0.46, 0.4, 0.24]} color={secondary} position={[0, 0.02, -0.3]} radius={0.05} />

      {/* Dark face recess (the mask) */}
      <Panel args={[0.42, 0.42, 0.12]} color="#0a0e16" position={[0, -0.05, 0.29]} radius={0.02} metalness={0.25} roughness={0.55} />

      {/* Chin / mouth guard */}
      <Panel args={[0.32, 0.16, 0.16]} color={secondary} position={[0, -0.25, 0.31]} radius={0.02} />
      {/* Mouth vent slit */}
      <Glow args={[0.2, 0.03, 0.04]} color={accent} position={[0, -0.25, 0.4]} intensity={1.3} radius={0.008} />
      {/* Vertical nose ridge (top bar of the T) */}
      <Panel args={[0.06, 0.26, 0.08]} color={secondary} position={[0, -0.02, 0.35]} radius={0.01} />

      {/* Side ear-ducts */}
      {[1, -1].map((s) => (
        <group key={s} position={[s * 0.31, -0.03, 0.0]}>
          <Cylinder
            radiusTop={0.1}
            radiusBottom={0.11}
            height={0.12}
            color={secondary}
            position={[0, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            metalness={0.7}
            roughness={0.35}
          />
          <Glow args={[0.03, 0.11, 0.11]} color={accent} position={[s * 0.07, 0, 0]} intensity={1} radius={0.01} />
        </group>
      ))}

      {/* Forehead sensor gem */}
      <Glow args={[0.1, 0.08, 0.05]} color={accent} position={[0, 0.16, 0.31]} intensity={2} radius={0.02} />

      {/* Eyes */}
      {variant === "head-sniper" ? (
        <SniperFeatures accent={accent} secondary={secondary} />
      ) : (
        <TwinEyes accent={accent} />
      )}

      {/* Crest / antenna by variant */}
      {variant === "head-command" && <VFin accent={accent} secondary={secondary} />}
      {variant === "head-berserker" && <BerserkerFin accent={accent} primary={primary} />}
    </group>
  );
}

function TwinEyes({ accent }: { accent: string }) {
  return (
    <>
      {/* dark visor band tying the eyes together */}
      <Panel args={[0.44, 0.09, 0.04]} color="#04060a" position={[0, 0.02, 0.33]} radius={0.01} metalness={0.1} />
      <Glow args={[0.13, 0.07, 0.05]} color={accent} position={[0.12, 0.02, 0.35]} intensity={2.8} radius={0.015} />
      <Glow args={[0.13, 0.07, 0.05]} color={accent} position={[-0.12, 0.02, 0.35]} intensity={2.8} radius={0.015} />
    </>
  );
}

function SniperFeatures({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <>
      {/* mono-eye track */}
      <Panel args={[0.46, 0.1, 0.05]} color="#04060a" position={[0, 0.02, 0.33]} radius={0.02} />
      <Glow args={[0.09, 0.09, 0.05]} color={accent} position={[0.09, 0.02, 0.36]} intensity={3.2} radius={0.04} />
      {/* offset sensor dome */}
      <Cylinder
        radiusTop={0.1}
        radiusBottom={0.12}
        height={0.14}
        color={secondary}
        position={[0.34, 0.2, -0.04]}
        rotation={[0, 0, Math.PI / 2]}
      />
      <Glow args={[0.05, 0.09, 0.09]} color={accent} position={[0.43, 0.2, -0.04]} intensity={1.6} radius={0.02} />
      {/* single comms blade */}
      <Panel args={[0.04, 0.5, 0.03]} color={secondary} position={[-0.18, 0.5, 0]} rotation={[0, 0, 0.22]} radius={0.008} />
    </>
  );
}

/** Classic wide twin-blade V-fin with a red center crest. */
function VFin({ accent, secondary }: { accent: string; secondary: string }) {
  return (
    <group position={[0, 0.26, 0.24]}>
      {/* center crest */}
      <Panel args={[0.12, 0.16, 0.06]} color={accent} position={[0, 0.0, 0]} radius={0.01} />
      <Panel args={[0.06, 0.12, 0.04]} color={secondary} position={[0, 0.1, 0.01]} radius={0.008} />
      {/* blades */}
      <Panel args={[0.06, 0.4, 0.03]} color={accent} position={[0.22, 0.2, 0]} rotation={[0, 0, 0.62]} radius={0.008} />
      <Panel args={[0.06, 0.4, 0.03]} color={accent} position={[-0.22, 0.2, 0]} rotation={[0, 0, -0.62]} radius={0.008} />
    </group>
  );
}

/** Heavier, sharper assault crest. */
function BerserkerFin({ accent, primary }: { accent: string; primary: string }) {
  return (
    <group position={[0, 0.28, 0.22]}>
      <Panel args={[0.16, 0.22, 0.08]} color={accent} position={[0, 0, 0]} radius={0.01} />
      <Panel args={[0.08, 0.5, 0.04]} color={accent} position={[0.24, 0.22, 0]} rotation={[0, 0, 0.78]} radius={0.008} />
      <Panel args={[0.08, 0.5, 0.04]} color={accent} position={[-0.24, 0.22, 0]} rotation={[0, 0, -0.78]} radius={0.008} />
      {/* forehead spike */}
      <Panel args={[0.05, 0.24, 0.05]} color={primary} position={[0, 0.18, 0.02]} radius={0.008} />
    </group>
  );
}
