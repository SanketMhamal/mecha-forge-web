"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createArenaScene } from "@/game/scene";
import { buildMecha, WeaponKind } from "@/game/buildMecha";
import { ArenaGame, GameState } from "@/game/game";
import { loadLoadout } from "@/game/loadout";

const WEAPON_INFO: Record<WeaponKind, { name: string; how: string }> = {
  cannon: { name: "Beam Cannon", how: "fires a ranged beam at the nearest drone you're facing." },
  blade: { name: "Beam Saber", how: "unleashes a wide sweeping slash that clears drones all around you." },
  balanced: { name: "Striker Fists", how: "launches a shockwave punch that tears through drones in its path." },
};

export default function ArenaPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<ArenaGame | null>(null);
  const [hud, setHud] = useState<GameState | null>(null);
  const [weapon, setWeapon] = useState<WeaponKind>("balanced");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const loadout = loadLoadout();
    const arena = createArenaScene(canvas);
    const mecha = buildMecha(arena.scene, loadout, arena.shadow);
    setWeapon(mecha.weapon);
    const game = new ArenaGame(arena.scene, arena.camera, mecha, setHud);
    gameRef.current = game;

    let t = 0;
    arena.engine.runRenderLoop(() => {
      const dt = Math.min(0.05, arena.engine.getDeltaTime() / 1000);
      t += dt;
      game.update(dt, t);
      arena.scene.render();
    });

    return () => {
      game.dispose();
      arena.dispose();
      gameRef.current = null;
    };
  }, []);

  const phase: "menu" | "playing" | "over" = !hud
    ? "menu"
    : hud.gameOver
    ? "over"
    : hud.running
    ? "playing"
    : "menu";

  const start = () => gameRef.current?.start();

  return (
    <div className="fixed inset-0 bg-[#0a0e17] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full outline-none"
        style={{ touchAction: "none", cursor: phase === "playing" ? "crosshair" : "default" }}
      />

      {/* Corner frame */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-5 left-5 w-10 h-10 border-l border-t border-cyan-700/40" />
        <div className="absolute top-5 right-5 w-10 h-10 border-r border-t border-cyan-700/40" />
        <div className="absolute bottom-5 left-5 w-10 h-10 border-l border-b border-cyan-700/40" />
        <div className="absolute bottom-5 right-5 w-10 h-10 border-r border-b border-cyan-700/40" />
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 pointer-events-none">
        <Link
          href="/"
          className="pointer-events-auto font-orbitron text-[11px] tracking-[0.2em] uppercase text-cyan-400/80 hover:text-cyan-200 border border-cyan-800/40 hover:border-cyan-500/50 rounded-sm px-3 py-2 bg-[#0b1120]/60 backdrop-blur-sm transition-colors"
        >
          ◂ Forge
        </Link>

        <div className="text-center">
          <div className="font-orbitron text-sm tracking-[0.35em] text-cyan-300/90">
            ◈ COMBAT SIMULATOR
          </div>
          <div className="font-mono text-[9px] tracking-[0.25em] text-amber-300/70 mt-0.5">
            ⛯ {WEAPON_INFO[weapon].name.toUpperCase()}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 font-mono">
          <Stat label="SCORE" value={hud ? String(hud.score).padStart(5, "0") : "00000"} />
          <Stat label="TIME" value={hud ? `${Math.ceil(hud.time)}s` : "60s"} />
          <Stat label="COMBO" value={hud ? `x${hud.combo}` : "x1"} accent />
          <Lives lives={hud?.lives ?? 3} />
        </div>
      </div>

      {/* Center overlays */}
      {phase === "menu" && (
        <Overlay>
          <Panel
            title="COMBAT SIMULATOR"
            body={
              <>
                <span className="block mb-3">
                  Move with <span className="text-cyan-300">WASD / arrows</span>.{" "}
                  <span className="text-cyan-300">Space</span> or <span className="text-cyan-300">click</span> to attack.
                  Don&apos;t let drones reach you — survive 60 seconds.
                </span>
                <span className="block text-[12px] text-amber-200/90">
                  Equipped: <span className="text-amber-300 font-semibold">{WEAPON_INFO[weapon].name}</span> — {WEAPON_INFO[weapon].how}
                </span>
              </>
            }
            action="◈ Begin Simulation"
            onAction={start}
          />
        </Overlay>
      )}

      {phase === "over" && hud && (
        <Overlay>
          <Panel
            title="SIMULATION COMPLETE"
            body={
              <span className="block text-center">
                <span className="block font-orbitron text-4xl text-cyan-200 my-3 tracking-widest">
                  {String(hud.score).padStart(5, "0")}
                </span>
                <span className="text-cyan-500/70 text-xs tracking-[0.2em]">FINAL SCORE</span>
              </span>
            }
            action="↻ Redeploy"
            onAction={start}
            secondary={
              <Link
                href="/"
                className="font-orbitron text-[11px] tracking-[0.2em] uppercase text-cyan-400/70 hover:text-cyan-200 px-4 py-2.5 transition-colors"
              >
                ◂ Back to Forge
              </Link>
            }
          />
        </Overlay>
      )}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="text-center">
      <div className="text-[8px] tracking-[0.3em] text-cyan-600/50">{label}</div>
      <div className={`text-base tracking-wider ${accent ? "text-amber-300" : "text-cyan-200"}`}>
        {value}
      </div>
    </div>
  );
}

function Lives({ lives }: { lives: number }) {
  return (
    <div className="text-center">
      <div className="text-[8px] tracking-[0.3em] text-cyan-600/50">INTEGRITY</div>
      <div className="flex gap-1 justify-center mt-0.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-2.5 h-2.5 rounded-sm ${
              i < lives ? "bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.7)]" : "bg-cyan-900/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function Overlay({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#050810]/50 backdrop-blur-[2px]">
      {children}
    </div>
  );
}

function Panel({
  title,
  body,
  action,
  onAction,
  secondary,
}: {
  title: string;
  body: React.ReactNode;
  action: string;
  onAction: () => void;
  secondary?: React.ReactNode;
}) {
  return (
    <div className="relative w-full max-w-md mx-4 rounded-lg border border-cyan-500/40 bg-[#0a0f1c]/95 shadow-[0_0_60px_rgba(0,255,255,0.15)] overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />
      <div className="p-7">
        <div className="font-orbitron text-xl tracking-[0.25em] text-cyan-300 text-center mb-4">
          {title}
        </div>
        <div className="font-mono text-[13px] leading-relaxed text-cyan-100/70 text-center mb-6">
          {body}
        </div>
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={onAction}
            className="font-orbitron text-xs tracking-[0.2em] uppercase px-8 py-3 rounded-sm
              bg-cyan-500/15 border border-cyan-500/50 text-cyan-200 cursor-pointer
              hover:bg-cyan-500/25 transition-all shadow-[0_0_15px_rgba(0,255,255,0.15)]"
          >
            {action}
          </button>
          {secondary}
        </div>
      </div>
    </div>
  );
}
