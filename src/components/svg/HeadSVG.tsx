"use client";
import React, { forwardRef } from "react";

interface HeadSVGProps {
  variant: string;
  layer: "solid" | "blueprint";
  className?: string;
}

/* ───────────────────────────────────────────────────────────
   HEAD – COMMAND TYPE
   Standard Gundam-style head with V-fin and dual eyes
   ─────────────────────────────────────────────────────────── */
const HeadCommandSolid = () => (
  <g>
    {/* Main helmet */}
    <path d="M462 280 L562 280 L580 310 L590 360 L580 400 L545 420 L480 420 L444 400 L434 360 L444 310 Z" fill="#3a6bb5" stroke="#2a4a8a" strokeWidth="2" />
    {/* Face plate */}
    <path d="M468 330 L556 330 L565 360 L560 395 L540 410 L484 410 L464 395 L459 360 Z" fill="#c0c8d8" stroke="#8090a8" strokeWidth="1.5" />
    {/* Visor */}
    <path d="M475 345 L549 345 L555 365 L549 380 L475 380 L469 365 Z" fill="#ff3333" stroke="#cc0000" strokeWidth="1" />
    <path d="M485 352 L539 352 L543 365 L539 373 L485 373 L481 365 Z" fill="#ff6666" opacity="0.6" />
    {/* V-Fin */}
    <path d="M512 280 L480 230 L490 235 L512 270 L534 235 L544 230 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
    {/* Chin guard */}
    <path d="M490 395 L534 395 L540 415 L530 430 L494 430 L484 415 Z" fill="#4478c0" stroke="#2a4a8a" strokeWidth="1.5" />
    {/* Forehead gem */}
    <path d="M504 305 L520 305 L524 315 L520 325 L504 325 L500 315 Z" fill="#33ccff" stroke="#0099cc" strokeWidth="1" />
    {/* Side vents */}
    <path d="M440 340 L455 335 L455 375 L440 370 Z" fill="#2a4a8a" />
    <path d="M584 340 L569 335 L569 375 L584 370 Z" fill="#2a4a8a" />
    {/* Antenna bases */}
    <rect x="448" y="290" width="8" height="15" fill="#4478c0" rx="2" />
    <rect x="568" y="290" width="8" height="15" fill="#4478c0" rx="2" />
  </g>
);

const HeadCommandBlueprint = () => (
  <g>
    <path d="M462 280 L562 280 L580 310 L590 360 L580 400 L545 420 L480 420 L444 400 L434 360 L444 310 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M468 330 L556 330 L565 360 L560 395 L540 410 L484 410 L464 395 L459 360 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M475 345 L549 345 L555 365 L549 380 L475 380 L469 365 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M512 280 L480 230 L490 235 L512 270 L534 235 L544 230 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M490 395 L534 395 L540 415 L530 430 L494 430 L484 415 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M504 305 L520 305 L524 315 L520 325 L504 325 L500 315 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M440 340 L455 335 L455 375 L440 370 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M584 340 L569 335 L569 375 L584 370 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <line x1="448" y1="290" x2="456" y2="305" stroke="#00ffff" strokeWidth="1" />
    <line x1="568" y1="290" x2="576" y2="305" stroke="#00ffff" strokeWidth="1" />
    {/* Dimension lines */}
    <line x1="434" y1="280" x2="434" y2="430" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.5" />
    <line x1="590" y1="280" x2="590" y2="430" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.5" />
    <line x1="434" y1="230" x2="590" y2="230" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.5" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   HEAD – SNIPER TYPE
   Mono-eye sensor dome with targeting array
   ─────────────────────────────────────────────────────────── */
const HeadSniperSolid = () => (
  <g>
    {/* Main helmet – angular, narrow */}
    <path d="M470 285 L554 285 L575 315 L580 355 L572 395 L548 415 L476 415 L452 395 L444 355 L449 315 Z" fill="#8b2020" stroke="#661515" strokeWidth="2" />
    {/* Sensor dome */}
    <ellipse cx="512" cy="350" rx="35" ry="28" fill="#1a1a2e" stroke="#444" strokeWidth="2" />
    {/* Mono-eye rail */}
    <rect x="480" y="345" width="64" height="10" fill="#333" rx="3" />
    {/* Mono-eye */}
    <circle cx="520" cy="350" r="8" fill="#00ff00" stroke="#00cc00" strokeWidth="1" />
    <circle cx="520" cy="350" r="4" fill="#88ff88" />
    {/* Scope/antenna */}
    <path d="M565 300 L600 270 L605 275 L572 305 Z" fill="#999" stroke="#666" strokeWidth="1" />
    <circle cx="603" cy="272" r="5" fill="#aa2222" stroke="#661515" strokeWidth="1" />
    {/* Top fin – single blade */}
    <path d="M512 285 L508 240 L516 240 Z" fill="#cc3333" stroke="#991111" strokeWidth="1" />
    {/* Jaw plate */}
    <path d="M485 390 L539 390 L545 410 L536 425 L488 425 L479 410 Z" fill="#992020" stroke="#661515" strokeWidth="1.5" />
    {/* Side sensors */}
    <rect x="444" y="330" width="12" height="20" fill="#333" rx="2" />
    <rect x="568" y="330" width="12" height="20" fill="#333" rx="2" />
    <circle cx="450" cy="340" r="3" fill="#00ff00" />
    <circle cx="574" cy="340" r="3" fill="#00ff00" />
  </g>
);

const HeadSniperBlueprint = () => (
  <g>
    <path d="M470 285 L554 285 L575 315 L580 355 L572 395 L548 415 L476 415 L452 395 L444 355 L449 315 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <ellipse cx="512" cy="350" rx="35" ry="28" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M480 345 L544 345 L544 355 L480 355 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="520" cy="350" r="8" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M565 300 L600 270 L605 275 L572 305 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="603" cy="272" r="5" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M512 285 L508 240 L516 240 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M485 390 L539 390 L545 410 L536 425 L488 425 L479 410 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M444 330 L456 330 L456 350 L444 350 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M568 330 L580 330 L580 350 L568 350 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    {/* Targeting crosshair */}
    <circle cx="520" cy="350" r="18" fill="none" stroke="#00ffff" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
    <line x1="520" y1="328" x2="520" y2="372" stroke="#00ffff" strokeWidth="0.5" opacity="0.4" />
    <line x1="498" y1="350" x2="542" y2="350" stroke="#00ffff" strokeWidth="0.5" opacity="0.4" />
  </g>
);

/* ───────────────────────────────────────────────────────────
   HEAD – BERSERKER TYPE
   Heavy V-fin with reinforced faceplate
   ─────────────────────────────────────────────────────────── */
const HeadBerserkerSolid = () => (
  <g>
    {/* Main helmet – bulky, angular */}
    <path d="M455 282 L569 282 L590 318 L595 365 L585 405 L555 425 L469 425 L439 405 L429 365 L434 318 Z" fill="#c47f17" stroke="#8a5a10" strokeWidth="2" />
    {/* Face plate – aggressive */}
    <path d="M465 332 L559 332 L568 365 L562 400 L548 415 L476 415 L462 400 L456 365 Z" fill="#d4d4d4" stroke="#999" strokeWidth="1.5" />
    {/* Dual visor slits */}
    <path d="M478 348 L505 348 L508 358 L505 368 L478 368 L475 358 Z" fill="#ff2200" stroke="#cc0000" strokeWidth="1" />
    <path d="M519 348 L546 348 L549 358 L546 368 L519 368 L516 358 Z" fill="#ff2200" stroke="#cc0000" strokeWidth="1" />
    {/* Heavy V-Fin – wider, more aggressive */}
    <path d="M512 282 L455 215 L470 222 L512 265 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="2" />
    <path d="M512 282 L569 215 L554 222 L512 265 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="2" />
    {/* Horn tips */}
    <circle cx="455" cy="215" r="4" fill="#fff" stroke="#cc9900" strokeWidth="1" />
    <circle cx="569" cy="215" r="4" fill="#fff" stroke="#cc9900" strokeWidth="1" />
    {/* Chin plate – heavy jaw */}
    <path d="M482 400 L542 400 L550 420 L545 440 L479 440 L474 420 Z" fill="#d4a020" stroke="#8a5a10" strokeWidth="1.5" />
    {/* Cheek vents */}
    <path d="M435 345 L455 338 L455 382 L435 375 Z" fill="#8a5a10" />
    <path d="M589 345 L569 338 L569 382 L589 375 Z" fill="#8a5a10" />
    {/* Forehead crest */}
    <path d="M495 295 L529 295 L535 310 L529 320 L495 320 L489 310 Z" fill="#cc3333" stroke="#990000" strokeWidth="1" />
  </g>
);

const HeadBerserkerBlueprint = () => (
  <g>
    <path d="M455 282 L569 282 L590 318 L595 365 L585 405 L555 425 L469 425 L439 405 L429 365 L434 318 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M465 332 L559 332 L568 365 L562 400 L548 415 L476 415 L462 400 L456 365 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M478 348 L505 348 L508 358 L505 368 L478 368 L475 358 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M519 348 L546 348 L549 358 L546 368 L519 368 L516 358 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M512 282 L455 215 L470 222 L512 265 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <path d="M512 282 L569 215 L554 222 L512 265 Z" fill="none" stroke="#00ffff" strokeWidth="2" />
    <circle cx="455" cy="215" r="4" fill="none" stroke="#00ffff" strokeWidth="1" />
    <circle cx="569" cy="215" r="4" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M482 400 L542 400 L550 420 L545 440 L479 440 L474 420 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
    <path d="M435 345 L455 338 L455 382 L435 375 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M589 345 L569 338 L569 382 L589 375 Z" fill="none" stroke="#00ffff" strokeWidth="1" />
    <path d="M495 295 L529 295 L535 310 L529 320 L495 320 L489 310 Z" fill="none" stroke="#00ffff" strokeWidth="1.5" />
  </g>
);

/* ═══════════════════════════════════════════════════════════ */
const solidVariants: Record<string, React.FC> = {
  "head-command": HeadCommandSolid,
  "head-sniper": HeadSniperSolid,
  "head-berserker": HeadBerserkerSolid,
};

const blueprintVariants: Record<string, React.FC> = {
  "head-command": HeadCommandBlueprint,
  "head-sniper": HeadSniperBlueprint,
  "head-berserker": HeadBerserkerBlueprint,
};

const HeadSVG = forwardRef<SVGSVGElement, HeadSVGProps>(({ variant, layer, className }, ref) => {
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

HeadSVG.displayName = "HeadSVG";
export default HeadSVG;
