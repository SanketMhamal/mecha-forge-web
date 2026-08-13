"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import mechaData from "@/data/mechaData.json";

interface PartSelectorProps {
  currentBuild: Record<string, string>;
  onSelectPart: (category: string, partId: string) => void;
  disabled?: boolean;
}

export default function PartSelector({
  currentBuild,
  onSelectPart,
  disabled = false,
}: PartSelectorProps) {
  const [activeCategory, setActiveCategory] = useState(
    mechaData.categories[0].id
  );

  const activeCategoryData = mechaData.categories.find(
    (c) => c.id === activeCategory
  );

  return (
    <div className="flex flex-col h-full">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-1 p-2 border-b border-cyan-900/30">
        {mechaData.categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          const hasSelected = currentBuild[cat.id];
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              disabled={disabled}
              className={`
                relative px-3 py-2 text-[10px] font-orbitron tracking-[0.15em] 
                uppercase transition-all duration-200 rounded-sm
                ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                ${
                  isActive
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(0,255,255,0.1)]"
                    : "text-cyan-500/50 border border-transparent hover:bg-cyan-900/20 hover:text-cyan-400/70"
                }
              `}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
              {hasSelected && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_6px_rgba(0,255,0,0.5)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Part cards */}
      <div className="flex-1 overflow-y-auto p-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-2"
          >
            {activeCategoryData?.parts.map((part) => {
              const isSelected = currentBuild[activeCategory] === part.id;
              return (
                <button
                  key={part.id}
                  onClick={() => onSelectPart(activeCategory, part.id)}
                  disabled={disabled}
                  className={`
                    w-full text-left p-3 rounded transition-all duration-200 group
                    ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                    ${
                      isSelected
                        ? "bg-cyan-500/10 border border-cyan-500/50 shadow-[0_0_15px_rgba(0,255,255,0.08)]"
                        : "bg-white/[0.02] border border-white/[0.05] hover:bg-cyan-900/15 hover:border-cyan-700/30"
                    }
                  `}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      {/* Color swatch */}
                      <div
                        className="w-3 h-3 rounded-sm border border-white/10"
                        style={{ backgroundColor: part.defaultColors?.primary || "#333" }}
                      />
                      <span
                        className={`font-orbitron text-[11px] tracking-wider ${
                          isSelected ? "text-cyan-300" : "text-gray-300 group-hover:text-cyan-400/80"
                        }`}
                      >
                        {part.name}
                      </span>
                    </div>
                    {isSelected && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-cyan-400 text-xs"
                      >
                        ◆
                      </motion.span>
                    )}
                  </div>
                  <p
                    className={`text-[9px] font-mono leading-relaxed ${
                      isSelected ? "text-cyan-400/50" : "text-gray-500"
                    }`}
                  >
                    {part.description}
                  </p>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Selected loadout summary */}
      <div className="p-3 border-t border-cyan-900/30">
        <div className="font-orbitron text-[8px] text-cyan-500/40 tracking-[0.3em] mb-2">
          CURRENT LOADOUT
        </div>
        <div className="grid grid-cols-5 gap-1">
          {mechaData.categories.map((cat) => {
            const selected = currentBuild[cat.id];
            const part = cat.parts.find((p) => p.id === selected);
            return (
              <div
                key={cat.id}
                className="text-center"
                title={part?.name || "None"}
              >
                <div className="text-[10px] mb-0.5">{cat.icon}</div>
                <div
                  className={`text-[7px] font-mono truncate ${
                    part ? "text-cyan-400/70" : "text-gray-600"
                  }`}
                >
                  {part
                    ? part.name.split(" ")[0].toUpperCase()
                    : "—"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
