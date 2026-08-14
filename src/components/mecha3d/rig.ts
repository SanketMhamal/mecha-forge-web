import type { RefObject } from "react";
import type * as THREE from "three";

/** A two-segment limb: upper = shoulder/hip pivot, lower = elbow/knee pivot. */
export interface LimbRig {
  upper: RefObject<THREE.Group | null>;
  lower: RefObject<THREE.Group | null>;
}

export interface Rig {
  head: RefObject<THREE.Group | null>;
  arms: { left: LimbRig; right: LimbRig };
  legs: { left: LimbRig; right: LimbRig };
}
