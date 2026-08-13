"use client";
import React, { forwardRef } from "react";
import { PartColors } from "@/types";

interface ArmsSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  colors?: PartColors;
  className?: string;
}

interface ArmsPartProps {
  colors?: PartColors;
  side?: "left" | "right" | "both";
}

/* ───────────────────────────────────────────────────────────
   ARMS – BALANCED
   ─────────────────────────────────────────────────────────── */
const ArmsBalancedSolid = ({ colors, side = "both" }: ArmsPartProps) => {
  const pri = colors?.primary || "#e2e8f0";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#1d4ed8";
  
  return (
    <g>
      {(side === "left" || side === "both") && (
        <g>
          <path d="M220 380 L350 380 L360 410 L340 450 L310 490 L240 490 L210 440 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M235 395 L335 395 L340 415 L320 440 L245 440 L230 420 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
          <circle cx="340" cy="460" r="25" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="340" cy="460" r="12" fill={acc} />
          <path d="M315 470 L365 470 L350 540 L310 540 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="330" cy="550" r="20" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M310 550 L350 550 L365 670 L330 710 L295 670 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M320 570 L340 570 L350 650 L330 680 L310 650 Z" fill={sec} stroke="#222" strokeWidth="1" />
          <path d="M310 710 L350 710 L345 740 L315 740 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M315 740 L345 740 L350 780 L310 780 Z" fill="#333" stroke="#111" strokeWidth="1.5" />
          <path d="M310 780 L320 810 L325 800 L325 780" fill="#333" stroke="#111" />
          <path d="M325 780 L335 810 L340 800 L340 780" fill="#333" stroke="#111" />
          <path d="M340 780 L350 810 L355 800 L350 780" fill="#333" stroke="#111" />
        </g>
      )}
      
      {(side === "right" || side === "both") && (
        <g>
          <path d="M804 380 L674 380 L664 410 L684 450 L714 490 L784 490 L814 440 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M789 395 L689 395 L684 415 L704 440 L779 440 L794 420 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
          <circle cx="684" cy="460" r="25" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="684" cy="460" r="12" fill={acc} />
          <path d="M709 470 L659 470 L674 540 L714 540 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="694" cy="550" r="20" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M714 550 L674 550 L659 670 L694 710 L729 670 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M704 570 L684 570 L674 650 L694 680 L714 650 Z" fill={sec} stroke="#222" strokeWidth="1" />
          <path d="M714 710 L674 710 L679 740 L709 740 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <path d="M709 740 L679 740 L674 780 L714 780 Z" fill="#333" stroke="#111" strokeWidth="1.5" />
          <path d="M714 780 L704 810 L699 800 L699 780" fill="#333" stroke="#111" />
          <path d="M699 780 L689 810 L684 800 L684 780" fill="#333" stroke="#111" />
          <path d="M684 780 L674 810 L669 800 L674 780" fill="#333" stroke="#111" />
        </g>
      )}
    </g>
  );
};

const ArmsBalancedBlueprint = ({ side = "both" }: ArmsPartProps) => (
  <g>
    {(side === "left" || side === "both") && (
      <>
        <path d="M220 380 L350 380 L360 410 L340 450 L310 490 L240 490 L210 440 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M235 395 L335 395 L340 415 L320 440 L245 440 L230 420 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
        <circle cx="340" cy="460" r="25" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M315 470 L365 470 L350 540 L310 540 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <circle cx="330" cy="550" r="20" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M310 550 L350 550 L365 670 L330 710 L295 670 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M310 710 L350 710 L345 740 L315 740 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <path d="M804 380 L674 380 L664 410 L684 450 L714 490 L784 490 L814 440 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M789 395 L689 395 L684 415 L704 440 L779 440 L794 420 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
        <circle cx="684" cy="460" r="25" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M709 470 L659 470 L674 540 L714 540 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <circle cx="694" cy="550" r="20" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M714 550 L674 550 L659 670 L694 710 L729 670 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
      </>
    )}
  </g>
);

/* ───────────────────────────────────────────────────────────
   ARMS – CANNON
   ─────────────────────────────────────────────────────────── */
const ArmsCannonSolid = ({ colors, side = "both" }: ArmsPartProps) => {
  const pri = colors?.primary || "#b91c1c";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#ef4444";
  
  return (
    <g>
      {(side === "left" || side === "both") && (
        <g>
          <path d="M200 370 L350 370 L360 420 L320 480 L230 480 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="340" cy="450" r="25" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M315 470 L365 470 L350 520 L310 520 Z" fill={sec} stroke="#222" />
          <path d="M290 520 L370 520 L380 650 L340 700 L280 650 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <rect x="295" y="700" width="15" height="60" fill={sec} stroke="#222" strokeWidth="1.5" />
          <rect x="330" y="700" width="15" height="60" fill={sec} stroke="#222" strokeWidth="1.5" />
          <rect x="290" y="750" width="25" height="10" fill={acc} stroke="#222" strokeWidth="1.5" />
          <rect x="325" y="750" width="25" height="10" fill={acc} stroke="#222" strokeWidth="1.5" />
        </g>
      )}
      
      {(side === "right" || side === "both") && (
        <g>
          <path d="M824 370 L674 370 L664 420 L704 480 L794 480 Z" fill={sec} stroke="#222" strokeWidth="2" />
          <circle cx="684" cy="450" r="25" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M709 470 L659 470 L674 520 L714 520 Z" fill={sec} stroke="#222" />
          <path d="M734 520 L654 520 L644 650 L684 700 L744 650 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <rect x="714" y="700" width="15" height="60" fill={sec} stroke="#222" strokeWidth="1.5" />
          <rect x="679" y="700" width="15" height="60" fill={sec} stroke="#222" strokeWidth="1.5" />
          <rect x="709" y="750" width="25" height="10" fill={acc} stroke="#222" strokeWidth="1.5" />
          <rect x="674" y="750" width="25" height="10" fill={acc} stroke="#222" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
};

const ArmsCannonBlueprint = ({ side = "both" }: ArmsPartProps) => (
  <g>
    {(side === "left" || side === "both") && (
      <>
        <path d="M200 370 L350 370 L360 420 L320 480 L230 480 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M290 520 L370 520 L380 650 L340 700 L280 650 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <rect x="295" y="700" width="15" height="60" fill="none" stroke="#00ffff" strokeWidth="1" />
        <rect x="330" y="700" width="15" height="60" fill="none" stroke="#00ffff" strokeWidth="1" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <path d="M824 370 L674 370 L664 420 L704 480 L794 480 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M734 520 L654 520 L644 650 L684 700 L744 650 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <rect x="714" y="700" width="15" height="60" fill="none" stroke="#00ffff" strokeWidth="1" />
        <rect x="679" y="700" width="15" height="60" fill="none" stroke="#00ffff" strokeWidth="1" />
      </>
    )}
  </g>
);

/* ───────────────────────────────────────────────────────────
   ARMS – BLADE
   ─────────────────────────────────────────────────────────── */
const ArmsBladeSolid = ({ colors, side = "both" }: ArmsPartProps) => {
  const pri = colors?.primary || "#047857";
  const sec = colors?.secondary || "#064e3b";
  const acc = colors?.accent || "#34d399";
  
  return (
    <g>
      {(side === "left" || side === "both") && (
        <g>
          <path d="M240 390 L340 390 L330 460 L260 450 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M310 450 L350 450 L340 540 L310 520 Z" fill={sec} stroke="#222" />
          <path d="M290 520 L340 520 L350 630 L320 670 L280 630 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M280 600 L240 600 L220 720 L270 650 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
          <path d="M300 670 L340 670 L330 720 L310 720 Z" fill={sec} />
        </g>
      )}
      
      {(side === "right" || side === "both") && (
        <g>
          <path d="M784 390 L684 390 L694 460 L764 450 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M714 450 L674 450 L684 540 L714 520 Z" fill={sec} stroke="#222" />
          <path d="M734 520 L684 520 L674 630 L704 670 L744 630 Z" fill={pri} stroke="#222" strokeWidth="2" />
          <path d="M744 600 L784 600 L804 720 L754 650 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
          <path d="M724 670 L684 670 L694 720 L714 720 Z" fill={sec} />
        </g>
      )}
    </g>
  );
};

const ArmsBladeBlueprint = ({ side = "both" }: ArmsPartProps) => (
  <g>
    {(side === "left" || side === "both") && (
      <>
        <path d="M240 390 L340 390 L330 460 L260 450 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M290 520 L340 520 L350 630 L320 670 L280 630 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M280 600 L240 600 L220 720 L270 650 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
    
    {(side === "right" || side === "both") && (
      <>
        <path d="M784 390 L684 390 L694 460 L764 450 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
        <path d="M734 520 L684 520 L674 630 L704 670 L744 630 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
        <path d="M744 600 L784 600 L804 720 L754 650 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
      </>
    )}
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC<ArmsPartProps>> = {
  "arms-balanced": ArmsBalancedSolid,
  "arms-cannon": ArmsCannonSolid,
  "arms-blade": ArmsBladeSolid,
};

const blueprintVariants: Record<string, React.FC<ArmsPartProps>> = {
  "arms-balanced": ArmsBalancedBlueprint,
  "arms-cannon": ArmsCannonBlueprint,
  "arms-blade": ArmsBladeBlueprint,
};

const ArmsSVG = forwardRef<HTMLDivElement, ArmsSVGProps>(({ variant, layer, colors, className }, ref) => {
  const SolidComponent = solidVariants[variant];
  const BlueprintComponent = blueprintVariants[variant];
  
  if (!SolidComponent && !BlueprintComponent) return null;
  
  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transformStyle: "preserve-3d" }}
    >
      {/* Left Arm Layer (Foreground) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(80px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="left" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="left" /> : null}
      </svg>
      
      {/* Right Arm Layer (Background) */}
      <svg
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: "translateZ(-60px)" }}
      >
        {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side="right" /> : null}
        {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side="right" /> : null}
      </svg>
    </div>
  );
});

ArmsSVG.displayName = "ArmsSVG";
export default ArmsSVG;
