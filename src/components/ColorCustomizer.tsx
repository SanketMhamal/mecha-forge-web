"use client";

import React, { useState } from "react";
import { PartColors } from "@/types";
import mechaData from "@/data/mechaData.json";

interface ColorCustomizerProps {
  currentBuild: Record<string, string>;
  partColors: Record<string, PartColors>;
  onUpdateColor: (category: string, type: keyof PartColors, color: string) => void;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  disabled?: boolean;
}

const PRESET_PALETTES = [
  { name: "RX Classic", colors: { primary: "#e2e8f0", secondary: "#1d4ed8", accent: "#fbbf24" } },
  { name: "Char's Custom", colors: { primary: "#ef4444", secondary: "#7f1d1d", accent: "#fca5a5" } },
  { name: "Titans Deep", colors: { primary: "#1e1b4b", secondary: "#172554", accent: "#fbbf24" } },
  { name: "Desert Type", colors: { primary: "#d97706", secondary: "#78350f", accent: "#fcd34d" } },
  { name: "Zaku Green", colors: { primary: "#047857", secondary: "#064e3b", accent: "#34d399" } },
];

export default function ColorCustomizer({
  currentBuild,
  partColors,
  onUpdateColor,
  activeCategory,
  onSelectCategory,
  disabled = false,
}: ColorCustomizerProps) {
  const colors = partColors[activeCategory] || { primary: "#fff", secondary: "#aaa", accent: "#555" };

  return (
    <div className={`p-4 border-t border-cyan-900/30 flex flex-col gap-4 ${disabled ? 'opacity-40 pointer-events-none' : ''}`}>
      <div className="font-orbitron text-[10px] tracking-[0.3em] text-cyan-500/60 uppercase">
        ◇ PAINT & CUSTOMIZATION
      </div>

      <div className="flex gap-2">
        <select
          value={activeCategory}
          onChange={(e) => onSelectCategory(e.target.value)}
          className="bg-[#0f172a] text-cyan-400 border border-cyan-800/50 rounded-sm text-xs font-mono p-1 flex-1 outline-none"
        >
          {mechaData.categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-between gap-3">
        {(["primary", "secondary", "accent"] as const).map((type) => (
          <div key={type} className="flex flex-col items-center gap-1">
            <label className="text-[9px] font-mono text-cyan-500/50 uppercase">{type}</label>
            <div className="relative w-full h-8 rounded border border-cyan-800 overflow-hidden cursor-pointer">
              <input
                type="color"
                value={colors[type]}
                onChange={(e) => onUpdateColor(activeCategory, type, e.target.value)}
                className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer"
              />
            </div>
            <div className="text-[8px] font-mono text-gray-500">{colors[type]}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <div className="text-[9px] font-mono text-cyan-500/50">PRESET THEMES</div>
        <div className="flex flex-wrap gap-1">
          {PRESET_PALETTES.map((preset) => (
            <button
              key={preset.name}
              onClick={() => {
                onUpdateColor(activeCategory, "primary", preset.colors.primary);
                onUpdateColor(activeCategory, "secondary", preset.colors.secondary);
                onUpdateColor(activeCategory, "accent", preset.colors.accent);
              }}
              className="px-2 py-1 bg-cyan-900/20 hover:bg-cyan-800/40 border border-cyan-800/30 rounded text-[9px] font-mono text-cyan-300 transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
