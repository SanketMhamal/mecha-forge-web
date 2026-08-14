import type { PartColors } from "@/types";

/**
 * A snapshot of a built mecha, handed from the Forge to the Arena via
 * localStorage so the character you play is the one you customized.
 */
export interface Loadout {
  build: Record<string, string>;
  colors: Record<string, PartColors>;
}

const KEY = "mecha-forge:loadout";

const FALLBACK: Loadout = {
  build: {
    head: "head-command",
    torso: "torso-standard",
    arms: "arms-balanced",
    legs: "legs-bipedal",
    backpack: "backpack-flight",
  },
  colors: {
    head: { primary: "#e2e8f0", secondary: "#1e293b", accent: "#fbbf24" },
    torso: { primary: "#1d4ed8", secondary: "#e2e8f0", accent: "#fbbf24" },
    arms: { primary: "#e2e8f0", secondary: "#1e293b", accent: "#1d4ed8" },
    legs: { primary: "#e2e8f0", secondary: "#1e293b", accent: "#1d4ed8" },
    backpack: { primary: "#1d4ed8", secondary: "#1e293b", accent: "#ef4444" },
  },
};

export function saveLoadout(loadout: Loadout) {
  try {
    localStorage.setItem(KEY, JSON.stringify(loadout));
  } catch {
    /* storage unavailable — non-fatal */
  }
}

export function loadLoadout(): Loadout {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return FALLBACK;
    const parsed = JSON.parse(raw) as Loadout;
    if (!parsed?.build || !parsed?.colors) return FALLBACK;
    return parsed;
  } catch {
    return FALLBACK;
  }
}

export function colorsFor(loadout: Loadout, category: string): PartColors {
  return loadout.colors[category] ?? FALLBACK.colors[category];
}
