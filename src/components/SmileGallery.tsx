import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MoveHorizontal, Eye, X, ChevronLeft, ChevronRight, Check } from "lucide-react";
import happySmileImg from "../assets/images/happy_smile_1782473390140.jpg";

interface GalleryItem {
  id: string;
  title: string;
  treatment: string;
  beforeLabel: string;
  afterLabel: string;
  description: string;
  // We'll use the happySmileImg with filters to create beautiful mock transformations
  filterBefore: string;
  filterAfter: string;
}

export default function SmileGallery() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "whitening",
      title: "Laser Teeth Whitening Case Study",
      treatment: "Teeth Whitening",
      beforeLabel: "Stained & Dull Enamel (Before)",
      afterLabel: "8-Shade Whitened Brilliancy (After)",
      description: "A single 45-minute clinical laser session removed years of severe coffee and tea staining, revealing pristine natural white enamel.",
      filterBefore: "saturate(0.55) brightness(0.8) sepia(0.35) contrast(1.1)",
      filterAfter: "brightness(1.05) saturate(1.0)"
    },
    {
      id: "veneers",
      title: "Porcelain Veneers Redesign",
      treatment: "Cosmetic Veneers",
      beforeLabel: "Chipped & Asymmetric (Before)",
      afterLabel: "Handmade Symmetrical E-max (After)",
      description: "Custom digital smile designing used to handcraft 8 E-max veneers, correcting minor chips and tooth rotation with absolute natural shape.",
      filterBefore: "contrast(0.9) brightness(0.85) sepia(0.1)",
      filterAfter: "brightness(1.02) saturate(1.0)"
    },
    {
      id: "implants",
      title: "Full Arch Dental Implantology",
      treatment: "Dental Implants",
      beforeLabel: "Missing Incisors (Before)",
      afterLabel: "Bespoke Swiss Titanium Implant (After)",
      description: "Replaced missing teeth with biocompatible titanium implants, restoring full chewing power and youthful face shape.",
      filterBefore: "brightness(0.7) blur(0.5px)",
      filterAfter: "brightness(1.0) saturate(1.0)"
    },
    {
      id: "invisalign",
      title: "14-Month Invisalign Aligners Journey",
      treatment: "Orthodontics & Aligners",
      beforeLabel: "Severe Crowding (Before)",
      afterLabel: "Perfect Symmetric Occlusion (After)",
      description: "Corrected severe lower crowding and crossbite using fully removable clear, comfortable Invisalign orthodontic aligners.",
      filterBefore: "contrast(1.1) saturate(0.8) brightness(0.9)",
      filterAfter: "brightness(1.02) saturate(1.0)"
    }
  ];

  // Drag handler for the slider
  const handleMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? galleryItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === galleryItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section id="gallery" className="py-24 bg-white relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 border border-teal-100 rounded-full text-brand-accent text-xs font-bold tracking-widest uppercase mb-4">
            Smile Transformations
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Before & After Smile Transformation Gallery
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Drag the interactive slider below to preview the stunning, life-changing dental outcomes achieved right here in Karachi by our expert smile artisans.
          </p>
        </div>

        {/* 1. Main Interactive Slider Showcase */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20 bg-slate-50/70 p-6 sm:p-10 rounded-[3rem] border border-slate-100">
          
          {/* Slider Container on Left */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={sliderContainerRef}
              className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white cursor-ew-resize select-none bg-slate-200"
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* After Image (Background) */}
              <img
                src={happySmileImg}
                alt="Teeth Whitening Outcome After"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: galleryItems[0].filterAfter }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-emerald-500/90 text-white font-semibold text-xs py-1.5 px-3 rounded-full shadow-md">
                {galleryItems[0].afterLabel}
              </div>

              {/* Before Image (Foreground overlay) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={happySmileImg}
                  alt="Teeth Whitening Outcome Before"
                  className="absolute inset-0 w-[100%] h-full object-cover max-w-none"
                  style={{ 
                    width: sliderContainerRef.current?.getBoundingClientRect().width || "100%",
                    height: sliderContainerRef.current?.getBoundingClientRect().height || "100%",
                    filter: galleryItems[0].filterBefore 
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-amber-500/90 text-white font-semibold text-xs py-1.5 px-3 rounded-full shadow-md whitespace-nowrap">
                  {galleryItems[0].beforeLabel}
                </div>
              </div>

              {/* Handle Bar Divider */}
              <div
                className="absolute inset-y-0 w-1 bg-white cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.3)]"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-lg border-2 border-white pointer-events-none hover:scale-110 active:scale-95 transition-transform duration-200">
                  <MoveHorizontal className="w-5 h-5 shrink-0" />
                </div>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 font-medium font-mono uppercase mt-4 flex items-center gap-1">
              <MoveHorizontal className="w-3.5 h-3.5" /> Slide left & right to interactively verify enamel shade differences
            </p>
          </div>

          {/* Featured Case Details on Right */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 rounded-full text-brand-primary text-xs font-bold uppercase mb-4">
              Featured Smile Redesign
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-4">
              {galleryItems[0].title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {galleryItems[0].description}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span className="text-slate-700 font-semibold text-xs sm:text-sm">45 Minutes Clinical Scaling & Whitening</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span className="text-slate-700 font-semibold text-xs sm:text-sm">Zero sensitivity medical bleaching agent</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span className="text-slate-700 font-semibold text-xs sm:text-sm">Protective enamel seal applied</span>
              </div>
            </div>

            <button
              onClick={() => {
                const element = document.getElementById("booking");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-secondary hover:to-brand-primary shadow-lg shadow-sky-500/20 cursor-pointer transition-all duration-300"
            >
              Schedule Your Consultation
            </button>
          </div>

        </div>

        {/* 2. Masonry Transform Gallery Grid with Lightbox Triggers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer bg-white rounded-3xl border border-slate-100 p-4 hover:shadow-xl hover:border-sky-100/50 transition-all duration-300"
              onClick={() => setLightboxIndex(idx)}
            >
              {/* Image Preview Window */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4">
                <img
                  src={happySmileImg}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  style={{ filter: item.filterBefore }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual side-by-side indicator bar */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-md shadow-lg text-brand-primary flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
                
                <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white font-bold text-[9px] tracking-wider uppercase py-1 px-2.5 rounded-md font-mono">
                  {item.treatment}
                </span>
              </div>

              {/* Title and Short Explanation */}
              <h4 className="font-display font-bold text-slate-900 text-sm tracking-tight mb-1 group-hover:text-brand-primary transition-colors">
                {item.title}
              </h4>
              <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            {/* Lightbox Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-slate-900 rounded-[2.5rem] border border-white/5 overflow-hidden z-10 flex flex-col shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Slider / Image Side-by-Side Area */}
              <div className="relative flex-1 p-6 sm:p-12 pb-6 flex flex-col items-center justify-center">
                
                {/* Images side by side or single comparative preview */}
                <div className="grid sm:grid-cols-2 gap-6 w-full max-w-3xl aspect-[4/3] sm:aspect-[8/3] items-center">
                  
                  {/* Before */}
                  <div className="relative rounded-2xl overflow-hidden aspect-square sm:aspect-auto sm:h-full bg-slate-950 shadow-inner">
                    <img
                      src={happySmileImg}
                      alt="Before Transformation"
                      className="w-full h-full object-cover"
                      style={{ filter: galleryItems[lightboxIndex].filterBefore }}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-amber-500/90 text-white font-bold text-xs py-1 px-2.5 rounded-full">
                      {galleryItems[lightboxIndex].beforeLabel}
                    </div>
                  </div>

                  {/* After */}
                  <div className="relative rounded-2xl overflow-hidden aspect-square sm:aspect-auto sm:h-full bg-slate-950 shadow-inner">
                    <img
                      src={happySmileImg}
                      alt="After Transformation"
                      className="w-full h-full object-cover"
                      style={{ filter: galleryItems[lightboxIndex].filterAfter }}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-emerald-500/90 text-white font-bold text-xs py-1 px-2.5 rounded-full">
                      {galleryItems[lightboxIndex].afterLabel}
                    </div>
                  </div>

                </div>

                {/* Left/Right Navigation Arrows */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                  aria-label="Previous Transformation"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                  aria-label="Next Transformation"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Information Footer */}
              <div className="bg-slate-950 p-8 border-t border-white/5 text-center sm:text-left">
                <div className="max-w-2xl mx-auto sm:mx-0">
                  <span className="text-brand-primary font-bold text-xs font-mono uppercase tracking-widest">{galleryItems[lightboxIndex].treatment} Portfolio</span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight mt-1 mb-2">
                    {galleryItems[lightboxIndex].title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {galleryItems[lightboxIndex].description}
                  </p>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
