import React, { useState } from 'react';
import { Sparkles, Phone, Mail, MapPin, Shield, Heart, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 via-teal-500 to-cyan-400 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Lumida Dental</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Award-winning family dental practice specializing in gentle, pain-free 3D digital dentistry, cosmetic smile transformations, and 24/7 emergency care.
            </p>

            <form onSubmit={handleSubscribe} className="pt-2">
              <p className="text-xs font-semibold text-slate-200 mb-2">Subscribe for Oral Care Tips & Whitening Offers</p>
              {subscribed ? (
                <div className="p-2.5 rounded-xl bg-teal-950/80 border border-teal-800 text-teal-300 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>Subscribed to Lumida Oral Care Guide!</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 flex-1"
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 text-xs font-bold hover:bg-teal-400 transition-colors"
                  >
                    Join
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">Navigation</p>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#hero" className="hover:text-teal-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Dental Services</a></li>
              <li><a href="#3d-lab" className="hover:text-teal-400 transition-colors">3D Anatomy Explorer</a></li>
              <li><a href="#journey" className="hover:text-teal-400 transition-colors">5-Step Roadmap</a></li>
              <li><a href="#doctors" className="hover:text-teal-400 transition-colors">Our Specialists</a></li>
              <li><a href="#testimonials" className="hover:text-teal-400 transition-colors">Patient Reviews</a></li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">Services</p>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Laser Teeth Whitening</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">3D Precision Implants</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Invisalign Clear Aligners</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Pediatric & Kids Dental</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">24/7 Emergency Care</a></li>
            </ul>
          </div>

          {/* Accreditation Badges */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">Accreditations</p>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-2.5">
                <Shield className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <p className="font-bold text-white">Dental Council of India (DCI)</p>
                  <p className="text-[10px] text-slate-400">Registered & Certified Clinic</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-sky-400 shrink-0" />
                <div>
                  <p className="font-bold text-white">Indian Dental Association (IDA)</p>
                  <p className="text-[10px] text-slate-400">Excellence Award Winner 2026</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Lumida Dental India. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#hero" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#hero" className="hover:text-slate-400">Terms of Service</a>
            <a href="#hero" className="hover:text-slate-400">Accessibility Statement</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
