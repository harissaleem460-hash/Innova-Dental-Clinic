import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Shield, Award, Users, Phone, Calendar, ArrowRight, Activity, ChevronLeft, ChevronRight } from "lucide-react";
import clinicHeroImg from "../assets/images/clinic_hero_1782473332527.jpg";
import slide2Img from "../assets/images/clinic_slide_2_1782476866945.jpg";
import slide3Img from "../assets/images/clinic_slide_3_1782476883626.jpg";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: clinicHeroImg,
      subtitle: "Pakistan's Premier Dental Clinic Experience",
      title: "Transform Your Smile with",
      titleAccent: "Expert Dental Care",
      desc: "Advanced dentistry, cosmetic treatments, dental implants, orthodontics, and complete oral healthcare delivered with precision and luxury-grade care at Innova Dental Clinic Karachi."
    },
    {
      image: slide2Img,
      subtitle: "State-of-the-Art Diagnostics & Implants",
      title: "Painless Therapies in a",
      titleAccent: "Luxury Setting",
      desc: "Our high-tech computer-guided dental implants and digital diagnostics offer 100% precision and maximum comfort. Experience dentistry redesigned around you."
    },
    {
      image: slide3Img,
      subtitle: "Hollywood Smile & Aesthetic Mastery",
      title: "Handcrafted Veneers &",
      titleAccent: "Teeth Whitening",
      desc: "Smile with ultimate confidence. Our boutique aesthetic masters, Dr. Khazina, Dr. Zoya, and Dr. Yumna, design custom lifelike smile makeovers that elevate your style."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // cycle every 6 seconds
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const badges = [
    { text: "4.9 Star Clinic", icon: Star, color: "text-amber-400 bg-white/5 border-white/10" },
    { text: "158+ Happy Reviews", icon: Award, color: "text-emerald-400 bg-white/5 border-white/10" },
    { text: "Modern Dental Tech", icon: Activity, color: "text-sky-400 bg-white/5 border-white/10" },
    { text: "Experienced Team", icon: Users, color: "text-indigo-400 bg-white/5 border-white/10" },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex items-center overflow-hidden bg-slate-950 text-white z-20">
      
      {/* Background Image Slider / Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slides[currentSlide].image}
              alt="Innova Dental Clinic background slider"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Uniform Cinematic Dark Overlay for balanced visibility across the entire section */}
        <div className="absolute inset-0 bg-slate-950/75 z-1" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content Column */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            
            {/* Tagline */}
            <motion.div
              key={`subtitle-${currentSlide}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-sky-300 text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-6 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              {slides[currentSlide].subtitle}
            </motion.div>

            {/* Headline */}
            <motion.h1
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6.5xl text-white tracking-tight leading-[1.1] mb-6"
            >
              {slides[currentSlide].title}{" "}
              <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent block sm:inline">
                {slides[currentSlide].titleAccent}
              </span>
            </motion.h1>

            {/* Subheadline description */}
            <motion.p
              key={`desc-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-2xl font-sans"
            >
              {slides[currentSlide].desc}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <button
                id="hero-book-btn"
                onClick={() => handleScrollTo("booking")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-secondary hover:to-brand-primary text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-xl shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer group"
              >
                <Calendar className="w-4.5 h-4.5" />
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                id="hero-call-btn"
                href="tel:+923300620201"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 shadow-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="w-4.5 h-4.5 text-sky-400" />
                Call Now: +92 330 0620201
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3"
            >
              {badges.map((badge, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold ${badge.color}`}
                >
                  <badge.icon className="w-4 h-4 shrink-0" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Side Glassmorphism Cards Column */}
          <div className="lg:col-span-4 hidden lg:flex flex-col gap-5 justify-center items-end relative z-10">
            
            {/* Card 1: Reviews */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-panel-dark p-5 rounded-2xl border border-white/10 flex items-center gap-4 w-72 shadow-2xl"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                <Star className="w-5.5 h-5.5 fill-amber-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Patient Reviews</p>
                <p className="text-sm font-extrabold text-white">4.9/5 Average Rating</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Top-rated clinic on Google</p>
              </div>
            </motion.div>

            {/* Card 2: Safe environment */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass-panel-dark p-5 rounded-2xl border border-white/10 flex items-center gap-4 w-72 shadow-2xl"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Shield className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Sterilization</p>
                <p className="text-sm font-extrabold text-white">100% FDA Approved</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Strict safety protocols</p>
              </div>
            </motion.div>

            {/* Card 3: Live consultation */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass-panel-dark p-5 rounded-2xl border border-white/10 flex items-center gap-4 w-72 shadow-2xl"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                <Users className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Specialist Panel</p>
                <p className="text-sm font-extrabold text-white">Khazina, Zoya & Yumna</p>
                <p className="text-[9px] text-slate-500 mt-0.5">On-site clinical consultations</p>
              </div>
            </motion.div>

          </div>

        </div>

        {/* Carousel controls & slide indicator dots at bottom */}
        <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-6">
          
          {/* Progress Indicator dots */}
          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                  currentSlide === index 
                    ? "w-8 bg-sky-400" 
                    : "w-2 bg-white/20 hover:bg-white/45"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/10 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/10 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}
