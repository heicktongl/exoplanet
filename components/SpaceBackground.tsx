
/// <reference types="@react-three/fiber" />
import React, { useMemo } from 'react';
import { Stars, Sparkles } from '@react-three/drei';

const SpaceBackground: React.FC = () => {
  return (
    <>
      <color attach="background" args={['#020205']} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={100} scale={10} size={1} speed={0.2} opacity={0.5} color="#ffffff" />
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -5, -5]} intensity={0.5} color="#4444ff" />
    </>
  );
};

export default SpaceBackground;
