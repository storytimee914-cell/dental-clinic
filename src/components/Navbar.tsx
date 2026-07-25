import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Calendar, Menu, X, Shield, Clock } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Booking', href: '#booking', id: 'booking' },
    { label: 'Maps', href: '#maps', id: 'maps' },
    { label: 'Contact Details', href: '#contact', id: 'contact' },
    { label: 'Reviews', href: '#reviews', id: 'reviews' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg shadow-md border-b border-blue-50 dark:border-slate-800 py-3'
          : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-blue-50/80 dark:border-slate-800/80 py-4'
      }`}
    >
      {/* Emergency Top Hotline Bar (Only visible at top) */}
      {!isScrolled && (
        <div className="hidden lg:block bg-gradient-to-r from-teal-700 via-teal-600 to-sky-700 text-white text-xs py-1.5 px-8 -mt-4 mb-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center font-medium">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-teal-200" />
                Mon - Sat: 8:00 AM - 7:00 PM | Sun: Emergency Only
              </span>
              <span className="text-teal-200/50">|</span>
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-teal-200" />
                Most Insurance Plans Accepted & 0% Financing
              </span>
            </div>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 px-3 py-0.5 rounded-full transition-all text-white font-semibold"
            >
              <Phone className="w-3 h-3 text-teal-100" />
              <span>24/7 Toll Free: 1800 266 4321</span>
            </a>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group text-left">
          <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20 text-white group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Lumida
            </span>
            <span className="text-2xl font-bold tracking-tight text-teal-600 dark:text-teal-400">
              Dental
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-700/60 backdrop-blur-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-white/50 dark:hover:bg-slate-700/50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-800 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-teal-600" />
            <span>+91 98765 43210</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="px-6 py-2.5 bg-teal-600 text-white rounded-full font-bold text-xs shadow-lg shadow-teal-600/30 hover:bg-teal-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenBooking}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-teal-600 shadow-sm"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-sky-600"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <a
              href="tel:18002664321"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-teal-700 bg-teal-50 dark:bg-teal-950/50 dark:text-teal-300"
            >
              <Phone className="w-4 h-4" />
              <span>Call Hotline: 1800 266 4321</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-teal-600 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Online</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
