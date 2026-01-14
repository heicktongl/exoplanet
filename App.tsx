
/// <reference types="@react-three/fiber" />
import React, { useState, Suspense, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import Sidebar from './components/Sidebar';
import InfoOverlay from './components/InfoOverlay';
import Planet from './components/Planet';
import SpaceBackground from './components/SpaceBackground';
import { Exoplanet } from './types';
import { INITIAL_PLANETS } from './constants';
import { generateExoplanet } from './services/geminiService';

const App: React.FC = () => {
  const [currentPlanet, setCurrentPlanet] = useState<Exoplanet>(INITIAL_PLANETS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<Exoplanet[]>(INITIAL_PLANETS);

  const handleSelectPlanet = useCallback((planet: Exoplanet) => {
    setCurrentPlanet(planet);
  }, []);

  const handleGenerate = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const newPlanet = await generateExoplanet();
      // Since generateExoplanet returns random IDs, we add to history if unique
      setHistory(prev => [newPlanet, ...prev].slice(0, 10)); 
      setCurrentPlanet(newPlanet);
    } catch (error) {
      console.error("Discovery error:", error);
      alert("Lost communication with long-range sensors. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-full h-screen relative bg-black select-none overflow-hidden">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows gl={{ antialias: true }}>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
            <OrbitControls 
              enablePan={false} 
              enableZoom={true} 
              minDistance={2} 
              maxDistance={10}
              autoRotate
              autoRotateSpeed={0.5}
            />
            
            <SpaceBackground />
            
            <group position={[1, 0, 0]}>
               <Planet planet={currentPlanet} />
               <ContactShadows 
                  opacity={0.4} 
                  scale={10} 
                  blur={2} 
                  far={10} 
                  resolution={256} 
                  color="#000000" 
               />
            </group>

            <Environment preset="night" />
          </Suspense>
        </Canvas>
      </div>

      {/* UI Elements */}
      <Sidebar 
        onSelect={handleSelectPlanet} 
        onGenerate={handleGenerate} 
        currentId={currentPlanet.id}
        isGenerating={isGenerating}
      />
      
      <InfoOverlay planet={currentPlanet} />

      {/* Ambient HUD Decoration */}
      <div className="fixed bottom-8 left-80 text-[10px] font-space text-white/20 flex gap-8 z-10">
        <div className="flex flex-col">
          <span>COORDINATES: X-392 Y-112 Z-009</span>
          <span>SENSOR: ACTIVE</span>
        </div>
        <div className="flex flex-col">
          <span>LATENCY: 4.2ms</span>
          <span>FLUX: STABLE</span>
        </div>
      </div>

      <div className="fixed top-8 left-80 z-10 pointer-events-none">
        <div className="w-32 h-[1px] bg-gradient-to-r from-blue-500/50 to-transparent" />
        <div className="text-[10px] text-blue-500 font-bold tracking-widest mt-2 uppercase">
          Neural Link: Established
        </div>
      </div>

      {/* Loading State Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-white">
          <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-6" />
          <h2 className="text-2xl font-space font-bold animate-pulse">Scanning Deep Space...</h2>
          <p className="text-white/40 mt-2">Connecting to Gemini Array Sensors</p>
        </div>
      )}
    </div>
  );
};

export default App;
