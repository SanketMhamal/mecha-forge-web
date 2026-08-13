"use client";
import React, { forwardRef } from "react";

interface TorsoSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  className?: string;
}

/* ───────────────────────────────────────────────────────────
   TORSO – STANDARD FRAME
   Balanced RX-78 style chest with cockpit hatch
   ─────────────────────────────────────────────────────────── */
const TorsoStandardSolid = () => (
  <g>
    {/* Main chest plate */}
    <path d="M420 440 L604 440 L620 480 L625 560 L615 620 L590 660 L434 660 L409 620 L399 560 L404 480 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="2" />
    {/* Upper chest armor */}
    <path d="M440 440 L584 440 L600 470 L590 510 L512 520 L434 510 L424 470 Z" fill="#4a7ec8" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Cockpit hatch */}
    <path d="M485 490 L539 490 L545 520 L539 555 L485 555 L479 520 Z" fill="#1a1a2e" stroke="#555" strokeWidth="1.5" />
    <path d="M492 498 L532 498 L536 520 L532 545 L492 545 L488 520 Z" fill="#0d0d1a" stroke="#333" strokeWidth="1" />
    {/* Chest vents - left */}
    <path d="M425 470 L470 465 L468 485 L425 490 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1" />
    <path d="M425 494 L468 489 L466 505 L425 510 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1" />
    {/* Chest vents - right */}
    <path d="M599 470 L554 465 L556 485 L599 490 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1" />
    <path d="M599 494 L556 489 L558 505 L599 510 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1" />
    {/* Waist section */}
    <path d="M445 620 L579 620 L585 650 L575 670 L449 670 L439 650 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Center waist gem */}
    <path d="M500 630 L524 630 L528 645 L524 660 L500 660 L496 645 Z" fill="#33ccff" stroke="#0099cc" strokeWidth="1" />
    {/* Shoulder mounts */}
    <rect x="400" y="440" width="25" height="30" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1.5" rx="3" />
    <rect x="599" y="440" width="25" height="30" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1.5" rx="3" />
    {/* Collar armor */}
    <path d="M455 440 L512 430 L569 440 L565 450 L512 442 L459 450 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Abdominal plating */}
    <path d="M460 555 L564 555 L570 585 L564 615 L460 615 L454 585 Z" fill="#2a4a8a" stroke="#1a3060" strokeWidth="1.5" />
    <line x1="512" y1="560" x2="512" y2="610" stroke="#3a6bb5" strokeWidth="1" />
    <line x1="465" y1="585" x2="559" y2="585" stroke="#3a6bb5" strokeWidth="1" />
  </g>
);

const TorsoStandardBlueprint = () => (
  <g>
    <path d="M420 440 L604 440 L620 480 L625 560 L615 620 L590 660 L434 660 L409 620 L399 560 L404 480 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M440 440 L584 440 L600 470 L590 510 L512 520 L434 510 L424 470 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M485 490 L539 490 L545 520 L539 555 L485 555 L479 520 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M492 498 L532 498 L536 520 L532 545 L492 545 L488 520 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M425 470 L470 465 L468 485 L425 490 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M425 494 L468 489 L466 505 L425 510 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M599 470 L554 465 L556 485 L599 490 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M599 494 L556 489 L558 505 L599 510 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M445 620 L579 620 L585 650 L575 670 L449 670 L439 650 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M500 630 L524 630 L528 645 L524 660 L500 660 L496 645 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M400 440 L425 440 L425 470 L400 470 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M599 440 L624 440 L624 470 L599 470 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M455 440 L512 430 L569 440" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M460 555 L564 555 L570 585 L564 615 L460 615 L454 585 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <line x1="512" y1="560" x2="512" y2="610" stroke="#00ffff" strokeWidth="0.5" opacity="0.6" />
    <line x1="465" y1="585" x2="559" y2="585" stroke="#00ffff" strokeWidth="0.5" opacity="0.6" />
    {/* Center line */}
    <line x1="512" y1="430" x2="512" y2="670" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   TORSO – HEAVY FRAME
   Thick reinforced plating, integrated shield generators
   ─────────────────────────────────────────────────────────── */
const TorsoHeavySolid = () => (
  <g>
    {/* Main chest – wider, bulkier */}
    <path d="M405 440 L619 440 L640 485 L645 565 L632 630 L600 670 L424 670 L392 630 L379 565 L384 485 Z" fill="#8b2020" stroke="#661515" strokeWidth="2" />
    {/* Layered armor plates */}
    <path d="M420 445 L604 445 L622 478 L615 520 L512 535 L409 520 L402 478 Z" fill="#a03030" stroke="#661515" strokeWidth="1.5" />
    <path d="M435 455 L589 455 L600 480 L590 510 L512 520 L434 510 L424 480 Z" fill="#b04040" stroke="#801818" strokeWidth="1" />
    {/* Central reactor housing */}
    <path d="M478 490 L546 490 L555 530 L546 570 L478 570 L469 530 Z" fill="#1a1a2e" stroke="#555" strokeWidth="2" />
    <circle cx="512" cy="530" r="22" fill="#331111" stroke="#cc3333" strokeWidth="2" />
    <circle cx="512" cy="530" r="12" fill="#ff3333" opacity="0.8" />
    <circle cx="512" cy="530" r="6" fill="#ff8888" />
    {/* Shield generator pods – left */}
    <path d="M385 475 L415 470 L418 530 L385 535 Z" fill="#661515" stroke="#441010" strokeWidth="1.5" />
    <rect x="390" y="485" width="20" height="8" fill="#33ccff" rx="2" />
    <rect x="390" y="500" width="20" height="8" fill="#33ccff" rx="2" />
    <rect x="390" y="515" width="20" height="8" fill="#33ccff" rx="2" />
    {/* Shield generator pods – right */}
    <path d="M639 475 L609 470 L606 530 L639 535 Z" fill="#661515" stroke="#441010" strokeWidth="1.5" />
    <rect x="614" y="485" width="20" height="8" fill="#33ccff" rx="2" />
    <rect x="614" y="500" width="20" height="8" fill="#33ccff" rx="2" />
    <rect x="614" y="515" width="20" height="8" fill="#33ccff" rx="2" />
    {/* Waist */}
    <path d="M440 630 L584 630 L595 660 L580 680 L444 680 L429 660 Z" fill="#992020" stroke="#661515" strokeWidth="1.5" />
    {/* Shoulder mounts – heavy */}
    <rect x="385" y="435" width="30" height="40" fill="#a03030" stroke="#661515" strokeWidth="2" rx="4" />
    <rect x="609" y="435" width="30" height="40" fill="#a03030" stroke="#661515" strokeWidth="2" rx="4" />
    {/* Abdominal armor */}
    <path d="M455 570 L569 570 L578 600 L569 628 L455 628 L446 600 Z" fill="#661515" stroke="#441010" strokeWidth="1.5" />
  </g>
);

const TorsoHeavyBlueprint = () => (
  <g>
    <path d="M405 440 L619 440 L640 485 L645 565 L632 630 L600 670 L424 670 L392 630 L379 565 L384 485 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M420 445 L604 445 L622 478 L615 520 L512 535 L409 520 L402 478 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M435 455 L589 455 L600 480 L590 510 L512 520 L434 510 L424 480 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M478 490 L546 490 L555 530 L546 570 L478 570 L469 530 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="512" cy="530" r="22" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="512" cy="530" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M385 475 L415 470 L418 530 L385 535 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M639 475 L609 470 L606 530 L639 535 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M440 630 L584 630 L595 660 L580 680 L444 680 L429 660 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M385 435 L415 435 L415 475 L385 475 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M609 435 L639 435 L639 475 L609 475 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M455 570 L569 570 L578 600 L569 628 L455 628 L446 600 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Reactor detail lines */}
    <circle cx="512" cy="530" r="30" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.5" />
    <line x1="512" y1="490" x2="512" y2="570" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   TORSO – STEALTH FRAME
   Low-profile with angular faceted surfaces
   ─────────────────────────────────────────────────────────── */
const TorsoStealthSolid = () => (
  <g>
    {/* Main chest – angular stealth shape */}
    <path d="M435 440 L589 440 L608 475 L612 555 L604 615 L580 650 L444 650 L420 615 L412 555 L416 475 Z" fill="#2d1f4e" stroke="#1a1035" strokeWidth="2" />
    {/* Faceted upper armor */}
    <path d="M450 442 L574 442 L512 470 Z" fill="#3d2d65" stroke="#2d1f4e" strokeWidth="1" />
    <path d="M450 442 L512 470 L440 500 L420 478 Z" fill="#4a3878" stroke="#2d1f4e" strokeWidth="1" />
    <path d="M574 442 L512 470 L584 500 L604 478 Z" fill="#4a3878" stroke="#2d1f4e" strokeWidth="1" />
    {/* Stealth panel lines */}
    <path d="M440 500 L512 470 L584 500 L575 555 L512 570 L449 555 Z" fill="#3d2d65" stroke="#2d1f4e" strokeWidth="1" />
    {/* Central sensor array */}
    <path d="M495 500 L529 500 L534 530 L529 555 L495 555 L490 530 Z" fill="#0d0d1a" stroke="#7a4ad9" strokeWidth="1.5" />
    <path d="M500 510 L524 510 L527 530 L524 545 L500 545 L497 530 Z" fill="#1a0a30" stroke="#9966ff" strokeWidth="1" />
    {/* Subtle glow line */}
    <line x1="500" y1="528" x2="524" y2="528" stroke="#bb88ff" strokeWidth="2" opacity="0.8" />
    {/* Waist – narrow */}
    <path d="M458 615 L566 615 L572 642 L564 655 L460 655 L452 642 Z" fill="#1a1035" stroke="#0d0820" strokeWidth="1.5" />
    {/* Shoulder mounts – low profile */}
    <path d="M416 440 L440 435 L442 465 L416 468 Z" fill="#3d2d65" stroke="#2d1f4e" strokeWidth="1" />
    <path d="M608 440 L584 435 L582 465 L608 468 Z" fill="#3d2d65" stroke="#2d1f4e" strokeWidth="1" />
    {/* Abdominal – minimal */}
    <path d="M465 570 L559 570 L564 595 L559 612 L465 612 L460 595 Z" fill="#2d1f4e" stroke="#1a1035" strokeWidth="1" />
    {/* ECM emitter dots */}
    <circle cx="445" cy="510" r="3" fill="#9966ff" opacity="0.8" />
    <circle cx="579" cy="510" r="3" fill="#9966ff" opacity="0.8" />
  </g>
);

const TorsoStealthBlueprint = () => (
  <g>
    <path d="M435 440 L589 440 L608 475 L612 555 L604 615 L580 650 L444 650 L420 615 L412 555 L416 475 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M450 442 L574 442 L512 470 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M450 442 L512 470 L440 500 L420 478 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M574 442 L512 470 L584 500 L604 478 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M440 500 L512 470 L584 500 L575 555 L512 570 L449 555 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M495 500 L529 500 L534 530 L529 555 L495 555 L490 530 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M500 510 L524 510 L527 530 L524 545 L500 545 L497 530 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M458 615 L566 615 L572 642 L564 655 L460 655 L452 642 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M416 440 L440 435 L442 465 L416 468 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M608 440 L584 435 L582 465 L608 468 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M465 570 L559 570 L564 595 L559 612 L465 612 L460 595 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="445" cy="510" r="3" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="579" cy="510" r="3" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Stealth geometry reference lines */}
    <line x1="512" y1="440" x2="512" y2="655" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.3" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC> = {
  "torso-standard": TorsoStandardSolid,
  "torso-heavy": TorsoHeavySolid,
  "torso-stealth": TorsoStealthSolid,
};

const blueprintVariants: Record<string, React.FC> = {
  "torso-standard": TorsoStandardBlueprint,
  "torso-heavy": TorsoHeavyBlueprint,
  "torso-stealth": TorsoStealthBlueprint,
};

const TorsoSVG = forwardRef<SVGSVGElement, TorsoSVGProps>(({ variant, layer, className }, ref) => {
  const Component = layer === "solid" ? solidVariants[variant] : blueprintVariants[variant];
  if (!Component) return null;
  return (
    <svg
      ref={ref}
      viewBox="0 0 1024 1024"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
    >
      <Component />
    </svg>
  );
});

TorsoSVG.displayName = "TorsoSVG";
export default TorsoSVG;
