import React from 'react';
import { CLINIC_STATS } from '../data/dentalData';
import { ShieldCheck, Sparkles, Cpu, Heart, Award, CheckCircle } from 'lucide-react';

export const TrustStats: React.FC = () => {
  const trustPillars = [
    {
      title: 'MDS Specialist Care',
      desc: 'Board-certified MDS specialists trained at AIIMS & Manipal with over 15+ years of clinical surgical experience.',
      icon: Award,
      color: 'from-sky-500 to-blue-600',
    },
    {
      title: 'Advanced 3D Technology',
      desc: '3D intraoral scanners, digital guided surgical placement, and low-dose AI radiography for 100% precise diagnostics.',
      icon: Cpu,
      color: 'from-teal-500 to-emerald-600',
    },
    {
      title: 'Gentle & Pain-Free',
      desc: 'Zero-anxiety environment with cold-laser numbing, ceiling screens, and relaxing aromatherapy comfort care.',
      icon: Heart,
      color: 'from-cyan-500 to-sky-600',
    },
    {
      title: 'Transparent INR Pricing',
      desc: 'Upfront cost estimates in Indian Rupees with zero hidden charges and flexible no-cost EMI options.',
      icon: ShieldCheck,
      color: 'from-indigo-500 to-sky-500',
    },
  ];

  const clinicTechnologies = [
    { name: '3D iTero Intraoral Scanner', badge: 'Zero Impression Molds', desc: 'Creates a 3D digital model of your teeth in under 90 seconds.' },
    { name: 'Guided Cold Laser Therapy', badge: 'Pain-Free Whitening', desc: 'Gently cleans gum line and whitens enamel without zinging sensitivity.' },
    { name: 'AI X-Ray Diagnostic Radar', badge: 'Low Radiation', desc: 'Detects micro-cavities before they become painful or expensive.' },
    { name: 'Airflow Ultrasonic Scaler', badge: 'Gentle Polish', desc: 'Effortlessly removes stubborn smoker and tea stains with warm air-water spray.' },
  ];

  return (
    <section id="care-standard" className="py-20 bg-gradient-to-b from-slate-50 via-sky-50/50 to-white dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 border-y border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Key Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {CLINIC_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-3xl bg-white dark:bg-slate-800/80 border border-teal-100 dark:border-slate-700/80 shadow-md shadow-slate-200/50 dark:shadow-none hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-sky-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent mb-2 font-mono">
                {stat.value}
              </div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{stat.label}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Lumida Care Standard Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/80 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-200 dark:border-teal-800">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>The Lumida Care Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why 18,000+ Families In India Trust Lumida Dental
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            We believe dental care should be transparent, completely pain-free, and empowering. Our 5-Point Care Guarantee protects your comfort, budget, and smile health.
          </p>
        </div>

        {/* 4 Trust Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {trustPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-500/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${pillar.color} flex items-center justify-center text-white shadow-md mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{pillar.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Standard at Lumida</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modern Clinic Technology Showcase Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-slate-800">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-3 py-1 rounded-full">
                Precision Tech Suite
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Cutting-Edge Equipment For Painless Results
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                We continuously invest in state-of-the-art diagnostic and laser tools to ensure faster recovery, higher accuracy, and zero discomfort.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {clinicTechnologies.map((tech, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-bold text-white">{tech.name}</p>
                    <span className="text-[10px] font-semibold text-teal-300 bg-teal-950/80 border border-teal-800 px-2 py-0.5 rounded-full">
                      {tech.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
