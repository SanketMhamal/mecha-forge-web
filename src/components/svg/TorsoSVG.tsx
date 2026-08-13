"use client";
import React, { forwardRef } from "react";
import { PartColors } from "@/types";

interface TorsoSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  colors?: PartColors;
  className?: string;
  side?: "left" | "right" | "center" | "both";
}

interface TorsoPartProps {
  colors?: PartColors;
  side?: string;
}

/* ───────────────────────────────────────────────────────────
   TORSO – STANDARD FRAME
   ─────────────────────────────────────────────────────────── */
const TorsoStandardSolid = ({ colors }: TorsoPartProps) => {
  const pri = colors?.primary || "#1d4ed8";
  const sec = colors?.secondary || "#e2e8f0";
  const acc = colors?.accent || "#fbbf24";
  
  return (
    <g>
      {/* Abdominal Frame (Secondary) */}
      <path d="M460 520 L564 520 L570 630 L564 660 L460 660 L454 630 Z" fill={sec} stroke="#222" strokeWidth="2" />
      <path d="M470 540 L554 540 L558 570 L554 600 L470 600 L466 570 Z" fill="#222" stroke="#111" />
      <path d="M480 550 L544 550 L546 590 L478 590 Z" fill={pri} stroke="#222" />

      {/* Main Chest Armor (Primary) */}
      <path d="M380 430 L644 430 L660 490 L650 560 L574 570 L512 590 L450 570 L374 560 L364 490 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M400 440 L624 440 L634 480 L512 510 L390 480 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
      
      {/* Upper Collar (Secondary) */}
      <path d="M450 430 L512 410 L574 430 L560 450 L512 440 L464 450 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      
      {/* Cockpit Block (Accent / Red in RX-78) */}
      <path d="M485 500 L539 500 L545 540 L512 560 L479 540 Z" fill={acc} stroke="#222" strokeWidth="2" />
      <polygon points="495,510 529,510 532,530 512,545 492,530" fill={pri} stroke="#222" />
      
      {/* Chest Vents (Accent) */}
      <path d="M400 480 L465 470 L460 515 L400 525 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <line x1="400" y1="495" x2="463" y2="485" stroke="#222" strokeWidth="2" />
      <line x1="400" y1="510" x2="461" y2="500" stroke="#222" strokeWidth="2" />
      
      <path d="M624 480 L559 470 L564 515 L624 525 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <line x1="624" y1="495" x2="561" y2="485" stroke="#222" strokeWidth="2" />
      <line x1="624" y1="510" x2="563" y2="500" stroke="#222" strokeWidth="2" />
      
      {/* Shoulder Mounts (Secondary) */}
      <path d="M380 430 L360 430 L350 480 L364 490 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M644 430 L664 430 L674 480 L660 490 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      
      {/* Front Skirt Base (Primary) */}
      <path d="M430 650 L594 650 L614 740 L524 730 L512 750 L500 730 L410 740 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M440 660 L510 660 L505 720 L445 725 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M584 660 L514 660 L519 720 L579 725 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      
      {/* Crotch Block (Secondary/Accent) */}
      <path d="M495 640 L529 640 L534 680 L524 740 L500 740 L490 680 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <polygon points="505,650 519,650 522,670 512,680 502,670" fill={pri} stroke="#222" />
    </g>
  );
};

const TorsoStandardBlueprint = ({ side }: TorsoPartProps) => (
  <g>
    <path d="M460 520 L564 520 L570 630 L564 660 L460 660 L454 630 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M380 430 L644 430 L660 490 L650 560 L574 570 L512 590 L450 570 L374 560 L364 490 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M400 440 L624 440 L634 480 L512 510 L390 480 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M485 500 L539 500 L545 540 L512 560 L479 540 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M400 480 L465 470 L460 515 L400 525 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M624 480 L559 470 L564 515 L624 525 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M430 650 L594 650 L614 740 L524 730 L512 750 L500 730 L410 740 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M440 660 L510 660 L505 720 L445 725 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M584 660 L514 660 L519 720 L579 725 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M495 640 L529 640 L534 680 L524 740 L500 740 L490 680 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <line x1="512" y1="400" x2="512" y2="760" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   TORSO – HEAVY FRAME
   ─────────────────────────────────────────────────────────── */
const TorsoHeavySolid = ({ colors }: TorsoPartProps) => {
  const pri = colors?.primary || "#b91c1c";
  const sec = colors?.secondary || "#475569";
  const acc = colors?.accent || "#10b981";
  
  return (
    <g>
      <path d="M440 500 L584 500 L594 650 L430 650 Z" fill={sec} stroke="#111" strokeWidth="2" />
      <path d="M350 420 L674 420 L694 480 L684 580 L594 610 L512 640 L430 610 L340 580 L330 480 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M370 435 L654 435 L664 475 L512 510 L360 475 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <circle cx="512" cy="540" r="30" fill={acc} stroke="#222" strokeWidth="2" />
      <circle cx="512" cy="540" r="18" fill={sec} />
      <circle cx="512" cy="540" r="8" fill={pri} />
      <path d="M400 490 L450 480 L455 540 L400 550 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M624 490 L574 480 L569 540 L624 550 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M400 640 L624 640 L654 750 L534 760 L512 780 L490 760 L370 750 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M420 655 L500 655 L495 720 L425 730 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <path d="M604 655 L524 655 L529 720 L599 730 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
    </g>
  );
};

const TorsoHeavyBlueprint = ({ side }: TorsoPartProps) => (
  <g>
    <path d="M350 420 L674 420 L694 480 L684 580 L594 610 L512 640 L430 610 L340 580 L330 480 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M370 435 L654 435 L664 475 L512 510 L360 475 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="512" cy="540" r="30" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="512" cy="540" r="18" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M400 490 L450 480 L455 540 L400 550 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M624 490 L574 480 L569 540 L624 550 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M400 640 L624 640 L654 750 L534 760 L512 780 L490 760 L370 750 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M420 655 L500 655 L495 720 L425 730 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M604 655 L524 655 L529 720 L599 730 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <line x1="512" y1="400" x2="512" y2="780" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   TORSO – AGILE FRAME
   ─────────────────────────────────────────────────────────── */
const TorsoAgileSolid = ({ colors }: TorsoPartProps) => {
  const pri = colors?.primary || "#1e1b4b";
  const sec = colors?.secondary || "#312e81";
  const acc = colors?.accent || "#8b5cf6";
  
  return (
    <g>
      <path d="M470 510 L554 510 L564 610 L554 640 L470 640 L460 610 Z" fill={sec} stroke="#111" strokeWidth="2" />
      <path d="M410 440 L614 440 L634 470 L624 530 L574 540 L512 560 L450 540 L400 530 L390 470 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M430 450 L594 450 L614 480 L512 500 L410 480 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M495 500 L529 500 L534 540 L529 570 L495 570 L490 540 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <path d="M450 630 L574 630 L584 710 L524 700 L512 720 L500 700 L440 710 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M460 640 L510 640 L505 690 L455 695 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M564 640 L514 640 L519 690 L569 695 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <polygon points="505,530 519,530 524,550 512,560 500,550" fill={pri} stroke="#222" />
    </g>
  );
};

const TorsoAgileBlueprint = ({ side }: TorsoPartProps) => (
  <g>
    <path d="M410 440 L614 440 L634 470 L624 530 L574 540 L512 560 L450 540 L400 530 L390 470 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M430 450 L594 450 L614 480 L512 500 L410 480 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M495 500 L529 500 L534 540 L529 570 L495 570 L490 540 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M450 630 L574 630 L584 710 L524 700 L512 720 L500 700 L440 710 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M460 640 L510 640 L505 690 L455 695 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M564 640 L514 640 L519 690 L569 695 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC<TorsoPartProps>> = {
  "torso-standard": TorsoStandardSolid,
  "torso-heavy": TorsoHeavySolid,
  "torso-agile": TorsoAgileSolid,
};

const blueprintVariants: Record<string, React.FC<TorsoPartProps>> = {
  "torso-standard": TorsoStandardBlueprint,
  "torso-heavy": TorsoHeavyBlueprint,
  "torso-agile": TorsoAgileBlueprint,
};

const TorsoSVG = forwardRef<SVGSVGElement, TorsoSVGProps>(({ variant, layer, colors, className, side = "both" }, ref) => {
  const SolidComponent = solidVariants[variant];
  const BlueprintComponent = blueprintVariants[variant];
  
  if (!SolidComponent && !BlueprintComponent) return null;
  
  return (
    <svg
      ref={ref}
      viewBox="0 0 1024 1024"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
    >
      {layer === "solid" && SolidComponent ? <SolidComponent colors={colors} side={side} /> : null}
      {layer === "blueprint" && BlueprintComponent ? <BlueprintComponent side={side} /> : null}
    </svg>
  );
});

TorsoSVG.displayName = "TorsoSVG";
export default TorsoSVG;
