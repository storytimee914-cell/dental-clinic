import React, { useState } from 'react';
import { Phone, Mail, Clock, ShieldAlert, Send, CheckCircle2, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenBooking }) => {
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryForm.name && inquiryForm.phone) {
      setInquirySent(true);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-200 dark:border-teal-800">
            <Phone className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>Contact Details & Helpline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Direct Helpline & Instant Inquiry
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Reach our patient care desk directly via toll-free helpline, WhatsApp desk, or send an instant message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Details & Channels Card */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                Clinic Phone & Hours
              </h3>

              <div className="space-y-5 text-xs">
                
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">Appointments & Mobile</p>
                    <p className="text-teal-600 dark:text-teal-400 font-bold mt-0.5 text-xs">+91 98765 43210 (Mobile & WhatsApp)</p>
                    <p className="text-slate-500 mt-0.5">1800 266 4321 (Toll Free Hotline)</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center text-sky-600 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">Patient Care Email</p>
                    <p className="text-slate-700 dark:text-slate-300 font-semibold mt-0.5">care@lumidadental.com</p>
                    <p className="text-slate-500 mt-0.5">Response within 2 hours guaranteed</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">Working Hours</p>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">Mon - Fri: 8:00 AM - 7:00 PM</p>
                    <p className="text-slate-600 dark:text-slate-300">Saturday: 9:00 AM - 4:00 PM</p>
                    <p className="text-teal-600 dark:text-teal-400 font-semibold">Sunday: On-Call Emergency Only</p>
                  </div>
                </div>

              </div>

              {/* Emergency Banner */}
              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-red-500 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-red-700 dark:text-red-400">24/7 Dental Emergency Service</p>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px]">Same-day emergency appointments for toothache & trauma.</p>
                </div>
              </div>

            </div>

          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <MessageSquare className="w-5 h-5 text-teal-600" />
                <span>Send Quick Patient Inquiry</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Have questions regarding treatment plans, insurance coverage, or cost estimates? Message our coordinator directly.
              </p>
            </div>

            {inquirySent ? (
              <div className="p-8 rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-teal-600 dark:text-teal-400 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Inquiry Received!</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Thank you <strong className="text-slate-900 dark:text-white">{inquiryForm.name}</strong>. Our chief dental coordinator will call you back at <strong className="text-slate-900 dark:text-white">{inquiryForm.phone}</strong> shortly.
                </p>
                <button
                  onClick={() => { setInquirySent(false); setInquiryForm({ name: '', phone: '', email: '', message: '' }); }}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-teal-700 bg-teal-100 hover:bg-teal-200 mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Ananya Roy"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="ananya@example.com"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Message or Query</label>
                  <textarea
                    rows={3}
                    placeholder="Ask about laser teeth whitening costs, clear aligner financing, or first-time consultation..."
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="text-xs text-teal-600 dark:text-teal-400 font-bold underline"
                  >
                    Or Book Appointment Directly →
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-2xl font-bold text-xs text-white bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
