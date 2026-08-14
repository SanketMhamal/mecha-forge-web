"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";
import type { LimbRig, Rig } from "./rig";

/**
 * Leg units — a symmetric pair, articulated at hip + knee (same
 * counter-translate pivot trick as the arms). The lower leg swaps geometry
 * per variant.
 * Variants: legs-bipedal | legs-tank | legs-hover
 */
export default function Legs3D({
  variant,
  colors,
  rig,
}: {
  variant: string;
  colors: PartColors;
  rig: Rig;
}) {
  return (
    <group>
      <Leg side={1} variant={variant} colors={colors} limb={rig.legs.right} />
      <Leg side={-1} variant={variant} colors={colors} limb={rig.legs.left} />
    </group>
  );
}

const HIP_Y = -0.15;
const KNEE_Y = -1.14;

function Leg({
  side,
  variant,
  colors,
  limb,
}: {
  side: number;
  variant: string;
  colors: PartColors;
  limb: LimbRig;
}) {
  const { primary, secondary, accent } = colors;
  const x = side * 0.5;

  return (
    <group>
      {/* Static hip joint (attached to the pelvis) */}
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

      {/* ── Hip pivot: thigh + everything below ── */}
      <group ref={limb.upper} position={[x, HIP_Y, 0]}>
        <group position={[-x, -HIP_Y, 0]}>
          {/* Thigh */}
          <Panel args={[0.52, 0.9, 0.58]} color={secondary} position={[x, -0.6, 0]} radius={0.1} />
          <Panel args={[0.4, 0.5, 0.1]} color={primary} position={[x, -0.6, 0.32]} radius={0.03} />

          {/* ── Knee pivot: lower leg ── */}
          <group ref={limb.lower} position={[x, KNEE_Y, 0]}>
            <group position={[-x, -KNEE_Y, 0]}>
              {variant === "legs-tank" ? (
                <Tread x={x} side={side} primary={primary} secondary={secondary} accent={accent} />
              ) : (
                <>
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
                  <Panel args={[0.56, 1.05, 0.6]} color={primary} position={[x, -1.75, 0]} radius={0.11} />
                  <Panel args={[0.3, 0.5, 0.1]} color={secondary} position={[x, -1.8, 0.34]} radius={0.03} />

                  {variant === "legs-hover" ? (
                    <HoverPod x={x} secondary={secondary} accent={accent} />
                  ) : (
                    <Foot x={x} primary={primary} secondary={secondary} />
                  )}
                </>
              )}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

function Foot({ x, primary, secondary }: { x: number; primary: string; secondary: string }) {
  return (
    <group>
      <Cylinder
        radiusTop={0.14}
        radiusBottom={0.14}
        height={0.28}
        color={secondary}
        position={[x, -2.3, 0]}
        rotation={[0, 0, Math.PI / 2]}
        metalness={0.75}
        roughness={0.3}
      />
      <Panel args={[0.52, 0.34, 0.52]} color={primary} position={[x, -2.36, 0]} radius={0.07} />
      <Panel args={[0.64, 0.24, 1.24]} color={secondary} position={[x, -2.6, 0.22]} radius={0.05} />
      <Panel args={[0.5, 0.28, 0.62]} color={primary} position={[x, -2.44, 0.14]} radius={0.05} />
      <Panel args={[0.58, 0.24, 0.36]} color={primary} position={[x, -2.52, 0.8]} rotation={[-0.16, 0, 0]} radius={0.04} />
      <Panel args={[0.5, 0.24, 0.3]} color={secondary} position={[x, -2.58, -0.36]} radius={0.04} />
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
      <Panel args={[0.5, 0.9, 1.9]} color={primary} position={[0, 0, 0]} radius={0.16} />
      <Panel args={[0.12, 0.7, 1.7]} color={secondary} position={[side * 0.3, 0, 0]} radius={0.05} />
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
      <Glow args={[0.06, 0.18, 0.18]} color={accent} position={[side * 0.36, 0.28, -0.7]} intensity={1.6} />
    </group>
  );
}
