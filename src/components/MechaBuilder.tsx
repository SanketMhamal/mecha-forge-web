"use client";
import React, { useState, useCallback, useEffect } from "react";
import PartSelector from "./PartSelector";
import ColorCustomizer from "./ColorCustomizer";
import MechaViewer3D from "./MechaViewer3D";
import { useSchematicTransition } from "@/hooks/useSchematicTransition";
import mechaData from "@/data/mechaData.json";
import { PartColors } from "@/types";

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
  const [partColors, setPartColors] = useState<Record<string, PartColors>>({});
  const [activeColorCategory, setActiveColorCategory] = useState("head");

  // Initialize colors on first mount
  useEffect(() => {
    const initialColors: Record<string, PartColors> = {};
    mechaData.categories.forEach((cat) => {
      const selectedPartId = DEFAULT_BUILD[cat.id];
      const part = cat.parts.find((p) => p.id === selectedPartId);
      if (part) {
        initialColors[cat.id] = part.defaultColors;
      }
    });
    setPartColors(initialColors);
  }, []);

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

      // Update to new part's default colors
      const catData = mechaData.categories.find((c) => c.id === category);
      const partData = catData?.parts.find((p) => p.id === partId);
      if (partData) {
        setPartColors((prev) => ({
          ...prev,
          [category]: partData.defaultColors,
        }));
      }
    },
    [isSchematicView, isAnimating]
  );

  const handleUpdateColor = useCallback(
    (category: string, type: keyof PartColors, color: string) => {
      setPartColors((prev) => ({
        ...prev,
        [category]: {
          ...prev[category],
          [type]: color,
        },
      }));
    },
    []
  );

  const handleFinalize = useCallback(() => {
    if (isAnimating) return;
    if (isSchematicView) {
      resetTransition();
    } else {
      triggerTransition();
    }
  }, [isAnimating, isSchematicView, triggerTransition, resetTransition]);

  const allPartsSelected = Object.keys(DEFAULT_BUILD).every(
    (key) => currentBuild[key]
  );

  return (
    <div className="min-h-screen bg-[#0a0e17] flex flex-col relative overflow-hidden">
      {/* Header */}
      <header className="relative z-50 border-b border-cyan-900/30 bg-[#0a0e17]/90 backdrop-blur-sm pointer-events-auto">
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
              px-6 py-2.5 rounded-sm transition-all duration-300 pointer-events-auto
              ${
                isAnimating || !allPartsSelected
                  ? "opacity-40 cursor-not-allowed"
                  : "cursor-pointer"
              }
              ${
                isSchematicView
                  ? "bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 shadow-[0_0_15px_rgba(255,153,0,0.15)]"
                  : "bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 shadow-[0_0_15px_rgba(0,255,255,0.15)]"
              }
            `}
          >
            {isAnimating ? (
              <span className="flex items-center gap-2 relative z-10 pointer-events-none">
                <span className="inline-block w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                PROCESSING
              </span>
            ) : isSchematicView ? (
              <span className="relative z-10 pointer-events-none">← RETURN TO BUILDER</span>
            ) : (
              <span className="relative z-10 pointer-events-none">FINALIZE BUILD →</span>
            )}

            {/* Glow pulse */}
            {!isAnimating && allPartsSelected && (
              <span
                className={`absolute inset-0 rounded-sm animate-pulse pointer-events-none ${
                  isSchematicView ? "bg-amber-400/5" : "bg-cyan-400/5"
                }`}
              />
            )}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row relative z-10">
        {/* Central Mecha Viewer */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden pointer-events-none">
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

          {/* 3D Viewer Component (receives pointer events for tracking) */}
          <div className="pointer-events-auto w-full flex items-center justify-center">
            {Object.keys(partColors).length > 0 && (
              <MechaViewer3D
                currentBuild={currentBuild}
                partColors={partColors}
                solidContainerRef={solidContainerRef}
                blueprintContainerRef={blueprintContainerRef}
                hudContainerRef={hudContainerRef}
                isSchematicView={isSchematicView}
                isAnimating={isAnimating}
                onPartClick={(cat) => setActiveColorCategory(cat)}
              />
            )}
          </div>

          {/* Decorative corner brackets on viewer */}
          <div className="absolute top-6 left-6 w-8 h-8 border-l border-t border-cyan-800/30 pointer-events-none" />
          <div className="absolute top-6 right-6 w-8 h-8 border-r border-t border-cyan-800/30 pointer-events-none" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-l border-b border-cyan-800/30 pointer-events-none" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-r border-b border-cyan-800/30 pointer-events-none" />

          {/* Status indicator bottom center */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
            <div className="font-mono text-[8px] text-cyan-600/40 tracking-[0.3em]">
              {isSchematicView
                ? "◇ SCHEMATIC MODE ACTIVE"
                : isAnimating
                ? "◆ PROCESSING..."
                : "◈ ASSEMBLY MODE"}
            </div>
          </div>
        </div>

        {/* Sidebar – Part Selector & Colors */}
        <aside
          className={`
            w-full lg:w-[340px] xl:w-[380px] border-t lg:border-t-0 lg:border-l border-cyan-900/30
            bg-[#0b1120]/80 backdrop-blur-sm flex flex-col pointer-events-auto relative z-50
            transition-opacity duration-300
            ${isSchematicView ? "opacity-30 pointer-events-none" : ""}
          `}
        >
          <div className="p-3 border-b border-cyan-900/20">
            <div className="font-orbitron text-[10px] tracking-[0.3em] text-cyan-500/60">
              ◇ COMPONENT SELECTION
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <PartSelector
                currentBuild={currentBuild}
                onSelectPart={handleSelectPart}
                disabled={isSchematicView || isAnimating}
              />
            </div>
            
            <ColorCustomizer
              currentBuild={currentBuild}
              partColors={partColors}
              onUpdateColor={handleUpdateColor}
              activeCategory={activeColorCategory}
              onSelectCategory={setActiveColorCategory}
              disabled={isSchematicView || isAnimating}
            />
          </div>
        </aside>
      </main>
    </div>
  );
}
