"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";

/**
 * Backpack, mounted behind the torso.
 * Variants: backpack-flight | backpack-artillery | backpack-stealth
 */
export default function Backpack3D({
  variant,
  colors,
}: {
  variant: string;
  colors: PartColors;
}) {
  const { primary, secondary, accent } = colors;

  return (
    <group position={[0, 1.55, -0.62]}>
      {/* Mount plate */}
      <Panel args={[0.95, 1.05, 0.3]} color={secondary} position={[0, 0, 0]} radius={0.06} />
      <Panel args={[0.6, 0.7, 0.14]} color={primary} position={[0, 0.05, -0.18]} radius={0.04} />

      {variant === "backpack-flight" && <FlightPack primary={primary} secondary={secondary} accent={accent} />}
      {variant === "backpack-artillery" && <ArtilleryPack secondary={secondary} accent={accent} />}
      {variant === "backpack-stealth" && <StealthPack primary={primary} secondary={secondary} accent={accent} />}
    </group>
  );
}

/** Twin thruster wing binders. */
function FlightPack({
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
      {[1, -1].map((s) => (
        <group key={s} position={[s * 0.42, 0.1, -0.1]} rotation={[0.2, s * -0.35, s * 0.2]}>
          {/* wing */}
          <Panel args={[0.28, 1.3, 0.42]} color={primary} position={[0, 0, 0]} radius={0.06} />
          <Panel args={[0.14, 1.0, 0.12]} color={accent} position={[s * 0.12, 0.05, 0.24]} radius={0.02} />
          {/* thruster bell */}
          <Cylinder
            radiusTop={0.15}
            radiusBottom={0.1}
            height={0.36}
            color={secondary}
            position={[0, -0.75, -0.02]}
            metalness={0.8}
            roughness={0.3}
          />
          <Glow args={[0.16, 0.1, 0.16]} color={accent} position={[0, -0.94, -0.02]} intensity={2.6} radius={0.06} />
          <pointLight position={[0, -1.1, 0]} color={accent} intensity={1.6} distance={2.5} />
        </group>
      ))}
    </>
  );
}

/** Over-shoulder artillery cannons. */
function ArtilleryPack({ secondary, accent }: { secondary: string; accent: string }) {
  return (
    <>
      {[1, -1].map((s) => (
        <group key={s} position={[s * 0.34, 0.5, 0]} rotation={[-0.25, 0, 0]}>
          <Cylinder
            radiusTop={0.14}
            radiusBottom={0.17}
            height={1.5}
            color={secondary}
            position={[0, 0.4, 0.2]}
            rotation={[Math.PI / 2, 0, 0]}
            metalness={0.8}
            roughness={0.3}
          />
          {/* muzzle */}
          <Cylinder
            radiusTop={0.19}
            radiusBottom={0.16}
            height={0.2}
            color={secondary}
            position={[0, 0.4, 0.95]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Glow args={[0.1, 0.1, 0.06]} color={accent} position={[0, 0.4, 1.05]} intensity={1.6} radius={0.04} />
          {/* ammo box */}
          <Panel args={[0.3, 0.4, 0.4]} color={secondary} position={[0, -0.15, -0.15]} radius={0.04} />
        </group>
      ))}
    </>
  );
}

/** Low-observable ECM panel array. */
function StealthPack({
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
      {[1, -1].map((s) => (
        <group key={s} position={[s * 0.4, 0.2, -0.05]} rotation={[0.1, s * -0.5, 0]}>
          <Panel args={[0.5, 1.1, 0.12]} color={primary} position={[0, 0, 0]} radius={0.03} />
          <Glow args={[0.36, 0.03, 0.04]} color={accent} position={[0, 0.28, 0.08]} intensity={1.4} radius={0.01} />
          <Glow args={[0.36, 0.03, 0.04]} color={accent} position={[0, -0.05, 0.08]} intensity={1.4} radius={0.01} />
        </group>
      ))}
      {/* central sensor spine */}
      <Panel args={[0.16, 0.9, 0.16]} color={secondary} position={[0, 0.1, 0.05]} radius={0.03} />
      <Glow args={[0.08, 0.5, 0.02]} color={accent} position={[0, 0.1, 0.14]} intensity={1.2} radius={0.01} />
    </>
  );
}
