import React from 'react';
import { ANATOMICAL_PARTS } from '../data/dentalData';
import { Sparkles, Eye, Shield, RefreshCw, Brush, CheckCircle, Info } from 'lucide-react';

interface AnatomicalLabProps {
  selectedPartId: string | null;
  onSelectPart: (partId: string) => void;
  isXrayMode: boolean;
  onToggleXray: () => void;
  isCleaned: boolean;
  onToggleCleaned: () => void;
}

export const AnatomicalLab: React.FC<AnatomicalLabProps> = ({
  selectedPartId,
  onSelectPart,
  isXrayMode,
  onToggleXray,
  isCleaned,
  onToggleCleaned
}) => {
  const activePart = ANATOMICAL_PARTS.find((p) => p.id === selectedPartId) || ANATOMICAL_PARTS[0];

  return (
    <section id="3d-lab" className="py-24 bg-gradient-to-b from-white via-sky-50/60 to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-500" />
            <span>3D Interactive Anatomy Explorer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Explore Your Tooth Architecture In Real-Time
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Click through anatomical layers, switch on digital 3D X-Ray transparency, and simulate laser hygiene polishing on the central 3D model.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Interactive Control Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Interactive Part Selectors */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Select Anatomical Layer</span>
                <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold">Click to Highlight</span>
              </h3>

              <div className="grid grid-cols-1 gap-2">
                {ANATOMICAL_PARTS.map((part) => {
                  const isSelected = selectedPartId === part.id;
                  return (
                    <button
                      key={part.id}
                      onClick={() => onSelectPart(part.id)}
                      className={`w-full p-3.5 rounded-2xl text-left text-xs font-semibold transition-all duration-200 flex items-center justify-between border ${
                        isSelected
                          ? 'bg-gradient-to-r from-sky-500/10 via-teal-500/10 to-transparent border-teal-500 text-teal-900 dark:text-teal-200 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200/80 dark:border-slate-700 hover:border-slate-300 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                          style={{ backgroundColor: part.color }}
                        />
                        <span>{part.name}</span>
                      </div>
                      {isSelected && <CheckCircle className="w-4 h-4 text-teal-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Part Deep Dive Detail Box */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white shadow-xl border border-slate-800 space-y-4">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400" />
                <h4 className="text-base font-bold text-white">{activePart.name}</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activePart.function}
              </p>
              <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-800/60 text-xs text-cyan-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-cyan-300">Lumida Hygiene Tip: </span>
                  <span>{activePart.healthTip}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Actionable Hygiene Simulator */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Hygiene Action Simulator Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <button
                onClick={onToggleXray}
                className={`p-6 rounded-3xl border transition-all text-left flex flex-col justify-between space-y-3 ${
                  isXrayMode
                    ? 'bg-gradient-to-br from-cyan-900 via-sky-900 to-slate-900 text-white border-cyan-400 shadow-xl shadow-cyan-500/20'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700 hover:border-cyan-400 shadow-md'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Eye className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isXrayMode ? 'bg-cyan-400 text-slate-950' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                    {isXrayMode ? 'ON' : 'OFF'}
                  </span>
                </div>
                <div>
                  <h4 className="text-base font-bold">3D Digital X-Ray Transparency</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
                    See inside enamel to inspect nerve pulp and root chamber vitality.
                  </p>
                </div>
              </button>

              <button
                onClick={onToggleCleaned}
                className={`p-6 rounded-3xl border transition-all text-left flex flex-col justify-between space-y-3 ${
                  isCleaned
                    ? 'bg-gradient-to-br from-teal-900 via-emerald-900 to-slate-900 text-white border-teal-400 shadow-xl shadow-teal-500/20'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-200 dark:border-slate-700 hover:border-teal-400 shadow-md'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <Brush className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${isCleaned ? 'bg-teal-400 text-slate-950' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>
                    {isCleaned ? 'POLISHED' : 'DIRTY'}
                  </span>
                </div>
                <div>
                  <h4 className="text-base font-bold">Airflow Plaque Polish</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
                    Remove simulated plaque and restore high-gloss porcelain shine.
                  </p>
                </div>
              </button>

            </div>

            {/* Preventive Educational Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-900/50 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Why Early Prevention Matters</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Catching enamel weakness at the micro-cavity stage takes just 15 minutes of pain-free mineral sealing, saving thousands in complex future procedures.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
