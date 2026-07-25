import React from 'react';
import { MapPin, Navigation, Car, Bus, Compass, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';

export const MapsSection: React.FC = () => {
  return (
    <section id="maps" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-200 dark:border-sky-800">
            <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Maps & Location Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Find Us In Powai, Mumbai
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Conveniently positioned in Hiranandani Health Plaza with free valet parking and wheelchair access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Viewer Column */}
          <div className="lg:col-span-8 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 p-4 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Interactive Clinic Map</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Suite 300, Hiranandani Health Plaza, Central Ave, Powai</p>
              </div>
              <a
                href="https://maps.google.com/?q=Powai+Mumbai+Lumida+Dental"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 shadow-md transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open Google Maps</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>

            {/* Map Frame Embed */}
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-inner bg-slate-200 dark:bg-slate-900">
              <iframe
                title="Lumida Dental Center Powai Mumbai Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.789182315!2d72.9095!3d19.1176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c80000000001%3A0x1!2sPowai%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale dark:invert dark:contrast-125 opacity-90 hover:grayscale-0 transition-all duration-300"
                loading="lazy"
                allowFullScreen
              />

              {/* Map Badge Overlay */}
              <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 text-xs flex items-center gap-3 pointer-events-none">
                <div className="w-3 h-3 rounded-full bg-teal-500 animate-ping" />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Lumida Dental Center & 3D Lab</p>
                  <p className="text-[11px] text-teal-600 dark:text-teal-400 font-semibold">Open Today: 8:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>

            {/* Travel Time Chips */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <p className="text-[10px] text-slate-400 font-bold uppercase">IIT Bombay Gate</p>
                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">3 Mins Drive</p>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Saki Naka Metro</p>
                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">8 Mins Drive</p>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <p className="text-[10px] text-slate-400 font-bold uppercase">International Airport</p>
                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">18 Mins Drive</p>
              </div>
            </div>

          </div>

          {/* Parking & Directions Column */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xl space-y-6">
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-500" />
                <span>Directions & Arrival</span>
              </h3>

              <div className="space-y-4 text-xs">
                
                {/* Valet Parking */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <Car className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Free Patient Parking</p>
                    <p className="text-slate-600 dark:text-slate-300">Validated 2-hour underground parking at Basement B1. Valet service available at entrance.</p>
                  </div>
                </div>

                {/* Public Transit */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 shrink-0 mt-0.5">
                    <Bus className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Public Bus & Metro</p>
                    <p className="text-slate-600 dark:text-slate-300">BEST Bus Stop #124 right outside Hiranandani Health Plaza. Nearest Metro station: Powai / Saki Naka Line 1.</p>
                  </div>
                </div>

                {/* Landmark */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Key Landmarks</p>
                    <p className="text-slate-600 dark:text-slate-300">Opposite Galleria Shopping Mall, 3rd Floor Suite 300 above HDFC Bank.</p>
                  </div>
                </div>

              </div>

              {/* Assistance Note */}
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-xs flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0" />
                <p className="text-sky-900 dark:text-sky-300 leading-relaxed">
                  <strong>Wheelchair Accessible:</strong> Dedicated elevator access directly from parking level B1 to Suite 300.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
