import React, { useState } from 'react';
import { JOURNEY_STEPS } from '../data/dentalData';
import { Sparkles, Eye, Activity, ShieldCheck, Award, ChevronRight, CheckCircle2, Clock } from 'lucide-react';

interface DentalJourneyProps {
  onOpenBooking: () => void;
}

export const DentalJourney: React.FC<DentalJourneyProps> = ({ onOpenBooking }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = JOURNEY_STEPS[activeStepIndex];

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye': return Eye;
      case 'Activity': return Activity;
      case 'Sparkles': return Sparkles;
      case 'ShieldCheck': return ShieldCheck;
      case 'Award': return Award;
      default: return Sparkles;
    }
  };

  return (
    <section id="journey" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>5-Step Patient Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your Seamless Journey To A Perfect Smile
          </h2>
          <p className="mt-3 text-base text-slate-300">
            We guide you every single step of the way with total transparency, gentle care, and zero surprises.
          </p>
        </div>

        {/* Horizontal Stepper Progress Bar */}
        <div className="mb-12 relative max-w-4xl mx-auto">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 z-0 hidden sm:block" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-sky-500 to-teal-400 -translate-y-1/2 z-0 transition-all duration-500 hidden sm:block"
            style={{ width: `${(activeStepIndex / (JOURNEY_STEPS.length - 1)) * 100}%` }}
          />

          <div className="grid grid-cols-5 gap-2 relative z-10">
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              const isPassed = activeStepIndex > idx;
              const IconComp = getStepIcon(step.iconName);

              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex flex-col items-center group transition-all`}
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-tr from-sky-400 to-teal-400 text-slate-950 scale-110 shadow-lg shadow-teal-500/30'
                        : isPassed
                        ? 'bg-teal-950 text-teal-300 border border-teal-700'
                        : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className={`text-[11px] font-semibold mt-2 hidden sm:block transition-colors ${
                    isActive ? 'text-teal-300' : 'text-slate-400'
                  }`}>
                    Step {step.stepNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Feature Display Card */}
        <div className="max-w-4xl mx-auto bg-slate-800/90 border border-slate-700 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-950 text-teal-300 border border-teal-800">
                  Step {activeStep.stepNumber} of 5
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  {activeStep.duration}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {activeStep.title}
              </h3>
              <p className="text-sm font-semibold text-cyan-400">
                {activeStep.subtitle}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeStep.description}
              </p>

              {/* Bullet Highlights */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeStep.highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-200 bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/50">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-slate-900/80 rounded-2xl border border-slate-700/60 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-lg">
                <Sparkles className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Ready to start Step 1?</p>
                <p className="text-[11px] text-slate-400 mt-1">Book your zero-risk 3D digital consultation online.</p>
              </div>
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-sky-400 to-teal-400 hover:from-sky-300 hover:to-teal-300 shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <span>Begin Journey</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
