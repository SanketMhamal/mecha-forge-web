"use client";
import React, { forwardRef } from "react";

interface LegsSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  className?: string;
}

/* ───────────────────────────────────────────────────────────
   LEGS – BIPEDAL
   Standard humanoid legs with thruster joints
   ─────────────────────────────────────────────────────────── */
const LegsBipedalSolid = () => (
  <g>
    {/* === LEFT LEG === */}
    {/* Hip joint */}
    <path d="M455 670 L510 665 L512 695 L458 700 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Upper thigh armor */}
    <path d="M448 700 L505 695 L510 760 L455 770 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="2" />
    {/* Thigh detail */}
    <path d="M452 715 L498 712 L496 750 L452 755 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Knee joint */}
    <circle cx="480" cy="778" r="16" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    <circle cx="480" cy="778" r="8" fill="#8090a8" />
    {/* Knee guard */}
    <path d="M462 765 L498 762 L500 778 L498 790 L462 792 L460 778 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Lower leg */}
    <path d="M458 794 L502 790 L508 870 L465 875 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="2" />
    {/* Shin armor */}
    <path d="M454 810 L495 806 L494 855 L454 860 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Ankle */}
    <circle cx="485" cy="880" r="10" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Foot */}
    <path d="M455 890 L515 886 L525 905 L520 920 L445 925 L440 910 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="2" />
    {/* Foot sole */}
    <path d="M445 920 L520 916 L525 930 L440 935 Z" fill="#2a4a8a" stroke="#1a3060" strokeWidth="1" />
    {/* Thruster vent */}
    <rect x="460" y="855" width="15" height="8" fill="#ffd700" rx="2" />

    {/* === RIGHT LEG === */}
    <path d="M569 670 L514 665 L512 695 L566 700 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    <path d="M576 700 L519 695 L514 760 L569 770 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="2" />
    <path d="M572 715 L526 712 L528 750 L572 755 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1" />
    <circle cx="544" cy="778" r="16" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    <circle cx="544" cy="778" r="8" fill="#8090a8" />
    <path d="M562 765 L526 762 L524 778 L526 790 L562 792 L564 778 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1.5" />
    <path d="M566 794 L522 790 L516 870 L559 875 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="2" />
    <path d="M570 810 L529 806 L530 855 L570 860 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1" />
    <circle cx="539" cy="880" r="10" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    <path d="M569 890 L509 886 L499 905 L504 920 L579 925 L584 910 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="2" />
    <path d="M579 920 L504 916 L499 930 L584 935 Z" fill="#2a4a8a" stroke="#1a3060" strokeWidth="1" />
    <rect x="549" y="855" width="15" height="8" fill="#ffd700" rx="2" />
  </g>
);

const LegsBipedalBlueprint = () => (
  <g>
    {/* Left leg */}
    <path d="M455 670 L510 665 L512 695 L458 700 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M448 700 L505 695 L510 760 L455 770 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="480" cy="778" r="16" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M462 765 L498 762 L500 778 L498 790 L462 792 L460 778 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M458 794 L502 790 L508 870 L465 875 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="485" cy="880" r="10" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M455 890 L515 886 L525 905 L520 920 L445 925 L440 910 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M445 920 L520 916 L525 930 L440 935 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Right leg */}
    <path d="M569 670 L514 665 L512 695 L566 700 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M576 700 L519 695 L514 760 L569 770 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="544" cy="778" r="16" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M562 765 L526 762 L524 778 L526 790 L562 792 L564 778 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M566 794 L522 790 L516 870 L559 875 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="539" cy="880" r="10" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M569 890 L509 886 L499 905 L504 920 L579 925 L584 910 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M579 920 L504 916 L499 930 L584 935 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Joint reference lines */}
    <circle cx="480" cy="778" r="8" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 2" />
    <circle cx="544" cy="778" r="8" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 2" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   LEGS – TANK TREADS
   Heavy tracked platform for maximum stability
   ─────────────────────────────────────────────────────────── */
const LegsTankSolid = () => (
  <g>
    {/* Hip connector */}
    <path d="M440 670 L584 665 L590 700 L435 705 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Central base */}
    <path d="M435 705 L589 700 L595 760 L430 765 Z" fill="#8b2020" stroke="#661515" strokeWidth="2" />
    {/* Skirt armor */}
    <path d="M430 760 L595 755 L600 790 L425 795 Z" fill="#992020" stroke="#661515" strokeWidth="1.5" />

    {/* === LEFT TREAD === */}
    <path d="M390 795 L500 790 L505 910 L385 915 Z" fill="#555" stroke="#333" strokeWidth="2" />
    {/* Tread plates */}
    <rect x="392" y="810" width="108" height="8" fill="#444" rx="1" />
    <rect x="392" y="825" width="108" height="8" fill="#444" rx="1" />
    <rect x="392" y="840" width="108" height="8" fill="#444" rx="1" />
    <rect x="392" y="855" width="108" height="8" fill="#444" rx="1" />
    <rect x="392" y="870" width="108" height="8" fill="#444" rx="1" />
    <rect x="392" y="885" width="108" height="8" fill="#444" rx="1" />
    {/* Drive wheels */}
    <circle cx="415" cy="805" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <circle cx="475" cy="805" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <circle cx="415" cy="905" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <circle cx="475" cy="905" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    {/* Armor plate on tread */}
    <path d="M395 830 L498 826 L498 875 L395 880 Z" fill="#992020" stroke="#661515" strokeWidth="1" />

    {/* === RIGHT TREAD === */}
    <path d="M634 795 L524 790 L519 910 L639 915 Z" fill="#555" stroke="#333" strokeWidth="2" />
    <rect x="524" y="810" width="108" height="8" fill="#444" rx="1" />
    <rect x="524" y="825" width="108" height="8" fill="#444" rx="1" />
    <rect x="524" y="840" width="108" height="8" fill="#444" rx="1" />
    <rect x="524" y="855" width="108" height="8" fill="#444" rx="1" />
    <rect x="524" y="870" width="108" height="8" fill="#444" rx="1" />
    <rect x="524" y="885" width="108" height="8" fill="#444" rx="1" />
    <circle cx="549" cy="805" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <circle cx="609" cy="805" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <circle cx="549" cy="905" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <circle cx="609" cy="905" r="12" fill="#666" stroke="#444" strokeWidth="2" />
    <path d="M526" y="830" width="108" d="M526 830 L630 826 L630 875 L526 880 Z" fill="#992020" stroke="#661515" strokeWidth="1" />
  </g>
);

const LegsTankBlueprint = () => (
  <g>
    <path d="M440 670 L584 665 L590 700 L435 705 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M435 705 L589 700 L595 760 L430 765 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M430 760 L595 755 L600 790 L425 795 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Left tread */}
    <path d="M390 795 L500 790 L505 910 L385 915 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="415" cy="805" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="475" cy="805" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="415" cy="905" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="475" cy="905" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M395 830 L498 826 L498 875 L395 880 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Right tread */}
    <path d="M634 795 L524 790 L519 910 L639 915 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="549" cy="805" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="609" cy="805" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="549" cy="905" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="609" cy="905" r="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M526 830 L630 826 L630 875 L526 880 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Tread line markers */}
    <line x1="390" y1="850" x2="500" y2="848" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="6 3" opacity="0.5" />
    <line x1="524" y1="850" x2="634" y2="848" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="6 3" opacity="0.5" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   LEGS – HOVER
   Anti-gravity repulsor units
   ─────────────────────────────────────────────────────────── */
const LegsHoverSolid = () => (
  <g>
    {/* Hip connector */}
    <path d="M450 670 L574 665 L580 700 L445 705 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Central skirt */}
    <path d="M440 705 L584 700 L590 750 L435 755 Z" fill="#2a8a8a" stroke="#1a5555" strokeWidth="2" />
    {/* Skirt fins */}
    <path d="M435 750 L480 748 L475 780 L430 782 Z" fill="#33aaaa" stroke="#1a5555" strokeWidth="1" />
    <path d="M544 748 L589 746 L594 778 L549 780 Z" fill="#33aaaa" stroke="#1a5555" strokeWidth="1" />

    {/* === LEFT HOVER POD === */}
    <ellipse cx="460" cy="810" rx="40" ry="18" fill="#1a5555" stroke="#0d3333" strokeWidth="2" />
    <ellipse cx="460" cy="810" rx="28" ry="12" fill="#2a8a8a" stroke="#1a5555" strokeWidth="1" />
    {/* Repulsor glow */}
    <ellipse cx="460" cy="825" rx="32" ry="8" fill="#00ffff" opacity="0.3" />
    <ellipse cx="460" cy="825" rx="22" ry="5" fill="#00ffff" opacity="0.5" />
    <ellipse cx="460" cy="825" rx="12" ry="3" fill="#88ffff" opacity="0.7" />
    {/* Hover pod thruster rings */}
    <ellipse cx="460" cy="835" rx="35" ry="6" fill="none" stroke="#00cccc" strokeWidth="1" opacity="0.4" />
    <ellipse cx="460" cy="845" rx="30" ry="5" fill="none" stroke="#00cccc" strokeWidth="0.8" opacity="0.3" />
    {/* Stabilizer fins */}
    <path d="M425 795 L418 780 L428 785 L435 800 Z" fill="#33aaaa" stroke="#1a5555" strokeWidth="1" />
    <path d="M495 795 L502 780 L492 785 L485 800 Z" fill="#33aaaa" stroke="#1a5555" strokeWidth="1" />

    {/* === RIGHT HOVER POD === */}
    <ellipse cx="564" cy="810" rx="40" ry="18" fill="#1a5555" stroke="#0d3333" strokeWidth="2" />
    <ellipse cx="564" cy="810" rx="28" ry="12" fill="#2a8a8a" stroke="#1a5555" strokeWidth="1" />
    <ellipse cx="564" cy="825" rx="32" ry="8" fill="#00ffff" opacity="0.3" />
    <ellipse cx="564" cy="825" rx="22" ry="5" fill="#00ffff" opacity="0.5" />
    <ellipse cx="564" cy="825" rx="12" ry="3" fill="#88ffff" opacity="0.7" />
    <ellipse cx="564" cy="835" rx="35" ry="6" fill="none" stroke="#00cccc" strokeWidth="1" opacity="0.4" />
    <ellipse cx="564" cy="845" rx="30" ry="5" fill="none" stroke="#00cccc" strokeWidth="0.8" opacity="0.3" />
    <path d="M529 795 L522 780 L532 785 L539 800 Z" fill="#33aaaa" stroke="#1a5555" strokeWidth="1" />
    <path d="M599 795 L606 780 L596 785 L589 800 Z" fill="#33aaaa" stroke="#1a5555" strokeWidth="1" />
  </g>
);

const LegsHoverBlueprint = () => (
  <g>
    <path d="M450 670 L574 665 L580 700 L445 705 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M440 705 L584 700 L590 750 L435 755 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M435 750 L480 748 L475 780 L430 782 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M544 748 L589 746 L594 778 L549 780 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Left pod */}
    <ellipse cx="460" cy="810" rx="40" ry="18" fill="none" stroke="#00ffff" strokeWidth="2" />
    <ellipse cx="460" cy="810" rx="28" ry="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <ellipse cx="460" cy="825" rx="32" ry="8" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" />
    <path d="M425 795 L418 780 L428 785 L435 800 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M495 795 L502 780 L492 785 L485 800 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Right pod */}
    <ellipse cx="564" cy="810" rx="40" ry="18" fill="none" stroke="#00ffff" strokeWidth="2" />
    <ellipse cx="564" cy="810" rx="28" ry="12" fill="none" stroke="#00ffff" strokeWidth="1" />
    <ellipse cx="564" cy="825" rx="32" ry="8" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" />
    <path d="M529 795 L522 780 L532 785 L539 800 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M599 795 L606 780 L596 785 L589 800 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Gravity field lines */}
    <ellipse cx="460" cy="840" rx="38" ry="6" fill="none" stroke="#00ffff" strokeWidth="0.4" strokeDasharray="6 3" opacity="0.4" />
    <ellipse cx="564" cy="840" rx="38" ry="6" fill="none" stroke="#00ffff" strokeWidth="0.4" strokeDasharray="6 3" opacity="0.4" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC> = {
  "legs-bipedal": LegsBipedalSolid,
  "legs-tank": LegsTankSolid,
  "legs-hover": LegsHoverSolid,
};

const blueprintVariants: Record<string, React.FC> = {
  "legs-bipedal": LegsBipedalBlueprint,
  "legs-tank": LegsTankBlueprint,
  "legs-hover": LegsHoverBlueprint,
};

const LegsSVG = forwardRef<SVGSVGElement, LegsSVGProps>(({ variant, layer, className }, ref) => {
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

LegsSVG.displayName = "LegsSVG";
export default LegsSVG;
