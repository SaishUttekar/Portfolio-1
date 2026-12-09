import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';
import { InteractiveOrb } from './InteractiveOrb';
import { FloatingCrystals } from './FloatingCrystals';
import { AngelModel } from './AngelModel';
import { useTheme } from '../hooks/useTheme';

export const ThreeScene = () => {
  const { theme, meshEnabled, crystalsMode, activeTab } = useTheme();

  if (!meshEnabled) return null;

  const bgColor = theme === 'dark' ? '#000000' : '#ffffff';
  const isDark = theme === 'dark';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        transition: 'opacity 0.8s ease'
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        gl={{
          powerPreference: 'high-performance',
          antialias: false,
          alpha: false
        }}
        camera={{ fov: 60, position: [0, 0, 5] }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={[bgColor]} />

        {/* Global Lighting */}
        <ambientLight intensity={isDark ? 0.004 : 0.8} />
        <directionalLight
          position={[10, 20, 15]}
          intensity={isDark ? 0.018 : 1.08}
          color={isDark ? '#a0a8ff' : '#fdf6e2'}
        />
        <directionalLight
          position={[-10, -10, -10]}
          intensity={isDark ? 0.005 : 0.3}
          color="#a39af7"
        />

        {/* Independent Suspense boundaries so interactive orb renders immediately */}
        <Suspense fallback={null}>
          <InteractiveOrb />
        </Suspense>

        {isDark && crystalsMode === 'subtle' && (
          <Suspense fallback={null}>
            <FloatingCrystals count={320} />
          </Suspense>
        )}

        {activeTab === 'home' && (
          <Suspense fallback={null}>
            <AngelModel />
          </Suspense>
        )}

        {/* Post-processing: Smooth Bloom + Chromatic Aberration */}
        {isDark && (
          <EffectComposer disableNormalPass multisampling={0}>
            <Bloom
              luminanceThreshold={0.5}
              intensity={0.7}
              mipmapBlur
            />
            <ChromaticAberration offset={new THREE.Vector2(0.0012, 0)} />
          </EffectComposer>
        )}

        <Preload all />
      </Canvas>
    </div>
  );
};
