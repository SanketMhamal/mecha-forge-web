"use client";
import { useRef, useCallback, useState } from "react";
import anime from "animejs";

interface SchematicTransitionOptions {
  onComplete?: () => void;
  onReset?: () => void;
}

export function useSchematicTransition(options: SchematicTransitionOptions = {}) {
  const solidContainerRef = useRef<HTMLDivElement>(null);
  const blueprintContainerRef = useRef<HTMLDivElement>(null);
  const hudContainerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<ReturnType<typeof anime.timeline> | null>(null);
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
    // Query all path/line/circle/ellipse/rect elements in the blueprint container
    const blueprintPaths = blueprintEl.querySelectorAll(
      "path, line, circle, ellipse, rect, polyline, polygon"
    );

    blueprintPaths.forEach((el) => {
      const svgEl = el as SVGGeometryElement;
      if (svgEl.getTotalLength) {
        try {
          const length = svgEl.getTotalLength();
          svgEl.style.strokeDasharray = `${length}`;
          svgEl.style.strokeDashoffset = `${length}`;
        } catch {
          // Some elements may not support getTotalLength
          svgEl.style.opacity = "0";
        }
      }
    });

    // Make blueprint container visible but paths hidden (via dashoffset)
    blueprintEl.style.opacity = "1";
    blueprintEl.style.visibility = "visible";

    // Make HUD container ready
    const hudElements = hudEl.querySelectorAll("[data-hud-element]");
    hudElements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = "0";
    });
    hudEl.style.visibility = "visible";

    // ── Step C–E: Anime.js Timeline ──
    const tl = anime.timeline({
      easing: "easeOutSine",
      complete: () => {
        setIsAnimating(false);
        setIsSchematicView(true);
        options.onComplete?.();
      },
    });

    // Step C: Fade out solid SVGs
    tl.add({
      targets: solidEl,
      opacity: [1, 0],
      duration: 600,
      easing: "easeOutSine",
    });

    // Step D: Draw blueprint paths
    tl.add(
      {
        targets: Array.from(blueprintPaths).filter((el) => {
          const svgEl = el as SVGGeometryElement;
          return svgEl.getTotalLength !== undefined;
        }),
        strokeDashoffset: [anime.stagger([500, 0], { from: "center" }), 0],
        opacity: [0.3, 1],
        duration: 1500,
        easing: "easeInOutQuart",
        delay: anime.stagger(30, { from: "center" }),
      },
      "-=200" // overlap slightly with fade
    );

    // Step E: HUD element injection
    tl.add(
      {
        targets: Array.from(hudElements),
        translateY: [
          (el: Element) => {
            const rect = el.getBoundingClientRect();
            const viewportH = window.innerHeight;
            return rect.top < viewportH / 2 ? -30 : 30;
          },
          0,
        ],
        translateX: [
          (el: Element) => {
            const rect = el.getBoundingClientRect();
            const viewportW = window.innerWidth;
            return rect.left < viewportW / 2 ? -20 : 20;
          },
          0,
        ],
        opacity: [0, 1],
        duration: 800,
        easing: "easeOutCubic",
        delay: anime.stagger(60, { from: "first" }),
      },
      "-=1200" // run concurrently with Step D
    );

    // Background flash effect
    tl.add(
      {
        targets: blueprintEl,
        filter: ["brightness(2)", "brightness(1)"],
        duration: 400,
        easing: "easeOutQuad",
      },
      "-=1000"
    );

    timelineRef.current = tl;
  }, [isAnimating, options]);

  const resetTransition = useCallback(() => {
    const solidEl = solidContainerRef.current;
    const blueprintEl = blueprintContainerRef.current;
    const hudEl = hudContainerRef.current;

    if (!solidEl || !blueprintEl || !hudEl) return;

    // Kill any running animation
    if (timelineRef.current) {
      anime.remove(solidEl);
      anime.remove(blueprintEl);
      const blueprintPaths = blueprintEl.querySelectorAll(
        "path, line, circle, ellipse, rect, polyline, polygon"
      );
      anime.remove(Array.from(blueprintPaths));
      const hudElements = hudEl.querySelectorAll("[data-hud-element]");
      anime.remove(Array.from(hudElements));
    }

    setIsAnimating(true);

    const tl = anime.timeline({
      easing: "easeInOutQuad",
      complete: () => {
        blueprintEl.style.visibility = "hidden";
        hudEl.style.visibility = "hidden";
        setIsAnimating(false);
        setIsSchematicView(false);
        options.onReset?.();
      },
    });

    // Fade out HUD
    const hudElements = hudEl.querySelectorAll("[data-hud-element]");
    tl.add({
      targets: Array.from(hudElements),
      opacity: [1, 0],
      duration: 300,
      easing: "easeOutQuad",
    });

    // Fade out blueprint
    tl.add(
      {
        targets: blueprintEl,
        opacity: [1, 0],
        duration: 400,
        easing: "easeOutQuad",
      },
      "-=200"
    );

    // Bring back solid
    tl.add({
      targets: solidEl,
      opacity: [0, 1],
      duration: 500,
      easing: "easeInOutQuad",
    });

    timelineRef.current = tl;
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
