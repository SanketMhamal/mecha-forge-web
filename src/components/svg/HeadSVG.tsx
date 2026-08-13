"use client";
import React, { forwardRef } from "react";
import { PartColors } from "@/types";

interface HeadSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  colors?: PartColors;
  className?: string;
  side?: "left" | "right" | "center" | "both";
}

interface HeadPartProps {
  colors?: PartColors;
  side?: string;
}

/* ───────────────────────────────────────────────────────────
   HEAD – COMMAND TYPE
   Standard Gundam-style head with V-fin, faceplate, and cameras
   ─────────────────────────────────────────────────────────── */
const HeadCommandSolid = ({ colors }: HeadPartProps) => {
  const pri = colors?.primary || "#e2e8f0";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#fbbf24";
  
  return (
    <g>
      {/* Neck / Internal Frame */}
      <path d="M480 380 L544 380 L550 430 L524 450 L500 450 L474 430 Z" fill={sec} stroke="#111" strokeWidth="2" />
      <path d="M490 390 L534 390 L530 420 L494 420 Z" fill="#111" opacity="0.5" />
      
      {/* Main Helmet Base (Primary) */}
      <path d="M440 330 C440 250, 584 250, 584 330 L594 370 L564 410 L460 410 L430 370 Z" fill={pri} stroke="#222" strokeWidth="2" />
      
      {/* Helmet Top Ridge (Secondary) */}
      <path d="M480 255 L544 255 L554 310 L534 320 L490 320 L470 310 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M495 260 L529 260 L534 300 L490 300 Z" fill={pri} stroke="#222" strokeWidth="1" />
      
      {/* Side Vents (Secondary) */}
      <path d="M430 340 L450 330 L455 370 L435 380 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <line x1="435" y1="350" x2="450" y2="345" stroke="#111" strokeWidth="2" />
      <line x1="438" y1="360" x2="453" y2="355" stroke="#111" strokeWidth="2" />
      
      <path d="M594 340 L574 330 L569 370 L589 380 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <line x1="589" y1="350" x2="574" y2="345" stroke="#111" strokeWidth="2" />
      <line x1="586" y1="360" x2="571" y2="355" stroke="#111" strokeWidth="2" />

      {/* Faceplate (Primary/Secondary) */}
      <path d="M465 330 L559 330 L564 360 L549 390 L512 400 L475 390 L460 360 Z" fill="#d1d5db" stroke="#222" strokeWidth="1.5" />
      
      {/* Chin Guard (Accent) */}
      <path d="M495 385 L529 385 L539 415 L512 430 L485 415 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <polygon points="505,395 519,395 512,410" fill="#222" />
      
      {/* Visor Area (Black base) */}
      <path d="M470 340 L554 340 L559 360 L554 370 L470 370 L465 360 Z" fill="#111" stroke="#222" strokeWidth="1" />
      
      {/* Eyes (Glowing Green/Cyan) */}
      <path d="M475 348 L508 348 L510 358 L504 362 L473 358 Z" fill="#10b981" />
      <path d="M480 350 L505 350 L506 355 L478 355 Z" fill="#a7f3d0" />
      <path d="M549 348 L516 348 L514 358 L520 362 L551 358 Z" fill="#10b981" />
      <path d="M544 350 L519 350 L518 355 L546 355 Z" fill="#a7f3d0" />
      
      {/* Central Forehead Camera (Accent) */}
      <polygon points="502,295 522,295 528,320 512,330 496,320" fill={sec} stroke="#222" strokeWidth="1.5" />
      <polygon points="506,300 518,300 520,315 512,320 504,315" fill="#10b981" />
      
      {/* V-Fin (Accent) */}
      <path d="M512 320 L440 210 L455 200 L512 300 L569 200 L584 210 Z" fill={acc} stroke="#222" strokeWidth="2" />
      <polygon points="512,305 470,260 480,255 512,295" fill="#fef3c7" opacity="0.6" />
      <polygon points="512,305 554,260 544,255 512,295" fill="#fef3c7" opacity="0.6" />
      
      {/* Center Jewel on V-fin */}
      <polygon points="504,300 520,300 525,320 512,330 499,320" fill={pri} stroke="#222" strokeWidth="1" />
    </g>
  );
};

const HeadCommandBlueprint = ({ side }: HeadPartProps) => (
  <g>
    <path d="M480 380 L544 380 L550 430 L524 450 L500 450 L474 430 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M440 330 C440 250, 584 250, 584 330 L594 370 L564 410 L460 410 L430 370 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M480 255 L544 255 L554 310 L534 320 L490 320 L470 310 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M430 340 L450 330 L455 370 L435 380 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M594 340 L574 330 L569 370 L589 380 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M465 330 L559 330 L564 360 L549 390 L512 400 L475 390 L460 360 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M495 385 L529 385 L539 415 L512 430 L485 415 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M470 340 L554 340 L559 360 L554 370 L470 370 L465 360 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M475 348 L508 348 L510 358 L504 362 L473 358 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M549 348 L516 348 L514 358 L520 362 L551 358 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <polygon points="502,295 522,295 528,320 512,330 496,320" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M512 320 L440 210 L455 200 L512 300 L569 200 L584 210 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <polygon points="504,300 520,300 525,320 512,330 499,320" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Tech lines */}
    <line x1="512" y1="200" x2="512" y2="450" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.5" />
    <circle cx="512" cy="355" r="40" fill="none" stroke="#00ffff" strokeWidth="0.5" opacity="0.3" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   HEAD – SNIPER TYPE
   ─────────────────────────────────────────────────────────── */
const HeadSniperSolid = ({ colors }: HeadPartProps) => {
  const pri = colors?.primary || "#475569";
  const sec = colors?.secondary || "#0f172a";
  const acc = colors?.accent || "#ef4444";
  
  return (
    <g>
      <path d="M485 390 L539 390 L545 420 L524 440 L500 440 L479 420 Z" fill={sec} stroke="#111" strokeWidth="2" />
      <path d="M450 310 C450 240, 574 240, 574 310 L584 380 L554 410 L470 410 L440 380 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <ellipse cx="512" cy="335" rx="45" ry="35" fill={sec} stroke="#222" strokeWidth="2" />
      <rect x="460" y="325" width="104" height="20" fill="#111" rx="4" />
      <circle cx="512" cy="335" r="12" fill={acc} stroke="#222" strokeWidth="1" />
      <circle cx="512" cy="335" r="5" fill="#fca5a5" />
      <path d="M557 280 L620 250 L630 260 L570 295 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <circle cx="625" cy="255" r="8" fill={acc} stroke="#222" />
      <path d="M512 300 L502 230 L522 230 Z" fill={acc} stroke="#222" strokeWidth="1.5" />
      <path d="M475 385 L549 385 L554 415 L512 430 L470 415 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
      <line x1="490" y1="395" x2="534" y2="395" stroke="#111" strokeWidth="2" />
      <line x1="490" y1="405" x2="534" y2="405" stroke="#111" strokeWidth="2" />
    </g>
  );
};

const HeadSniperBlueprint = ({ side }: HeadPartProps) => (
  <g>
    <path d="M450 310 C450 240, 574 240, 574 310 L584 380 L554 410 L470 410 L440 380 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <ellipse cx="512" cy="335" rx="45" ry="35" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <rect x="460" y="325" width="104" height="20" fill="none" stroke="#00ffff" rx="4" />
    <circle cx="512" cy="335" r="12" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M557 280 L620 250 L630 260 L570 295 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="625" cy="255" r="8" fill="none" stroke="#00ffff" />
    <path d="M512 300 L502 230 L522 230 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M475 385 L549 385 L554 415 L512 430 L470 415 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="512" cy="335" r="60" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.4" />
    <line x1="430" y1="335" x2="594" y2="335" stroke="#00ffff" strokeWidth="0.5" opacity="0.4" />
    <line x1="512" y1="250" x2="512" y2="420" stroke="#00ffff" strokeWidth="0.5" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   HEAD – BERSERKER TYPE
   ─────────────────────────────────────────────────────────── */
const HeadBrawlerSolid = ({ colors }: HeadPartProps) => {
  const pri = colors?.primary || "#b91c1c";
  const sec = colors?.secondary || "#1e293b";
  const acc = colors?.accent || "#f59e0b";
  
  return (
    <g>
      <path d="M470 380 L554 380 L560 430 L524 455 L500 455 L464 430 Z" fill={sec} stroke="#111" strokeWidth="2" />
      <path d="M430 330 C430 260, 594 260, 594 330 L604 380 L574 420 L450 420 L420 380 Z" fill={pri} stroke="#222" strokeWidth="2" />
      <path d="M465 330 L559 330 L569 365 L560 405 L512 420 L464 405 L455 365 Z" fill={sec} stroke="#222" strokeWidth="1.5" />
      <path d="M475 345 L500 345 L505 355 L478 355 Z" fill={acc} />
      <path d="M549 345 L524 345 L519 355 L546 355 Z" fill={acc} />
      <path d="M512 315 L430 200 L450 195 L512 280 L574 195 L594 200 Z" fill={acc} stroke="#222" strokeWidth="2" />
      <path d="M512 315 L470 230 L480 225 L512 290 L544 225 L554 230 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
      <path d="M480 395 L544 395 L554 435 L512 455 L470 435 Z" fill={pri} stroke="#222" strokeWidth="1.5" />
      <polygon points="512,410 495,435 529,435" fill={sec} stroke="#222" />
    </g>
  );
};

const HeadBrawlerBlueprint = ({ side }: HeadPartProps) => (
  <g>
    <path d="M430 330 C430 260, 594 260, 594 330 L604 380 L574 420 L450 420 L420 380 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M465 330 L559 330 L569 365 L560 405 L512 420 L464 405 L455 365 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M475 345 L500 345 L505 355 L478 355 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M549 345 L524 345 L519 355 L546 355 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M512 315 L430 200 L450 195 L512 280 L574 195 L594 200 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M512 315 L470 230 L480 225 L512 290 L544 225 L554 230 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M480 395 L544 395 L554 435 L512 455 L470 435 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <polygon points="512,410 495,435 529,435" fill="none" stroke="#00ffff" />
    <line x1="512" y1="180" x2="512" y2="470" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="6 4" opacity="0.4" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC<HeadPartProps>> = {
  "head-command": HeadCommandSolid,
  "head-sniper": HeadSniperSolid,
  "head-brawler": HeadBrawlerSolid,
};

const blueprintVariants: Record<string, React.FC<HeadPartProps>> = {
  "head-command": HeadCommandBlueprint,
  "head-sniper": HeadSniperBlueprint,
  "head-brawler": HeadBrawlerBlueprint,
};

const HeadSVG = forwardRef<SVGSVGElement, HeadSVGProps>(({ variant, layer, colors, className, side = "both" }, ref) => {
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

HeadSVG.displayName = "HeadSVG";
export default HeadSVG;
