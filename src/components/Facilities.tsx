import { motion } from "motion/react";
import { 
  Scan, 
  Cpu, 
  Sparkles, 
  Focus, 
  Sofa, 
  Tv, 
  Glasses, 
  BookmarkCheck 
} from "lucide-react";
import { Facility } from "../types";

export default function Facilities() {
  const facilitiesData = [
    {
      id: "fac1",
      title: "Ultra-Low Radiation Digital X-Rays",
      description: "Our digital radiology sensors capture crystal-clear intraoral images in under 3 seconds while emitting 90% less radiation than traditional standard x-rays, ensuring your long-term cellular health is safeguarded.",
      icon: Scan,
      tag: "Diagnosis"
    },
    {
      id: "fac2",
      title: "Computer-Guided Implant Systems",
      description: "We use 3D virtual bone mapping to plan implant placements digitally. This surgical accuracy results in smaller incisions, negligible recovery time, and lifetime tooth-anchoring stability.",
      icon: Cpu,
      tag: "Implantology"
    },
    {
      id: "fac3",
      title: "FDA-Grade Autoclave Sterilization",
      description: "Patient health is our absolute highest concern. We run fully automated, medical vacuum class-B autoclaves. Every instrument is steam sterilized, sealed in custom protective pouches, and verified before opening.",
      icon: Sparkles,
      tag: "Sanitation"
    },
    {
      id: "fac4",
      title: "Digital Smile Designing (DSD) Lab",
      description: "Before we ever touch a tooth, we construct a 3D digital simulation of your target smile. We match tooth heights, widths, and hues directly to your lip contours for perfect structural harmony.",
      icon: Focus,
      tag: "Aesthetics"
    },
    {
      id: "fac5",
      title: "Therapeutic Treatment Suites",
      description: "Ditch clinical dread. Our private surgical rooms feature customizable ergonomic memory-foam dental chairs, soft overhead screen monitors for entertainment, aromatherapy diffusers, and acoustic noise isolation.",
      icon: Sofa,
      tag: "Comfort"
    }
  ];

  return (
    <section id="facilities" className="py-24 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
              Advanced Infrastructure
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              A High-End Clinical Space Engineered for Safety & Peace of Mind
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-slate-500 text-sm leading-relaxed">
              We continually purchase medical machinery from top European suppliers, establishing Karachi's most sophisticated and fully sanitized clinical ecosystem.
            </p>
          </div>
        </div>

        {/* Facilities Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {facilitiesData.map((item, index) => {
            // First two cards are larger for visual rhythm
            const isLarge = index === 0 || index === 1;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`glass-panel p-8 sm:p-10 rounded-[2.5rem] border border-slate-100 hover:border-sky-100/50 hover:shadow-xl hover:shadow-sky-100/20 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                  isLarge ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Visual Accent Corner Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-100/50 transition-all duration-300" />

                <div>
                  {/* Tag Header */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[10px] font-bold text-brand-primary tracking-widest uppercase bg-sky-50/80 py-1 px-3 rounded-full border border-sky-100/30">
                      {item.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:text-brand-primary transition-all duration-300 border border-slate-150">
                      <item.icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl tracking-tight mb-4 group-hover:text-brand-primary transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 text-sm leading-relaxed font-sans font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Micro checklist confirmation */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-600 font-mono">
                  <BookmarkCheck className="w-4 h-4 shrink-0" /> Approved & Calibrated Daily
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
