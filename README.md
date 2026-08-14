# ◈ MECHA FORGE — Variable Frame Assembly System

A full-stack interactive mecha builder and combat simulator built with Next.js, React Three Fiber, and Babylon.js. Design your own mecha unit from modular parts, customize its color scheme, preview it in a real-time 3D viewport with poses and attack animations, then deploy it into a live arena combat game.

<!-- Add a hero screenshot of the builder interface here -->
<!-- ![Mecha Forge Builder](screenshots/builder.png) -->

---

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Controls](#controls)

---

## Features

### 🔧 Mecha Builder (Forge)

- **Modular Part Selection** — Pick from 3 variants across 5 component categories:
  | Category | Variants |
  |---|---|
  | **Head Unit** | Command Type, Sniper Type, Berserker Type |
  | **Torso Frame** | Standard Frame, Heavy Frame, Stealth Frame |
  | **Arm Units** | Balanced Arms, Cannon Arms, Blade Arms |
  | **Leg Units** | Bipedal Type, Tank Treads, Hover Type |
  | **Backpack** | Flight Pack, Artillery Pack, Stealth Pack |

- **Real-Time 3D Preview** — Fully lit, orbitable 3D mecha model built with React Three Fiber. Features metallic materials, contact shadows, environment reflections, and a sci-fi rim light setup. The model auto-rotates and can be freely orbited with mouse controls.

- **Color Customization** — Each part category has 3 color channels (Primary, Secondary, Accent) that can be individually tuned via native color pickers. Colors update on the 3D model in real time.

- **Preset Color Themes** — One-click preset palettes inspired by iconic mecha:
  - **RX Classic** — White / Blue / Gold
  - **Char's Custom** — Red / Dark Red / Light Red
  - **Titans Deep** — Indigo / Navy / Gold
  - **Desert Type** — Amber / Brown / Yellow
  - **Zaku Green** — Emerald / Forest / Mint

- **Pose System** — Switch between 6 poses from the bottom toolbar:
  - **Idle** — Neutral standing position
  - **Walk** — Animated walking cycle with leg and arm swing
  - **Combat** — Low stance with fists raised
  - **Aim** — Right arm extended forward, staggered weight
  - **Wave** — Right arm raised to wave
  - **Victory** — Both arms raised overhead

- **Attack Animations** — Trigger contextual attack actions from the pose bar. The animation changes based on equipped arms:
  - **Balanced Arms** → Strike (punch)
  - **Cannon Arms** → Fire (beam shot)
  - **Blade Arms** → Slash (saber sweep)

- **Deployment Sequence** — When all parts are selected, the "READY FOR DEPLOYMENT" button activates. Clicking it triggers an anime.js choreographed cinematic overlay showing the full build manifest, unit designation, and color swatches with options to return to the hangar or enter the arena.

- **Animated Background FX** — The builder viewport features counter-rotating tech rings, rising data particles, a slow scan sweep, and a faint drifting grid — all animated with anime.js.

- **HUD Scanline** — A glowing cyan scanline sweeps the viewport whenever you change parts or paint targets, giving visual feedback for every interaction.

---

### ⚔️ Arena Combat Simulator

- **Full 3D Arena** — A Babylon.js powered combat environment with a grid floor, fog, dramatic lighting, and real-time shadows.

- **Pilotable Mecha** — Move your built mecha around the arena with WASD/arrow keys. The mech faces movement direction with smooth rotation interpolation, has a walking animation with leg/arm swing, and a vertical gait bounce.

- **Weapon System** — Your equipped arm variant determines your combat style:
  | Arm Variant | Weapon | Behavior |
  |---|---|---|
  | **Balanced Arms** | Striker Fists | Launches a forward-traveling shockwave ring that grows and clears drones in its path |
  | **Cannon Arms** | Beam Cannon | Fires a precision beam at the nearest drone in your forward arc (long range, narrow) |
  | **Blade Arms** | Beam Saber | Wide sweeping slash that hits all drones in a large radius around you |

- **Enemy Drones** — Red polyhedron drones spawn around the mecha and home in. They spin and accelerate as difficulty ramps up over the 60-second round. If one reaches you, you take a hit (flinch animation) and lose a life.

- **Scoring & Combo System** — Earn 10 points per drone kill, multiplied by your combo counter (up to x9). The combo resets when you take a hit.

- **60-Second Survival** — Each round is timed. Survive the full 60 seconds or lose all 3 lives — either triggers the game-over screen with your final score and options to redeploy or return to the forge.

- **Attack VFX** — Each weapon has distinct visual effects:
  - Beam tubes for cannon shots
  - Glowing torus rings for saber slashes
  - Expanding shockwave rings for fist strikes
  - Burst spheres at drone destruction points

- **Camera Follow** — The camera smoothly tracks the mecha with lerped targeting as you move around the arena.

---

### 🎨 UI & Design

- **Sci-Fi HUD Aesthetic** — Military-grade interface with Orbitron and Share Tech Mono fonts, corner brackets, scan lines, and glowing cyan/amber accents on a deep navy (#0a0e17) background.

- **Animated Transitions** — Framer Motion (via `motion/react`) powers part card transitions with fade/slide animations and AnimatePresence exit effects.

- **anime.js Motion System** — The builder UI uses anime.js for logo/subtitle entrance animations, scanline sweeps on build changes, sidebar slide-ins, and the deployment overlay sequence.

- **Loadout Summary** — A compact grid at the bottom of the sidebar shows all 5 selected parts at a glance with category icons.

- **Click-to-Paint** — Clicking any part on the 3D model in the builder automatically switches the color customizer to that part's category.

---

## Screenshots

### Builder Interface
![Builder Interface](screenshots/builder.png)
*The Mecha Forge builder — 3D mecha viewport with orbitable model, part selector sidebar, pose toolbar, and color customizer*

### Color Customization
![Color Customization](screenshots/color-customizer.png)
*Live color picking with per-part primary/secondary/accent channels and preset theme buttons*

### Deployment Overlay
![Deployment Overlay](screenshots/deployment.png)
*The deployment cinematic — full build manifest with unit designation, part list, and color swatches*

### Arena — Combat Simulator Menu
![Arena Menu](screenshots/arena-menu.png)
*Combat Simulator briefing — weapon info, controls, and begin simulation prompt*

### Arena — Gameplay
![Arena Gameplay](screenshots/arena-gameplay.png)
*Live arena combat — piloting the mecha against incoming enemy drones with HUD stats overlay*

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript |
| **3D Builder** | React Three Fiber + Drei + Three.js |
| **3D Arena** | Babylon.js |
| **Styling** | Tailwind CSS 4 |
| **Animation** | anime.js, GSAP, Framer Motion (`motion/react`) |
| **State** | React Context API |
| **Fonts** | Orbitron, Share Tech Mono (via `next/font`) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
git clone <repo-url>
cd gundam-builder
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home — wraps MechaBuilder in MechaProvider
│   ├── layout.tsx            # Root layout, fonts (Orbitron, Share Tech Mono), metadata
│   ├── globals.css           # Global styles
│   └── arena/
│       └── page.tsx          # Arena combat simulator page (Babylon.js)
│
├── components/
│   ├── MechaBuilder.tsx      # Main builder layout — header, viewport, sidebar, deploy
│   ├── PartSelector.tsx      # Category tabs + part cards with animated transitions
│   ├── ColorCustomizer.tsx   # Color pickers (primary/secondary/accent) + preset themes
│   ├── MechaViewerWebGL.tsx  # Legacy SVG-to-WebGL texture pipeline viewer
│   ├── MechaViewer3D.tsx     # CSS 3D parallax viewer with GSAP mouse tracking
│   ├── BackgroundFX.tsx      # Decorative tech rings, particles, scan sweep (anime.js)
│   ├── HudOverlay.tsx        # Full HUD with grid, crosshair, data bars, build manifest
│   ├── DeploymentOverlay.tsx # Deployment cinematic sequence (anime.js timeline)
│   ├── mecha3d/              # Real 3D geometry mecha (React Three Fiber)
│   │   ├── MechaScene.tsx    # Canvas, lights, shadows, environment, orbit controls
│   │   ├── MechaModel.tsx    # Articulated mecha model with bone rig + pose system
│   │   ├── Head3D.tsx        # Head variants (Command, Sniper, Berserker)
│   │   ├── Torso3D.tsx       # Torso variants (Standard, Heavy, Stealth)
│   │   ├── Arms3D.tsx        # Arm variants (Balanced, Cannon, Blade)
│   │   ├── Legs3D.tsx        # Leg variants (Bipedal, Tank, Hover)
│   │   ├── Backpack3D.tsx    # Backpack variants (Flight, Artillery, Stealth)
│   │   ├── Primitives.tsx    # Reusable 3D building blocks (Box, Cylinder, etc.)
│   │   ├── poses.ts          # Pose library (idle, ready, aim, victory, wave)
│   │   └── rig.ts            # Rig constants
│   └── svg/                  # 2D SVG part components (used by legacy viewers)
│       ├── HeadSVG.tsx
│       ├── TorsoSVG.tsx
│       ├── ArmsSVG.tsx
│       ├── LegsSVG.tsx
│       ├── BackpackSVG.tsx
│       └── index.ts
│
├── context/
│   └── MechaContext.tsx      # Global state — build config, part colors, pose, attack signal
│
├── data/
│   └── mechaData.json        # Part catalog — categories, variants, descriptions, default colors
│
├── game/
│   ├── game.ts               # ArenaGame class — spawning, movement, combat, scoring, VFX
│   ├── buildMecha.ts         # Builds articulated Babylon.js mecha from loadout
│   ├── scene.ts              # Arena scene setup (Babylon engine, camera, lights, shadows)
│   └── loadout.ts            # Loadout persistence (localStorage)
│
├── hooks/
│   ├── useBuilderMotion.ts   # anime.js entrance animations + scanline sweep on changes
│   └── useSchematicTransition.ts  # Blueprint/schematic view transition (GSAP)
│
└── types/
    └── index.ts              # Shared TypeScript types (PartColors, etc.)
```

---

## Architecture

### Builder → Arena Pipeline

1. **Build** your mecha in the Forge by selecting parts and painting them
2. **Deploy** to see the cinematic deployment overlay
3. **Enter Arena** — your loadout (part selections + colors) is serialized to `localStorage`
4. The Arena page reads the loadout and reconstructs the mecha as articulated Babylon.js geometry with matching colors and weapon type

### 3D Rendering Strategy

- **Builder viewport**: React Three Fiber — solid geometry parts with metallic materials, environment reflections, contact shadows, and orbit controls
- **Arena combat**: Babylon.js — full game loop with physics, raycasting, shadow generators, and procedural VFX

### State Management

All builder state flows through `MechaContext`:
- `currentBuild` — selected variant ID per category
- `partColors` — primary/secondary/accent hex values per category
- `activeColorCategory` — which part the color panel targets
- `pose` / `attackSignal` — current pose and attack trigger counter

---

## Controls

### Builder (Forge)

| Action | Control |
|---|---|
| Orbit the 3D model | Click and drag on the viewport |
| Zoom | Scroll wheel |
| Select a part | Click a part card in the sidebar |
| Paint a part | Click the part on the 3D model, then use color pickers |
| Change pose | Click a pose button in the bottom toolbar |
| Trigger attack | Click the amber attack button (▶ Fire / ▶ Slash / ▶ Strike) |
| Deploy | Click "READY FOR DEPLOYMENT" in the header |
| Enter Arena | Click "◈ Arena ▸" in the header or "Enter Arena ▸" in deployment overlay |

### Arena (Combat Simulator)

| Action | Control |
|---|---|
| Move | WASD or Arrow Keys |
| Attack | Spacebar or Left Click |
| Return to Forge | Click "◂ Forge" button |

---

## License

This project is private and not licensed for redistribution.

---

<p align="center">
  <sub>Built with ◈ MECHA FORGE — Variable Frame Assembly System v4.2</sub>
</p>
