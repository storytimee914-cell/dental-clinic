import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/dentalData';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote, CheckCircle2, ThumbsUp } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[activeIdx];

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-200 dark:border-amber-800">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Verified Indian Patient Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved By 18,000+ Smiles Across India
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Real experiences from patients in Mumbai, Bengaluru, Delhi & international NRIs trusting Lumida Dental.
          </p>
        </div>

        {/* Rating Breakdown Banner */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-amber-500/10 via-teal-500/10 to-sky-500/10 dark:from-amber-950/30 dark:via-teal-950/30 dark:to-sky-950/30 p-6 rounded-3xl border border-amber-200/60 dark:border-amber-800/60 mb-14 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-amber-500/30">
              4.98
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 ml-1">5.0 Rating</span>
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">1,500+ Google Verified Patient Reviews</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Powai, Mumbai • Bandra • Indiranagar • Delhi NCR</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-slate-700">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>100% Pain-Free Certified</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-slate-700">
              <ThumbsUp className="w-4 h-4 text-sky-600" />
              <span>99.8% Recommendation</span>
            </div>
          </div>

        </div>

        {/* Featured Review Spotlight */}
        <div className="max-w-4xl mx-auto relative">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-2xl relative overflow-hidden">
            <Quote className="absolute top-6 right-8 w-24 h-24 text-slate-200/60 dark:text-slate-700/30 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-teal-800 dark:text-teal-300 bg-teal-100 dark:bg-teal-950 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                    <span>Verified Patient</span>
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-medium">{activeTestimonial.date}</span>
              </div>

              <p className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed italic">
                "{activeTestimonial.comment}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-200/60 dark:border-slate-700/60">
                <div className="flex items-center gap-4">
                  <img
                    src={activeTestimonial.patientImage}
                    alt={activeTestimonial.patientName}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-teal-500 shadow-md"
                  />
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {activeTestimonial.patientName}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {activeTestimonial.patientRole}
                    </p>
                    <p className="text-xs font-bold text-teal-600 dark:text-teal-400 mt-0.5">
                      Treatment: {activeTestimonial.serviceReceived}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-3 rounded-full bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-600 transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-3 rounded-full bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-600 transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIdx === idx ? 'w-8 bg-teal-500' : 'w-2.5 bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
