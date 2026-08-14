import {
  Scene,
  TransformNode,
  MeshBuilder,
  StandardMaterial,
  Color3,
  Vector3,
  ShadowGenerator,
  Mesh,
} from "@babylonjs/core";
import type { Loadout } from "./loadout";
import { colorsFor } from "./loadout";

export type WeaponKind = "cannon" | "blade" | "balanced";

export interface ArenaMecha {
  root: TransformNode;
  weapon: WeaponKind;
  /** World-space origin for attack VFX (muzzle for the cannon). */
  muzzle: () => Vector3;
  /** Unit forward vector on the ground plane (where the mech faces). */
  forward: () => Vector3;
  /** Play the equipped weapon's attack animation. */
  attack: () => void;
  /** Brief flinch when the base takes a hit. */
  flinch: () => void;
  /** Advance animation. `moveAmount` (0..1) blends idle → walk. */
  update: (dt: number, t: number, moveAmount: number) => void;
}

/**
 * Rebuilds the customized mecha out of Babylon primitives, articulated at the
 * hips, knees, shoulders and elbows so it can walk and swing. The right hand
 * carries the weapon matching the equipped arm variant.
 */
export function buildMecha(
  scene: Scene,
  loadout: Loadout,
  shadow: ShadowGenerator
): ArenaMecha {
  const casters: Mesh[] = [];
  const matCache = new Map<string, StandardMaterial>();

  const mat = (hex: string, emissive = 0) => {
    const key = `${hex}|${emissive}`;
    const cached = matCache.get(key);
    if (cached) return cached;
    const m = new StandardMaterial(`m-${key}`, scene);
    const c = Color3.FromHexString(hex);
    m.diffuseColor = c;
    m.specularColor = new Color3(0.12, 0.16, 0.2);
    if (emissive > 0) m.emissiveColor = c.scale(emissive);
    matCache.set(key, m);
    return m;
  };

  const box = (
    parent: TransformNode,
    size: [number, number, number],
    pos: [number, number, number],
    hex: string,
    emissive = 0
  ) => {
    const b = MeshBuilder.CreateBox("part", { width: size[0], height: size[1], depth: size[2] }, scene);
    b.material = mat(hex, emissive);
    b.position.set(pos[0], pos[1], pos[2]);
    b.parent = parent;
    casters.push(b);
    return b;
  };

  const node = (parent: TransformNode, pos: [number, number, number]) => {
    const n = new TransformNode("joint", scene);
    n.parent = parent;
    n.position.set(pos[0], pos[1], pos[2]);
    return n;
  };

  const head = colorsFor(loadout, "head");
  const torso = colorsFor(loadout, "torso");
  const arms = colorsFor(loadout, "arms");
  const legs = colorsFor(loadout, "legs");
  const pack = colorsFor(loadout, "backpack");

  const weapon: WeaponKind =
    loadout.build.arms === "arms-cannon"
      ? "cannon"
      : loadout.build.arms === "arms-blade"
      ? "blade"
      : "balanced";

  const root = new TransformNode("mecha", scene);
  const torsoNode = node(root, [0, 0, 0]); // upper body (twist / flinch)

  // ── Legs (articulated) ──
  const hips: { hip: TransformNode; knee: TransformNode; side: number }[] = [];
  for (const s of [1, -1]) {
    const x = s * 0.62;
    const hip = node(root, [x, 3.0, 0]);
    box(hip, [0.64, 1.1, 0.64], [0, -0.5, 0], legs.secondary); // thigh
    const knee = node(hip, [0, -1.05, 0]);
    box(knee, [0.6, 1.45, 0.6], [0, -0.75, 0], legs.primary); // shin
    box(knee, [0.36, 0.3, 0.22], [0, -0.1, 0.3], legs.accent, 0.4); // knee
    box(knee, [0.72, 0.34, 1.35], [0, -1.6, 0.2], legs.secondary); // foot
    hips.push({ hip, knee, side: s });
  }

  // ── Pelvis + skirts ──
  box(root, [1.5, 0.6, 0.95], [0, 3.2, 0], torso.primary);
  box(root, [0.45, 0.6, 0.2], [0.3, 2.95, 0.5], torso.secondary);
  box(root, [0.45, 0.6, 0.2], [-0.3, 2.95, 0.5], torso.secondary);
  box(root, [0.3, 0.55, 0.22], [0, 2.95, 0.48], torso.accent, 0.3);

  // ── Torso ──
  box(torsoNode, [2.05, 1.35, 1.05], [0, 4.15, 0], torso.primary);
  box(torsoNode, [0.5, 0.5, 0.18], [0.52, 4.2, 0.5], torso.accent, 0.35);
  box(torsoNode, [0.5, 0.5, 0.18], [-0.52, 4.2, 0.5], torso.accent, 0.35);
  box(torsoNode, [0.5, 0.55, 0.16], [0, 4.1, 0.55], torso.secondary);
  box(torsoNode, [0.28, 0.32, 0.1], [0, 4.14, 0.63], torso.accent, 0.7);
  box(torsoNode, [1.0, 0.22, 0.75], [0, 4.9, 0], torso.secondary);

  // ── Backpack ──
  box(torsoNode, [1.05, 1.1, 0.35], [0, 4.35, -0.7], pack.secondary);
  for (const s of [1, -1]) {
    box(torsoNode, [0.28, 1.15, 0.4], [s * 0.42, 4.4, -0.85], pack.primary);
    box(torsoNode, [0.16, 0.16, 0.2], [s * 0.42, 3.75, -0.95], pack.accent, 1.2);
  }

  // ── Head ──
  const headNode = node(torsoNode, [0, 5.4, 0]);
  box(headNode, [0.76, 0.62, 0.68], [0, 0, 0], head.primary);
  box(headNode, [0.5, 0.42, 0.14], [0, -0.02, 0.32], "#0a0e16");
  box(headNode, [0.15, 0.08, 0.06], [0.14, 0.02, 0.36], head.accent, 1.6);
  box(headNode, [0.15, 0.08, 0.06], [-0.14, 0.02, 0.36], head.accent, 1.6);
  box(headNode, [0.12, 0.16, 0.06], [0, 0.34, 0.16], head.accent, 0.5);
  box(headNode, [0.06, 0.4, 0.03], [0.22, 0.5, 0.16], head.accent, 0.5).rotation.z = 0.6;
  box(headNode, [0.06, 0.4, 0.03], [-0.22, 0.5, 0.16], head.accent, 0.5).rotation.z = -0.6;

  // ── Arms (articulated) ──
  const makeArm = (s: number, isGun: boolean) => {
    const shoulder = node(torsoNode, [s * 1.5, 4.45, 0]);
    box(shoulder, [0.82, 0.72, 0.92], [0, 0, 0], arms.primary); // shoulder pod
    box(shoulder, [0.46, 0.85, 0.46], [0, -0.75, 0], arms.secondary); // upper arm
    const elbow = node(shoulder, [0, -1.3, 0]);
    box(elbow, [0.5, 0.9, 0.5], [0, -0.5, 0.05], arms.primary); // forearm
    box(elbow, [0.36, 0.34, 0.4], [0, -1.05, 0.1], arms.secondary); // hand
    return { shoulder, elbow };
  };

  const leftArm = makeArm(-1, false);
  const rightArm = makeArm(1, true);

  // ── Weapon in the right hand ──
  let muzzleNode: TransformNode;
  if (weapon === "cannon") {
    box(rightArm.elbow, [0.32, 0.42, 0.5], [0, -1.0, 0.32], arms.secondary); // receiver
    const barrel = MeshBuilder.CreateCylinder("barrel", { height: 1.5, diameter: 0.22 }, scene);
    barrel.material = mat(arms.secondary);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, -1.0, 0.95);
    barrel.parent = rightArm.elbow;
    casters.push(barrel);
    box(rightArm.elbow, [0.16, 0.16, 0.14], [0, -1.0, 1.7], arms.accent, 1.6); // muzzle glow
    muzzleNode = node(rightArm.elbow, [0, -1.0, 1.75]);
  } else if (weapon === "blade") {
    box(rightArm.elbow, [0.18, 0.24, 0.22], [0, -1.05, 0.28], arms.secondary); // hilt
    const blade = box(rightArm.elbow, [0.09, 1.9, 0.09], [0, -2.05, 0.32], arms.accent, 1.9); // beam
    blade.isPickable = false;
    muzzleNode = node(rightArm.elbow, [0, -1.05, 0.3]);
  } else {
    box(rightArm.elbow, [0.4, 0.32, 0.44], [0, -1.08, 0.12], arms.accent, 0.25); // knuckle
    muzzleNode = node(rightArm.elbow, [0, -1.05, 0.3]);
  }

  casters.forEach((m) => shadow.addShadowCaster(m));

  // ── Animation state ──
  let walkPhase = 0;
  let attackT = 0; // 0..1 envelope
  let flinchT = 0;

  return {
    root,
    weapon,
    muzzle: () => muzzleNode.getAbsolutePosition(),
    forward: () => {
      const y = root.rotation.y;
      return new Vector3(Math.sin(y), 0, Math.cos(y));
    },
    attack: () => {
      attackT = 1;
    },
    flinch: () => {
      flinchT = 1;
    },
    update: (dt, t, moveAmount) => {
      const m = Math.min(1, Math.max(0, moveAmount));
      walkPhase += (2 + m * 9) * dt;

      // Vertical bob: idle breathing when still, gait bounce when moving.
      const idleBob = (1 - m) * Math.sin(t * 1.6) * 0.05;
      const walkBob = m * Math.abs(Math.sin(walkPhase)) * 0.12;
      root.position.y = idleBob + walkBob;

      // Legs — gait (forward swing = negative rotation.x)
      for (const { hip, knee, side } of hips) {
        const ph = walkPhase + (side > 0 ? 0 : Math.PI);
        const swing = Math.sin(ph);
        hip.rotation.x = -swing * 0.55 * m;
        knee.rotation.x = Math.max(0, -Math.cos(ph)) * 0.9 * m + 0.05;
      }

      // Arms — counter-swing to legs
      const armSwing = Math.sin(walkPhase) * 0.4 * m;
      leftArm.shoulder.rotation.x = -armSwing;
      leftArm.elbow.rotation.x = -0.15 - m * 0.2;
      rightArm.shoulder.rotation.x = armSwing;
      rightArm.elbow.rotation.x = -0.15 - m * 0.2;
      rightArm.shoulder.rotation.z = 0;
      leftArm.shoulder.rotation.z = 0;

      // Attack overlay on the right arm, keyed to the weapon
      if (attackT > 0) attackT = Math.max(0, attackT - dt * 3.2);
      if (attackT > 0) {
        const env = Math.sin(Math.PI * (1 - attackT)); // 0→1→0 across the swing
        if (weapon === "cannon") {
          rightArm.shoulder.rotation.x = -1.2 - env * 0.15; // hold aim + recoil
          rightArm.elbow.rotation.x = -0.1 + env * 0.25;
        } else if (weapon === "blade") {
          rightArm.shoulder.rotation.z = -1.4 + (1 - attackT) * 2.6; // overhead → across
          rightArm.shoulder.rotation.x = -0.6;
          rightArm.elbow.rotation.x = -0.3;
        } else {
          rightArm.shoulder.rotation.x = -env * 1.6; // straight jab
          rightArm.elbow.rotation.x = -0.2 + env * 0.2;
        }
      } else if (weapon === "cannon") {
        // Rest the gun arm slightly raised so the barrel points ahead.
        rightArm.shoulder.rotation.x = -1.15 + armSwing * 0.2;
        rightArm.elbow.rotation.x = -0.1;
      }

      // Flinch (upper body rocks back)
      if (flinchT > 0) flinchT = Math.max(0, flinchT - dt * 3);
      torsoNode.rotation.x = -flinchT * 0.14;
      headNode.rotation.y = Math.sin(t * 0.6) * 0.1 * (1 - m);
    },
  };
}
