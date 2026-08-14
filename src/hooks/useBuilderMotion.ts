"use client";

import { useEffect, useRef } from "react";
import { animate, createTimeline, utils } from "animejs";

/**
 * Drives the builder's UI motion with anime.js (v4):
 *  - a staged boot-up intro timeline,
 *  - continuous ambient loops (breathing brackets, flickering status, pulsing glow),
 *  - a scanline sweep across the viewer whenever the build or paint target changes.
 *
 * Elements opt in via `data-anim="..."` attributes inside the returned rootRef.
 */
export function useBuilderMotion(pulseKey: string) {
  const rootRef = useRef<HTMLDivElement>(null);
  const firstPulse = useRef(true);

  // ── Intro sequence + ambient loops (run once) ──
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = (sel: string) =>
      Array.from(root.querySelectorAll(sel)) as HTMLElement[];

    const logo = q('[data-anim="logo"]');
    const subtitle = q('[data-anim="subtitle"]');
    const deploy = q('[data-anim="deploy"]');
    const viewer = q('[data-anim="viewer"]');
    const brackets = q('[data-anim="bracket"]');
    const glow = q('[data-anim="glow"]');
    const sidebar = q('[data-anim="sidebar"]');
    const status = q('[data-anim="status"]');
    const poses = q('[data-anim="poses"]');

    const all = [
      ...logo,
      ...subtitle,
      ...deploy,
      ...viewer,
      ...brackets,
      ...glow,
      ...sidebar,
      ...status,
      ...poses,
    ];
    if (all.length === 0) return;

    // Hide before the timeline starts so there is no flash of the final layout.
    utils.set(all, { opacity: 0 });

    const loops: Array<{ pause?: () => void }> = [];

    const startAmbient = () => {
      if (brackets.length) {
        loops.push(
          animate(brackets, {
            opacity: [0.9, 0.4],
            loop: true,
            alternate: true,
            duration: 2200,
            ease: "inOutSine",
            delay: utils.stagger(160),
          })
        );
      }
      if (status.length) {
        loops.push(
          animate(status, {
            opacity: [1, 0.35],
            loop: true,
            alternate: true,
            duration: 1500,
            ease: "inOutSine",
          })
        );
      }
      if (glow.length) {
        loops.push(
          animate(glow, {
            scale: [1, 1.07],
            opacity: [1, 0.7],
            loop: true,
            alternate: true,
            duration: 3400,
            ease: "inOutSine",
          })
        );
      }
    };

    const tl = createTimeline({
      defaults: { ease: "outExpo", duration: 750 },
      onComplete: startAmbient,
    });

    tl.add(logo, { opacity: [0, 1], translateX: [-24, 0] })
      .add(subtitle, { opacity: [0, 1], translateX: [-12, 0] }, "-=550")
      .add(deploy, { opacity: [0, 1], scale: [0.85, 1], ease: "outBack" }, "-=600")
      .add(viewer, { opacity: [0, 1], scale: [0.92, 1], duration: 1000 }, "-=500")
      .add(
        brackets,
        { opacity: [0, 1], scale: [0.4, 1], ease: "outBack", delay: utils.stagger(90) },
        "-=850"
      )
      .add(glow, { opacity: [0, 1], duration: 1400 }, "-=800")
      .add(sidebar, { opacity: [0, 1], translateX: [40, 0] }, "-=1050")
      .add(poses, { opacity: [0, 1] }, "-=700")
      .add(status, { opacity: [0, 1] }, "-=500");

    return () => {
      loops.forEach((l) => l.pause?.());
      tl.pause?.();
    };
  }, []);

  // ── Scanline sweep on build / paint-target change ──
  useEffect(() => {
    if (firstPulse.current) {
      firstPulse.current = false;
      return;
    }
    const root = rootRef.current;
    const scan = root?.querySelector('[data-anim="scanline"]') as HTMLElement | null;
    if (!scan) return;

    animate(scan, {
      opacity: [0, 0.85, 0],
      top: ["8%", "92%"],
      duration: 720,
      ease: "outQuad",
    });
  }, [pulseKey]);

  return rootRef;
}
