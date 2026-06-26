import { motion } from "motion/react";
import { 
  UserCheck, 
  Cpu, 
  HeartHandshake, 
  Sliders, 
  BadgeDollarSign, 
  Coffee, 
  PhoneCall 
} from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Experienced Dentists",
      description: "Our dental specialists hold international credentials and participate continuously in global prosthodontic and cosmetic dentistry education.",
      icon: UserCheck,
      color: "from-sky-500/10 to-sky-500/2"
    },
    {
      title: "Advanced Equipment",
      description: "We deploy modern German dentistry equipment, including digital intraoral scanners and ultra-precise diagnostic laser scanners.",
      icon: Cpu,
      color: "from-cyan-500/10 to-cyan-500/2"
    },
    {
      title: "Pain-Free Procedures",
      description: "We minimize anxiety with gentle local anesthetics, advanced low-vibration drills, and micro-invasive dental workflows.",
      icon: HeartHandshake,
      color: "from-teal-500/10 to-teal-500/2"
    },
    {
      title: "Personalized Treatment",
      description: "No cookie-cutter solutions. We design custom treatment blueprints based on your exact aesthetic goals, budget, and oral habits.",
      icon: Sliders,
      color: "from-indigo-500/10 to-indigo-500/2"
    },
    {
      title: "Affordable Dental Care",
      description: "World-class dentistry shouldn't be out of reach. We offer highly transparent billing and interest-free clinical payment options.",
      icon: BadgeDollarSign,
      color: "from-emerald-500/10 to-emerald-500/2"
    },
    {
      title: "Comfortable Environment",
      description: "Relax in our modern clinic lounge, equipped with calming organic aromatherapy, comfortable chairs, and smooth acoustic playlists.",
      icon: Coffee,
      color: "from-amber-500/10 to-amber-500/2"
    },
    {
      title: "Emergency Dental Services",
      description: "Suffering from a sudden severe toothache or dental injury? We keep daily open slots specifically reserved for dental emergencies.",
      icon: PhoneCall,
      color: "from-rose-500/10 to-rose-500/2"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden z-20">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-sky-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100 border border-sky-200/60 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
            Uncompromising Excellence
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Setting the Benchmark for Karachi's Best Smile Care
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            From pain-free modern techniques to world-class clinical standards, discover what makes Innova Dental Clinic Pakistan's choice for dental luxury.
          </p>
        </div>

        {/* Bento Grid / Modern Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Points Map */}
          {points.map((point, index) => {
            // Give emergency and dentists special styling to create visual balance (bento grid look)
            const isSpecial = index === 0 || index === 6;
            
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`glass-panel p-8 rounded-[2rem] border border-slate-200/50 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/30 transition-all duration-300 relative overflow-hidden group ${
                  isSpecial ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Dynamic color background pill gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${point.color} opacity-60 pointer-events-none`} />
                <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-white text-brand-primary flex items-center justify-center shadow-md shadow-sky-500/5 border border-sky-100 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <point.icon className="w-5.5 h-5.5 text-brand-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl mb-3 tracking-tight group-hover:text-brand-primary transition-colors duration-300">
                    {point.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 text-sm leading-relaxed font-sans">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
