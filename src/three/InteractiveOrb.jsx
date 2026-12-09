import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../hooks/useTheme';

// Plane at Z = 0 for the foreground 2D-projected visual orb
const planeForeground = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
// Plane at Z = -3.8 (just in front of the 3D model at Z = -6.0) for the 3D scene point light
const planeScene = new THREE.Plane(new THREE.Vector3(0, 0, 1), 3.8);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2(-10, -10);
const targetForeground = new THREE.Vector3(0, 0, 0);
const targetScene = new THREE.Vector3(0, 0, -3.8);

// High-contrast, tight radial glow texture (sharp core, quick drop-off)
function createRadialGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0.00, 'rgba(255, 255, 255, 1.0)');
  gradient.addColorStop(0.14, 'rgba(225, 235, 255, 0.92)');
  gradient.addColorStop(0.32, 'rgba(165, 185, 255, 0.48)');
  gradient.addColorStop(0.55, 'rgba(115, 135, 255, 0.12)');
  gradient.addColorStop(0.78, 'rgba(70, 95, 245, 0.01)');
  gradient.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// High-contrast chromatic fringe textures (rich saturated red/orange & electric cyan/blue)
function createChromaticFringeTexture(isLeft) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const cx = isLeft ? 140 : 116;
  const gradient = ctx.createRadialGradient(cx, 128, 0, 128, 128, 128);
  if (isLeft) {
    gradient.addColorStop(0.00, 'rgba(255, 75, 40, 0.95)');
    gradient.addColorStop(0.22, 'rgba(255, 60, 30, 0.65)');
    gradient.addColorStop(0.48, 'rgba(255, 40, 20, 0.16)');
    gradient.addColorStop(0.75, 'rgba(200, 20, 10, 0.01)');
    gradient.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  } else {
    gradient.addColorStop(0.00, 'rgba(30, 160, 255, 0.95)');
    gradient.addColorStop(0.22, 'rgba(20, 140, 255, 0.65)');
    gradient.addColorStop(0.48, 'rgba(15, 110, 255, 0.16)');
    gradient.addColorStop(0.75, 'rgba(10, 80, 240, 0.01)');
    gradient.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

export const InteractiveOrb = () => {
  const { theme } = useTheme();
  const visualGroupRef = useRef();
  const sceneLightRef = useRef();
  const currentPosFg = useRef(new THREE.Vector3(0, 0, 0.05));
  const currentPosScene = useRef(new THREE.Vector3(0, 0, -3.8));
  const initialized = useRef(false);
  const hoverScale = useRef(1.0);
  const isHoveredRef = useRef(false);

  // Memoize procedural textures
  const glowTexture = useMemo(() => createRadialGlowTexture(), []);
  const leftFringeTexture = useMemo(() => createChromaticFringeTexture(true), []);
  const rightFringeTexture = useMemo(() => createChromaticFringeTexture(false), []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleMouseOver = (e) => {
      const targetEl = e.target;
      if (
        targetEl.closest &&
        targetEl.closest('a, button, [role="button"], input, select, textarea, .Item_item__h59_f, .LastLocation_badge')
      ) {
        isHoveredRef.current = true;
      } else {
        isHoveredRef.current = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  useFrame(({ camera }) => {
    if (!visualGroupRef.current) return;

    raycaster.setFromCamera(mouse, camera);

    const hitFg = raycaster.ray.intersectPlane(planeForeground, targetForeground);
    const hitScene = raycaster.ray.intersectPlane(planeScene, targetScene);

    if (hitFg) {
      if (!initialized.current) {
        currentPosFg.current.copy(targetForeground);
        if (hitScene) currentPosScene.current.copy(targetScene);
        initialized.current = true;
      } else {
        // Highly responsive cursor tracking (0.22)
        currentPosFg.current.lerp(targetForeground, 0.22);
        if (hitScene) currentPosScene.current.lerp(targetScene, 0.22);
      }

      // Smooth hover scale animation
      const targetScale = isHoveredRef.current ? 1.35 : 1.0;
      hoverScale.current += (targetScale - hoverScale.current) * 0.12;

      visualGroupRef.current.position.set(currentPosFg.current.x, currentPosFg.current.y, 0.05);
      visualGroupRef.current.scale.setScalar(hoverScale.current);

      if (sceneLightRef.current) {
        sceneLightRef.current.position.set(currentPosScene.current.x, currentPosScene.current.y, -3.8);
        const heroThreshold = Math.max(window.innerHeight * 0.45, 300);
        const scrollY = window.scrollY || 0;
        const heroRatio = Math.max(0, Math.min(1, 1 - scrollY / heroThreshold));
        const baseIntensity = isDark ? 5.5 : 2.5;
        sceneLightRef.current.intensity = baseIntensity * heroRatio;
      }
    }
  });

  const isDark = theme === 'dark';

  return (
    <>
      {/* 3D Model Illuminator Point Light:
          Positioned along the cursor camera ray right in front of the statue (Z = -3.8),
          casting a gentle, moody celestial blue light across the model. */}
      <pointLight
        ref={sceneLightRef}
        color={isDark ? '#6f82ff' : '#7161ff'}
        intensity={isDark ? 5.5 : 2.5}
        distance={6.5}
        decay={2}
        castShadow={false}
      />

      {/* Visual Cursor Orb (Foreground at Z = 0.05) */}
      <group ref={visualGroupRef} position={[0, 0, 0.05]}>
        {/* Soft local point light right at the cursor core */}
        <pointLight
          color={isDark ? '#7b8eff' : '#7161ff'}
          intensity={isDark ? 1.5 : 1.2}
          distance={2.2}
          decay={2}
          castShadow={false}
        />

        {isDark && (
          <group>
            {/* Intense Pure White Central Core Sphere */}
            <mesh scale={0.050}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>

            {/* Left Chromatic Fringe Sprite (Warm Red / Orange, softened contrast) */}
            <sprite position={[-0.012, 0, 0.005]} scale={[0.22, 0.22, 1]}>
              <spriteMaterial
                map={leftFringeTexture}
                transparent
                opacity={0.65}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </sprite>

            {/* Right Chromatic Fringe Sprite (Electric Blue / Cyan) */}
            <sprite position={[0.012, 0, 0.005]} scale={[0.22, 0.22, 1]}>
              <spriteMaterial
                map={rightFringeTexture}
                transparent
                opacity={0.70}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </sprite>

            {/* Core Crisp Halo Glow */}
            <sprite position={[0, 0, 0.002]} scale={[0.28, 0.28, 1]}>
              <spriteMaterial
                map={glowTexture}
                transparent
                opacity={0.55}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </sprite>

            {/* Bounded Outer Halo */}
            <sprite position={[0, 0, 0.001]} scale={[0.50, 0.50, 1]}>
              <spriteMaterial
                map={glowTexture}
                transparent
                opacity={0.20}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </sprite>
          </group>
        )}
      </group>
    </>
  );
};
