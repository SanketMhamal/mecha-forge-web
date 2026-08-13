"use client";
import { useRef, useCallback, useState } from "react";
import { createTimeline, utils } from "animejs";

interface SchematicTransitionOptions {
  onComplete?: () => void;
  onReset?: () => void;
}

export function useSchematicTransition(options: SchematicTransitionOptions = {}) {
  const solidContainerRef = useRef<HTMLDivElement>(null);
  const blueprintContainerRef = useRef<HTMLDivElement>(null);
  const hudContainerRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSchematicView, setIsSchematicView] = useState(false);

  const triggerTransition = useCallback(() => {
    const solidEl = solidContainerRef.current;
    const blueprintEl = blueprintContainerRef.current;
    const hudEl = hudContainerRef.current;

    if (!solidEl || !blueprintEl || !hudEl) {
      console.warn("Schematic transition: refs not assigned");
      return;
    }

    if (isAnimating) return;
    setIsAnimating(true);

    // ── Step B: SVG Path Setup ──
    const blueprintPaths: SVGGeometryElement[] = [];
    const allSvgElements = blueprintEl.querySelectorAll(
      "path, line, circle, ellipse, rect, polyline, polygon"
    );

    allSvgElements.forEach((el) => {
      const svgEl = el as SVGGeometryElement;
      if (svgEl.getTotalLength) {
        try {
          const length = svgEl.getTotalLength();
          svgEl.style.strokeDasharray = `${length}`;
          svgEl.style.strokeDashoffset = `${length}`;
          blueprintPaths.push(svgEl);
        } catch {
          svgEl.style.opacity = "0";
        }
      }
    });

    // Make blueprint container visible but paths hidden (via dashoffset)
    blueprintEl.style.opacity = "1";
    blueprintEl.style.visibility = "visible";

    // Make HUD container ready
    const hudElements = Array.from(hudEl.querySelectorAll("[data-hud-element]")) as HTMLElement[];
    hudElements.forEach((el) => {
      el.style.opacity = "0";
    });
    hudEl.style.visibility = "visible";

    // ── Steps C–E: Anime.js v4 Timeline ──
    const tl = createTimeline({
      defaults: {
        ease: "outSine",
      },
      onComplete: () => {
        setIsAnimating(false);
        setIsSchematicView(true);
        options.onComplete?.();
      },
    });

    // Step C: Fade out solid SVGs
    tl.add(solidEl, {
      opacity: [1, 0],
      duration: 600,
      ease: "outSine",
    });

    // Step D: Draw blueprint paths sequentially
    if (blueprintPaths.length > 0) {
      tl.add(blueprintPaths, {
        strokeDashoffset: 0,
        opacity: [0.3, 1],
        duration: 1500,
        ease: "inOutQuart",
        delay: utils.stagger(30, { from: "center" }),
      }, "-=200");
    }

    // Step E: HUD element injection
    if (hudElements.length > 0) {
      tl.add(hudElements, {
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 800,
        ease: "outCubic",
        delay: utils.stagger(60),
      }, "-=1200");
    }
  }, [isAnimating, options]);

  const resetTransition = useCallback(() => {
    const solidEl = solidContainerRef.current;
    const blueprintEl = blueprintContainerRef.current;
    const hudEl = hudContainerRef.current;

    if (!solidEl || !blueprintEl || !hudEl) return;

    setIsAnimating(true);

    const hudElements = Array.from(hudEl.querySelectorAll("[data-hud-element]")) as HTMLElement[];

    const tl = createTimeline({
      defaults: {
        ease: "inOutQuad",
      },
      onComplete: () => {
        blueprintEl.style.visibility = "hidden";
        hudEl.style.visibility = "hidden";
        setIsAnimating(false);
        setIsSchematicView(false);
        options.onReset?.();
      },
    });

    // Fade out HUD
    if (hudElements.length > 0) {
      tl.add(hudElements, {
        opacity: [1, 0],
        duration: 300,
        ease: "outQuad",
      });
    }

    // Fade out blueprint
    tl.add(blueprintEl, {
      opacity: [1, 0],
      duration: 400,
      ease: "outQuad",
    }, "-=200");

    // Bring back solid
    tl.add(solidEl, {
      opacity: [0, 1],
      duration: 500,
      ease: "inOutQuad",
    });
  }, [options]);

  return {
    solidContainerRef,
    blueprintContainerRef,
    hudContainerRef,
    triggerTransition,
    resetTransition,
    isAnimating,
    isSchematicView,
  };
}
