import React from 'react';
import { Calendar, ChevronRight, ShieldCheck, Sparkles, Star, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { TextRepel } from './ui/TextRepel';
import { AnimatedGradient } from './ui/AnimatedGradient';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
  scrollProgress?: number;
  selectedPartId?: string | null;
  onSelectPart?: (partId: string) => void;
  isXrayMode?: boolean;
  onToggleXray?: () => void;
  isCleaned?: boolean;
  onToggleCleaned?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onExploreServices,
}) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[85vh] flex items-center">
      
      {/* WebGL Animated Gradient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-85 dark:opacity-90 transition-opacity">
        <AnimatedGradient
          config={{
            preset: "custom",
            color1: "#e0f2fe",
            color2: "#99f6e4",
            color3: "#2dd4bf",
            speed: 12,
            distortion: 25,
            swirl: 55,
            softness: 85,
            scale: 0.85
          }}
          noise={{ opacity: 0.2, scale: 1 }}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F4F9FA]/30 to-[#F4F9FA] dark:via-slate-950/40 dark:to-slate-950" />
      </div>

      {/* Soft Gradient Background Blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-teal-200/40 dark:bg-teal-900/30 rounded-full blur-3xl z-0 pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-sky-200/40 dark:bg-sky-900/30 rounded-full blur-3xl z-0 pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-12 max-w-3xl mx-auto text-center space-y-6 z-10 flex flex-col items-center">
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>Modern Family Dentistry</span>
            </div>

            {/* Main Headline with Interactive Magnetic Physics */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight py-2 uppercase">
              <TextRepel
                text="A HEALTHIER SMILE STARTS HERE"
                className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white justify-center text-center uppercase tracking-tight"
                letterClassName="text-slate-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                radius={140}
                strength={55}
                stiffness={180}
                damping={14}
              />
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed font-medium">
              Experience gentle, high-tech dental care tailored for the whole family. Our specialists combine 3D technology with a personal touch.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-4 bg-teal-600 text-white rounded-2xl font-bold shadow-xl shadow-teal-600/20 hover:bg-teal-700 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Schedule Visit</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreServices}
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-slate-700 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm text-sm"
              >
                Explore Services
              </button>
            </div>

            {/* Value Proposition Micro Bullets */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300 font-medium border-t border-slate-200/60 dark:border-slate-800 w-full">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                <span>100% Pain-Free Guarantee</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                <span>Zero Messy Molds</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                <span>Same-Day Appointments</span>
              </div>
            </div>

            {/* Floating Ratings & Social Proof Card */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex -space-x-2 overflow-hidden">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                  alt="Patient"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
                  alt="Patient"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120"
                  alt="Patient"
                />
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 ml-1">4.98 / 5.0</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Trusted by over 15,000+ happy families
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
