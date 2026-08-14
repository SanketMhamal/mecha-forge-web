import {
  Scene,
  ArcRotateCamera,
  MeshBuilder,
  StandardMaterial,
  Color3,
  Vector3,
  Mesh,
  PointerEventTypes,
  Observer,
  PointerInfo,
} from "@babylonjs/core";
import type { ArenaMecha, WeaponKind } from "./buildMecha";

export interface GameState {
  score: number;
  time: number;
  lives: number;
  combo: number;
  running: boolean;
  gameOver: boolean;
  weapon: WeaponKind;
}

interface Drone {
  mesh: Mesh;
  speed: number;
  spin: number;
  alive: boolean;
}

interface Effect {
  mesh: Mesh;
  life: number;
  max: number;
  grow: number;
}

/** A punch shockwave that travels forward, clearing drones along its path. */
interface Shock {
  mesh: Mesh;
  pos: Vector3;
  dir: Vector3;
  dist: number;
  maxDist: number;
  hit: Set<Drone>;
}

const ROUND_TIME = 60;
const START_LIVES = 3;
const ARENA = 25; // half-extent the mech can roam
const MOVE_SPEED = 8;
const REACH_DIST = 2.8;
const ACCENT = "#22d3ee";

interface WeaponSpec {
  range: number;
  arcDot: number; // min dot(forward, dirToTarget) to be "in front"
  cooldown: number;
  multi: boolean;
}
const WEAPONS: Record<WeaponKind, WeaponSpec> = {
  cannon: { range: 42, arcDot: 0.94, cooldown: 0.3, multi: false },
  blade: { range: 11, arcDot: 0.1, cooldown: 0.5, multi: true }, // long, wide sweep
  balanced: { range: 4, arcDot: 0.6, cooldown: 0.5, multi: true }, // shockwave carries the range
};

/** Mobile arena combat: pilot the mech, weapon behaviour follows the equipped arm. */
export class ArenaGame {
  private scene: Scene;
  private camera: ArcRotateCamera;
  private mecha: ArenaMecha;
  private onChange: (s: GameState) => void;

  private drones: Drone[] = [];
  private effects: Effect[] = [];
  private shocks: Shock[] = [];
  private pointerObs: Observer<PointerInfo> | null = null;
  private keys = new Set<string>();

  private droneMat: StandardMaterial;
  private beamMat: StandardMaterial;

  private camTarget = new Vector3(0, 3, 0);
  private cooldown = 0;
  private spawnTimer = 0;
  private lastSig = "";

  private state: GameState;

  constructor(
    scene: Scene,
    camera: ArcRotateCamera,
    mecha: ArenaMecha,
    onChange: (s: GameState) => void
  ) {
    this.scene = scene;
    this.camera = camera;
    this.mecha = mecha;
    this.onChange = onChange;

    this.state = {
      score: 0,
      time: ROUND_TIME,
      lives: START_LIVES,
      combo: 1,
      running: false,
      gameOver: false,
      weapon: mecha.weapon,
    };

    this.droneMat = new StandardMaterial("droneMat", scene);
    this.droneMat.diffuseColor = Color3.FromHexString("#f43f5e");
    this.droneMat.emissiveColor = Color3.FromHexString("#f43f5e").scale(0.7);

    this.beamMat = new StandardMaterial("beamMat", scene);
    this.beamMat.emissiveColor = Color3.FromHexString(ACCENT);
    this.beamMat.disableLighting = true;

    this.pointerObs = scene.onPointerObservable.add((pi) => {
      if (pi.type === PointerEventTypes.POINTERDOWN) this.tryAttack();
    });
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    this.keys.add(e.code);
    if (e.code === "Space") {
      e.preventDefault();
      this.tryAttack();
    }
  };
  private onKeyUp = (e: KeyboardEvent) => this.keys.delete(e.code);

  start() {
    this.clearField();
    this.state = {
      score: 0,
      time: ROUND_TIME,
      lives: START_LIVES,
      combo: 1,
      running: true,
      gameOver: false,
      weapon: this.mecha.weapon,
    };
    this.mecha.root.position.set(0, 0, 0);
    this.spawnTimer = 0.6;
    this.cooldown = 0;
    this.emit();
  }

  private emit() {
    const s = this.state;
    const sig = `${s.score}|${Math.ceil(s.time)}|${s.lives}|${s.combo}|${s.running ? 1 : 0}|${s.gameOver ? 1 : 0}`;
    if (sig === this.lastSig) return;
    this.lastSig = sig;
    this.onChange({ ...s });
  }

  // ── Movement input (camera-relative) ──
  private moveDir(): Vector3 {
    const k = this.keys;
    const has = (...codes: string[]) => codes.some((c) => k.has(c));

    let f = this.mecha.root.position.add(new Vector3(0, 3, 0)).subtract(this.camera.position);
    f.y = 0;
    if (f.lengthSquared() < 1e-4) f = new Vector3(0, 0, 1);
    f.normalize();
    const r = new Vector3(f.z, 0, -f.x);

    const dir = Vector3.Zero();
    if (has("KeyW", "ArrowUp")) dir.addInPlace(f);
    if (has("KeyS", "ArrowDown")) dir.subtractInPlace(f);
    if (has("KeyD", "ArrowRight")) dir.addInPlace(r);
    if (has("KeyA", "ArrowLeft")) dir.subtractInPlace(r);
    if (dir.lengthSquared() > 0) dir.normalize();
    return dir;
  }

  private mechaCenter() {
    return this.mecha.root.position.add(new Vector3(0, 3, 0));
  }

  update(dt: number, t: number) {
    this.updateEffects(dt);
    this.updateShocks(dt);

    let moveAmount = 0;
    if (this.state.running) {
      // movement
      const dir = this.moveDir();
      if (dir.lengthSquared() > 0) {
        const pos = this.mecha.root.position;
        pos.x = Math.max(-ARENA, Math.min(ARENA, pos.x + dir.x * MOVE_SPEED * dt));
        pos.z = Math.max(-ARENA, Math.min(ARENA, pos.z + dir.z * MOVE_SPEED * dt));
        // face movement direction (shortest-path)
        const target = Math.atan2(dir.x, dir.z);
        let da = target - this.mecha.root.rotation.y;
        da = Math.atan2(Math.sin(da), Math.cos(da));
        this.mecha.root.rotation.y += da * Math.min(1, dt * 12);
        moveAmount = 1;
      }

      // timer
      this.state.time = Math.max(0, this.state.time - dt);
      if (this.state.time <= 0) {
        this.end();
      } else {
        // spawning
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawn();
          this.spawnTimer = this.spawnInterval();
        }
        this.moveDrones(dt);
      }
    }

    if (this.cooldown > 0) this.cooldown -= dt;

    // camera follows the mech
    const desired = this.mechaCenter();
    Vector3.LerpToRef(this.camTarget, desired, Math.min(1, dt * 4), this.camTarget);
    this.camera.setTarget(this.camTarget);

    this.mecha.update(dt, t, moveAmount);
    this.emit();
  }

  private difficulty() {
    return 1 - this.state.time / ROUND_TIME;
  }
  private spawnInterval() {
    return 1.25 - this.difficulty() * 0.8;
  }

  private spawn() {
    const d = MeshBuilder.CreatePolyhedron("drone", { type: 1, size: 0.5 }, this.scene);
    d.material = this.droneMat;
    d.metadata = { drone: true };
    const angle = Math.random() * Math.PI * 2;
    const radius = 20 + Math.random() * 6;
    const c = this.mecha.root.position;
    d.position.set(
      c.x + Math.sin(angle) * radius,
      2.4 + Math.random() * 3,
      c.z + Math.cos(angle) * radius
    );
    this.drones.push({
      mesh: d,
      speed: 2.4 + this.difficulty() * 3.2 + Math.random() * 0.8,
      spin: (Math.random() - 0.5) * 3,
      alive: true,
    });
  }

  private moveDrones(dt: number) {
    const center = this.mechaCenter();
    for (const d of this.drones) {
      if (!d.alive) continue;
      d.mesh.rotation.y += d.spin * dt;
      d.mesh.rotation.x += d.spin * 0.5 * dt;
      const dir = center.subtract(d.mesh.position);
      const dist = dir.length();
      if (dist <= REACH_DIST) {
        d.alive = false;
        this.spawnBurst(d.mesh.position.clone(), "#f43f5e");
        this.destroyDrone(d);
        this.mecha.flinch();
        this.state.lives -= 1;
        this.state.combo = 1;
        if (this.state.lives <= 0) {
          this.emit();
          this.end();
          return;
        }
        continue;
      }
      dir.normalize().scaleInPlace(d.speed * dt);
      d.mesh.position.addInPlace(dir);
    }
  }

  // ── Attacking — behaviour depends on the equipped weapon ──
  private tryAttack() {
    if (!this.state.running || this.cooldown > 0) return;
    const spec = WEAPONS[this.mecha.weapon];
    this.cooldown = spec.cooldown;
    this.mecha.attack();

    const origin = this.mechaCenter();
    const forward = this.mecha.forward();

    // Fists launch a traveling shockwave instead of an instant hit.
    if (this.mecha.weapon === "balanced") {
      this.spawnShock(origin, forward);
      return;
    }

    const inRange = this.drones.filter((d) => {
      if (!d.alive) return false;
      const v = d.mesh.position.subtract(origin);
      v.y = 0;
      const dist = v.length();
      if (dist > spec.range || dist < 0.001) return false;
      return Vector3.Dot(v.normalize(), forward) >= spec.arcDot;
    });

    let hits: Drone[] = [];
    if (this.mecha.weapon === "cannon") {
      // single nearest target
      let best: Drone | null = null;
      let bestD = Infinity;
      for (const d of inRange) {
        const dd = Vector3.DistanceSquared(d.mesh.position, origin);
        if (dd < bestD) {
          bestD = dd;
          best = d;
        }
      }
      if (best) {
        hits = [best];
        this.spawnBeam(best.mesh.position.clone());
      }
    } else {
      hits = inRange;
      this.spawnArc(origin, forward, "#67e8f9", 6); // wide saber sweep
    }

    for (const d of hits) {
      d.alive = false;
      this.spawnBurst(d.mesh.position.clone(), ACCENT);
      this.destroyDrone(d);
    }

    if (hits.length > 0) {
      this.state.score += 10 * this.state.combo * hits.length;
      this.state.combo = Math.min(this.state.combo + 1, 9);
      this.emit();
    }
  }

  // ── VFX ──
  private spawnBeam(target: Vector3) {
    const beam = MeshBuilder.CreateTube(
      "beam",
      { path: [this.mecha.muzzle(), target], radius: 0.07, tessellation: 6 },
      this.scene
    );
    beam.material = this.beamMat;
    beam.isPickable = false;
    this.effects.push({ mesh: beam, life: 0.12, max: 0.12, grow: 0 });
  }

  private spawnArc(center: Vector3, forward: Vector3, hex: string, diameter: number) {
    const ring = MeshBuilder.CreateTorus("arc", { diameter, thickness: 0.36, tessellation: 30 }, this.scene);
    const m = new StandardMaterial("arcMat", this.scene);
    m.emissiveColor = Color3.FromHexString(hex);
    m.disableLighting = true;
    m.alpha = 0.85;
    ring.material = m;
    ring.position.copyFrom(center).addInPlace(forward.scale(diameter * 0.32));
    ring.position.y = 2.4;
    ring.isPickable = false;
    this.effects.push({ mesh: ring, life: 0.32, max: 0.32, grow: 4 });
  }

  private spawnShock(origin: Vector3, forward: Vector3) {
    const ring = MeshBuilder.CreateTorus("shock", { diameter: 3, thickness: 0.5, tessellation: 28 }, this.scene);
    const m = new StandardMaterial("shockMat", this.scene);
    m.emissiveColor = Color3.FromHexString("#fbbf24");
    m.disableLighting = true;
    m.alpha = 0.95;
    ring.material = m;
    const pos = origin.clone();
    pos.y = 2.4;
    ring.position.copyFrom(pos);
    ring.isPickable = false;
    const dir = forward.clone();
    dir.y = 0;
    dir.normalize();
    this.shocks.push({ mesh: ring, pos, dir, dist: 0, maxDist: 15, hit: new Set() });
  }

  private updateShocks(dt: number) {
    const SPEED = 24;
    for (const sh of this.shocks) {
      const step = SPEED * dt;
      sh.dist += step;
      sh.pos.addInPlace(sh.dir.scale(step));
      sh.mesh.position.x = sh.pos.x;
      sh.mesh.position.z = sh.pos.z;
      const k = sh.dist / sh.maxDist;
      const radius = 1.8 + k * 3.0;
      sh.mesh.scaling.setAll(radius / 1.5);
      const mm = sh.mesh.material as StandardMaterial;
      if (mm) mm.alpha = Math.max(0, 0.9 * (1 - k));

      if (!this.state.running) continue;
      for (const d of this.drones) {
        if (!d.alive || sh.hit.has(d)) continue;
        const dx = d.mesh.position.x - sh.pos.x;
        const dz = d.mesh.position.z - sh.pos.z;
        if (dx * dx + dz * dz <= radius * radius) {
          sh.hit.add(d);
          d.alive = false;
          this.spawnBurst(d.mesh.position.clone(), "#fbbf24");
          this.destroyDrone(d);
          this.state.score += 10 * this.state.combo;
          this.state.combo = Math.min(this.state.combo + 1, 9);
        }
      }
    }
    this.shocks = this.shocks.filter((sh) => {
      if (sh.dist >= sh.maxDist) {
        sh.mesh.dispose();
        return false;
      }
      return true;
    });
  }

  private spawnBurst(at: Vector3, hex: string) {
    const burst = MeshBuilder.CreateSphere("burst", { diameter: 0.6, segments: 8 }, this.scene);
    const m = new StandardMaterial("burstMat", this.scene);
    m.emissiveColor = Color3.FromHexString(hex);
    m.disableLighting = true;
    burst.material = m;
    burst.position.copyFrom(at);
    burst.isPickable = false;
    this.effects.push({ mesh: burst, life: 0.25, max: 0.25, grow: 9 });
  }

  private updateEffects(dt: number) {
    for (const e of this.effects) {
      e.life -= dt;
      const k = 1 - e.life / e.max;
      if (e.grow > 0) e.mesh.scaling.setAll(1 + k * e.grow * 0.12);
      const mm = e.mesh.material as StandardMaterial;
      if (mm) mm.alpha = Math.max(0, 1 - k);
    }
    this.effects = this.effects.filter((e) => {
      if (e.life <= 0) {
        e.mesh.dispose();
        return false;
      }
      return true;
    });
  }

  private destroyDrone(drone: Drone) {
    drone.mesh.dispose();
    this.drones = this.drones.filter((d) => d !== drone);
  }
  private clearField() {
    this.drones.forEach((d) => d.mesh.dispose());
    this.drones = [];
    this.effects.forEach((e) => e.mesh.dispose());
    this.effects = [];
    this.shocks.forEach((s) => s.mesh.dispose());
    this.shocks = [];
  }

  private end() {
    this.state.running = false;
    this.state.gameOver = true;
    this.clearField();
    this.emit();
  }

  dispose() {
    if (this.pointerObs) this.scene.onPointerObservable.remove(this.pointerObs);
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    this.clearField();
  }
}
