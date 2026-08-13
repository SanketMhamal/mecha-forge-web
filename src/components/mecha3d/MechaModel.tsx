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

const FALLBACK: PartColors = { primary: "#94a3b8", secondary: "#1e293b", accent: "#22d3ee" };

/**
 * A clickable, colourable body section. Clicking anywhere on the meshes it
 * contains selects that category in the paint sidebar.
 */
function Part({
  category,
  children,
}: {
  category: string;
  children: React.ReactNode;
}) {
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

export default function MechaModel() {
  const { currentBuild, partColors } = useMecha();
  const root = useRef<THREE.Group>(null);

  // Gentle idle "breathing" bob so the unit feels alive, not static.
  useFrame((state) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    root.current.position.y = Math.sin(t * 0.8) * 0.05;
    root.current.rotation.z = Math.sin(t * 0.5) * 0.006;
  });

  const c = (cat: string) => partColors[cat] ?? FALLBACK;

  return (
    <group ref={root}>
      <Part category="backpack">
        <Backpack3D variant={currentBuild.backpack} colors={c("backpack")} />
      </Part>
      <Part category="head">
        <Head3D variant={currentBuild.head} colors={c("head")} />
      </Part>
      <Part category="torso">
        <Torso3D variant={currentBuild.torso} colors={c("torso")} />
      </Part>
      <Part category="arms">
        <Arms3D variant={currentBuild.arms} colors={c("arms")} />
      </Part>
      <Part category="legs">
        <Legs3D variant={currentBuild.legs} colors={c("legs")} />
      </Part>
    </group>
  );
}
