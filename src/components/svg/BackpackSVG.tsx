"use client";
import React, { forwardRef } from "react";
import { PartColors } from "@/types";

interface BackpackSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  colors?: PartColors;
  className?: string;
}

interface BackpackPartProps {
  colors?: PartColors;
  side?: "left" | "right" | "center" | "both";
}

/* ───────────────────────────────────────────────────────────
   BACKPACK – FLIGHT
   ─────────────────────────────────────────────────────────── */
const BackpackFlightSolid = ({ colors, side = "both" }: BackpackPartProps) => {
  const pri = colors?.primary || "#1d4ed8";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#ef4444";
  
  return (
    <g>
      {/* Central Booster Block */}
      {(side === "center" || side === "both") && (
        <g>
          <path d="M450 350 L574 350 L584 450 L564 550 L460 550 L440 450 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M470 380 L554 380 L564 430 L554 480 L470 480 L460 430 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
          <path d="M470 550 L460 580 L500 590 L510 550 Z" fill={sec} stroke="#222" />
          <path d="M554 550 L564 580 L524 590 L514 550 Z" fill={sec} stroke="#222" />
        </g>
      )}
      
      {/* Left Wing Binder */}
      {(side === "left" || side === "both") && (
        <g>
          <path d="M440 370 L300 150 L250 160 L380 430 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M380 430 L250 160 L220 200 L320 500 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
          <path d="M250 220 L150 400 L180 450 L280 320 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
        </g>
      )}
      
      {/* Right Wing Binder */}
      {(side === "right" || side === "both") && (
        <g>
          <path d="M584 370 L724 150 L774 160 L644 430 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M644 430 L774 160 L804 200 L704 500 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
          <path d="M774 220 L874 400 L844 450 L744 320 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
};

const BackpackFlightBlueprint = ({ side = "both" }: BackpackPartProps) => (
  <g>
    {(side === "center" || side === "both") && (
      <>
        <path d="M450 350 L574 350 L584 450 L564 550 L460 550 L440 450 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M470 380 L554 380 L564 430 L554 480 L470 480 L460 430 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "left" || side === "both") && (
      <>
        <path d="M440 370 L300 150 L250 160 L380 430 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M380 430 L250 160 L220 200 L320 500 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <path d="M584 370 L724 150 L774 160 L644 430 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M644 430 L774 160 L804 200 L704 500 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
  </g>
);

/* ───────────────────────────────────────────────────────────
   BACKPACK – ARTILLERY
   ─────────────────────────────────────────────────────────── */
const BackpackArtillerySolid = ({ colors, side = "both" }: BackpackPartProps) => {
  const pri = colors?.primary || "#475569";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#f59e0b";
  
  return (
    <g>
      {(side === "center" || side === "both") && (
        <path d="M420 320 L604 320 L624 450 L604 550 L420 550 L400 450 Z" fill={pri} stroke="#222" strokeWidth="2" />
      )}
      
      {/* Left Cannon & Ammo */}
      {(side === "left" || side === "both") && (
        <g>
          <rect x="360" y="100" width="40" height="250" fill={sec} stroke="#222" strokeWidth="2" />
          <rect x="350" y="80" width="60" height="40" fill={acc} stroke="#222" strokeWidth="2" />
          <circle cx="380" cy="450" r="40" fill={sec} stroke="#222" strokeWidth="2" />
        </g>
      )}
      
      {/* Right Cannon & Ammo */}
      {(side === "right" || side === "both") && (
        <g>
          <rect x="624" y="100" width="40" height="250" fill={sec} stroke="#222" strokeWidth="2" />
          <rect x="614" y="80" width="60" height="40" fill={acc} stroke="#222" strokeWidth="2" />
          <circle cx="644" cy="450" r="40" fill={sec} stroke="#222" strokeWidth="2" />
        </g>
      )}
    </g>
  );
};

const BackpackArtilleryBlueprint = ({ side = "both" }: BackpackPartProps) => (
  <g>
    {(side === "center" || side === "both") && (
      <path d="M420 320 L604 320 L624 450 L604 550 L420 550 L400 450 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    )}
    
    {(side === "left" || side === "both") && (
      <>
        <rect x="360" y="100" width="40" height="250" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <rect x="350" y="80" width="60" height="40" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <circle cx="380" cy="450" r="40" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <rect x="624" y="100" width="40" height="250" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <rect x="614" y="80" width="60" height="40" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <circle cx="644" cy="450" r="40" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
  </g>
);

/* ───────────────────────────────────────────────────────────
   BACKPACK – STEALTH
   ─────────────────────────────────────────────────────────── */
const BackpackStealthSolid = ({ colors, side = "both" }: BackpackPartProps) => {
  const pri = colors?.primary || "#1e1b4b";
  const sec = colors?.secondary || "#312e81";
  const acc = colors?.accent || "#8b5cf6";
  
  return (
    <g>
      {(side === "center" || side === "both") && (
        <g>
          <path d="M430 350 L594 350 L634 500 L594 550 L430 550 L390 500 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <polygon points="460,380 564,380 584,450 564,520 460,520 440,450" fill={sec} stroke="#222" />
        </g>
      )}
      
      {(side === "left" || side === "both") && (
        <path d="M390 400 L250 450 L280 550 L390 500 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      )}
      
      {(side === "right" || side === "both") && (
        <path d="M634 400 L774 450 L744 550 L634 500 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      )}
    </g>
  );
};

const BackpackStealthBlueprint = ({ side = "both" }: BackpackPartProps) => (
  <g>
    {(side === "center" || side === "both") && (
      <>
        <path d="M430 350 L594 350 L634 500 L594 550 L430 550 L390 500 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <polygon points="460,380 564,380 584,450 564,520 460,520 440,450" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "left" || side === "both") && (
      <path d="M390 400 L250 450 L280 550 L390 500 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    )}
    
    {(side === "right" || side === "both") && (
      <path d="M634 400 L774 450 L744 550 L634 500 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    )}
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC<BackpackPartProps>> = {
  "backpack-flight": BackpackFlightSolid,
  "backpack-artillery": BackpackArtillerySolid,
  "backpack-stealth": BackpackStealthSolid,
};

const blueprintVariants: Record<string, React.FC<BackpackPartProps>> = {
  "backpack-flight": BackpackFlightBlueprint,
  "backpack-artillery": BackpackArtilleryBlueprint,
  "backpack-stealth": BackpackStealthBlueprint,
};

const BackpackSVG = forwardRef<HTMLDivElement, BackpackSVGProps>(({ variant, layer, colors, className }, ref) => {
  const SolidComponent = solidVariants[variant];
  const BlueprintComponent = blueprintVariants[variant];
  
  if (!SolidComponent && !BlueprintComponent) return null;
  
  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transformStyle: "preserve-3d" }}
    >
      {/* Left Wing Layer (Foregroundish depending on rotation) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(30px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="left" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="left" /> : null}
      </svg>
      
      {/* Center Layer (Deep Background) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(0px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="center" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="center" /> : null}
      </svg>

      {/* Right Wing Layer (Even deeper background) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(-80px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="right" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="right" /> : null}
      </svg>
    </div>
  );
});

BackpackSVG.displayName = "BackpackSVG";
export default BackpackSVG;
