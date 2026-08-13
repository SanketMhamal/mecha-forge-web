"use client";
import React, { forwardRef, useEffect, useState } from "react";

interface HudOverlayProps {
  buildConfig: Record<string, string>;
  className?: string;
}

const HudOverlay = forwardRef<HTMLDivElement, HudOverlayProps>(
  ({ buildConfig, className = "" }, ref) => {
    const [timestamp, setTimestamp] = useState("00:00:00");

    useEffect(() => {
      const interval = setInterval(() => {
        const now = new Date();
        setTimestamp(
          `${now.getHours().toString().padStart(2, "0")}:${now
            .getMinutes()
            .toString()
            .padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`
        );
      }, 1000);
      return () => clearInterval(interval);
    }, []);

    const partLabels: Record<string, string> = {
      head: "HEAD UNIT",
      torso: "TORSO FRAME",
      arms: "ARM UNITS",
      legs: "LEG UNITS",
      backpack: "BACKPACK SYS",
    };

    return (
      <div
        ref={ref}
        className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
        style={{ visibility: "hidden" }}
      >
        {/* Grid overlay */}
        <div
          data-hud-element="grid"
          className="absolute inset-0 opacity-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Scanning line */}
        <div
          data-hud-element="scanline"
          className="absolute left-0 right-0 h-[2px] opacity-0"
          style={{
            top: "50%",
            background:
              "linear-gradient(90deg, transparent 0%, #00ffff 20%, #00ffff 80%, transparent 100%)",
            boxShadow: "0 0 10px #00ffff, 0 0 30px rgba(0,255,255,0.3)",
            animation: "scanMove 3s linear infinite",
          }}
        />

        {/* Top-left corner bracket + info */}
        <div
          data-hud-element="corner-tl"
          className="absolute top-4 left-4 opacity-0"
        >
          <div className="border-l-2 border-t-2 border-cyan-400 pl-3 pt-3 w-48">
            <div className="font-orbitron text-[10px] text-cyan-400 tracking-[0.3em] mb-1">
              MECHA SCHEMATIC
            </div>
            <div className="font-mono text-[9px] text-cyan-300/60">
              MODEL: MBR-04-MkVI
            </div>
            <div className="font-mono text-[9px] text-cyan-300/60">
              CLASS: VARIABLE FRAME
            </div>
          </div>
        </div>

        {/* Top-right corner bracket + timestamp */}
        <div
          data-hud-element="corner-tr"
          className="absolute top-4 right-4 opacity-0"
        >
          <div className="border-r-2 border-t-2 border-cyan-400 pr-3 pt-3 w-44 text-right">
            <div className="font-mono text-[10px] text-cyan-400 tracking-widest">
              {timestamp} UTC
            </div>
            <div className="font-mono text-[9px] text-cyan-300/60 mt-1">
              CLEARANCE: LEVEL-7
            </div>
            <div className="font-mono text-[9px] text-green-400/80 mt-0.5">
              ● SYSTEMS NOMINAL
            </div>
          </div>
        </div>

        {/* Bottom-left: Build manifest */}
        <div
          data-hud-element="manifest"
          className="absolute bottom-4 left-4 opacity-0"
        >
          <div className="border-l-2 border-b-2 border-cyan-400 pl-3 pb-3 w-56">
            <div className="font-orbitron text-[9px] text-cyan-400 tracking-[0.2em] mb-2">
              ◈ BUILD MANIFEST
            </div>
            {Object.entries(buildConfig).map(([category, partId]) => (
              <div key={category} className="flex justify-between mb-0.5">
                <span className="font-mono text-[8px] text-cyan-300/50">
                  {partLabels[category] || category.toUpperCase()}
                </span>
                <span className="font-mono text-[8px] text-cyan-400">
                  {partId
                    .replace(`${category}-`, "")
                    .toUpperCase()
                    .replace(/-/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom-right: Status readout */}
        <div
          data-hud-element="status"
          className="absolute bottom-4 right-4 opacity-0"
        >
          <div className="border-r-2 border-b-2 border-cyan-400 pr-3 pb-3 w-48 text-right">
            <div className="font-orbitron text-[9px] text-cyan-400 tracking-[0.2em] mb-2">
              DIAGNOSTICS ◇
            </div>
            <div className="font-mono text-[8px] text-green-400/80 mb-0.5">
              STRUCTURAL INT: 98.7%
            </div>
            <div className="font-mono text-[8px] text-green-400/80 mb-0.5">
              POWER OUTPUT: 4,200 kW
            </div>
            <div className="font-mono text-[8px] text-cyan-300/60 mb-0.5">
              WEIGHT: 42.6 METRIC T
            </div>
            <div className="font-mono text-[8px] text-amber-400/80">
              REACTOR: MINOVSKY ULTRA
            </div>
          </div>
        </div>

        {/* Center crosshair */}
        <div
          data-hud-element="crosshair"
          className="absolute opacity-0"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke="#00ffff"
              strokeWidth="0.5"
              strokeDasharray="4 4"
              opacity="0.4"
            />
            <circle
              cx="40"
              cy="40"
              r="15"
              fill="none"
              stroke="#00ffff"
              strokeWidth="0.5"
              opacity="0.3"
            />
            <line
              x1="40"
              y1="5"
              x2="40"
              y2="25"
              stroke="#00ffff"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <line
              x1="40"
              y1="55"
              x2="40"
              y2="75"
              stroke="#00ffff"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <line
              x1="5"
              y1="40"
              x2="25"
              y2="40"
              stroke="#00ffff"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <line
              x1="55"
              y1="40"
              x2="75"
              y2="40"
              stroke="#00ffff"
              strokeWidth="0.5"
              opacity="0.5"
            />
          </svg>
        </div>

        {/* Left-side data bars */}
        <div
          data-hud-element="databars-left"
          className="absolute left-4 opacity-0"
          style={{ top: "35%", transform: "translateY(-50%)" }}
        >
          {["MOBILITY", "FIREPOWER", "DEFENSE", "SPEED"].map((label, i) => (
            <div key={label} className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-[7px] text-cyan-300/50 w-14 text-right">
                {label}
              </span>
              <div className="w-16 h-1.5 bg-cyan-900/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full"
                  style={{ width: `${65 + i * 8}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right-side data bars */}
        <div
          data-hud-element="databars-right"
          className="absolute right-4 opacity-0"
          style={{ top: "35%", transform: "translateY(-50%)" }}
        >
          {["REACTOR", "COOLING", "SENSORS", "STEALTH"].map((label, i) => (
            <div key={label} className="flex items-center gap-2 mb-1.5">
              <div className="w-16 h-1.5 bg-cyan-900/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-300 to-cyan-500 rounded-full"
                  style={{
                    width: `${70 + i * 7}%`,
                    marginLeft: `${30 - i * 7}%`,
                  }}
                />
              </div>
              <span className="font-mono text-[7px] text-cyan-300/50 w-14">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

HudOverlay.displayName = "HudOverlay";
export default HudOverlay;
