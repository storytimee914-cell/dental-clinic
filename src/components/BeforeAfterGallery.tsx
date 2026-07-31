import React, { useState, useRef, useCallback, useEffect } from 'react';
import { BEFORE_AFTER_CASES } from '../data/dentalData';
import { Sparkles, ChevronLeft, ChevronRight, CheckCircle2, ArrowLeftRight, Calendar, Award, ShieldCheck } from 'lucide-react';

interface BeforeAfterGalleryProps {
  onOpenBooking?: () => void;
}

// Audio synthesizer for slider interaction
const playSlideSound = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
  } catch {
    // Ignore audio restrictions
  }
};

export const BeforeAfterGallery: React.FC<BeforeAfterGalleryProps> = ({ onOpenBooking }) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = BEFORE_AFTER_CASES[activeCaseIdx];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percent = (x / rect.width) * 100;
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;
    setSliderPos(percent);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  }, [handleMove]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    playSlideSound();
    handleMove(e.clientX);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const prevCase = () => {
    playSlideSound();
    setActiveCaseIdx((prev) => (prev - 1 + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length);
    setSliderPos(50);
  };

  const nextCase = () => {
    playSlideSound();
    setActiveCaseIdx((prev) => (prev + 1) % BEFORE_AFTER_CASES.length);
    setSliderPos(50);
  };

  return (
    <section id="before-after-gallery" className="py-20 bg-gradient-to-b from-[#F4F9FA] via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border-b border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-200 dark:border-teal-800 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Interactive Smile Transformations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Slide & Reveal Real Dental Before & Afters
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Drag the handle left and right to compare actual patient clinical results achieved at Lumida Dental.
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {BEFORE_AFTER_CASES.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => {
                playSlideSound();
                setActiveCaseIdx(idx);
                setSliderPos(50);
              }}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer select-none active:scale-95 ${
                activeCaseIdx === idx
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30 border-b-4 border-teal-800 -translate-y-0.5'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-b-4 border-slate-200 dark:border-slate-700 hover:border-teal-300 shadow-sm'
              }`}
            >
              {c.category}
            </button>
          ))}
        </div>

        {/* Main Comparison Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Interactive Swipe Canvas */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-800 p-3 sm:p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-2xl relative">
              
              {/* Image Comparison Box */}
              <div
                ref={containerRef}
                onMouseDown={handleMouseDown}
                onTouchStart={(e) => {
                  setIsDragging(true);
                  playSlideSound();
                  if (e.touches.length > 0) handleMove(e.touches[0].clientX);
                }}
                onTouchMove={handleTouchMove}
                onTouchEnd={() => setIsDragging(false)}
                className="relative w-full h-[320px] sm:h-[420px] rounded-2xl overflow-hidden select-none cursor-ew-resize touch-none shadow-inner bg-slate-900"
              >
                {/* AFTER IMAGE (Background - Full width) */}
                <img
                  src={activeCase.afterImg}
                  alt={`${activeCase.title} - After`}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                
                {/* AFTER LABEL */}
                <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-xl bg-teal-600/90 text-white text-xs font-extrabold uppercase tracking-wider backdrop-blur-md shadow-md border border-teal-400/30">
                  After Transformation
                </div>

                {/* BEFORE IMAGE (Clipped Foreground) */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ width: `${sliderPos}%` }}
                >
                  <img
                    src={activeCase.beforeImg}
                    alt={`${activeCase.title} - Before`}
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    style={{
                      width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                      maxWidth: 'none'
                    }}
                  />
                  {/* BEFORE LABEL */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-xl bg-slate-900/90 text-amber-300 text-xs font-extrabold uppercase tracking-wider backdrop-blur-md shadow-md border border-amber-400/30">
                    Before Treatment
                  </div>
                </div>

                {/* VERTICAL DIVIDER HANDLE */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(20,184,166,0.8)] z-20 pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-teal-600 text-white border-2 border-white shadow-2xl flex items-center justify-center text-xs font-bold transform hover:scale-110 transition-transform">
                    <ArrowLeftRight className="w-5 h-5" />
                  </div>
                </div>

                {/* DRAG HINT INSTRUCTION */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-slate-900/80 text-white text-xs font-medium backdrop-blur-md border border-white/20 flex items-center gap-2 pointer-events-none opacity-90">
                  <ArrowLeftRight className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
                  <span>Drag left or right to compare</span>
                </div>

              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center justify-between pt-4 px-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Quick Views:</span>
                  <button
                    onClick={() => { playSlideSound(); setSliderPos(100); }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:bg-teal-100 dark:hover:bg-teal-900 transition-colors"
                  >
                    100% Before
                  </button>
                  <button
                    onClick={() => { playSlideSound(); setSliderPos(50); }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:bg-teal-100 dark:hover:bg-teal-900 transition-colors"
                  >
                    50/50 Split
                  </button>
                  <button
                    onClick={() => { playSlideSound(); setSliderPos(0); }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:bg-teal-100 dark:hover:bg-teal-900 transition-colors"
                  >
                    100% After
                  </button>
                </div>

                {/* Prev / Next Case Controls */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={prevCase}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-teal-600 hover:text-white text-slate-700 dark:text-slate-200 transition-all"
                    title="Previous Case"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-slate-400 font-bold px-1">
                    {activeCaseIdx + 1} / {BEFORE_AFTER_CASES.length}
                  </span>
                  <button
                    onClick={nextCase}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-teal-600 hover:text-white text-slate-700 dark:text-slate-200 transition-all"
                    title="Next Case"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Details & Patient Story Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                <span>{activeCase.resultMetric}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {activeCase.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 font-medium">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Led by {activeCase.doctorName}</span>
              </p>
            </div>

            {/* Treatment Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Duration</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{activeCase.duration}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Patient</span>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{activeCase.patientInfo}</p>
              </div>
            </div>

            {/* Patient Quote */}
            <div className="p-5 rounded-2xl bg-teal-50/60 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800/80 relative">
              <p className="text-sm italic text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                "{activeCase.quote}"
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-300">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Verified Patient Case File</span>
              </div>
            </div>

            {/* CTA Button */}
            {onOpenBooking && (
              <button
                onClick={() => {
                  playSlideSound();
                  onOpenBooking();
                }}
                className="w-full py-3.5 px-6 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm border-b-4 border-teal-800 shadow-lg shadow-teal-600/30 active:translate-y-0.5 active:border-b-0 transition-all flex items-center justify-center gap-2 select-none cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Free Smile Consultation</span>
              </button>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
