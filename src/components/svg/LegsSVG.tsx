"use client";
import React, { forwardRef } from "react";
import { PartColors } from "@/types";

interface LegsSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  colors?: PartColors;
  className?: string;
}

interface LegsPartProps {
  colors?: PartColors;
  side?: "left" | "right" | "center" | "both";
}

/* ───────────────────────────────────────────────────────────
   LEGS – BIPEDAL (Gundam style)
   ─────────────────────────────────────────────────────────── */
const LegsBipedalSolid = ({ colors, side = "both" }: LegsPartProps) => {
  const pri = colors?.primary || "#e2e8f0";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#1d4ed8";
  
  return (
    <g>
      {/* Left Leg */}
      {(side === "left" || side === "both") && (
        <g>
          <path d="M420 740 L490 740 L470 780 L440 780 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="455" cy="770" r="15" fill={pri} stroke="#222" strokeWidth="1.5" />
          <path d="M420 780 L490 780 L470 880 L420 880 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M430 790 L480 790 L465 850 L430 850 Z" fill="#d1d5db" stroke="#222" strokeWidth="1" />
          <path d="M410 880 L480 880 L490 920 L400 920 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="445" cy="900" r="12" fill={acc} stroke="#222" />
          <path d="M430 880 L460 880 L460 920 L430 920 Z" fill={pri} stroke="#222" />
          <path d="M390 920 L500 920 L510 1020 L460 1080 L420 1080 L380 1020 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M400 930 L490 930 L495 1010 L455 1060 L425 1060 L395 1010 Z" fill="#d1d5db" stroke="#222" strokeWidth="1.5" />
          <path d="M380 950 L410 950 L410 1000 L370 1000 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
          <path d="M430 1080 L450 1080 L460 1100 L420 1100 Z" fill={sec} stroke="#222" />
          <path d="M380 1120 L470 1120 L480 1100 L440 1090 L390 1090 Z" fill={acc} stroke="#222" strokeWidth="2" />
          <path d="M390 1130 L460 1130 L450 1120 L400 1120 Z" fill={sec} stroke="#222" />
        </g>
      )}
      
      {/* Right Leg */}
      {(side === "right" || side === "both") && (
        <g>
          <path d="M604 740 L534 740 L554 780 L584 780 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="569" cy="770" r="15" fill={pri} stroke="#222" strokeWidth="1.5" />
          <path d="M604 780 L534 780 L554 880 L604 880 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M594 790 L544 790 L559 850 L594 850 Z" fill="#d1d5db" stroke="#222" strokeWidth="1" />
          <path d="M614 880 L544 880 L534 920 L624 920 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="579" cy="900" r="12" fill={acc} stroke="#222" />
          <path d="M594 880 L564 880 L564 920 L594 920 Z" fill={pri} stroke="#222" />
          <path d="M634 920 L524 920 L514 1020 L564 1080 L604 1080 L644 1020 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M624 930 L534 930 L529 1010 L569 1060 L599 1060 L629 1010 Z" fill="#d1d5db" stroke="#222" strokeWidth="1.5" />
          <path d="M644 950 L614 950 L614 1000 L654 1000 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
          <path d="M594 1080 L574 1080 L564 1100 L604 1100 Z" fill={sec} stroke="#222" />
          <path d="M644 1120 L554 1120 L544 1100 L584 1090 L634 1090 Z" fill={acc} stroke="#222" strokeWidth="2" />
          <path d="M634 1130 L564 1130 L574 1120 L624 1120 Z" fill={sec} stroke="#222" />
        </g>
      )}
    </g>
  );
};

const LegsBipedalBlueprint = ({ side = "both" }: LegsPartProps) => (
  <g>
    {(side === "left" || side === "both") && (
      <>
        <path d="M420 740 L490 740 L470 780 L420 780 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M420 780 L490 780 L470 880 L420 880 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <circle cx="445" cy="900" r="12" fill="none" stroke="#00ffff" />
        <path d="M390 920 L500 920 L510 1020 L460 1080 L420 1080 L380 1020 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M380 1120 L470 1120 L480 1100 L440 1090 L390 1090 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <path d="M604 740 L534 740 L554 780 L604 780 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M604 780 L534 780 L554 880 L604 880 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <circle cx="579" cy="900" r="12" fill="none" stroke="#00ffff" />
        <path d="M634 920 L524 920 L514 1020 L564 1080 L604 1080 L644 1020 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M644 1120 L554 1120 L544 1100 L584 1090 L634 1090 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {/* Center alignment line */}
    {side === "both" && (
      <line x1="512" y1="740" x2="512" y2="1140" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
    )}
  </g>
);

/* ───────────────────────────────────────────────────────────
   LEGS – TANK TREADS
   ─────────────────────────────────────────────────────────── */
const LegsTankSolid = ({ colors, side = "both" }: LegsPartProps) => {
  const pri = colors?.primary || "#475569";
  const sec = colors?.secondary || "#0f172a";
  const acc = colors?.accent || "#b91c1c";
  
  return (
    <g>
      {(side === "center" || side === "both") && (
        <path d="M400 740 L624 740 L644 800 L380 800 Z" fill={pri} stroke="#222" strokeWidth="2" />
      )}
      
      {/* Left Tread */}
      {(side === "left" || side === "both") && (
        <g>
          <rect x="330" y="800" width="120" height="250" rx="30" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M350 820 L430 820 L430 1030 L350 1030 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
          <circle cx="390" cy="850" r="15" fill={acc} stroke="#222" />
          <circle cx="390" cy="1000" r="15" fill={acc} stroke="#222" />
          <path d="M320 830 L340 830 L340 850 L320 850 Z" fill="#222" />
          <path d="M320 870 L340 870 L340 890 L320 890 Z" fill="#222" />
          <path d="M320 910 L340 910 L340 930 L320 930 Z" fill="#222" />
          <path d="M320 950 L340 950 L340 970 L320 970 Z" fill="#222" />
          <path d="M320 990 L340 990 L340 1010 L320 1010 Z" fill="#222" />
        </g>
      )}
      
      {/* Right Tread */}
      {(side === "right" || side === "both") && (
        <g>
          <rect x="574" y="800" width="120" height="250" rx="30" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M594 820 L674 820 L674 1030 L594 1030 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
          <circle cx="634" cy="850" r="15" fill={acc} stroke="#222" />
          <circle cx="634" cy="1000" r="15" fill={acc} stroke="#222" />
          <path d="M684 830 L704 830 L704 850 L684 850 Z" fill="#222" />
          <path d="M684 870 L704 870 L704 890 L684 890 Z" fill="#222" />
          <path d="M684 910 L704 910 L704 930 L684 930 Z" fill="#222" />
          <path d="M684 950 L704 950 L704 970 L684 970 Z" fill="#222" />
          <path d="M684 990 L704 990 L704 1010 L684 1010 Z" fill="#222" />
        </g>
      )}
    </g>
  );
};

const LegsTankBlueprint = ({ side = "both" }: LegsPartProps) => (
  <g>
    {(side === "center" || side === "both") && (
      <path d="M400 740 L624 740 L644 800 L380 800 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    )}
    
    {(side === "left" || side === "both") && (
      <>
        <rect x="330" y="800" width="120" height="250" rx="30" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M350 820 L430 820 L430 1030 L350 1030 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <circle cx="390" cy="850" r="15" fill="none" stroke="#00ffff" />
        <circle cx="390" cy="1000" r="15" fill="none" stroke="#00ffff" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <rect x="574" y="800" width="120" height="250" rx="30" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M594 820 L674 820 L674 1030 L594 1030 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <circle cx="634" cy="850" r="15" fill="none" stroke="#00ffff" />
        <circle cx="634" cy="1000" r="15" fill="none" stroke="#00ffff" />
      </>
    )}
  </g>
);

/* ───────────────────────────────────────────────────────────
   LEGS – HOVER TYPE
   ─────────────────────────────────────────────────────────── */
const LegsHoverSolid = ({ colors, side = "both" }: LegsPartProps) => {
  const pri = colors?.primary || "#0f766e";
  const sec = colors?.secondary || "#134e4a";
  const acc = colors?.accent || "#2dd4bf";
  
  return (
    <g>
      {(side === "left" || side === "both") && (
        <g>
          <path d="M420 740 L490 740 L470 820 L400 820 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M360 820 L480 820 L500 950 L440 1000 L340 950 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M390 850 L450 850 L460 920 L420 950 L380 920 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
          <circle cx="420" cy="980" r="15" fill={acc} stroke="#222" />
        </g>
      )}
      
      {(side === "right" || side === "both") && (
        <g>
          <path d="M604 740 L534 740 L554 820 L624 820 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M664 820 L544 820 L524 950 L584 1000 L684 950 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M634 850 L574 850 L564 920 L604 950 L644 920 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
          <circle cx="604" cy="980" r="15" fill={acc} stroke="#222" />
        </g>
      )}
    </g>
  );
};

const LegsHoverBlueprint = ({ side = "both" }: LegsPartProps) => (
  <g>
    {(side === "left" || side === "both") && (
      <>
        <path d="M420 740 L490 740 L470 820 L400 820 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M360 820 L480 820 L500 950 L440 1000 L340 950 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M390 850 L450 850 L460 920 L420 950 L380 920 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <path d="M604 740 L534 740 L554 820 L624 820 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M664 820 L544 820 L524 950 L584 1000 L684 950 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M634 850 L574 850 L564 920 L604 950 L644 920 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC<LegsPartProps>> = {
  "legs-bipedal": LegsBipedalSolid,
  "legs-tank": LegsTankSolid,
  "legs-hover": LegsHoverSolid,
};

const blueprintVariants: Record<string, React.FC<LegsPartProps>> = {
  "legs-bipedal": LegsBipedalBlueprint,
  "legs-tank": LegsTankBlueprint,
  "legs-hover": LegsHoverBlueprint,
};

const LegsSVG = forwardRef<HTMLDivElement, LegsSVGProps>(({ variant, layer, colors, className }, ref) => {
  const SolidComponent = solidVariants[variant];
  const BlueprintComponent = blueprintVariants[variant];
  
  if (!SolidComponent && !BlueprintComponent) return null;
  
  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transformStyle: "preserve-3d" }}
    >
      {/* Left Leg Layer (Foreground) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(50px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="left" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="left" /> : null}
      </svg>
      
      {/* Center Layer for shared components (e.g., Tank crotch plate) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(0px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="center" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="center" /> : null}
      </svg>

      {/* Right Leg Layer (Background) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(-40px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="right" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="right" /> : null}
      </svg>
    </div>
  );
});

LegsSVG.displayName = "LegsSVG";
export default LegsSVG;
