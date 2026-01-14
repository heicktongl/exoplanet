
/// <reference types="@react-three/fiber" />
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, MeshWobbleMaterial, Points, PointMaterial, Ring } from '@react-three/drei';
import * as THREE from 'three';
import { Exoplanet } from '../types';

interface PlanetProps {
  planet: Exoplanet;
}

const Planet: React.FC<PlanetProps> = ({ planet }) => {
  const planetRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Mesh>(null);

  // Smooth rotation
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (planetRef.current) {
      planetRef.current.rotation.y = time * 0.1;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = time * 0.05;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = time * 0.15;
      cloudsRef.current.rotation.z = Math.sin(time * 0.1) * 0.05;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = time * 0.02;
    }
  });

  const materialProps = useMemo(() => {
    switch (planet.type) {
      case 'Lava World':
        return { distort: 0.2, speed: 2, roughness: 0.5 };
      case 'Gas Giant':
        return { distort: 0.1, speed: 1, roughness: 0.8 };
      case 'Ocean World':
        return { distort: 0.05, speed: 1.5, roughness: 0.2 };
      default:
        return { distort: 0, speed: 0, roughness: 0.7 };
    }
  }, [planet.type]);

  return (
    <group>
      {/* Core Planet Body */}
      <Sphere ref={planetRef} args={[1, 64, 64]}>
        {planet.type === 'Lava World' ? (
          <MeshDistortMaterial
            color={planet.colorPrimary}
            emissive={planet.colorSecondary}
            emissiveIntensity={0.5}
            {...materialProps}
          />
        ) : (
          <meshStandardMaterial
            color={planet.colorPrimary}
            roughness={materialProps.roughness}
            metalness={0.1}
          />
        )}
      </Sphere>

      {/* Atmosphere / Glow */}
      <Sphere ref={atmosphereRef} args={[1.05, 64, 64]}>
        <meshStandardMaterial
          color={planet.colorSecondary}
          transparent
          opacity={0.2 * planet.atmosphereDensity}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Cloud Layer (for habitable/ocean worlds) */}
      {(planet.type === 'Ocean World' || planet.type === 'Terrestrial') && (
        <Sphere ref={cloudsRef} args={[1.02, 64, 64]}>
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.3 * planet.atmosphereDensity}
          />
        </Sphere>
      )}

      {/* Rings */}
      {planet.hasRings && (
        <Ring ref={ringsRef} args={[1.4, 2.2, 64]} rotation={[Math.PI / 2.5, 0, 0]}>
          <meshStandardMaterial
            color={planet.colorSecondary}
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </Ring>
      )}

      {/* Atmospheric Particles */}
      <Particles count={500} color={planet.colorSecondary} />
    </group>
  );
};

const Particles = ({ count, color }: { count: number; color: string }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 1.1 + Math.random() * 0.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = radius * Math.cos(phi);
    }
    return p;
  }, [count]);

  return (
    <Points positions={points}>
      <PointMaterial
        transparent
        color={color}
        size={0.015}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

export default Planet;
