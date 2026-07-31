/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { MapsSection } from './components/MapsSection';
import { ContactSection } from './components/ContactSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AppointmentModal } from './components/AppointmentModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Booking Modal State (Quick popup fallback)
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState('');
  const [preselectedDoctorId, setPreselectedDoctorId] = useState('');

  // Scroll handler for active nav detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'booking', 'maps', 'contact', 'reviews'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 0) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handlers
  const handleOpenBookingModal = () => {
    setPreselectedServiceId('');
    setPreselectedDoctorId('');
    setIsBookingOpen(true);
  };

  const handleSelectServiceToBook = (serviceId: string) => {
    // Scroll directly to the inline booking section on the page
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setPreselectedServiceId(serviceId);
      setIsBookingOpen(true);
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F9FA] dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-teal-600 selection:text-white font-sans antialiased relative">
      
      {/* Sticky Top Navigation */}
      <Navbar
        onOpenBooking={handleOpenBookingModal}
        activeSection={activeSection}
      />

      {/* Main Page Content Sections - Strictly Ordered Series */}
      <main className="relative z-10 pt-16">
        
        {/* 1. HOME */}
        <Hero
          onOpenBooking={handleOpenBookingModal}
          onExploreServices={scrollToServices}
        />

        {/* BEFORE & AFTER SWIPE GALLERY */}
        <BeforeAfterGallery onOpenBooking={handleOpenBookingModal} />

        {/* 2. SERVICES */}
        <ServicesSection
          onSelectServiceToBook={handleSelectServiceToBook}
        />

        {/* 3. BOOKING */}
        <BookingSection
          initialServiceId={preselectedServiceId}
          initialDoctorId={preselectedDoctorId}
        />

        {/* 4. MAPS */}
        <MapsSection />

        {/* 5. CONTACT DETAILS */}
        <ContactSection
          onOpenBooking={handleOpenBookingModal}
        />

        {/* 6. REVIEWS */}
        <TestimonialsSection />

      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Quick Modal fallback */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={preselectedServiceId}
        preselectedDoctorId={preselectedDoctorId}
      />

    </div>
  );
}
