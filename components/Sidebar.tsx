
import React from 'react';
import { Exoplanet } from '../types';
import { INITIAL_PLANETS } from '../constants';

interface SidebarProps {
  onSelect: (planet: Exoplanet) => void;
  onGenerate: () => void;
  currentId?: string;
  isGenerating: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelect, onGenerate, currentId, isGenerating }) => {
  return (
    <div className="fixed left-0 top-0 h-full w-72 glass border-r border-white/10 p-6 flex flex-col z-20">
      <div className="mb-10">
        <h1 className="text-3xl font-space font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          PLANET3D
        </h1>
        <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Exoplanet Explorer</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-tighter mb-2">Discovery Catalog</h2>
        {INITIAL_PLANETS.map((planet) => (
          <button
            key={planet.id}
            onClick={() => onSelect(planet)}
            className={`w-full text-left p-4 rounded-xl transition-all border ${
              currentId === planet.id 
                ? 'bg-white/10 border-white/20' 
                : 'bg-black/20 border-white/5 hover:bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-space font-medium text-sm">{planet.name}</span>
              <div 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: planet.colorPrimary }}
              />
            </div>
            <p className="text-[10px] text-white/40 mt-1">{planet.type}</p>
          </button>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-white/10">
        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className="w-full py-4 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-space font-bold text-sm shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              SCANNING...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              DISCOVER NEW WORLD
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
