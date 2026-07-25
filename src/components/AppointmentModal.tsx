import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { DENTAL_SERVICES, CLINIC_DOCTORS } from '../data/dentalData';
import { BookingFormData } from '../types';
import { Calendar, Clock, User, Mail, Phone, CheckCircle2, Sparkles, X, Shield, FileText, ChevronRight } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  preselectedDoctorId?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId = '',
  preselectedDoctorId = ''
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    serviceId: preselectedServiceId || DENTAL_SERVICES[0].id,
    doctorId: preselectedDoctorId || CLINIC_DOCTORS[0].id,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    timeSlot: '10:00 AM',
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    isFirstVisit: true,
    notes: '',
  });

  const [step, setStep] = useState<1 | 2 | 3>(1); // Step 1: Service & Doc, Step 2: Info & Date, Step 3: Confirmed
  const [bookingRef, setBookingRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Update selection if passed via props
  useEffect(() => {
    if (preselectedServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: preselectedServiceId }));
    }
    if (preselectedDoctorId) {
      setFormData((prev) => ({ ...prev, doctorId: preselectedDoctorId }));
    }
  }, [preselectedServiceId, preselectedDoctorId]);

  if (!isOpen) return null;

  const timeSlots = [
    '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:30 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.patientName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.patientEmail.trim() || !formData.patientEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.patientPhone.trim()) {
      setErrorMessage('Please enter your phone number for SMS reminders.');
      return;
    }

    // Generate random booking ref
    const ref = 'LUM-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setStep(3);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti triggered');
    }
  };

  const selectedServiceObj = DENTAL_SERVICES.find((s) => s.id === formData.serviceId);
  const selectedDoctorObj = CLINIC_DOCTORS.find((d) => d.id === formData.doctorId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        {step !== 3 && (
          <div className="space-y-2 mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-teal-500" />
              <span>Instant Online Booking</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Schedule Your Dental Visit
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No deposit required • Guaranteed same-day SMS confirmation
            </p>
          </div>
        )}

        {/* Step 1: Service & Doctor Selection */}
        {step === 1 && (
          <div className="space-y-6">
            
            {/* Service Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-2">
                1. Select Dental Service
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DENTAL_SERVICES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, serviceId: s.id })}
                    className={`p-3.5 rounded-2xl text-left border text-xs font-medium transition-all ${
                      formData.serviceId === s.id
                        ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 font-bold shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <p className="text-sm font-bold">{s.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{s.estimatedPrice} • {s.duration}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Doctor Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-2">
                2. Select Specialist Doctor
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CLINIC_DOCTORS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, doctorId: d.id })}
                    className={`p-3 rounded-2xl border text-center text-xs transition-all ${
                      formData.doctorId === d.id
                        ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-950 dark:text-sky-100 font-bold shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <img src={d.avatarUrl} alt={d.name} className="w-10 h-10 rounded-full mx-auto object-cover mb-1" />
                    <p className="font-bold text-xs truncate">{d.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{d.specialty.split('&')[0]}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={() => setStep(2)}
              className="w-full py-3.5 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 shadow-md shadow-teal-500/20 flex items-center justify-center gap-2"
            >
              <span>Continue to Patient Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>

          </div>
        )}

        {/* Step 2: Date, Time & Patient Contact Form */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
                {errorMessage}
              </div>
            )}

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Preferred Time Slot
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Patient Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Full Patient Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="e.g. Sunita Rao"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    placeholder="sunita@example.com"
                    value={formData.patientEmail}
                    onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Mobile Phone (SMS Confirmation) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.patientPhone}
                    onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* First Visit & Special Anxiety Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Special Requests or Comfort Preferences
              </label>
              <textarea
                rows={2}
                placeholder="Let us know if you experience dental anxiety, require sedation, or have insurance questions..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-5 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
              >
                Back
              </button>

              <button
                type="submit"
                className="flex-1 py-3.5 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 via-teal-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 shadow-lg shadow-teal-500/25 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Appointment Booking</span>
              </button>
            </div>

          </form>
        )}

        {/* Step 3: Success Confirmation Ticket */}
        {step === 3 && (
          <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
            
            <div className="w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-400 mx-auto shadow-lg shadow-teal-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/80 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                Booking Reference: {bookingRef}
              </span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-3">
                Appointment Confirmed!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                A confirmation SMS & calendar invite have been sent to <span className="font-semibold text-slate-800 dark:text-slate-200">{formData.patientEmail}</span>.
              </p>
            </div>

            {/* Digital Appointment Pass Card */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-left text-xs space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-700">
                <p className="font-bold text-slate-900 dark:text-white">{selectedServiceObj?.title}</p>
                <p className="font-semibold text-teal-600 dark:text-teal-400">{formData.timeSlot}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                <p><span className="text-slate-400">Doctor:</span> {selectedDoctorObj?.name}</p>
                <p><span className="text-slate-400">Date:</span> {formData.date}</p>
                <p><span className="text-slate-400">Patient:</span> {formData.patientName}</p>
                <p><span className="text-slate-400">Clinic:</span> Lumida Plaza, Powai, Mumbai</p>
              </div>
            </div>

            {/* Lumida Care Standard Guarantee Badge */}
            <div className="p-4 rounded-2xl bg-teal-50/80 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/80 text-left text-xs flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-teal-900 dark:text-teal-200 uppercase tracking-wider text-[11px]">
                  Protected By The Lumida Care Standard
                </p>
                <p className="text-[11px] text-teal-800 dark:text-teal-300 mt-0.5 leading-relaxed">
                  Your visit includes zero-wait appointment priority, 100% pain-free laser technology, and transparent INR pricing with no hidden charges.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-2xl text-xs font-bold text-white bg-slate-900 dark:bg-teal-500 dark:text-slate-950 hover:bg-slate-800 transition-all"
            >
              Done & Return To Website
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
