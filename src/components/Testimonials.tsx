import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle } from "lucide-react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials: Testimonial[] = [
    {
      id: "review1",
      name: "Mariam Shah",
      role: "Cosmetic Patient, Clifton",
      reviewText: "Absolutely outstanding experience! I got 8 custom porcelain veneers done by Dr. Zoya and they completely changed my confidence. The clinic feels like a luxury spa and the process was entirely stress-free. Highly recommend!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "review2",
      name: "Kamran Yusuf",
      role: "Dental Implants Patient, DHA",
      reviewText: "I was incredibly anxious about getting dental implants after a sports accident. Dr. Khazina mapped out the entire computer-guided procedure beforehand. The actual placement was extremely fast and entirely pain-free. Truly world-class.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "review3",
      name: "Nabila Sheikh",
      role: "Pediatric Care Parent, Gulshan",
      reviewText: "We took our 6-year-old daughter to Innova for scaling and fluoride sealants. The child-friendly dental setups, toys, and Dr. Yumna's sweet, gentle approach put her completely at ease. She now looks forward to visiting the dentist!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      id: "review4",
      name: "Bilal Ahmed",
      role: "Emergency Endodontics Patient, Jamshed Road",
      reviewText: "Woke up on a weekend with an unbearable throbbing toothache. I called Innova's emergency line, and they scheduled me in within two hours. Dr. Yumna completed a microscope-guided root canal on the spot. Absolute life-savers!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    }, 6000); // auto slide every 6s
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    resetTimer();
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    resetTimer();
  };

  return (
    <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden z-20">
      {/* Visual background decor */}
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-sky-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-80 h-80 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100 border border-sky-200/60 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
            Patient Stories
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Loved & Trusted by Over 1,000+ Happy Patients
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Read true accounts of luxurious treatment and spectacular smile transformations from our valued clients in Karachi.
          </p>
        </div>

        {/* Carousel Window */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          <div className="relative overflow-hidden bg-white border border-slate-150 rounded-[3rem] p-8 sm:p-14 shadow-xl shadow-sky-500/5 min-h-[380px] sm:min-h-[320px] flex flex-col justify-between">
            {/* Top Quote Icon */}
            <div className="absolute top-8 right-10 text-slate-100 pointer-events-none">
              <Quote className="w-20 h-20 rotate-180 stroke-[1.5]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 sm:space-y-8"
              >
                {/* Star Ratings */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 stroke-[1.5]" />
                  ))}
                </div>

                {/* Feedback Text */}
                <p className="text-slate-700 text-sm sm:text-lg leading-relaxed font-sans font-medium">
                  "{testimonials[activeIndex].reviewText}"
                </p>

                {/* Profile Detail */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-sky-100 bg-sky-50 shrink-0">
                    <img
                      src={testimonials[activeIndex].image}
                      alt={testimonials[activeIndex].name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                      {testimonials[activeIndex].name}
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    </h4>
                    <p className="text-xs text-slate-400 font-semibold tracking-wider font-sans mt-0.5 uppercase">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Left Prev Arrow */}
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white border border-slate-200/80 hover:border-sky-300 text-slate-700 hover:text-brand-primary shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Custom Indicator Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveIndex(idx);
                    resetTimer();
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? "w-8 bg-brand-primary" : "w-2.5 bg-slate-300/80"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Right Next Arrow */}
            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-white border border-slate-200/80 hover:border-sky-300 text-slate-700 hover:text-brand-primary shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
