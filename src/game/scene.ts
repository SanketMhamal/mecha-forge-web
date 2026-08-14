import {
  Engine,
  Scene,
  ArcRotateCamera,
  HemisphericLight,
  DirectionalLight,
  Vector3,
  Color3,
  Color4,
  MeshBuilder,
  StandardMaterial,
  ShadowGenerator,
  GlowLayer,
} from "@babylonjs/core";

export interface ArenaScene {
  engine: Engine;
  scene: Scene;
  camera: ArcRotateCamera;
  shadow: ShadowGenerator;
  glow: GlowLayer;
  dispose: () => void;
}

/**
 * Boots a Babylon engine + scene for the arena: framed camera, key/fill
 * lighting with shadows, a cyan grid floor and a glow layer for beams/eyes.
 */
export function createArenaScene(canvas: HTMLCanvasElement): ArenaScene {
  const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true }, true);
  const scene = new Scene(engine);
  scene.clearColor = new Color4(0.04, 0.055, 0.09, 1);
  scene.fogMode = Scene.FOGMODE_EXP2;
  scene.fogColor = new Color3(0.04, 0.055, 0.09);
  scene.fogDensity = 0.018;

  const camera = new ArcRotateCamera(
    "cam",
    -Math.PI / 2,
    Math.PI / 2.35,
    17,
    new Vector3(0, 2.4, 0),
    scene
  );
  camera.lowerBetaLimit = 0.6;
  camera.upperBetaLimit = Math.PI / 2.05;
  camera.lowerRadiusLimit = 11;
  camera.upperRadiusLimit = 26;
  camera.wheelDeltaPercentage = 0.01;
  camera.attachControl(canvas, true);

  const hemi = new HemisphericLight("hemi", new Vector3(0, 1, 0), scene);
  hemi.intensity = 0.55;
  hemi.diffuse = new Color3(0.8, 0.88, 1);
  hemi.groundColor = new Color3(0.05, 0.07, 0.12);

  const key = new DirectionalLight("key", new Vector3(-0.6, -1, 0.5), scene);
  key.position = new Vector3(12, 20, -10);
  key.intensity = 2.0;

  const rim = new DirectionalLight("rim", new Vector3(0.4, -0.3, -1), scene);
  rim.intensity = 0.7;
  rim.diffuse = new Color3(0.2, 0.85, 1);

  const shadow = new ShadowGenerator(2048, key);
  shadow.useBlurExponentialShadowMap = true;
  shadow.blurKernel = 32;
  shadow.darkness = 0.55;

  const glow = new GlowLayer("glow", scene);
  glow.intensity = 0.9;

  // ── Arena floor ──
  const ground = MeshBuilder.CreateGround("ground", { width: 60, height: 60 }, scene);
  const groundMat = new StandardMaterial("groundMat", scene);
  groundMat.diffuseColor = new Color3(0.03, 0.05, 0.08);
  groundMat.specularColor = new Color3(0.05, 0.1, 0.14);
  ground.material = groundMat;
  ground.receiveShadows = true;

  const grid = MeshBuilder.CreateGround("grid", { width: 60, height: 60, subdivisions: 60 }, scene);
  grid.position.y = 0.01;
  const gridMat = new StandardMaterial("gridMat", scene);
  gridMat.wireframe = true;
  gridMat.emissiveColor = new Color3(0.05, 0.32, 0.4);
  gridMat.alpha = 0.28;
  gridMat.disableLighting = true;
  grid.material = gridMat;
  grid.isPickable = false;

  const onResize = () => engine.resize();
  window.addEventListener("resize", onResize);

  const dispose = () => {
    window.removeEventListener("resize", onResize);
    scene.dispose();
    engine.dispose();
  };

  return { engine, scene, camera, shadow, glow, dispose };
}
