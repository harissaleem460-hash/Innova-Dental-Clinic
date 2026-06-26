import { motion } from "motion/react";
import { Compass, Eye, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "State-of-the-Art German Dental Tech",
    "Painless & Micro-invasive Dentistry",
    "Strict 100% FDA Sterilization Standards",
    "Highly Specialized Multi-Disciplinary Team",
    "Bespoke Patient Lounges & Serene Rooms",
    "Family-Oriented, Friendly Care Environment"
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white via-sky-50/20 to-white relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-teal-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-64 h-64 bg-sky-100/50 rounded-full blur-2xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Premium Grid of Cards & Mission/Vision */}
          <div className="grid sm:grid-cols-2 gap-6">
            
            {/* Introduction Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="sm:col-span-2 glass-panel p-8 rounded-[2rem] border border-sky-100 shadow-md relative"
            >
              <div className="absolute top-6 right-6 text-brand-primary/20">
                <Sparkles className="w-12 h-12" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-lg uppercase tracking-wider mb-2 text-brand-primary">
                About Innova Dental
              </h3>
              <p className="text-slate-700 leading-relaxed font-sans font-medium text-base">
                Innova Dental Clinic represents the peak of modern luxury dentistry in Karachi, Pakistan. We break the typical medical clinic mold by combining leading dental surgical technologies with a deeply welcoming, stress-free clinical environment.
              </p>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel p-6 rounded-[2rem] border border-slate-100 hover:shadow-lg transition-all duration-300 relative group"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-brand-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-slate-900 text-lg mb-2">Our Mission</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                To deliver beautiful dental results and long-term oral health through painless treatment, personalized planning, and absolute precision.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel p-6 rounded-[2rem] border border-slate-100 hover:shadow-lg transition-all duration-300 relative group"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-brand-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-slate-900 text-lg mb-2">Our Vision</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                To set the benchmark for luxury dental healthcare in Pakistan, inspiring absolute patient trust, pristine digital workflows, and life-changing smile makeovers.
              </p>
            </motion.div>

            {/* Commitment Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="sm:col-span-2 bg-gradient-to-tr from-brand-primary to-brand-secondary p-[1px] rounded-[2rem] shadow-lg shadow-sky-500/10"
            >
              <div className="bg-white p-8 rounded-[1.95rem] h-full flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="p-4 rounded-2xl bg-sky-50 text-brand-primary shrink-0">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-lg mb-1">Our Dental Technology Commitment</h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    We invest continuously in premium international equipment. From 3D Digital Intraoral Imaging to ultra-low radiation X-rays and automated sterilization, we ensure your safety is never compromised.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Side: Introduction Text & Bullets */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[2px] bg-brand-primary" />
              <span className="text-xs font-bold text-brand-primary tracking-widest uppercase font-mono">World-Class Healthcare Standards</span>
            </div>
            
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight mb-6">
              A Luxurious, Patient-First Approach to Oral Health
            </h2>
            
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              At Innova Dental Clinic Karachi, we understand that visiting the dentist can feel daunting. That's why we have redesigned the entire patient journey. From the moment you walk through our doors, you'll experience a serene atmosphere, soothing aromatherapy, and highly friendly clinical professionals who listen to your concerns first.
            </p>

            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              Whether you need complex full-mouth implants, cosmetic veneers, orthodontics, or routine pediatric check-ups, our focus remains on providing a pain-free, premium experience tailored to your unique lifestyle and goals.
            </p>

            {/* Bullet List of Clinic Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Doctor Note Overlay */}
            <div className="mt-10 p-5 rounded-2xl border-l-4 border-brand-primary bg-sky-50/50 flex flex-col sm:flex-row gap-4 items-start">
              <div>
                <p className="text-slate-700 font-medium italic text-sm leading-relaxed">
                  "Our philosophy is simple: dentist visits should be therapeutic, not stressful. We craft healthy, confident smiles using top-tier dental craft in a relaxing clinic setting."
                </p>
                <div className="mt-3">
                  <p className="text-xs font-bold text-slate-900">Dr. Khazina, Dr. Zoya & Dr. Yumna</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold font-mono mt-0.5">Specialist Dentists, Innova Dental Clinic Karachi</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
