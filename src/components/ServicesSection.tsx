import React, { useState } from 'react';
import { DENTAL_SERVICES } from '../data/dentalData';
import { DentalService } from '../types';
import {
  ShieldCheck,
  Sparkles,
  Zap,
  Award,
  Sliders,
  HeartPulse,
  Flame,
  Clock,
  Tag,
  ChevronRight,
  CheckCircle2,
  X,
  Calendar
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceId: string) => void;
}

// Audio synthesizer for click sound effect
const playClickSound = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.06);

    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.06);
  } catch {
    // Ignore audio autoplay restrictions
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceToBook }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);

  // Filter services by category
  const filteredServices = activeCategory === 'all'
    ? DENTAL_SERVICES
    : DENTAL_SERVICES.filter((s) => s.category === activeCategory);

  // Map icon strings to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Sparkles': return Sparkles;
      case 'Zap': return Zap;
      case 'Award': return Award;
      case 'Sliders': return Sliders;
      case 'HeartPulse': return HeartPulse;
      case 'Flame': return Flame;
      default: return Sparkles;
    }
  };

  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>Comprehensive Dental Treatments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Tailored Care For Every Smile Stage
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            From gentle preventive cleanings to advanced 3D implants and clear aligner orthodontics, we deliver painless treatments tailored specifically to your needs.
          </p>
        </div>

        {/* Category Filter Tabs with 3D tactile buttons & click sound */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'preventive', label: 'Preventive & Hygiene' },
            { id: 'cosmetic', label: 'Cosmetic & Whitening' },
            { id: 'surgical', label: 'Implants & Surgical' },
            { id: 'orthodontics', label: 'Clear Aligners' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                playClickSound();
                setActiveCategory(tab.id);
              }}
              className={`relative px-6 py-2.5 rounded-2xl text-xs font-bold tracking-wide transition-all duration-150 transform active:translate-y-1 active:border-b-0 select-none cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-teal-600 text-white border-b-4 border-teal-800 shadow-lg shadow-teal-600/30 -translate-y-0.5'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b-4 border-slate-300 dark:border-slate-700 hover:border-teal-400 dark:hover:border-teal-600 hover:-translate-y-0.5 shadow-sm'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="group relative p-6 rounded-3xl bg-white/70 dark:bg-slate-800/80 backdrop-blur border border-white/50 dark:border-slate-700/60 shadow-sm hover:translate-y-[-8px] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Popular Ribbon Tag */}
                {service.isPopular && (
                  <span className="absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800">
                    Most Requested
                  </span>
                )}

                <div>
                  {/* Icon */}
                  <div className="w-10 h-10 bg-teal-500/10 dark:bg-teal-500/20 rounded-xl flex items-center justify-center mb-4 text-teal-600 dark:text-teal-400">
                    <IconComponent className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg mb-2 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Service Meta Specs */}
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-700/60 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-500" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-teal-600" />
                      <span>{service.estimatedPrice}</span>
                    </div>
                  </div>

                  {/* Bullet Benefits */}
                  <div className="space-y-2 mb-6">
                    {service.benefits.slice(0, 3).map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                  <button
                    onClick={() => {
                      playClickSound();
                      setSelectedService(service);
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border-b-4 border-slate-300 dark:border-slate-700 hover:border-slate-400 active:translate-y-0.5 active:border-b-0 transition-all text-center select-none cursor-pointer"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => {
                      playClickSound();
                      onSelectServiceToBook(service.id);
                    }}
                    className="py-2.5 px-5 rounded-xl text-xs font-bold text-white bg-teal-600 border-b-4 border-teal-800 hover:bg-teal-500 active:translate-y-0.5 active:border-b-0 shadow-lg shadow-teal-600/20 transition-all flex items-center gap-1 select-none cursor-pointer"
                  >
                    <span>Book</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Detailed Service Modal Popup */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-500 flex items-center justify-center text-white">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {selectedService.title}
                </h3>
                <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold capitalize">
                  {selectedService.category} Dentistry
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedService.fullDesc}
            </p>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs">
              <div>
                <p className="text-slate-400 font-medium">Average Duration</p>
                <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5">{selectedService.duration}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Estimated Investment</p>
                <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5">{selectedService.estimatedPrice}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Recommended Frequency</p>
                <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5">{selectedService.recommendedFrequency}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Anxiety/Pain Level</p>
                <p className="text-teal-600 dark:text-teal-400 font-bold text-sm mt-0.5">0% Pain (Numbing/Laser)</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Key Treatment Benefits</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedService.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="flex-1 py-3 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const id = selectedService.id;
                  setSelectedService(null);
                  onSelectServiceToBook(id);
                }}
                className="flex-1 py-3 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 shadow-md shadow-teal-500/20 flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule This Service</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
