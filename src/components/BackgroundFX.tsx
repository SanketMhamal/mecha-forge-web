"use client";

import React, { useEffect, useRef, useMemo } from "react";
import { animate } from "animejs";

/**
 * Purely-decorative 2D background layer behind the 3D viewer, animated with
 * anime.js: counter-rotating tech rings, rising data particles, a slow scan
 * sweep and a faint drifting grid. Pointer-events are disabled so it never
 * intercepts orbit/clicks.
 */
export default function BackgroundFX() {
  const root = useRef<HTMLDivElement>(null);

  // Deterministic particle layout (seeded by index), pre-formatted to
  // fixed-precision strings so server and client serialise byte-identically —
  // anything else (random values or raw floats) causes a hydration mismatch.
  const dots = useMemo(() => {
    const rand = (i: number, n: number) => {
      const x = Math.sin((i + 1) * n) * 10000;
      return x - Math.floor(x);
    };
    return Array.from({ length: 20 }, (_, i) => ({
      left: `${(rand(i, 12.9898) * 100).toFixed(2)}%`,
      size: `${(2 + rand(i, 78.233) * 3).toFixed(2)}px`,
      bottom: `${(-(rand(i, 3.17) * 20)).toFixed(2)}%`,
    }));
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const anims: Array<{ pause?: () => void }> = [];

    const ring1 = el.querySelector<HTMLElement>('[data-fx="ring1"]');
    const ring2 = el.querySelector<HTMLElement>('[data-fx="ring2"]');
    const ring3 = el.querySelector<HTMLElement>('[data-fx="ring3"]');
    const scan = el.querySelector<HTMLElement>('[data-fx="scan"]');
    const dotEls = Array.from(el.querySelectorAll<HTMLElement>('[data-fx="dot"]'));

    if (ring1) anims.push(animate(ring1, { rotate: 360, duration: 60000, loop: true, ease: "linear" }));
    if (ring2) anims.push(animate(ring2, { rotate: -360, duration: 44000, loop: true, ease: "linear" }));
    if (ring3) {
      anims.push(animate(ring3, { rotate: 360, duration: 90000, loop: true, ease: "linear" }));
      anims.push(animate(ring3, { scale: [1, 1.06, 1], opacity: [0.5, 0.8, 0.5], duration: 6000, loop: true, ease: "inOutSine" }));
    }

    if (dotEls.length) {
      anims.push(
        animate(dotEls, {
          translateY: () => -(320 + Math.random() * 320),
          translateX: () => Math.random() * 40 - 20,
          opacity: [0, 0.75, 0],
          duration: () => 6000 + Math.random() * 6000,
          delay: () => Math.random() * 7000,
          loop: true,
          ease: "linear",
        })
      );
    }

    if (scan) {
      anims.push(
        animate(scan, {
          top: ["6%", "94%"],
          opacity: [0, 0.5, 0],
          duration: 7000,
          delay: 2000,
          loop: true,
          ease: "inOutSine",
        })
      );
    }

    return () => anims.forEach((a) => a.pause?.());
  }, []);

  return (
    <div ref={root} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Drifting grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.12) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          maskImage: "radial-gradient(ellipse at 50% 55%, black 20%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 55%, black 20%, transparent 72%)",
        }}
      />

      {/* Concentric tech rings (centred via inset:0 + margin:auto so rotation is free) */}
      <Ring id="ring1" size={640} dash="6 14" color="rgba(34,211,238,0.16)" />
      <Ring id="ring2" size={480} dash="2 10" color="rgba(56,189,248,0.22)" />
      <Ring id="ring3" size={360} dash="14 22" color="rgba(34,211,238,0.28)" />

      {/* Rising data particles */}
      {dots.map((d, i) => (
        <span
          key={i}
          data-fx="dot"
          className="absolute rounded-full bg-cyan-300/70"
          style={{
            left: d.left,
            bottom: d.bottom,
            width: d.size,
            height: d.size,
            boxShadow: "0 0 6px rgba(34,211,238,0.7)",
          }}
        />
      ))}

      {/* Slow ambient scan sweep */}
      <div
        data-fx="scan"
        className="absolute left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(34,211,238,0.5), transparent)",
        }}
      />
    </div>
  );
}

function Ring({
  id,
  size,
  dash,
  color,
}: {
  id: string;
  size: number;
  dash: string;
  color: string;
}) {
  return (
    <div
      data-fx={id}
      className="absolute"
      style={{ inset: 0, margin: "auto", width: size, height: size, maxWidth: "92vmin", maxHeight: "92vmin" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="48" fill="none" stroke={color} strokeWidth="0.4" strokeDasharray={dash} />
      </svg>
    </div>
  );
}
