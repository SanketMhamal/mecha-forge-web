"use client";

import React from "react";
import { PartColors } from "@/types";
import { Panel, Cylinder, Glow } from "./Primitives";
import type { LimbRig, Rig } from "./rig";

/**
 * Arm units — a symmetric pair, each articulated at shoulder + elbow.
 *
 * Pivots use a "counter-translate" wrapper: a pivot group is placed at the
 * joint, and its immediate child shifts back by the same amount so all the
 * armour meshes keep their original body-space coordinates. Rotating the pivot
 * group then swings the limb about the joint.
 *
 * Variants: arms-balanced | arms-cannon | arms-blade
 */
export default function Arms3D({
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
      <Arm side={1} variant={variant} colors={colors} limb={rig.arms.right} />
      <Arm side={-1} variant={variant} colors={colors} limb={rig.arms.left} />
    </group>
  );
}

const SHOULDER_Y = 1.52;
const ELBOW_Y = 0.78;

function Arm({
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
  const x = side * 1.36;

  return (
    <group>
      {/* ── Static: shoulder pod + trim (attached to the torso) ── */}
      <Panel args={[0.72, 0.68, 0.84]} color={primary} position={[x + side * 0.06, 1.8, 0]} radius={0.13} />
      <Panel args={[0.76, 0.12, 0.88]} color={accent} position={[x + side * 0.06, 2.08, 0]} radius={0.03} />
      <Panel args={[0.16, 0.52, 0.64]} color={secondary} position={[x + side * 0.46, 1.78, 0]} rotation={[0, 0, side * 0.22]} radius={0.05} />
      <Panel args={[0.42, 0.14, 0.08]} color={secondary} position={[x + side * 0.06, 1.68, 0.42]} radius={0.02} />
      <Cylinder
        radiusTop={0.16}
        radiusBottom={0.16}
        height={0.32}
        color={secondary}
        position={[x - side * 0.38, 1.72, 0]}
        rotation={[0, 0, Math.PI / 2]}
        metalness={0.75}
        roughness={0.3}
      />

      {/* ── Shoulder pivot: everything below the shoulder swings here ── */}
      <group ref={limb.upper} position={[x, SHOULDER_Y, 0]}>
        <group position={[-x, -SHOULDER_Y, 0]}>
          {/* Upper arm */}
          <Panel args={[0.4, 0.7, 0.42]} color={secondary} position={[x, 1.16, 0]} radius={0.08} />
          {/* Elbow joint */}
          <Cylinder
            radiusTop={0.16}
            radiusBottom={0.16}
            height={0.34}
            color={secondary}
            position={[x, ELBOW_Y, 0]}
            rotation={[0, 0, Math.PI / 2]}
            metalness={0.75}
            roughness={0.3}
          />

          {/* ── Elbow pivot: forearm + hand + weapon ── */}
          <group ref={limb.lower} position={[x, ELBOW_Y, 0]}>
            <group position={[-x, -ELBOW_Y, 0]}>
              <Panel args={[0.46, 0.8, 0.48]} color={primary} position={[x, 0.35, 0]} radius={0.09} />
              <Panel args={[0.5, 0.3, 0.12]} color={accent} position={[x, 0.55, 0.28]} radius={0.02} />
              <Panel args={[0.28, 0.3, 0.34]} color={secondary} position={[x, -0.12, 0]} radius={0.05} />
              <Panel args={[0.26, 0.16, 0.34]} color={primary} position={[x, -0.32, 0.02]} radius={0.03} />

              {variant === "arms-cannon" && <Cannon x={x} secondary={secondary} accent={accent} />}
              {variant === "arms-blade" && <BeamBlade x={x} accent={accent} secondary={secondary} />}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

/**
 * Beam rifle held by the hand. Mounted along the forearm axis (−Y) so the
 * barrel always points where the arm points — down at rest, forward when aiming.
 */
function Cannon({
  x,
  secondary,
  accent,
}: {
  x: number;
  secondary: string;
  accent: string;
}) {
  return (
    <group>
      {/* receiver / grip in the hand */}
      <Panel args={[0.26, 0.42, 0.5]} color={secondary} position={[x, -0.32, 0.14]} radius={0.03} />
      {/* top sight */}
      <Panel args={[0.12, 0.12, 0.3]} color={accent} position={[x, -0.16, 0.3]} radius={0.02} />
      {/* barrel — cylinder's native axis is Y, so it runs along the forearm */}
      <Cylinder
        radiusTop={0.1}
        radiusBottom={0.12}
        height={1.05}
        color={secondary}
        position={[x, -0.95, 0.14]}
        metalness={0.8}
        roughness={0.3}
      />
      {/* muzzle */}
      <Cylinder
        radiusTop={0.14}
        radiusBottom={0.1}
        height={0.16}
        color={secondary}
        position={[x, -1.5, 0.14]}
      />
      <Glow args={[0.12, 0.06, 0.12]} color={accent} position={[x, -1.6, 0.14]} intensity={2.2} radius={0.04} />
    </group>
  );
}

/**
 * Beam saber held by the hand. The blade extends out past the fist along the
 * forearm axis (−Y), so it swings naturally with any pose.
 */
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
      {/* hilt in the hand */}
      <Panel args={[0.16, 0.34, 0.2]} color={secondary} position={[x, -0.3, 0.08]} radius={0.03} />
      {/* emitter glow */}
      <Glow args={[0.12, 0.1, 0.12]} color={accent} position={[x, -0.5, 0.08]} intensity={2} radius={0.04} />
      {/* beam blade — tall box along the arm */}
      <Glow args={[0.07, 1.5, 0.07]} color={accent} position={[x, -1.28, 0.08]} intensity={2.6} radius={0.03} />
    </group>
  );
}
