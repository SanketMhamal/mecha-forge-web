"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HeadSVG, TorsoSVG, ArmsSVG, LegsSVG, BackpackSVG } from "./svg";
import HudOverlay from "./HudOverlay";
import { PartColors } from "@/types";
import { motion, AnimatePresence } from "motion/react";

const SVG_REGISTRY: Record<
  string,
  React.ForwardRefExoticComponent<
    {
      variant: string;
      layer: "solid" | "blueprint";
      colors?: PartColors;
      className?: string;
    } & React.RefAttributes<any>
  >
> = {
  head: HeadSVG,
  torso: TorsoSVG,
  arms: ArmsSVG,
  legs: LegsSVG,
  backpack: BackpackSVG,
};

const RENDER_ORDER = ["backpack", "legs", "torso", "arms", "head"];

// Z-depths for the parallax effect
const Z_DEPTHS: Record<string, number> = {
  backpack: -40,
  legs: -10,
  torso: 0,
  arms: 20,
  head: 30,
};

interface MechaViewer3DProps {
  currentBuild: Record<string, string>;
  partColors: Record<string, PartColors>;
  solidContainerRef: React.RefObject<HTMLDivElement | null>;
  blueprintContainerRef: React.RefObject<HTMLDivElement | null>;
  hudContainerRef: React.RefObject<HTMLDivElement | null>;
  isSchematicView: boolean;
  isAnimating: boolean;
  onPartClick: (category: string) => void;
}

export default function MechaViewer3D({
  currentBuild,
  partColors,
  solidContainerRef,
  blueprintContainerRef,
  hudContainerRef,
  isSchematicView,
  isAnimating,
  onPartClick,
}: MechaViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mechaWrapperRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    if (!containerRef.current || !mechaWrapperRef.current) return;
    
    // Spring physics animation setup
    const xTo = gsap.quickTo(mechaWrapperRef.current, "rotationY", {
      ease: "power3",
      duration: 0.8,
    });
    
    const yTo = gsap.quickTo(mechaWrapperRef.current, "rotationX", {
      ease: "power3",
      duration: 0.8,
    });

    const handleMouseMove = (e: MouseEvent) => {
      // Don't track mouse during schematic view or transition
      if (isSchematicView || isAnimating) {
        xTo(0);
        yTo(0);
        return;
      }
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate normalized position (-1 to 1)
      const x = (clientX / innerWidth) * 2 - 1;
      const y = (clientY / innerHeight) * 2 - 1;
      
      // Apply max rotation angles (35 degrees for deep parallax)
      xTo(x * 35); // Mouse X drives Y rotation
      yTo(-y * 15); // Mouse Y drives X rotation (inverted)
    };

    const handleMouseLeave = () => {
      // Reset to center smoothly when mouse leaves
      xTo(0);
      yTo(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isSchematicView, isAnimating]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[600px] aspect-square"
      style={{ perspective: "1200px" }}
    >
      <div 
        ref={mechaWrapperRef} 
        className="absolute inset-0 preserve-3d transform-gpu"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* SOLID layer */}
        <div ref={solidContainerRef} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          <AnimatePresence mode="wait">
            {RENDER_ORDER.map((category) => {
              const partId = currentBuild[category];
              const colors = partColors[category];
              const SvgComponent = SVG_REGISTRY[category];
              
              if (!partId || !SvgComponent) return null;
              
              const zDepth = Z_DEPTHS[category];
              
              return (
                <motion.div
                  key={`solid-${category}-${partId}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute inset-0 drop-shadow-2xl cursor-pointer pointer-events-auto"
                  style={{ 
                    transform: `translateZ(${zDepth}px)`,
                    transformStyle: "preserve-3d" 
                  }}
                  onClick={() => onPartClick(category)}
                >
                  <SvgComponent variant={partId} layer="solid" colors={colors} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* BLUEPRINT layer (initially hidden) */}
        <div
          ref={blueprintContainerRef}
          className="absolute inset-0"
          style={{ visibility: "hidden", opacity: 0, transformStyle: "preserve-3d" }}
        >
          {RENDER_ORDER.map((category) => {
            const partId = currentBuild[category];
            const colors = partColors[category];
            const SvgComponent = SVG_REGISTRY[category];
            if (!partId || !SvgComponent) return null;
            
            const zDepth = Z_DEPTHS[category];
            
            return (
              <motion.div 
                key={`blueprint-${category}-${partId}`} 
                className="absolute inset-0 cursor-pointer"
                style={{ 
                  transform: `translateZ(${zDepth}px)`,
                  transformStyle: "preserve-3d"
                }}
                onClick={() => onPartClick(category)}
              >
                <SvgComponent variant={partId} layer="blueprint" colors={colors} />
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* HUD overlay (initially hidden) - Kept out of 3D wrapper so it stays flat to screen */}
      <HudOverlay
        ref={hudContainerRef}
        buildConfig={currentBuild}
      />
    </div>
  );
}
