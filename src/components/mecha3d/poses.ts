/**
 * Pose library for the articulated mecha.
 *
 * Angles are radians. Signs are relative to the joint conventions applied in
 * MechaModel (see how each ref's rotation is set):
 *   shoulderPitch +  → arm swings forward
 *   shoulderRoll  +  → arm lifts outward (abduction); side sign applied per arm
 *   elbow         +  → forearm curls in
 *   hipPitch      +  → leg swings forward
 *   hipRoll       +  → leg spreads outward; side sign applied per leg
 *   knee          +  → knee bends
 */

export interface HalfPose {
  shoulderPitch: number;
  shoulderRoll: number;
  elbow: number;
  hipPitch: number;
  hipRoll: number;
  knee: number;
}

export interface Pose {
  headYaw: number;
  headPitch: number;
  torsoLean: number;
  torsoTwist: number;
  bodyY: number;
  left: HalfPose;
  right: HalfPose;
}

const REST: HalfPose = {
  shoulderPitch: 0,
  shoulderRoll: 0.08,
  elbow: 0.12,
  hipPitch: 0,
  hipRoll: 0.05,
  knee: 0.04,
};

const half = (o: Partial<HalfPose>): HalfPose => ({ ...REST, ...o });

export const POSES: Record<string, Pose> = {
  idle: {
    headYaw: 0,
    headPitch: 0,
    torsoLean: 0,
    torsoTwist: 0,
    bodyY: 0,
    left: half({}),
    right: half({}),
  },

  // Combat stance — fists up, weight low, leaning in
  ready: {
    headYaw: 0,
    headPitch: 0.06,
    torsoLean: 0.14,
    torsoTwist: 0,
    bodyY: -0.12,
    left: half({ shoulderPitch: 0.5, shoulderRoll: 0.22, elbow: 1.35, hipRoll: 0.14, knee: 0.42, hipPitch: 0.1 }),
    right: half({ shoulderPitch: 0.5, shoulderRoll: 0.22, elbow: 1.35, hipRoll: 0.14, knee: 0.42, hipPitch: -0.1 }),
  },

  // Right arm extended straight ahead, weight staggered
  aim: {
    headYaw: 0.12,
    headPitch: 0.04,
    torsoLean: 0.05,
    torsoTwist: -0.12,
    bodyY: -0.06,
    left: half({ shoulderPitch: -0.35, shoulderRoll: 0.18, elbow: 0.7, hipPitch: 0.28, knee: 0.35 }),
    right: half({ shoulderPitch: 1.55, shoulderRoll: 0.05, elbow: 0.05, hipPitch: -0.22, knee: 0.12 }),
  },

  // Triumphant double V overhead
  victory: {
    headYaw: 0,
    headPitch: -0.12,
    torsoLean: -0.05,
    torsoTwist: 0,
    bodyY: 0.04,
    left: half({ shoulderRoll: 2.4, shoulderPitch: 0.15, elbow: 0.25 }),
    right: half({ shoulderRoll: 2.4, shoulderPitch: 0.15, elbow: 0.25 }),
  },

  // Right arm raised to wave (forearm oscillates via idle overlay)
  wave: {
    headYaw: 0.05,
    headPitch: -0.04,
    torsoLean: 0,
    torsoTwist: 0,
    bodyY: 0,
    left: half({}),
    right: half({ shoulderRoll: 1.9, shoulderPitch: 0.1, elbow: 0.5 }),
  },
};

export const POSE_ORDER: { id: keyof typeof POSES | string; label: string }[] = [
  { id: "idle", label: "Idle" },
  { id: "walk", label: "Walk" },
  { id: "ready", label: "Combat" },
  { id: "aim", label: "Aim" },
  { id: "wave", label: "Wave" },
  { id: "victory", label: "Victory" },
];

export const DEFAULT_POSE = "idle";
