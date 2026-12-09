import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../hooks/useTheme';

export const FloatingCrystals = ({ count = 1000 }) => {
  const meshRef = useRef();
  const { theme } = useTheme();

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100;
      // Active, visible floating drift speed
      const speed = 0.007 + Math.random() * 0.006;
      const x = (Math.random() - 0.5) * 45;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 15 - 2;
      const scale = 0.05 + Math.random() * 0.04;
      temp.push({ time, speed, x, y, z, scale });
    }
    return temp;
  }, [count]);

  useFrame(() => {
    if (!meshRef.current) return;

    particles.forEach((particle, i) => {
      const u = (particle.time += particle.speed);

      // Lively ambient floating and tumbling motion
      dummy.position.set(
        particle.x + Math.sin(u * 0.6) * 2.4,
        particle.y + Math.cos(u * 0.5) * 2.4,
        particle.z + Math.sin(u * 0.4) * 1.4
      );

      dummy.scale.set(particle.scale, particle.scale, particle.scale);
      dummy.rotation.set(u * 0.6, u * 0.7, u * 0.4);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={theme === 'dark' ? '#d8d8ff' : '#6366f1'}
        roughness={0.2}
        metalness={0.1}
        transparent={true}
        opacity={theme === 'dark' ? 0.45 : 0.25}
      />
    </instancedMesh>
  );
};
