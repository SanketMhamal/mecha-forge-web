"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMecha } from "@/context/MechaContext";
import { PartColors } from "@/types";
import Head3D from "./Head3D";
import Torso3D from "./Torso3D";
import Arms3D from "./Arms3D";
import Legs3D from "./Legs3D";
import Backpack3D from "./Backpack3D";
import type { Rig, LimbRig } from "./rig";
import { POSES } from "./poses";
import type { HalfPose, Pose } from "./poses";

const FALLBACK: PartColors = { primary: "#94a3b8", secondary: "#1e293b", accent: "#22d3ee" };
const WAIST_Y = 0.5;

/** Clickable, colourable body section — clicking selects it in the paint sidebar. */
function Part({ category, children }: { category: string; children: React.ReactNode }) {
  const { setActiveColorCategory } = useMecha();
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        setActiveColorCategory(category);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {children}
    </group>
  );
}

const clonePose = (p: Pose): Pose => ({ ...p, left: { ...p.left }, right: { ...p.right } });

const HALF_KEYS: (keyof HalfPose)[] = [
  "shoulderPitch",
  "shoulderRoll",
  "elbow",
  "hipPitch",
  "hipRoll",
  "knee",
];

function lerpHalf(c: HalfPose, t: HalfPose, k: number) {
  for (const key of HALF_KEYS) c[key] += (t[key] - c[key]) * k;
}

function lerpPose(c: Pose, t: Pose, k: number) {
  c.headYaw += (t.headYaw - c.headYaw) * k;
  c.headPitch += (t.headPitch - c.headPitch) * k;
  c.torsoLean += (t.torsoLean - c.torsoLean) * k;
  c.torsoTwist += (t.torsoTwist - c.torsoTwist) * k;
  c.bodyY += (t.bodyY - c.bodyY) * k;
  lerpHalf(c.left, t.left, k);
  lerpHalf(c.right, t.right, k);
}

/** A procedural marching gait, evaluated fresh each frame. */
function walkPose(t: number): Pose {
  const ph = t * 3.4;
  const rHip = Math.sin(ph);
  const lHip = Math.sin(ph + Math.PI);
  const rKnee = Math.max(0, -Math.sin(ph)) * 0.85 + 0.08;
  const lKnee = Math.max(0, -Math.sin(ph + Math.PI)) * 0.85 + 0.08;
  const arm = 0.5;
  return {
    headYaw: 0,
    headPitch: 0.03,
    torsoLean: 0.07,
    torsoTwist: Math.sin(ph) * 0.06,
    bodyY: -0.04 + Math.abs(Math.cos(ph)) * 0.06,
    left: { shoulderPitch: -lHip * arm, shoulderRoll: 0.12, elbow: 0.45, hipPitch: lHip * 0.55, hipRoll: 0.05, knee: lKnee },
    right: { shoulderPitch: -rHip * arm, shoulderRoll: 0.12, elbow: 0.45, hipPitch: rHip * 0.55, hipRoll: 0.05, knee: rKnee },
  };
}

interface ArmExtra {
  pitch: number;
  elbow: number;
  roll: number;
}
const NO_EXTRA: ArmExtra = { pitch: 0, elbow: 0, roll: 0 };

export default function MechaModel() {
  const { currentBuild, partColors, pose, attackSignal } = useMecha();
  const c = (cat: string) => partColors[cat] ?? FALLBACK;

  const root = useRef<THREE.Group>(null);
  const upperBody = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);

  const armLU = useRef<THREE.Group>(null);
  const armLL = useRef<THREE.Group>(null);
  const armRU = useRef<THREE.Group>(null);
  const armRL = useRef<THREE.Group>(null);
  const legLU = useRef<THREE.Group>(null);
  const legLL = useRef<THREE.Group>(null);
  const legRU = useRef<THREE.Group>(null);
  const legRL = useRef<THREE.Group>(null);

  const rig: Rig = {
    head,
    arms: {
      left: { upper: armLU, lower: armLL },
      right: { upper: armRU, lower: armRL },
    },
    legs: {
      left: { upper: legLU, lower: legLL },
      right: { upper: legRU, lower: legRL },
    },
  };

  // Live (interpolated) pose — eased toward the selected pose every frame.
  const cur = useRef<Pose>(clonePose(POSES.idle));

  // Attack action tracking (transient, triggered by attackSignal).
  const armVariant = currentBuild.arms;
  const attackRef = useRef(attackSignal);
  const lastAttack = useRef(attackSignal);
  const attackStart = useRef(-10);
  attackRef.current = attackSignal;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Detect a freshly-triggered attack.
    if (attackRef.current !== lastAttack.current) {
      lastAttack.current = attackRef.current;
      attackStart.current = t;
    }

    const target = pose === "walk" ? walkPose(t) : POSES[pose] ?? POSES.idle;
    const k = Math.min(1, delta * 6);
    lerpPose(cur.current, target, k);
    const p = cur.current;

    // ── Attack envelope + per-weapon overlay ──
    const ADUR = 0.5;
    const ap = (t - attackStart.current) / ADUR;
    let extra = NO_EXTRA;
    let atkTwist = 0;
    let atkBob = 0;
    if (ap >= 0 && ap <= 1) {
      const env = Math.sin(Math.PI * ap);
      if (armVariant === "arms-cannon") {
        extra = { pitch: -0.75 * env, elbow: 0.2 * env, roll: 0 }; // recoil kick-back
        atkBob = -0.06 * env;
      } else if (armVariant === "arms-blade") {
        extra = { pitch: 1.7 * env, elbow: -0.6 * env, roll: 0.5 * env }; // slash
        atkTwist = -0.28 * env;
      } else {
        extra = { pitch: 1.5 * env, elbow: -1.3 * env, roll: 0 }; // straight punch
        atkTwist = -0.18 * env;
        atkBob = -0.04 * env;
      }
    }

    const breathe = Math.sin(t * 0.9) * 0.05;
    if (root.current) root.current.position.y = p.bodyY + breathe + atkBob;
    if (upperBody.current) {
      upperBody.current.rotation.x = p.torsoLean;
      upperBody.current.rotation.y = p.torsoTwist + atkTwist + Math.sin(t * 0.5) * 0.02;
      upperBody.current.rotation.z = Math.sin(t * 0.4) * 0.006;
    }
    if (head.current) {
      head.current.rotation.x = p.headPitch + Math.sin(t * 0.7) * 0.02;
      head.current.rotation.y = p.headYaw + Math.sin(t * 0.4) * 0.03;
    }

    applyArm(rig.arms.right, p.right, 1, t, pose === "wave", extra);
    applyArm(rig.arms.left, p.left, -1, t, false, NO_EXTRA);
    applyLeg(rig.legs.right, p.right, 1);
    applyLeg(rig.legs.left, p.left, -1);
  });

  return (
    <group ref={root}>
      {/* Legs stay planted / upright */}
      <Part category="legs">
        <Legs3D variant={currentBuild.legs} colors={c("legs")} rig={rig} />
      </Part>

      {/* Upper body leans + twists about the waist */}
      <group ref={upperBody} position={[0, WAIST_Y, 0]}>
        <group position={[0, -WAIST_Y, 0]}>
          <Part category="backpack">
            <Backpack3D variant={currentBuild.backpack} colors={c("backpack")} />
          </Part>
          <Part category="head">
            <Head3D variant={currentBuild.head} colors={c("head")} groupRef={head} />
          </Part>
          <Part category="torso">
            <Torso3D variant={currentBuild.torso} colors={c("torso")} />
          </Part>
          <Part category="arms">
            <Arms3D variant={currentBuild.arms} colors={c("arms")} rig={rig} />
          </Part>
        </group>
      </group>
    </group>
  );
}

function applyArm(
  limb: LimbRig,
  h: HalfPose,
  side: number,
  t: number,
  wave: boolean,
  extra: ArmExtra
) {
  const shoulder = limb.upper.current;
  const elbow = limb.lower.current;
  if (shoulder) {
    const sway = Math.sin(t * 0.9 + side) * 0.02;
    // +pitch = forward (negated because +X rotation swings the limb back)
    shoulder.rotation.x = -(h.shoulderPitch + sway + extra.pitch);
    shoulder.rotation.z = h.shoulderRoll * side + extra.roll * side;
  }
  if (elbow) {
    let e = h.elbow + extra.elbow;
    if (wave) e += Math.sin(t * 7) * 0.4 + 0.4;
    elbow.rotation.x = -e; // curl forearm forward
  }
}

function applyLeg(limb: LimbRig, h: HalfPose, side: number) {
  const hip = limb.upper.current;
  const knee = limb.lower.current;
  if (hip) {
    hip.rotation.x = -h.hipPitch; // +pitch = forward
    hip.rotation.z = h.hipRoll * side;
  }
  if (knee) knee.rotation.x = h.knee; // + = bend (shin swings back)
}
