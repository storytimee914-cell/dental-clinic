import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { DENTAL_SERVICES, CLINIC_DOCTORS } from '../data/dentalData';
import { BookingFormData } from '../types';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Heart
} from 'lucide-react';

interface BookingSectionProps {
  initialServiceId?: string;
  initialDoctorId?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  initialServiceId = '',
  initialDoctorId = ''
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    serviceId: initialServiceId || DENTAL_SERVICES[0].id,
    doctorId: initialDoctorId || CLINIC_DOCTORS[0].id,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    timeSlot: '10:30 AM',
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    isFirstVisit: true,
    notes: '',
  });

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const timeSlots = [
    '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:30 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.patientName.trim()) {
      setErrorMessage('Please enter the full patient name.');
      return;
    }
    if (!formData.patientEmail.trim() || !formData.patientEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.patientPhone.trim()) {
      setErrorMessage('Please enter mobile phone number for instant SMS confirmation.');
      return;
    }

    const ref = 'LUM-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(ref);
    setStep(3);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // Confetti fallback
    }
  };

  const selectedServiceObj = DENTAL_SERVICES.find((s) => s.id === formData.serviceId) || DENTAL_SERVICES[0];
  const selectedDoctorObj = CLINIC_DOCTORS.find((d) => d.id === formData.doctorId) || CLINIC_DOCTORS[0];

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-slate-50 via-teal-50/20 to-slate-50 dark:from-slate-950 dark:via-teal-950/20 dark:to-slate-950 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-200 dark:border-teal-800">
            <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>Online Appointment Booking</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Schedule Your Pain-Free Visit
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Choose treatment, specialist doctor, date & time. Zero booking fees • Instant digital pass ticket.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200/80 dark:border-slate-800">
          
          {/* Progress Bar */}
          <div className="grid grid-cols-3 gap-2 mb-8 text-center">
            <div className={`p-3 rounded-2xl border text-xs font-bold transition-all ${
              step === 1
                ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                : step > 1
                ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}>
              1. Treatment & Doctor
            </div>
            <div className={`p-3 rounded-2xl border text-xs font-bold transition-all ${
              step === 2
                ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                : step > 2
                ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}>
              2. Date & Patient Info
            </div>
            <div className={`p-3 rounded-2xl border text-xs font-bold transition-all ${
              step === 3
                ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}>
              3. Pass Ticket
            </div>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                  <span>Select Dental Treatment</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {DENTAL_SERVICES.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => setFormData({ ...formData, serviceId: s.id })}
                      className={`p-4 rounded-2xl cursor-pointer border transition-all flex justify-between items-start ${
                        formData.serviceId === s.id
                          ? 'bg-teal-50 dark:bg-teal-950/80 border-teal-500 shadow-md ring-2 ring-teal-500/20'
                          : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-teal-300'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-sm text-slate-900 dark:text-white">{s.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.shortDesc}</p>
                        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mt-2">
                          {s.estimatedPrice} • {s.duration}
                        </p>
                      </div>
                      {formData.serviceId === s.id && (
                        <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                  <span>Choose Specialist</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {CLINIC_DOCTORS.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => setFormData({ ...formData, doctorId: d.id })}
                      className={`p-4 rounded-2xl cursor-pointer border text-center transition-all ${
                        formData.doctorId === d.id
                          ? 'bg-sky-50 dark:bg-sky-950/80 border-sky-500 shadow-md ring-2 ring-sky-500/20'
                          : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-sky-300'
                      }`}
                    >
                      <img src={d.avatarUrl} alt={d.name} className="w-14 h-14 rounded-full mx-auto object-cover mb-2 border-2 border-white shadow-sm" />
                      <p className="font-bold text-sm text-slate-900 dark:text-white">{d.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{d.specialty}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-8 py-4 rounded-2xl font-bold text-xs text-white bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/25 flex items-center gap-2"
                >
                  <span>Proceed To Step 2: Date & Patient Info</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {errorMessage && (
                <div className="p-4 rounded-2xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="p-4 rounded-2xl bg-teal-50/80 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-teal-900 dark:text-teal-200">{selectedServiceObj.title}</p>
                  <p className="text-slate-600 dark:text-slate-300">{selectedDoctorObj.name} • {selectedServiceObj.estimatedPrice}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-teal-700 dark:text-teal-300 font-bold underline"
                >
                  Edit Selection
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Select Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={formData.date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Preferred Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  Full Patient Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      placeholder="rahul@example.com"
                      value={formData.patientEmail}
                      onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    Mobile Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.patientPhone}
                      onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  Comfort Preferences or Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Low noise laser numbing, anxiety-free music, dental checkup..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 rounded-2xl font-bold text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 rounded-2xl font-bold text-xs text-white bg-teal-600 hover:bg-teal-700 shadow-xl shadow-teal-600/25 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Booking & Generate Ticket</span>
                </button>
              </div>

            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-400 mx-auto shadow-lg shadow-teal-500/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950 px-3.5 py-1 rounded-full border border-teal-200 dark:border-teal-800">
                  Pass Reference: {bookingRef}
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                  Appointment Confirmed!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Confirmation sent to <strong className="text-slate-900 dark:text-white">{formData.patientEmail}</strong> and <strong className="text-slate-900 dark:text-white">{formData.patientPhone}</strong>.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left text-xs space-y-3 max-w-lg mx-auto">
                <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">{selectedServiceObj.title}</p>
                    <p className="text-teal-600 dark:text-teal-400 font-semibold">{selectedServiceObj.estimatedPrice}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900 dark:text-white">{formData.timeSlot}</p>
                    <p className="text-slate-500">{formData.date}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                  <p>Specialist: <strong className="text-slate-900 dark:text-white">{selectedDoctorObj.name}</strong></p>
                  <p>Location: <strong className="text-slate-900 dark:text-white">Powai, Mumbai</strong></p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-left text-xs flex items-start gap-3 max-w-lg mx-auto">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <p className="text-teal-800 dark:text-teal-300">
                  <strong>The Lumida Care Guarantee:</strong> Zero wait time priority, 100% pain-free laser equipment, and transparent INR prices.
                </p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-2xl font-bold text-xs text-teal-700 bg-teal-50 dark:bg-teal-950 hover:bg-teal-100"
              >
                Book Another Appointment
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
