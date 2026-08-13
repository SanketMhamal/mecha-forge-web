"use client";
import React, { forwardRef } from "react";

interface BackpackSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  className?: string;
}

/* ───────────────────────────────────────────────────────────
   BACKPACK – FLIGHT PACK
   Dual-thruster wing binders for atmospheric flight
   ─────────────────────────────────────────────────────────── */
const BackpackFlightSolid = () => (
  <g>
    {/* Central mount */}
    <path d="M490 445 L534 445 L538 480 L534 530 L490 530 L486 480 Z" fill="#3a5a90" stroke="#2a4070" strokeWidth="1.5" />
    {/* Thruster housing */}
    <path d="M494 530 L530 530 L534 570 L530 590 L494 590 L490 570 Z" fill="#2a4a8a" stroke="#1a3060" strokeWidth="1.5" />
    {/* Central thruster */}
    <ellipse cx="512" cy="590" rx="15" ry="8" fill="#1a1a2e" stroke="#444" strokeWidth="1.5" />
    <ellipse cx="512" cy="590" rx="10" ry="5" fill="#ff6600" opacity="0.6" />

    {/* === LEFT WING BINDER === */}
    <path d="M486 455 L420 440 L380 460 L350 520 L360 580 L400 590 L486 540 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="2" />
    {/* Wing detail */}
    <path d="M480 465 L430 452 L395 470 L370 520 L378 565 L410 575 L480 535 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Wing thruster */}
    <ellipse cx="380" cy="575" rx="12" ry="7" fill="#1a1a2e" stroke="#444" strokeWidth="1" />
    <ellipse cx="380" cy="575" rx="8" ry="4" fill="#ff6600" opacity="0.5" />
    {/* Wing fin */}
    <path d="M380 460 L340 420 L355 425 L385 462 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1" />
    {/* Verniers */}
    <circle cx="410" cy="500" r="5" fill="#333" stroke="#555" strokeWidth="1" />
    <circle cx="430" cy="485" r="4" fill="#333" stroke="#555" strokeWidth="1" />

    {/* === RIGHT WING BINDER === */}
    <path d="M538 455 L604 440 L644 460 L674 520 L664 580 L624 590 L538 540 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="2" />
    <path d="M544 465 L594 452 L629 470 L654 520 L646 565 L614 575 L544 535 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    <ellipse cx="644" cy="575" rx="12" ry="7" fill="#1a1a2e" stroke="#444" strokeWidth="1" />
    <ellipse cx="644" cy="575" rx="8" ry="4" fill="#ff6600" opacity="0.5" />
    <path d="M644 460 L684 420 L669 425 L639 462 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1" />
    <circle cx="614" cy="500" r="5" fill="#333" stroke="#555" strokeWidth="1" />
    <circle cx="594" cy="485" r="4" fill="#333" stroke="#555" strokeWidth="1" />
  </g>
);

const BackpackFlightBlueprint = () => (
  <g>
    <path d="M490 445 L534 445 L538 480 L534 530 L490 530 L486 480 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M494 530 L530 530 L534 570 L530 590 L494 590 L490 570 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <ellipse cx="512" cy="590" rx="15" ry="8" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Left wing */}
    <path d="M486 455 L420 440 L380 460 L350 520 L360 580 L400 590 L486 540 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M480 465 L430 452 L395 470 L370 520 L378 565 L410 575 L480 535 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <ellipse cx="380" cy="575" rx="12" ry="7" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M380 460 L340 420 L355 425 L385 462 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="410" cy="500" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="430" cy="485" r="4" fill="none" stroke="#00ffff" strokeWidth="0.8" />
    {/* Right wing */}
    <path d="M538 455 L604 440 L644 460 L674 520 L664 580 L624 590 L538 540 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M544 465 L594 452 L629 470 L654 520 L646 565 L614 575 L544 535 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <ellipse cx="644" cy="575" rx="12" ry="7" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M644 460 L684 420 L669 425 L639 462 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="614" cy="500" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="594" cy="485" r="4" fill="none" stroke="#00ffff" strokeWidth="0.8" />
    {/* Thrust vector lines */}
    <line x1="380" y1="580" x2="380" y2="610" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5" />
    <line x1="644" y1="580" x2="644" y2="610" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5" />
    <line x1="512" y1="595" x2="512" y2="625" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   BACKPACK – ARTILLERY PACK
   Over-shoulder cannons with ammo feed
   ─────────────────────────────────────────────────────────── */
const BackpackArtillerySolid = () => (
  <g>
    {/* Central mount – heavy */}
    <path d="M482 445 L542 445 L548 485 L542 545 L482 545 L476 485 Z" fill="#661515" stroke="#441010" strokeWidth="2" />
    {/* Ammo drums */}
    <ellipse cx="495" cy="530" rx="12" ry="18" fill="#555" stroke="#333" strokeWidth="1.5" />
    <ellipse cx="529" cy="530" rx="12" ry="18" fill="#555" stroke="#333" strokeWidth="1.5" />

    {/* === LEFT CANNON === */}
    {/* Cannon base */}
    <path d="M476 450 L440 440 L420 460 L415 500 L430 510 L476 500 Z" fill="#992020" stroke="#661515" strokeWidth="2" />
    {/* Cannon barrel */}
    <path d="M435 440 L425 435 L390 340 L395 335 L405 338 L440 438 Z" fill="#777" stroke="#555" strokeWidth="1.5" />
    {/* Barrel housing */}
    <rect x="387" y="320" width="14" height="25" fill="#666" stroke="#444" strokeWidth="1" rx="3" />
    {/* Muzzle */}
    <circle cx="394" cy="320" r="8" fill="#444" stroke="#333" strokeWidth="1.5" />
    <circle cx="394" cy="320" r="4" fill="#222" />
    {/* Ammo feed belt */}
    <path d="M470 510 L450 520 L440 505 L455 495 Z" fill="#cc9900" stroke="#996600" strokeWidth="1" />

    {/* === RIGHT CANNON === */}
    <path d="M548 450 L584 440 L604 460 L609 500 L594 510 L548 500 Z" fill="#992020" stroke="#661515" strokeWidth="2" />
    <path d="M589 440 L599 435 L634 340 L629 335 L619 338 L584 438 Z" fill="#777" stroke="#555" strokeWidth="1.5" />
    <rect x="623" y="320" width="14" height="25" fill="#666" stroke="#444" strokeWidth="1" rx="3" />
    <circle cx="630" cy="320" r="8" fill="#444" stroke="#333" strokeWidth="1.5" />
    <circle cx="630" cy="320" r="4" fill="#222" />
    <path d="M554 510 L574 520 L584 505 L569 495 Z" fill="#cc9900" stroke="#996600" strokeWidth="1" />

    {/* Exhaust vents */}
    <rect x="488" y="545" width="10" height="6" fill="#ffd700" rx="1" />
    <rect x="526" y="545" width="10" height="6" fill="#ffd700" rx="1" />
  </g>
);

const BackpackArtilleryBlueprint = () => (
  <g>
    <path d="M482 445 L542 445 L548 485 L542 545 L482 545 L476 485 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <ellipse cx="495" cy="530" rx="12" ry="18" fill="none" stroke="#00ffff" strokeWidth="1" />
    <ellipse cx="529" cy="530" rx="12" ry="18" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Left cannon */}
    <path d="M476 450 L440 440 L420 460 L415 500 L430 510 L476 500 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M435 440 L425 435 L390 340 L395 335 L405 338 L440 438 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M387 320 L401 320 L401 345 L387 345 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="394" cy="320" r="8" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Right cannon */}
    <path d="M548 450 L584 440 L604 460 L609 500 L594 510 L548 500 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M589 440 L599 435 L634 340 L629 335 L619 338 L584 438 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M623 320 L637 320 L637 345 L623 345 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="630" cy="320" r="8" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Trajectory lines */}
    <line x1="394" y1="320" x2="380" y2="260" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
    <line x1="630" y1="320" x2="644" y2="260" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   BACKPACK – STEALTH PACK
   ECM suite with Minovsky dispersal
   ─────────────────────────────────────────────────────────── */
const BackpackStealthSolid = () => (
  <g>
    {/* Central ECM unit */}
    <path d="M488 445 L536 445 L540 478 L536 535 L488 535 L484 478 Z" fill="#2d1f4e" stroke="#1a1035" strokeWidth="2" />
    {/* ECM dish/array */}
    <path d="M495 455 L529 455 L532 478 L529 500 L495 500 L492 478 Z" fill="#1a0a30" stroke="#7a4ad9" strokeWidth="1.5" />
    <circle cx="512" cy="478" r="10" fill="#0d0d1a" stroke="#9966ff" strokeWidth="1" />
    <circle cx="512" cy="478" r="5" fill="#9966ff" opacity="0.6" />

    {/* === LEFT DISPERSAL FIN === */}
    <path d="M484 460 L440 450 L415 475 L410 520 L425 540 L484 525 Z" fill="#3d2d65" stroke="#2d1f4e" strokeWidth="1.5" />
    <path d="M478 468 L445 460 L425 478 L422 515 L434 530 L478 518 Z" fill="#4a3878" stroke="#2d1f4e" strokeWidth="1" />
    {/* Particle emitter */}
    <circle cx="425" cy="495" r="6" fill="#0d0d1a" stroke="#9966ff" strokeWidth="1" />
    <circle cx="425" cy="495" r="3" fill="#bb88ff" opacity="0.7" />
    {/* Fin extension */}
    <path d="M415 475 L385 445 L390 450 L418 478 Z" fill="#4a3878" stroke="#2d1f4e" strokeWidth="1" />

    {/* === RIGHT DISPERSAL FIN === */}
    <path d="M540 460 L584 450 L609 475 L614 520 L599 540 L540 525 Z" fill="#3d2d65" stroke="#2d1f4e" strokeWidth="1.5" />
    <path d="M546 468 L579 460 L599 478 L602 515 L590 530 L546 518 Z" fill="#4a3878" stroke="#2d1f4e" strokeWidth="1" />
    <circle cx="599" cy="495" r="6" fill="#0d0d1a" stroke="#9966ff" strokeWidth="1" />
    <circle cx="599" cy="495" r="3" fill="#bb88ff" opacity="0.7" />
    <path d="M609 475 L639 445 L634 450 L606 478 Z" fill="#4a3878" stroke="#2d1f4e" strokeWidth="1" />

    {/* Bottom vent */}
    <path d="M498 535 L526 535 L528 548 L496 548 Z" fill="#1a1035" stroke="#0d0820" strokeWidth="1" />
    {/* Subtle particle effect dots */}
    <circle cx="400" cy="510" r="2" fill="#9966ff" opacity="0.5" />
    <circle cx="624" cy="510" r="2" fill="#9966ff" opacity="0.5" />
  </g>
);

const BackpackStealthBlueprint = () => (
  <g>
    <path d="M488 445 L536 445 L540 478 L536 535 L488 535 L484 478 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M495 455 L529 455 L532 478 L529 500 L495 500 L492 478 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="512" cy="478" r="10" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Left fin */}
    <path d="M484 460 L440 450 L415 475 L410 520 L425 540 L484 525 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M478 468 L445 460 L425 478 L422 515 L434 530 L478 518 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="425" cy="495" r="6" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M415 475 L385 445 L390 450 L418 478 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Right fin */}
    <path d="M540 460 L584 450 L609 475 L614 520 L599 540 L540 525 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M546 468 L579 460 L599 478 L602 515 L590 530 L546 518 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="599" cy="495" r="6" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M609 475 L639 445 L634 450 L606 478 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M498 535 L526 535 L528 548 L496 548 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* ECM field radius */}
    <circle cx="512" cy="478" r="22" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 3" opacity="0.4" />
    <circle cx="425" cy="495" r="14" fill="none" stroke="#00ffff" strokeWidth="0.4" strokeDasharray="3 3" opacity="0.3" />
    <circle cx="599" cy="495" r="14" fill="none" stroke="#00ffff" strokeWidth="0.4" strokeDasharray="3 3" opacity="0.3" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC> = {
  "backpack-flight": BackpackFlightSolid,
  "backpack-artillery": BackpackArtillerySolid,
  "backpack-stealth": BackpackStealthSolid,
};

const blueprintVariants: Record<string, React.FC> = {
  "backpack-flight": BackpackFlightBlueprint,
  "backpack-artillery": BackpackArtilleryBlueprint,
  "backpack-stealth": BackpackStealthBlueprint,
};

const BackpackSVG = forwardRef<SVGSVGElement, BackpackSVGProps>(({ variant, layer, className }, ref) => {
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

BackpackSVG.displayName = "BackpackSVG";
export default BackpackSVG;
