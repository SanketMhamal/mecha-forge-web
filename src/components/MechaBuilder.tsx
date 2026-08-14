"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import PartSelector from "./PartSelector";
import ColorCustomizer from "./ColorCustomizer";
import MechaScene from "./mecha3d/MechaScene";
import BackgroundFX from "./BackgroundFX";
import DeploymentOverlay from "./DeploymentOverlay";
import { useMecha } from "@/context/MechaContext";
import { useBuilderMotion } from "@/hooks/useBuilderMotion";
import { POSE_ORDER } from "./mecha3d/poses";
import { saveLoadout } from "@/game/loadout";

export default function MechaBuilder() {
  const {
    currentBuild,
    partColors,
    activeColorCategory,
    allPartsSelected,
    pose,
    setPose,
    triggerAttack,
  } = useMecha();

  const router = useRouter();
  const [deployed, setDeployed] = useState(false);

  const handleDeploy = () => {
    setPose("victory");
    setDeployed(true);
  };

  const handleReturn = () => {
    setDeployed(false);
    setPose("idle");
  };

  const handleEnterArena = () => {
    saveLoadout({ build: currentBuild, colors: partColors });
    router.push("/arena");
  };

  // Anime.js-driven UI motion. Scanline sweeps whenever the build or paint
  // target changes.
  const rootRef = useBuilderMotion(
    `${Object.values(currentBuild).join("-")}|${activeColorCategory}`
  );

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#0a0e17] flex flex-col relative overflow-hidden"
    >
      {/* Header */}
      <header className="relative z-50 border-b border-cyan-900/30 bg-[#0a0e17]/90 backdrop-blur-sm pointer-events-auto">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div data-anim="logo" className="font-orbitron text-lg tracking-[0.3em] text-cyan-400">
              <span className="text-cyan-300">◈</span> MECHA FORGE
            </div>
            <div data-anim="subtitle" className="hidden sm:block font-mono text-[9px] text-cyan-600/50 border-l border-cyan-900/40 pl-3 ml-1">
              VARIABLE FRAME ASSEMBLY SYSTEM v4.2
            </div>
          </div>

          <div className="flex items-center gap-2">
          <button
            onClick={handleEnterArena}
            className="font-orbitron text-[11px] tracking-[0.2em] uppercase px-4 py-2.5 rounded-sm
              pointer-events-auto cursor-pointer transition-all duration-300
              bg-amber-500/10 border border-amber-500/40 text-amber-300 hover:bg-amber-500/20
              shadow-[0_0_12px_rgba(245,158,11,0.12)]"
          >
            ◈ Arena ▸
          </button>
          <button
            data-anim="deploy"
            onClick={handleDeploy}
            disabled={!allPartsSelected}
            className={`
              relative font-orbitron text-[11px] tracking-[0.2em] uppercase
              px-6 py-2.5 rounded-sm transition-all duration-300 pointer-events-auto
              bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.15)]
              ${!allPartsSelected ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:bg-cyan-500/25"}
            `}
          >
            <span className="relative z-10 pointer-events-none">READY FOR DEPLOYMENT</span>

            {/* Glow pulse */}
            {allPartsSelected && (
              <span
                className="absolute inset-0 rounded-sm animate-pulse pointer-events-none bg-cyan-400/5"
              />
            )}
          </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row relative z-10">
        {/* Central Mecha Viewer */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden pointer-events-none">
          {/* Ambient background glow */}
          <div
            data-anim="glow"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 60%, rgba(0,255,255,0.05) 0%, transparent 70%)",
            }}
          />

          {/* Animated 2D background (tech rings, particles, scan, grid) */}
          <BackgroundFX />

          {/* Floor reflection line */}
          <div
            className="absolute left-[10%] right-[10%] h-[1px] pointer-events-none"
            style={{
              bottom: "8%",
              background:
                "linear-gradient(90deg, transparent, rgba(0,255,255,0.15), transparent)",
            }}
          />

          {/* 3D Viewer — real lit geometry, orbit + click-to-paint */}
          <div data-anim="viewer" className="pointer-events-auto absolute inset-0">
            {Object.keys(partColors).length > 0 && <MechaScene />}
          </div>

          {/* Scanline sweep (fires on part / paint changes) */}
          <div
            data-anim="scanline"
            className="absolute left-[8%] right-[8%] h-[2px] pointer-events-none opacity-0"
            style={{
              top: "8%",
              background:
                "linear-gradient(90deg, transparent, rgba(34,211,238,0.9), transparent)",
              boxShadow: "0 0 14px rgba(34,211,238,0.7)",
            }}
          />

          {/* Decorative corner brackets on viewer */}
          <div data-anim="bracket" className="absolute top-6 left-6 w-8 h-8 border-l border-t border-cyan-800/30 pointer-events-none" />
          <div data-anim="bracket" className="absolute top-6 right-6 w-8 h-8 border-r border-t border-cyan-800/30 pointer-events-none" />
          <div data-anim="bracket" className="absolute bottom-6 left-6 w-8 h-8 border-l border-b border-cyan-800/30 pointer-events-none" />
          <div data-anim="bracket" className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-cyan-800/30 pointer-events-none" />

          {/* Pose selector */}
          <div
            data-anim="poses"
            className="absolute bottom-12 left-1/2 -translate-x-1/2 pointer-events-auto z-20"
          >
            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-[#0b1120]/80 border border-cyan-900/40 backdrop-blur-sm shadow-[0_0_20px_rgba(0,0,0,0.4)]">
              <span className="font-orbitron text-[8px] tracking-[0.25em] text-cyan-500/50 pl-1 pr-0.5 hidden sm:inline">
                POSE
              </span>
              {POSE_ORDER.map((p) => {
                const active = pose === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setPose(p.id)}
                    className={`
                      font-orbitron text-[9px] tracking-[0.12em] uppercase px-2.5 py-1.5 rounded-sm
                      transition-all duration-200 cursor-pointer
                      ${
                        active
                          ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 shadow-[0_0_12px_rgba(0,255,255,0.2)]"
                          : "text-cyan-500/60 border border-transparent hover:bg-cyan-900/30 hover:text-cyan-300"
                      }
                    `}
                  >
                    {p.label}
                  </button>
                );
              })}

              <span className="w-px h-5 bg-cyan-900/50 mx-0.5" />
              <button
                onClick={triggerAttack}
                title="Trigger an attack action"
                className="font-orbitron text-[9px] tracking-[0.12em] uppercase px-2.5 py-1.5 rounded-sm
                  transition-all duration-200 cursor-pointer text-amber-300/90 border border-amber-500/40
                  bg-amber-500/10 hover:bg-amber-500/20 hover:text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.15)]"
              >
                {currentBuild.arms === "arms-cannon"
                  ? "▶ Fire"
                  : currentBuild.arms === "arms-blade"
                  ? "▶ Slash"
                  : "▶ Strike"}
              </button>
            </div>
          </div>

          {/* Status indicator bottom center */}
          <div data-anim="status" className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
            <div className="font-mono text-[8px] text-cyan-600/40 tracking-[0.3em]">
              ◈ WEBGL ASSEMBLY MODE
            </div>
          </div>
        </div>

        {/* Sidebar – Part Selector & Colors */}
        <aside
          data-anim="sidebar"
          className={`
            w-full lg:w-[340px] xl:w-[380px] border-t lg:border-t-0 lg:border-l border-cyan-900/30
            bg-[#0b1120]/80 backdrop-blur-sm flex flex-col pointer-events-auto relative z-50
            transition-opacity duration-300
          `}
        >
          <div className="p-3 border-b border-cyan-900/20">
            <div className="font-orbitron text-[10px] tracking-[0.3em] text-cyan-500/60">
              ◇ COMPONENT SELECTION
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <PartSelector disabled={false} />
            </div>
            
            <ColorCustomizer disabled={false} />
          </div>
        </aside>
      </main>

      {deployed && (
        <DeploymentOverlay onClose={handleReturn} onEnterArena={handleEnterArena} />
      )}
    </div>
  );
}
