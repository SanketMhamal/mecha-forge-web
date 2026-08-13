"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";
import { renderToStaticMarkup } from "react-dom/server";
import * as THREE from "three";
import { HeadSVG, TorsoSVG, ArmsSVG, LegsSVG, BackpackSVG } from "./svg";
import { PartColors } from "@/types";

const SVG_REGISTRY: Record<string, React.FC<any>> = {
  head: HeadSVG,
  torso: TorsoSVG,
  arms: ArmsSVG,
  legs: LegsSVG,
  backpack: BackpackSVG,
};

// Exploded Z-depths for deep parallax 3D effect
const MECHA_PARTS = [
  { id: "backpack_right", category: "backpack", side: "right", z: -1.2 },
  { id: "arms_right", category: "arms", side: "right", z: -0.8 },
  { id: "legs_right", category: "legs", side: "right", z: -0.4 },
  { id: "backpack_center", category: "backpack", side: "center", z: -0.2 },
  { id: "legs_center", category: "legs", side: "center", z: -0.1 },
  { id: "torso", category: "torso", side: "both", z: 0 },
  { id: "head", category: "head", side: "both", z: 0.1 },
  { id: "legs_left", category: "legs", side: "left", z: 0.3 },
  { id: "backpack_left", category: "backpack", side: "left", z: 0.5 },
  { id: "arms_left", category: "arms", side: "left", z: 0.9 },
];

interface SvgPlaneProps {
  category: string;
  side: string;
  z: number;
  variant: string;
  colors?: PartColors;
  onPartClick: (category: string) => void;
}

function SvgPlane({ category, side, z, variant, colors, onPartClick }: SvgPlaneProps) {
  const SvgComponent = SVG_REGISTRY[category];
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (!SvgComponent || !variant) return;
    
    // Render the React SVG Component to a static string
    const svgString = renderToStaticMarkup(
      <SvgComponent variant={variant} layer="solid" colors={colors} side={side} />
    );
    
    // Inject width/height if missing so TextureLoader knows the dimensions
    const sizedSvgString = svgString.replace('<svg ', '<svg width="1024" height="1024" ');
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sizedSvgString);
    
    const loader = new THREE.TextureLoader();
    let isMounted = true;
    
    loader.load(url, (loadedTexture) => {
      if (!isMounted) {
        loadedTexture.dispose();
        return;
      }
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
      loadedTexture.anisotropy = 16;
      loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;
      setTexture((prev) => {
        if (prev) prev.dispose();
        return loadedTexture;
      });
    });
    
    return () => {
      isMounted = false;
    };
  }, [SvgComponent, variant, colors, side]);

  // Cleanup texture on unmount
  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  if (!texture) return null;

  return (
    <mesh 
      position={[0, 0, z]} 
      onClick={(e) => { 
        e.stopPropagation(); 
        onPartClick(category); 
      }}
      // Cursor styling on hover
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      <planeGeometry args={[12, 12]} />
      {/* basic material ignores lighting, which matches the vector aesthetic */}
      <meshBasicMaterial 
        map={texture} 
        transparent 
        alphaTest={0.01} 
        side={THREE.DoubleSide} 
      />
    </mesh>
  );
}

interface MechaViewerWebGLProps {
  currentBuild: Record<string, string>;
  partColors: Record<string, PartColors>;
  onPartClick: (category: string) => void;
}

export default function MechaViewerWebGL({
  currentBuild,
  partColors,
  onPartClick,
}: MechaViewerWebGLProps) {
  return (
    <div className="w-full max-w-[800px] aspect-square relative cursor-move">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <ambientLight intensity={1} />
        
        {/* Render all independent depth planes */}
        <group position={[0, -1, 0]}>
          {MECHA_PARTS.map(({ id, category, side, z }) => {
            const variant = currentBuild[category];
            const colors = partColors[category];
            
            if (!variant) return null;
            
            return (
              <SvgPlane
                key={`${id}-${variant}`}
                category={category}
                side={side}
                z={z}
                variant={variant}
                colors={colors}
                onPartClick={onPartClick}
              />
            );
          })}
        </group>
        
        {/* Adds a nice grounded shadow effect below the mecha */}
        <ContactShadows 
          position={[0, -5, 0]} 
          opacity={0.4} 
          scale={20} 
          blur={2} 
          far={10} 
          color="#00ffff"
        />

        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          // Restrict horizontal rotation to +/- 45 degrees so they can't see the zero-thickness planes
          minAzimuthAngle={-Math.PI / 4}
          maxAzimuthAngle={Math.PI / 4}
          // Restrict vertical rotation slightly
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
        
        {/* Environment adds nice subtle ambient tones */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
