"use client";

import React, { useEffect, useRef } from "react";
import { animate, createTimeline, utils } from "animejs";
import { useMecha } from "@/context/MechaContext";
import mechaData from "@/data/mechaData.json";

/**
 * Full-screen "deployment" sequence shown when the pilot commits the build.
 * Entrance is choreographed with an anime.js timeline (flash → panel → rows).
 */
export default function DeploymentOverlay({
  onClose,
  onEnterArena,
}: {
  onClose: () => void;
  onEnterArena?: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);

  const { currentBuild, partColors } = useMecha();

  const designation = React.useMemo(() => {
    const seed = Object.values(currentBuild).join("");
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const letters = "ABCDEFGHJKLMNPRSTVXYZ";
    return `${letters[h % 21]}${letters[(h >> 5) % 21]}-${(h % 900) + 100}`;
  }, [currentBuild]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const backdrop = el.querySelector('[data-d="backdrop"]');
    const flash = el.querySelector('[data-d="flash"]');
    const panel = el.querySelector('[data-d="panel"]');
    const rows = Array.from(el.querySelectorAll('[data-d="row"]')) as HTMLElement[];
    const title = el.querySelector('[data-d="title"]');
    const foot = el.querySelector('[data-d="foot"]');

    utils.set([panel, title, ...rows, foot].filter(Boolean) as Element[], { opacity: 0 });

    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.add(backdrop as Element, { opacity: [0, 1], duration: 350, ease: "outSine" })
      .add(flash as Element, { opacity: [0, 0.85, 0], duration: 600, ease: "outQuad" }, 0)
      .add(panel as Element, { opacity: [0, 1], scale: [0.9, 1], duration: 650 }, 150)
      .add(title as Element, { opacity: [0, 1], translateY: [18, 0], duration: 500 }, 300)
      .add(rows, { opacity: [0, 1], translateX: [-24, 0], duration: 500, delay: utils.stagger(80) }, 420)
      .add(foot as Element, { opacity: [0, 1], duration: 500 }, "-=200");

    return () => {
      tl.pause?.();
    };
  }, []);

  const handleClose = () => {
    const el = root.current;
    if (!el) return onClose();
    animate(el, {
      opacity: [1, 0],
      duration: 300,
      ease: "outQuad",
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <div
        data-d="backdrop"
        className="absolute inset-0 bg-[#050810]/85 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div data-d="flash" className="absolute inset-0 bg-cyan-200 pointer-events-none" />

      <div
        data-d="panel"
        className="relative w-full max-w-lg rounded-lg border border-cyan-500/40 bg-[#0a0f1c]/95 shadow-[0_0_60px_rgba(0,255,255,0.15)] overflow-hidden"
      >
        {/* top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

        <div className="p-6">
          <div data-d="title" className="text-center mb-6">
            <div className="font-orbitron text-2xl tracking-[0.3em] text-cyan-300">
              UNIT DEPLOYED
            </div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-cyan-500/60 mt-2">
              DESIGNATION {designation} · STATUS: COMBAT READY
            </div>
          </div>

          <div className="space-y-1.5">
            {mechaData.categories.map((cat) => {
              const partId = currentBuild[cat.id];
              const part = cat.parts.find((p) => p.id === partId);
              const colors = partColors[cat.id];
              return (
                <div
                  key={cat.id}
                  data-d="row"
                  className="flex items-center gap-3 px-3 py-2 rounded-sm bg-white/[0.03] border border-cyan-900/30"
                >
                  <span className="text-cyan-400/70 text-sm w-4 text-center">{cat.icon}</span>
                  <span className="font-orbitron text-[9px] tracking-[0.2em] text-cyan-500/50 w-24 shrink-0 uppercase">
                    {cat.label}
                  </span>
                  <span className="font-mono text-[11px] text-cyan-100/90 flex-1 truncate">
                    {part?.name ?? "—"}
                  </span>
                  <span className="flex gap-1">
                    {colors &&
                      (["primary", "secondary", "accent"] as const).map((k) => (
                        <span
                          key={k}
                          className="w-3.5 h-3.5 rounded-sm border border-white/10"
                          style={{ backgroundColor: colors[k] }}
                        />
                      ))}
                  </span>
                </div>
              );
            })}
          </div>

          <div data-d="foot" className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={handleClose}
              className="font-orbitron text-[11px] tracking-[0.2em] uppercase px-6 py-2.5 rounded-sm
                bg-cyan-500/15 border border-cyan-500/40 text-cyan-200 cursor-pointer
                hover:bg-cyan-500/25 transition-all shadow-[0_0_15px_rgba(0,255,255,0.15)]"
            >
              ◂ Return to Hangar
            </button>
            {onEnterArena && (
              <button
                onClick={onEnterArena}
                className="font-orbitron text-[11px] tracking-[0.2em] uppercase px-6 py-2.5 rounded-sm
                  bg-amber-500/15 border border-amber-500/50 text-amber-200 cursor-pointer
                  hover:bg-amber-500/25 transition-all shadow-[0_0_15px_rgba(245,158,11,0.15)]"
              >
                Enter Arena ▸
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
