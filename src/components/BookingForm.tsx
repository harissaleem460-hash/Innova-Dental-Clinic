import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  Stethoscope, 
  MessageSquare, 
  CheckCircle, 
  Sparkles, 
  Clock, 
  AlertCircle,
  ClipboardList
} from "lucide-react";
import { Booking } from "../types";

export default function BookingForm() {
  const [formData, setFormData] = useState<Booking>({
    name: "",
    phone: "",
    email: "",
    service: "General Dentistry",
    date: "",
    message: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadStatus, setLoadStatus] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [userBookings, setUserBookings] = useState<Booking[]>(() => {
    try {
      const stored = localStorage.getItem("innova_appointments");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const servicesList = [
    "General Dentistry",
    "Teeth Whitening",
    "Dental Implants",
    "Root Canal Treatment",
    "Dental Crowns & Bridges",
    "Veneers",
    "Orthodontics & Braces",
    "Pediatric Dentistry",
    "Tooth Extraction",
    "Cosmetic Dentistry"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple verification
    if (!formData.name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!formData.date) {
      setErrorMsg("Please select a preferred date for your appointment.");
      return;
    }

    // Submission Simulation with multi-step labels
    setIsLoading(true);
    setLoadStatus("Verifying slot availability...");
    
    setTimeout(() => {
      setLoadStatus("Assigning specialist dentist...");
      setTimeout(() => {
        setLoadStatus("Finalizing luxury appointment hold...");
        setTimeout(() => {
          setIsLoading(false);
          setIsSubmitted(true);
          
          // Save appointment locally
          const updatedBookings = [...userBookings, formData];
          setUserBookings(updatedBookings);
          try {
            localStorage.setItem("innova_appointments", JSON.stringify(updatedBookings));
          } catch (e) {
            console.error("Local storage failed", e);
          }
        }, 800);
      }, 700);
    }, 700);
  };

  const handleResetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "General Dentistry",
      date: "",
      message: ""
    });
    setIsSubmitted(false);
    setErrorMsg("");
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-slate-50 via-sky-50/20 to-slate-100 relative z-20 overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-10 -right-20 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-[350px] h-[350px] bg-brand-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct info list */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100 border border-sky-200 rounded-full text-brand-primary text-xs font-bold uppercase mb-4">
                Priority Booking
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-6">
                Ready for a Smile Transformation?
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Take the first step toward premium oral health and aesthetic confidence today. Fill out our simplified scheduler, and our clinical coordinator will contact you in under 2 hours during clinic slots to lock in your final consult timing.
              </p>
            </div>

            {/* Quick trust notes */}
            <div className="space-y-4">
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-150">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-brand-primary flex items-center justify-center shrink-0 border border-sky-100">
                  <Clock className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm">Responsive Scheduling</h4>
                  <p className="text-xs text-slate-500 mt-1">Confirmed appointments sent straight to your email/phone with digital reminders.</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-150">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-brand-accent flex items-center justify-center shrink-0 border border-teal-100">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm">Completely Pain-Free Approach</h4>
                  <p className="text-xs text-slate-500 mt-1">A clinical framework tailored to minimize dental fear, pain, or discomfort.</p>
                </div>
              </div>
            </div>

            {/* Simulated Live Bookings list if any */}
            {userBookings.length > 0 && (
              <div className="p-6 bg-sky-900 text-white rounded-3xl shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl" />
                <div className="flex items-center gap-2.5 mb-4 border-b border-white/10 pb-3">
                  <ClipboardList className="w-5 h-5 text-sky-300" />
                  <h3 className="font-display font-bold text-xs sm:text-sm uppercase tracking-wider">Your Pending Bookings</h3>
                </div>
                <div className="space-y-3 max-h-[140px] overflow-y-auto pr-2">
                  {userBookings.map((b, idx) => (
                    <div key={idx} className="bg-white/10 p-3 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold">{b.name}</p>
                        <p className="text-sky-200 text-[10px] mt-0.5">{b.service} • {b.date}</p>
                      </div>
                      <span className="py-0.5 px-2 bg-emerald-500/80 text-white text-[10px] font-bold rounded-full animate-pulse">Holding</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Form Window */}
          <div className="lg:col-span-7">
            <div className="relative bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl border border-slate-150/80">
              
              <AnimatePresence mode="wait">
                
                {/* 1. Loading State */}
                {isLoading && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-md rounded-[2.5rem] flex flex-col items-center justify-center p-8 z-20"
                  >
                    <div className="relative w-16 h-16 mb-6">
                      <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                      <div className="absolute inset-0 rounded-full border-4 border-brand-primary border-t-transparent animate-spin" />
                    </div>
                    <h3 className="font-display font-bold text-slate-800 text-lg">{loadStatus}</h3>
                    <p className="text-xs text-slate-400 mt-2">Connecting with Innova Dental coordinator...</p>
                  </motion.div>
                )}

                {/* 2. Success State */}
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-500 border border-emerald-100 rounded-full flex items-center justify-center shadow-lg relative">
                      <CheckCircle className="w-10 h-10 stroke-[2]" />
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 rounded-full bg-emerald-500/10 pointer-events-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">Appointment Request Received</h3>
                      <p className="text-sm text-slate-500 max-w-md">
                        Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. We've tentatively placed a reservation for <span className="font-bold text-slate-800">{formData.service}</span> on <span className="font-bold text-slate-800">{formData.date}</span>.
                      </p>
                    </div>

                    {/* Summary ticket */}
                    <div className="w-full max-w-sm bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-left space-y-3.5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 py-1 px-3 bg-brand-primary text-white text-[9px] font-mono font-bold uppercase tracking-wider rounded-bl-xl">Innova Pass</div>
                      <div className="text-xs">
                        <span className="text-slate-400 font-bold block uppercase tracking-wide">Patient Contact</span>
                        <span className="text-slate-700 font-semibold mt-0.5 block">{formData.phone} • {formData.email}</span>
                      </div>
                      <div className="text-xs border-t border-slate-200/60 pt-3">
                        <span className="text-slate-400 font-bold block uppercase tracking-wide">Target Dental Treatment</span>
                        <span className="text-slate-700 font-semibold mt-0.5 block">{formData.service}</span>
                      </div>
                      {formData.message && (
                        <div className="text-xs border-t border-slate-200/60 pt-3">
                          <span className="text-slate-400 font-bold block uppercase tracking-wide">Special Request Note</span>
                          <span className="text-slate-600 italic mt-0.5 block">"{formData.message}"</span>
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 max-w-sm">
                      Our booking desk will call +92 330 0620201 shortly to verify and confirm your exact practitioner arrival time.
                    </p>

                    <button
                      onClick={handleResetForm}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-brand-primary bg-sky-50 hover:bg-brand-primary hover:text-white transition-colors border border-sky-100 cursor-pointer"
                    >
                      Book Another Appointment
                    </button>
                  </motion.div>
                ) : (
                  
                  // 3. Main Form
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">Book Premium Consult</h3>
                      <p className="text-slate-400 text-xs mt-1">Submit your details to experience luxury dental care in Karachi.</p>
                    </div>

                    {/* Error Alerts */}
                    {errorMsg && (
                      <div className="flex items-center gap-2.5 p-4 bg-rose-50 text-rose-700 border border-rose-100 rounded-xl text-xs font-semibold">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-name" className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" /> Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Faisal Ahmed"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 outline-none text-slate-800 text-sm transition-all bg-slate-50/50 hover:bg-white"
                        required
                      />
                    </div>

                    {/* Contact fields in half-grids */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label htmlFor="booking-phone" className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5" /> Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +92 330 0620201"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 outline-none text-slate-800 text-sm transition-all bg-slate-50/50 hover:bg-white font-mono"
                          required
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="booking-email" className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5" /> Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. faisal@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 outline-none text-slate-800 text-sm transition-all bg-slate-50/50 hover:bg-white"
                          required
                        />
                      </div>

                    </div>

                    {/* Services Dropdown */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      
                      {/* Dental Services dropdown */}
                      <div className="space-y-1.5">
                        <label htmlFor="booking-service-select" className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                          <Stethoscope className="w-3.5 h-3.5" /> Dental Service <span className="text-rose-500">*</span>
                        </label>
                        <select
                          id="booking-service-select"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 outline-none text-slate-800 text-sm transition-all bg-slate-50/50 hover:bg-white cursor-pointer"
                        >
                          {servicesList.map((srv) => (
                            <option key={srv} value={srv}>{srv}</option>
                          ))}
                        </select>
                      </div>

                      {/* Date selection */}
                      <div className="space-y-1.5">
                        <label htmlFor="booking-date" className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" /> Preferred Date <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 outline-none text-slate-800 text-sm transition-all bg-slate-50/50 hover:bg-white cursor-pointer font-mono"
                          required
                        />
                      </div>

                    </div>

                    {/* Message Area */}
                    <div className="space-y-1.5">
                      <label htmlFor="booking-message-field" className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" /> Message / Specific Symptoms
                      </label>
                      <textarea
                        id="booking-message-field"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Tell us about your dental concerns or schedule preferences..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 outline-none text-slate-800 text-sm transition-all bg-slate-50/50 hover:bg-white resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      id="booking-submit-btn"
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-secondary hover:to-brand-primary shadow-lg shadow-sky-500/20 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                    >
                      <Sparkles className="w-5 h-5" /> Request Confirmed Hold Slot
                    </button>

                  </motion.form>
                )}

              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
