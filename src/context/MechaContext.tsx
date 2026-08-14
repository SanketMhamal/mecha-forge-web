"use client";
import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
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

interface MechaContextType {
  currentBuild: Record<string, string>;
  partColors: Record<string, PartColors>;
  activeColorCategory: string;
  setActiveColorCategory: (cat: string) => void;
  handleSelectPart: (category: string, partId: string) => void;
  handleUpdateColor: (category: string, type: keyof PartColors, color: string) => void;
  allPartsSelected: boolean;
  pose: string;
  setPose: (pose: string) => void;
  attackSignal: number;
  triggerAttack: () => void;
}

const MechaContext = createContext<MechaContextType | undefined>(undefined);

export function MechaProvider({ children }: { children: ReactNode }) {
  const [currentBuild, setCurrentBuild] = useState(DEFAULT_BUILD);
  const [partColors, setPartColors] = useState<Record<string, PartColors>>({});
  const [activeColorCategory, setActiveColorCategory] = useState("head");
  const [pose, setPose] = useState("idle");
  const [attackSignal, setAttackSignal] = useState(0);
  const triggerAttack = useCallback(() => setAttackSignal((n) => n + 1), []);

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

  const handleSelectPart = useCallback(
    (category: string, partId: string) => {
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
    []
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

  const allPartsSelected = Object.keys(DEFAULT_BUILD).every(
    (key) => currentBuild[key]
  );

  const value = {
    currentBuild,
    partColors,
    activeColorCategory,
    setActiveColorCategory,
    handleSelectPart,
    handleUpdateColor,
    allPartsSelected,
    pose,
    setPose,
    attackSignal,
    triggerAttack,
  };

  return <MechaContext.Provider value={value}>{children}</MechaContext.Provider>;
}

export function useMecha() {
  const context = useContext(MechaContext);
  if (context === undefined) {
    throw new Error("useMecha must be used within a MechaProvider");
  }
  return context;
}
