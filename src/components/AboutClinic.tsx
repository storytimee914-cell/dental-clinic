import React from 'react';
import { Sparkles, ShieldCheck, Heart, Cpu, CheckCircle2, XCircle } from 'lucide-react';

export const AboutClinic: React.FC = () => {
  const comparisons = [
    { feature: '3D Teeth Impressions', traditional: 'Messy, gag-inducing putty molds', lumida: 'Comfortable 90-sec digital 3D HD laser scan' },
    { feature: 'X-Ray Safety & Clarity', traditional: 'Standard film, higher exposure, slow film dev', lumida: 'Low-radiation AI digital 3D radiography' },
    { feature: 'Procedure Pain & Anxiety', traditional: 'Traditional drills, needle sting, noisy environment', lumida: 'Cold laser therapy, painless micro-numbing & noise-cancel headphones' },
    { feature: 'Pricing & Treatment Transparency', traditional: 'Vague estimates with unexpected post-bills', lumida: '100% upfront clear pricing & insurance check before starting' },
    { feature: 'Appointment Availability', traditional: '3-6 week long waiting list for routine checkups', lumida: 'Guaranteed same-day emergency & weekend flexible slots' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-sky-50/50 to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              <span>Our Philosophy & Mission</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Redefining What Going To The Dentist Feels Like
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Founded in 2012, Lumida Dental was created with a clear mission: eliminate dental anxiety through compassionate care, advanced digital technology, and absolute price transparency.
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Whether you are bringing your toddler for their first milestone visit or renewing your confidence with custom porcelain veneers, our spa-like clinic environment keeps you relaxed and comfortable throughout.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                <p className="text-2xl font-black text-teal-600 dark:text-teal-400">100%</p>
                <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">Gentle Care Commitment</p>
                <p className="text-[11px] text-slate-500 mt-1">We move strictly at your comfort pace.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                <p className="text-2xl font-black text-sky-600 dark:text-sky-400">0%</p>
                <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">Hidden Fees or Surprises</p>
                <p className="text-[11px] text-slate-500 mt-1">Clear cost breakdowns guaranteed.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000"
                alt="Lumida Modern Dental Facility"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-lg font-bold">State-of-the-Art Spa Facility</p>
                <p className="text-xs text-slate-200 mt-1">Ergonomic memory-foam chairs, noise-canceling audio, and ceiling entertainment screens.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Side-by-Side Comparison Table */}
        <div className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
          <div className="p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">The Lumida Dental Advantage</h3>
              <p className="text-xs text-slate-400">How our modern 3D clinic compares to traditional dental offices.</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/40">
              Next-Gen Standard
            </span>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-700 text-xs sm:text-sm">
            {comparisons.map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 p-4 sm:p-5 items-center gap-3">
                <div className="md:col-span-4 font-bold text-slate-900 dark:text-white">
                  {row.feature}
                </div>
                <div className="md:col-span-4 flex items-center gap-2 text-slate-500 dark:text-slate-400 bg-red-50/50 dark:bg-red-950/20 p-2.5 rounded-xl border border-red-100 dark:border-red-900/30">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{row.traditional}</span>
                </div>
                <div className="md:col-span-4 flex items-center gap-2 text-teal-900 dark:text-teal-200 bg-teal-50 dark:bg-teal-950/40 p-2.5 rounded-xl border border-teal-200 dark:border-teal-800/60 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>{row.lumida}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
