"use client";
import React, { forwardRef } from "react";

interface ArmsSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  className?: string;
}

/* ───────────────────────────────────────────────────────────
   ARMS – BALANCED
   Standard multi-purpose manipulators
   ─────────────────────────────────────────────────────────── */
const ArmsBalancedSolid = () => (
  <g>
    {/* === LEFT ARM === */}
    {/* Shoulder pauldron */}
    <path d="M355 440 L400 430 L410 455 L408 500 L390 515 L350 505 L340 475 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="2" />
    <path d="M348 460 L400 448 L398 490 L348 498 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Upper arm */}
    <path d="M370 515 L400 510 L405 580 L375 585 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Elbow joint */}
    <circle cx="387" cy="590" r="14" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    <circle cx="387" cy="590" r="7" fill="#8090a8" />
    {/* Forearm */}
    <path d="M372 604 L402 604 L408 670 L378 674 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Forearm armor plate */}
    <path d="M368 620 L395 618 L393 655 L368 658 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Hand */}
    <path d="M375 674 L405 670 L410 700 L400 710 L380 712 L370 700 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Fingers */}
    <rect x="378" y="710" width="6" height="14" fill="#a0a8b8" rx="2" />
    <rect x="388" y="710" width="6" height="14" fill="#a0a8b8" rx="2" />
    <rect x="398" y="708" width="6" height="12" fill="#a0a8b8" rx="2" />

    {/* === RIGHT ARM === */}
    {/* Shoulder pauldron */}
    <path d="M669 440 L624 430 L614 455 L616 500 L634 515 L674 505 L684 475 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="2" />
    <path d="M676 460 L624 448 L626 490 L676 498 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Upper arm */}
    <path d="M654 515 L624 510 L619 580 L649 585 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Elbow joint */}
    <circle cx="637" cy="590" r="14" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    <circle cx="637" cy="590" r="7" fill="#8090a8" />
    {/* Forearm */}
    <path d="M652 604 L622 604 L616 670 L646 674 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Forearm armor plate */}
    <path d="M656 620 L629 618 L631 655 L656 658 Z" fill="#5588d0" stroke="#2a4a8a" strokeWidth="1" />
    {/* Hand */}
    <path d="M649 674 L619 670 L614 700 L624 710 L644 712 L654 700 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Fingers */}
    <rect x="640" y="710" width="6" height="14" fill="#a0a8b8" rx="2" />
    <rect x="630" y="710" width="6" height="14" fill="#a0a8b8" rx="2" />
    <rect x="620" y="708" width="6" height="12" fill="#a0a8b8" rx="2" />
  </g>
);

const ArmsBalancedBlueprint = () => (
  <g>
    {/* Left arm */}
    <path d="M355 440 L400 430 L410 455 L408 500 L390 515 L350 505 L340 475 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M370 515 L400 510 L405 580 L375 585 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="387" cy="590" r="14" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M372 604 L402 604 L408 670 L378 674 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M368 620 L395 618 L393 655 L368 658 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M375 674 L405 670 L410 700 L400 710 L380 712 L370 700 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Right arm */}
    <path d="M669 440 L624 430 L614 455 L616 500 L634 515 L674 505 L684 475 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M654 515 L624 510 L619 580 L649 585 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="637" cy="590" r="14" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M652 604 L622 604 L616 670 L646 674 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M656 620 L629 618 L631 655 L656 658 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M649 674 L619 670 L614 700 L624 710 L644 712 L654 700 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Joint detail circles */}
    <circle cx="387" cy="590" r="7" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 2" />
    <circle cx="637" cy="590" r="7" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 2" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   ARMS – CANNON
   Heavy ordnance arms with integrated barrels
   ─────────────────────────────────────────────────────────── */
const ArmsCannonSolid = () => (
  <g>
    {/* === LEFT ARM – CANNON === */}
    {/* Shoulder – heavier */}
    <path d="M345 435 L400 425 L415 455 L412 510 L395 525 L340 515 L325 480 Z" fill="#a03030" stroke="#661515" strokeWidth="2" />
    <path d="M335 465 L400 450 L398 505 L335 512 Z" fill="#b04040" stroke="#661515" strokeWidth="1" />
    {/* Upper arm */}
    <path d="M365 525 L400 520 L405 585 L370 590 Z" fill="#8b2020" stroke="#661515" strokeWidth="1.5" />
    {/* Elbow */}
    <circle cx="385" cy="595" r="15" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    {/* Cannon barrel housing */}
    <path d="M360 610 L410 610 L418 680 L415 730 L355 730 L352 680 Z" fill="#992020" stroke="#661515" strokeWidth="2" />
    {/* Barrel */}
    <rect x="370" y="730" width="12" height="40" fill="#555" stroke="#333" strokeWidth="1.5" rx="3" />
    <rect x="390" y="730" width="12" height="40" fill="#555" stroke="#333" strokeWidth="1.5" rx="3" />
    {/* Barrel tips */}
    <circle cx="376" cy="770" r="5" fill="#333" stroke="#555" strokeWidth="1" />
    <circle cx="396" cy="770" r="5" fill="#333" stroke="#555" strokeWidth="1" />
    {/* Ammo feed */}
    <path d="M352 640 L365 638 L365 680 L352 682 Z" fill="#cc9900" stroke="#996600" strokeWidth="1" />

    {/* === RIGHT ARM – CANNON === */}
    <path d="M679 435 L624 425 L609 455 L612 510 L629 525 L684 515 L699 480 Z" fill="#a03030" stroke="#661515" strokeWidth="2" />
    <path d="M689 465 L624 450 L626 505 L689 512 Z" fill="#b04040" stroke="#661515" strokeWidth="1" />
    <path d="M659 525 L624 520 L619 585 L654 590 Z" fill="#8b2020" stroke="#661515" strokeWidth="1.5" />
    <circle cx="639" cy="595" r="15" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    <path d="M664 610 L614 610 L606 680 L609 730 L669 730 L672 680 Z" fill="#992020" stroke="#661515" strokeWidth="2" />
    <rect x="642" y="730" width="12" height="40" fill="#555" stroke="#333" strokeWidth="1.5" rx="3" />
    <rect x="622" y="730" width="12" height="40" fill="#555" stroke="#333" strokeWidth="1.5" rx="3" />
    <circle cx="648" cy="770" r="5" fill="#333" stroke="#555" strokeWidth="1" />
    <circle cx="628" cy="770" r="5" fill="#333" stroke="#555" strokeWidth="1" />
    <path d="M672 640 L659 638 L659 680 L672 682 Z" fill="#cc9900" stroke="#996600" strokeWidth="1" />
  </g>
);

const ArmsCannonBlueprint = () => (
  <g>
    {/* Left cannon arm */}
    <path d="M345 435 L400 425 L415 455 L412 510 L395 525 L340 515 L325 480 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M365 525 L400 520 L405 585 L370 590 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="385" cy="595" r="15" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M360 610 L410 610 L418 680 L415 730 L355 730 L352 680 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M370 730 L382 730 L382 770 L370 770 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M390 730 L402 730 L402 770 L390 770 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="376" cy="770" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="396" cy="770" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Right cannon arm */}
    <path d="M679 435 L624 425 L609 455 L612 510 L629 525 L684 515 L699 480 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M659 525 L624 520 L619 585 L654 590 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="639" cy="595" r="15" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M664 610 L614 610 L606 680 L609 730 L669 730 L672 680 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M642 730 L654 730 L654 770 L642 770 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M622 730 L634 730 L634 770 L622 770 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="648" cy="770" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="628" cy="770" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   ARMS – BLADE
   Close-combat arms with beam-edge emitters
   ─────────────────────────────────────────────────────────── */
const ArmsBladeSolid = () => (
  <g>
    {/* === LEFT ARM – BLADE === */}
    {/* Shoulder – sleek */}
    <path d="M358 440 L400 432 L412 458 L410 502 L392 516 L352 508 L342 478 Z" fill="#1a8a5a" stroke="#0d5535" strokeWidth="2" />
    {/* Upper arm */}
    <path d="M372 516 L400 512 L404 578 L376 582 Z" fill="#15704a" stroke="#0d5535" strokeWidth="1.5" />
    {/* Elbow */}
    <circle cx="388" cy="588" r="12" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    {/* Forearm – blade housing */}
    <path d="M374 600 L402 600 L408 665 L380 668 Z" fill="#1a8a5a" stroke="#0d5535" strokeWidth="1.5" />
    {/* Blade emitter */}
    <path d="M365 665 L395 662 L400 680 L390 685 L370 685 Z" fill="#333" stroke="#555" strokeWidth="1" />
    {/* Energy blade */}
    <path d="M372 685 L388 685 L385 780 L375 780 Z" fill="#4ad98a" stroke="#2ab06a" strokeWidth="1" opacity="0.9" />
    <path d="M375 690 L385 690 L383 770 L377 770 Z" fill="#88ffbb" opacity="0.5" />

    {/* === RIGHT ARM – BLADE === */}
    <path d="M666 440 L624 432 L612 458 L614 502 L632 516 L672 508 L682 478 Z" fill="#1a8a5a" stroke="#0d5535" strokeWidth="2" />
    <path d="M652 516 L624 512 L620 578 L648 582 Z" fill="#15704a" stroke="#0d5535" strokeWidth="1.5" />
    <circle cx="636" cy="588" r="12" fill="#c0c8d8" stroke="#8090a8" strokeWidth="2" />
    <path d="M650 600 L622 600 L616 665 L644 668 Z" fill="#1a8a5a" stroke="#0d5535" strokeWidth="1.5" />
    <path d="M659 665 L629 662 L624 680 L634 685 L654 685 Z" fill="#333" stroke="#555" strokeWidth="1" />
    <path d="M652 685 L636 685 L639 780 L649 780 Z" fill="#4ad98a" stroke="#2ab06a" strokeWidth="1" opacity="0.9" />
    <path d="M649 690 L639 690 L641 770 L647 770 Z" fill="#88ffbb" opacity="0.5" />
  </g>
);

const ArmsBladeBlueprint = () => (
  <g>
    {/* Left blade arm */}
    <path d="M358 440 L400 432 L412 458 L410 502 L392 516 L352 508 L342 478 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M372 516 L400 512 L404 578 L376 582 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="388" cy="588" r="12" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M374 600 L402 600 L408 665 L380 668 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M365 665 L395 662 L400 680 L390 685 L370 685 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M372 685 L388 685 L385 780 L375 780 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Right blade arm */}
    <path d="M666 440 L624 432 L612 458 L614 502 L632 516 L672 508 L682 478 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M652 516 L624 512 L620 578 L648 582 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <circle cx="636" cy="588" r="12" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M650 600 L622 600 L616 665 L644 668 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M659 665 L629 662 L624 680 L634 685 L654 685 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M652 685 L636 685 L639 780 L649 780 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    {/* Blade energy lines */}
    <line x1="380" y1="690" x2="380" y2="775" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.5" />
    <line x1="644" y1="690" x2="644" y2="775" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.5" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC> = {
  "arms-balanced": ArmsBalancedSolid,
  "arms-cannon": ArmsCannonSolid,
  "arms-blade": ArmsBladeSolid,
};

const blueprintVariants: Record<string, React.FC> = {
  "arms-balanced": ArmsBalancedBlueprint,
  "arms-cannon": ArmsCannonBlueprint,
  "arms-blade": ArmsBladeBlueprint,
};

const ArmsSVG = forwardRef<SVGSVGElement, ArmsSVGProps>(({ variant, layer, className }, ref) => {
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

ArmsSVG.displayName = "ArmsSVG";
export default ArmsSVG;
