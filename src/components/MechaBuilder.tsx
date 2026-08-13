"use client";
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HeadSVG, TorsoSVG, ArmsSVG, LegsSVG, BackpackSVG } from "./svg";
import PartSelector from "./PartSelector";
import HudOverlay from "./HudOverlay";
import { useSchematicTransition } from "@/hooks/useSchematicTransition";

/* ──────────────────────────────────────────────────────────
   SVG part component registry — maps category → component
   ────────────────────────────────────────────────────────── */
const SVG_REGISTRY: Record<
  string,
  React.ForwardRefExoticComponent<
    {
      variant: string;
      layer: "solid" | "blueprint";
      className?: string;
    } & React.RefAttributes<SVGSVGElement>
  >
> = {
  head: HeadSVG,
  torso: TorsoSVG,
  arms: ArmsSVG,
  legs: LegsSVG,
  backpack: BackpackSVG,
};

/* Render order: backpack behind, then legs, torso, arms, head in front */
const RENDER_ORDER = ["backpack", "legs", "torso", "arms", "head"];

/* Default loadout */
const DEFAULT_BUILD: Record<string, string> = {
  head: "head-command",
  torso: "torso-standard",
  arms: "arms-balanced",
  legs: "legs-bipedal",
  backpack: "backpack-flight",
};

export default function MechaBuilder() {
  const [currentBuild, setCurrentBuild] = useState(DEFAULT_BUILD);

  const {
    solidContainerRef,
    blueprintContainerRef,
    hudContainerRef,
    triggerTransition,
    resetTransition,
    isAnimating,
    isSchematicView,
  } = useSchematicTransition();

  const handleSelectPart = useCallback(
    (category: string, partId: string) => {
      if (isSchematicView || isAnimating) return;
      setCurrentBuild((prev) => ({ ...prev, [category]: partId }));
    },
    [isSchematicView, isAnimating]
  );

  const handleFinalize = useCallback(() => {
    if (isAnimating) return;
    if (isSchematicView) {
      resetTransition();
    } else {
      triggerTransition();
    }
  }, [isAnimating, isSchematicView, triggerTransition, resetTransition]);

  const allPartsSelected = RENDER_ORDER.every((key) => currentBuild[key]);

  return (
    <div className="min-h-screen bg-[#0a0e17] flex flex-col">
      {/* Header */}
      <header className="relative z-10 border-b border-cyan-900/30 bg-[#0a0e17]/90 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-orbitron text-lg tracking-[0.3em] text-cyan-400">
              <span className="text-cyan-300">◈</span> MECHA FORGE
            </div>
            <div className="hidden sm:block font-mono text-[9px] text-cyan-600/50 border-l border-cyan-900/40 pl-3 ml-1">
              VARIABLE FRAME ASSEMBLY SYSTEM v4.2
            </div>
          </div>

          <button
            onClick={handleFinalize}
            disabled={isAnimating || !allPartsSelected}
            className={`
              relative font-orbitron text-[11px] tracking-[0.2em] uppercase
              px-6 py-2.5 rounded-sm transition-all duration-300
              ${isAnimating || !allPartsSelected ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
              ${
                isSchematicView
                  ? "bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 shadow-[0_0_15px_rgba(255,153,0,0.15)]"
                  : "bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 shadow-[0_0_15px_rgba(0,255,255,0.15)]"
              }
            `}
          >
            {isAnimating ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                PROCESSING
              </span>
            ) : isSchematicView ? (
              "← RETURN TO BUILDER"
            ) : (
              "FINALIZE BUILD →"
            )}

            {/* Glow pulse */}
            {!isAnimating && allPartsSelected && (
              <span
                className={`absolute inset-0 rounded-sm animate-pulse ${
                  isSchematicView
                    ? "bg-amber-400/5"
                    : "bg-cyan-400/5"
                }`}
              />
            )}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row">
        {/* Central Mecha Viewer */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden">
          {/* Ambient background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 60%, rgba(0,255,255,0.03) 0%, transparent 70%)",
            }}
          />

          {/* Floor reflection line */}
          <div
            className="absolute left-[10%] right-[10%] h-[1px] pointer-events-none"
            style={{
              bottom: "8%",
              background:
                "linear-gradient(90deg, transparent, rgba(0,255,255,0.15), transparent)",
            }}
          />

          {/* Mecha assembly container */}
          <div className="relative w-full max-w-[600px] aspect-square">
            {/* SOLID layer */}
            <div ref={solidContainerRef} className="absolute inset-0">
              <AnimatePresence mode="wait">
                {RENDER_ORDER.map((category) => {
                  const partId = currentBuild[category];
                  const SvgComponent = SVG_REGISTRY[category];
                  if (!partId || !SvgComponent) return null;
                  return (
                    <motion.div
                      key={`solid-${category}-${partId}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      <SvgComponent variant={partId} layer="solid" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* BLUEPRINT layer (initially hidden) */}
            <div
              ref={blueprintContainerRef}
              className="absolute inset-0"
              style={{ visibility: "hidden", opacity: 0 }}
            >
              {RENDER_ORDER.map((category) => {
                const partId = currentBuild[category];
                const SvgComponent = SVG_REGISTRY[category];
                if (!partId || !SvgComponent) return null;
                return (
                  <div key={`blueprint-${category}-${partId}`} className="absolute inset-0">
                    <SvgComponent variant={partId} layer="blueprint" />
                  </div>
                );
              })}
            </div>

            {/* HUD overlay (initially hidden) */}
            <HudOverlay
              ref={hudContainerRef}
              buildConfig={currentBuild}
            />
          </div>

          {/* Decorative corner brackets on viewer */}
          <div className="absolute top-6 left-6 w-8 h-8 border-l border-t border-cyan-800/30" />
          <div className="absolute top-6 right-6 w-8 h-8 border-r border-t border-cyan-800/30" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-l border-b border-cyan-800/30" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-cyan-800/30" />

          {/* Status indicator bottom center */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <div className="font-mono text-[8px] text-cyan-600/40 tracking-[0.3em]">
              {isSchematicView
                ? "◇ SCHEMATIC MODE ACTIVE"
                : isAnimating
                  ? "◆ PROCESSING..."
                  : "◈ ASSEMBLY MODE"}
            </div>
          </div>
        </div>

        {/* Sidebar – Part Selector */}
        <aside
          className={`
            w-full lg:w-[340px] xl:w-[380px] border-t lg:border-t-0 lg:border-l border-cyan-900/30
            bg-[#0b1120]/80 backdrop-blur-sm flex flex-col
            transition-opacity duration-300
            ${isSchematicView ? "opacity-30 pointer-events-none" : ""}
          `}
        >
          <div className="p-3 border-b border-cyan-900/20">
            <div className="font-orbitron text-[10px] tracking-[0.3em] text-cyan-500/60">
              ◇ COMPONENT SELECTION
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <PartSelector
              currentBuild={currentBuild}
              onSelectPart={handleSelectPart}
              disabled={isSchematicView || isAnimating}
            />
          </div>
        </aside>
      </main>
    </div>
  );
}
