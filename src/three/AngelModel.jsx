import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../hooks/useTheme';

const ModelMesh = ({ theme, materialRef }) => {
  const { nodes, materials, scene } = useGLTF('/models/angel2/scene.gltf');
  const matName = 'Scottino.250Ktri.4Ktex_Material_u1_v1';

  const material = useMemo(() => {
    const baseMat = materials[matName];
    const mat = baseMat
      ? baseMat.clone()
      : new THREE.MeshStandardMaterial({
          color: theme === 'dark' ? '#d8d8e8' : '#e2e2ec',
          roughness: 0.35,
          metalness: 0.15
        });
    mat.transparent = true;
    mat.opacity = 1;
    if (materialRef) materialRef.current = mat;
    return mat;
  }, [materials, theme, materialRef]);

  const mesh0 = nodes.default_0 || nodes['default_0'];
  const mesh1 = nodes.default_0001 || nodes['default_0.001'];
  const mesh2 = nodes.default_0002 || nodes['default_0.002'];

  if (!mesh0 && !mesh1 && !mesh2 && scene) {
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.transparent = true;
      }
    });
    return (
      <primitive
        object={scene}
        castShadow
        receiveShadow
      />
    );
  }

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <group scale={0.1}>
        {mesh0?.geometry && (
          <mesh
            geometry={mesh0.geometry}
            material={material}
            castShadow
            receiveShadow
          />
        )}
        {mesh1?.geometry && (
          <mesh
            geometry={mesh1.geometry}
            material={material}
            castShadow
            receiveShadow
          />
        )}
        {mesh2?.geometry && (
          <mesh
            geometry={mesh2.geometry}
            material={material}
            castShadow
            receiveShadow
          />
        )}
      </group>
    </group>
  );
};

useGLTF.preload('/models/angel2/scene.gltf');

export const AngelModel = () => {
  const { theme } = useTheme();
  const groupRef = useRef();
  const haloLightRef = useRef();
  const haloCoreMatRef = useRef();
  const haloAuraMatRef = useRef();
  const modelMatRef = useRef();

  const targetVisibility = useRef(1);
  const currentVisibility = useRef(1);

  useEffect(() => {
    const handleScroll = () => {
      // Hero section ends around innerHeight * 0.45 - 0.50
      const heroThreshold = Math.max(window.innerHeight * 0.45, 300);
      const scrollY = window.scrollY || 0;

      if (scrollY <= 0) {
        targetVisibility.current = 1;
      } else if (scrollY >= heroThreshold) {
        targetVisibility.current = 0;
      } else {
        // Smooth linear falloff
        targetVisibility.current = Math.max(0, 1 - scrollY / heroThreshold);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;

    // Smooth lerp towards target visibility (0 when scrolled down, 1 when in hero)
    currentVisibility.current += (targetVisibility.current - currentVisibility.current) * 0.1;
    const v = currentVisibility.current;

    // Completely hide and disable rendering when past hero section
    if (v < 0.004) {
      groupRef.current.visible = false;
      return;
    }

    groupRef.current.visible = true;

    // Position staying framed on the right side of hero section
    const targetX = 0.40;
    // Sinks down slightly and pulls back as it fades
    const targetY = 0.12 - (1 - v) * 0.25;
    const targetZ = 3.9 - (1 - v) * 0.6;
    const targetRotY = -1.0 + (1 - v) * 0.15;

    // Smooth lerp
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.08;
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.08;
    groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.08;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;

    // Scale down smoothly with visibility
    groupRef.current.scale.setScalar(v);

    // Fade halo point light
    if (haloLightRef.current) {
      haloLightRef.current.intensity = 0.65 * v;
    }

    // Fade halo ring materials
    if (haloCoreMatRef.current) {
      haloCoreMatRef.current.opacity = v;
    }
    if (haloAuraMatRef.current) {
      haloAuraMatRef.current.opacity = 0.7 * v;
    }

    // Fade angel sculpture material
    if (modelMatRef.current) {
      modelMatRef.current.opacity = v;
    }
  });

  return (
    <group position={[0, 0, -45]} scale={10}>
      <group ref={groupRef} position={[0.40, 0.12, 3.9]} rotation={[0, -1.0, 0]}>
        <group>
          {/* Glowing Halo Ring System - Sleek, crisp neon halo matching reference image */}
          <group position={[0.02, 0.145, 0.45]} scale={0.086} rotation={[-0.66, 0.1, 0]}>
            {/* Core Sleek Neon Tube */}
            <mesh>
              <torusGeometry args={[1.78, 0.038, 32, 120]} />
              <meshBasicMaterial
                ref={haloCoreMatRef}
                color="#b2bcff"
                transparent
                opacity={1}
                toneMapped={false}
              />
            </mesh>

            {/* Tight Neon Glow Aura */}
            <mesh>
              <torusGeometry args={[1.78, 0.068, 32, 120]} />
              <meshBasicMaterial
                ref={haloAuraMatRef}
                color="#7b8eff"
                transparent
                opacity={0.7}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* Halo Point Light: Soft, moody, intimate blue light spread on the crown of the head */}
          <pointLight
            ref={haloLightRef}
            position={[0.02, 0.15, 0.46]}
            intensity={0.65}
            distance={3.2}
            decay={2}
            color="#8592fa"
          />

          {/* Classical Angel Sculpture */}
          <group scale={1.3} position={[-0.05, -3.775, -0.07]}>
            <ModelMesh theme={theme} materialRef={modelMatRef} />
          </group>
        </group>
      </group>
    </group>
  );
};
