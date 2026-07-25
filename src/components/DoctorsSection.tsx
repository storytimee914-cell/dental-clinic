import React from 'react';
import { CLINIC_DOCTORS } from '../data/dentalData';
import { Doctor } from '../types';
import { Star, Award, GraduationCap, Calendar, Clock, CheckCircle2 } from 'lucide-react';

interface DoctorsSectionProps {
  onSelectDoctorToBook: (doctorId: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onSelectDoctorToBook }) => {
  return (
    <section id="doctors" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-semibold mb-3">
            <Award className="w-3.5 h-3.5 text-teal-500" />
            <span>Master Dental Specialists</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Meet Our World-Class Dental Team
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Our board-certified dentists combine decades of advanced clinical training with a compassionate, gentle patient-first approach.
          </p>
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CLINIC_DOCTORS.map((doc) => (
            <div
              key={doc.id}
              className="group bg-slate-50/80 dark:bg-slate-800/80 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/80 hover:border-teal-300 dark:hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Doctor Photo & Badge */}
              <div className="relative h-72 overflow-hidden bg-slate-200">
                <img
                  src={doc.avatarUrl}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 text-teal-700 dark:text-teal-300 backdrop-blur-md shadow-md border border-teal-200/50">
                  {doc.badge}
                </div>

                {/* Rating Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <p className="text-lg font-bold">{doc.name}</p>
                    <p className="text-xs text-teal-300 font-medium">{doc.title}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-900/70 px-2.5 py-1 rounded-lg backdrop-blur-sm text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{doc.rating}</span>
                  </div>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 space-y-4">
                
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  <GraduationCap className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>{doc.education}</span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {doc.bio}
                </p>

                {/* Availability Schedule */}
                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
                  <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    In-Clinic Availability
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {doc.availableDays.map((day, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800">
                        {day}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectDoctorToBook(doc.id)}
                  className="w-full py-3 rounded-2xl text-xs font-semibold text-white bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 shadow-md shadow-teal-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation With Doctor</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
