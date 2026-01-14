
import React from 'react';
import { Exoplanet } from '../types';

interface InfoOverlayProps {
  planet: Exoplanet;
}

const InfoOverlay: React.FC<InfoOverlayProps> = ({ planet }) => {
  return (
    <div className="fixed right-8 top-8 w-96 z-10 space-y-6">
      <div className="glass p-8 rounded-3xl animate-in fade-in slide-in-from-right duration-700">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em]">Target Identification</span>
            <h2 className="text-4xl font-space font-bold mt-1">{planet.name}</h2>
          </div>
          <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase border border-white/10">
            {planet.type}
          </div>
        </div>

        <p className="text-sm text-white/70 leading-relaxed mb-8 font-light italic">
          "{planet.description}"
        </p>

        <div className="grid grid-cols-2 gap-6">
          <Stat label="DISTANCE" value={`${planet.distance} LY`} subValue="From Earth" />
          <Stat label="MASS" value={`${planet.mass} M⊕`} subValue="Relative to Earth" />
          <Stat label="TEMPERATURE" value={`${planet.temperature} K`} subValue="Surface Avg" />
          <Stat label="ORBITAL PERIOD" value={`${planet.orbitalPeriod} d`} subValue="Full Cycle" />
        </div>
      </div>

      <div className="glass p-6 rounded-3xl animate-in fade-in slide-in-from-right duration-1000 delay-200">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-1 h-8 bg-blue-500 rounded-full" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/50">Atmospheric Analysis</h3>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-[10px] mb-1 text-white/60">
              <span>DENSITY</span>
              <span>{(planet.atmosphereDensity * 100).toFixed(0)}%</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-1000" 
                style={{ width: `${planet.atmosphereDensity * 100}%` }}
              />
            </div>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-white/40">DISCOVERY YEAR</span>
            <span className="text-white/80 font-bold">{planet.discoveryYear}</span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-white/40">SYSTEM RINGS</span>
            <span className={planet.hasRings ? 'text-green-400' : 'text-red-400'}>
              {planet.hasRings ? 'DETECTED' : 'NOT DETECTED'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ label, value, subValue }: { label: string; value: string; subValue: string }) => (
  <div className="space-y-1">
    <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest">{label}</span>
    <div className="text-xl font-space font-semibold text-white/90">{value}</div>
    <span className="text-[9px] text-white/20 uppercase italic">{subValue}</span>
  </div>
);

export default InfoOverlay;
