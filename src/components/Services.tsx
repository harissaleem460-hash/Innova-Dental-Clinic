import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Flame, 
  Crown, 
  Smile, 
  Grid3X3, 
  Baby, 
  Zap, 
  Wand2, 
  Check, 
  X, 
  ArrowRight,
  Info
} from "lucide-react";
import { Service } from "../types";

export default function Services() {
  const [activeModalService, setActiveModalService] = useState<Service | null>(null);

  const servicesData: Service[] = [
    {
      id: "general",
      name: "General Dentistry",
      description: "Routine checkups, digital diagnostics, cleanings, and high-quality composite fillings for complete oral health.",
      longDescription: "Our General Dentistry services focus on preventive care and comprehensive mouth maintenance. We utilize ultra-low-radiation digital X-rays and precise clinical workflows to catch issues early and preserve your natural smile.",
      iconName: "ShieldCheck",
      benefits: [
        "Professional Scaling & Polishing (Dental Cleaning)",
        "Premium Composite & Porcelain Cavity Fillings",
        "Comprehensive Periodontal (Gum) Health Exams",
        "Nightguards for Bruxism & TMJ Treatments"
      ]
    },
    {
      id: "whitening",
      name: "Teeth Whitening",
      description: "Professional medical bleaching techniques that safely brighten your smile by up to 8 shades in just one session.",
      longDescription: "Transform dull or stained teeth into a radiant, pristine white smile. We utilize advanced, enamel-safe bleaching gels activated by soft therapeutic laser light to dissolve deep-set food and tobacco stains painlessly.",
      iconName: "Sparkles",
      benefits: [
        "In-Office Painless Laser Whitening (under 1 hour)",
        "Bespoke Take-Home Customized Trays",
        "Enamel-Safe, Low-Sensitivity Bleaching Formulas",
        "Instant, Confident Smile Brilliancy"
      ]
    },
    {
      id: "implants",
      name: "Dental Implants",
      description: "The gold standard for permanent replacement of missing teeth, restoring natural aesthetics and bite strength.",
      longDescription: "Our dental implantology procedures are handled by leading Pakistani oral surgeons. We replace missing roots with premium bio-compatible titanium posts, capped with handmade bespoke porcelain teeth that look and feel entirely natural.",
      iconName: "Layers",
      benefits: [
        "Single, Multiple & Full-Mouth Implants (All-on-4/All-on-6)",
        "Fully Computer-Guided Painless Implant Placements",
        "Premium Swiss & German Implant Materials",
        "Restore 100% Original Chewing Power & Speech Clarity"
      ]
    },
    {
      id: "rootcanal",
      name: "Root Canal Treatment",
      description: "Painless, microscope-guided endodontics designed to disinfect and preserve original damaged teeth.",
      longDescription: "Forget everything you've heard about painful root canals. Our endodontists use specialized rotary systems and modern anesthetics to clear deep pulp infections under magnification, ending toothaches quickly and comfortably.",
      iconName: "Flame",
      benefits: [
        "100% Painless Single-Visit Treatment Options",
        "German Rotary Endodontics for Maximum Safety",
        "Eliminate Deep Toothaches & Bone Infections",
        "Sealed with Premium High-Durability Core Builds"
      ]
    },
    {
      id: "crowns",
      name: "Dental Crowns & Bridges",
      description: "Custom-crafted porcelain or zirconia prosthetics to restore fractured, weakened, or missing teeth.",
      longDescription: "When teeth are too weak to support a filling, crowns and bridges offer beautiful structural protection. Our clinic works with top-tier dental laboratories to sculpt color-matched crowns that shield and strengthen your teeth.",
      iconName: "Crown",
      benefits: [
        "Ultra-strong, Beautiful Zirconia & E-max Crowns",
        "Bespoke Color & Texture Matching with Natural Enamel",
        "Bridges to Bridge the Gap of Missing Teeth Securely",
        "Surgical Grade Fit & High Durability"
      ]
    },
    {
      id: "veneers",
      name: "Veneers",
      description: "Ultra-thin, handmade ceramic shells customized to construct the ultimate symmetric Hollywood smile makeover.",
      longDescription: "Smile makeovers using porcelain veneers can correct alignment, close gaps, mask deep stains, and reshape teeth. Our clinic designs individual smiles digitally, matching face shapes and lip alignments for elegant, natural-looking results.",
      iconName: "Smile",
      benefits: [
        "Premium Porcelain & Composite Veneers",
        "Digital Smile Designing for Customized Previews",
        "Ultra-Thin Design for Minimal Tooth Preparation",
        "Highly Stain-Resistant and Permanent Brilliancy"
      ]
    },
    {
      id: "ortho",
      name: "Orthodontics & Braces",
      description: "Correct misaligned teeth and bite issues using comfortable clear aligners or luxury low-profile ceramic braces.",
      longDescription: "Achieve the straight teeth you've always desired. We offer invisible, removable clear aligners that straighten your teeth seamlessly without public disruption, alongside standard metal and low-profile ceramic options.",
      iconName: "Grid3X3",
      benefits: [
        "Modern Invisible Clear Aligners (Invisalign® certified)",
        "Low-Profile Ceramic Aesthetic Braces",
        "Treatment Plans for Kids, Teens, and Adults",
        "Perfect Occlusion & Jaw Alignment Therapy"
      ]
    },
    {
      id: "pediatric",
      name: "Pediatric Dentistry",
      description: "Extremely gentle, friendly, and anxiety-free oral care designed specifically for child development.",
      longDescription: "We believe a child's first dentist visit shapes their lifetime dental health. Our pediatric rooms are designed to be warm, colorful, and fun. We focus on preventive sealants, cavity protection, and building dental confidence.",
      iconName: "Baby",
      benefits: [
        "Child-Friendly Zero-Fear Dental Consultations",
        "Protective Sealants & Professional Fluoride Therapies",
        "Baby Tooth Extractions & Space Maintainers",
        "Early Preventive Orthodontic Screenings"
      ]
    },
    {
      id: "extraction",
      name: "Tooth Extraction",
      description: "Safe, clean, and gentle tooth removals, specializing in micro-invasive wisdom teeth extractions.",
      longDescription: "While our goal is to save every tooth, extractions are sometimes necessary for crowding, decay, or impacted wisdom teeth. Our dental team performs gentle, sterile removals with focus on rapid healing and bone conservation.",
      iconName: "Zap",
      benefits: [
        "At-Ease Local Anesthesia & Painless Removal Techniques",
        "Expert Wisdom Tooth Surgical Extraction with Low Healing Time",
        "At-Home Post-Op Recovery Planning",
        "Immediate Replacement Consultation (Implants or Bridges)"
      ]
    },
    {
      id: "cosmetic",
      name: "Cosmetic Dentistry",
      description: "Aesthetic tooth bonding, gummy smile corrections, and comprehensive smile redesigns.",
      longDescription: "Cosmetic dentistry blends art and dental science. We correct minor tooth fractures, gummy smiles, and asymmetric gaps using cutting-edge therapeutic bonding, gum contouring, and advanced aesthetic adjustments.",
      iconName: "Wand2",
      benefits: [
        "Composite Dental Bonding to Fix Chips & Gaps",
        "Gummy Smile Correction (Laser Gum Contouring)",
        "Enamel Contouring & Re-shaping for Symmetry",
        "Comprehensive, Bespoke Smile Makeovers"
      ]
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldCheck": return <ShieldCheck className="w-6 h-6 text-brand-primary" />;
      case "Sparkles": return <Sparkles className="w-6 h-6 text-brand-primary" />;
      case "Layers": return <Layers className="w-6 h-6 text-brand-primary" />;
      case "Flame": return <Flame className="w-6 h-6 text-brand-primary" />;
      case "Crown": return <Crown className="w-6 h-6 text-brand-primary" />;
      case "Smile": return <Smile className="w-6 h-6 text-brand-primary" />;
      case "Grid3X3": return <Grid3X3 className="w-6 h-6 text-brand-primary" />;
      case "Baby": return <Baby className="w-6 h-6 text-brand-primary" />;
      case "Zap": return <Zap className="w-6 h-6 text-brand-primary" />;
      case "Wand2": return <Wand2 className="w-6 h-6 text-brand-primary" />;
      default: return <Info className="w-6 h-6 text-brand-primary" />;
    }
  };

  const handleBookService = (serviceName: string) => {
    setActiveModalService(null);
    const element = document.getElementById("booking");
    if (element) {
      // Find and select the service in the form dropdown
      const dropdown = document.getElementById("booking-service-select") as HTMLSelectElement;
      if (dropdown) {
        dropdown.value = serviceName;
        // Trigger synthetic change event to update react state
        const event = new Event('change', { bubbles: true });
        dropdown.dispatchEvent(event);
      }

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

  return (
    <section id="services" className="py-24 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
            Our Elite Services
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Premium Dental Services for the Whole Family
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            We offer full-spectrum, luxury dental treatments combining advanced diagnostics, top-tier clinical expertise, and modern stress-reducing workflows.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass-panel p-8 rounded-[2rem] border border-slate-100 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/40 transition-all duration-300 flex flex-col justify-between group h-full relative overflow-hidden"
            >
              {/* Highlight background corner glow */}
              <div className="absolute -top-10 -right-10 w-28 h-28 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-all duration-300" />

              <div>
                {/* Icon Circle */}
                <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-sky-100/70 transition-all duration-300 shadow-sm border border-sky-100/50">
                  {getIcon(service.iconName)}
                </div>

                {/* Name */}
                <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight mb-3 group-hover:text-brand-primary transition-colors duration-300">
                  {service.name}
                </h3>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Action Button */}
              <button
                id={`service-learn-${service.id}`}
                onClick={() => setActiveModalService(service)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-brand-primary bg-sky-50 hover:bg-brand-primary hover:text-white transition-all duration-300 mt-auto border border-sky-100 group-hover:border-transparent cursor-pointer"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Modal Component */}
      <AnimatePresence>
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalService(null)}
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl border border-sky-100 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Top Graphic Header */}
              <div className="bg-gradient-to-r from-brand-primary to-brand-secondary p-8 text-white relative">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/25">
                    {getIcon(activeModalService.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest uppercase bg-white/15 px-3 py-1 rounded-full border border-white/10">Innova Specialty Care</span>
                </div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mt-3">{activeModalService.name}</h3>
              </div>

              {/* Content Body */}
              <div className="p-8 overflow-y-auto space-y-6 flex-1">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Treatment Overview</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{activeModalService.longDescription}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Key Benefits & Features</h4>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {activeModalService.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className="text-slate-700 font-medium text-xs sm:text-sm leading-relaxed">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-500 font-medium text-center sm:text-left">
                  Need custom advice? Book a free virtual consult with our specialists.
                </p>
                <button
                  id={`modal-book-${activeModalService.id}`}
                  onClick={() => handleBookService(activeModalService.name)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-secondary hover:to-brand-primary text-white font-semibold text-sm rounded-xl shadow-md shadow-sky-500/25 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  Book Treatment Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
