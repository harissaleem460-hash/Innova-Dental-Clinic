import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star, Heart, Stethoscope, ShieldCheck, Smile } from "lucide-react";

interface StatItemProps {
  key?: any;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<any>;
  iconBg: string;
  iconColor: string;
}

function StatCounter({ value, suffix, label, sublabel, icon: Icon, iconBg, iconColor }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds
    const increment = end / (duration / 16); // 60 FPS approx

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="glass-panel p-6 sm:p-8 rounded-[2rem] hover:shadow-xl hover:shadow-sky-100/50 hover:border-sky-300/30 transition-all duration-500 group border border-slate-100 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-sky-100/20 rounded-full blur-2xl group-hover:bg-sky-200/30 transition-all duration-500" />
      
      <div className="flex items-start gap-4">
        {/* Animated Icon Box */}
        <div className={`w-14 h-14 rounded-2xl ${iconBg} ${iconColor} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-7 h-7" />
        </div>
        
        <div>
          {/* Number */}
          <div className="flex items-baseline gap-0.5">
            <span className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              {count}
            </span>
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-brand-primary">
              {suffix}
            </span>
          </div>
          {/* Labels */}
          <h3 className="font-display font-bold text-slate-800 text-sm mt-1 group-hover:text-brand-primary transition-colors duration-300">
            {label}
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-0.5 leading-relaxed">
            {sublabel}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const statsData: StatItemProps[] = [
    {
      value: 158,
      suffix: "+",
      label: "Five-Star Reviews",
      sublabel: "Verified client feedback on Google & health reviews",
      icon: Star,
      iconBg: "bg-amber-50 group-hover:bg-amber-100/80",
      iconColor: "text-amber-500",
    },
    {
      value: 1000,
      suffix: "+",
      label: "Happy Patients",
      sublabel: "Individuals & families treated with luxury comfort",
      icon: Heart,
      iconBg: "bg-sky-50 group-hover:bg-sky-100/80",
      iconColor: "text-brand-primary",
    },
    {
      value: 10,
      suffix: "+",
      label: "Dental Services",
      sublabel: "Specialized diagnostics & full-spectrum treatments",
      icon: Stethoscope,
      iconBg: "bg-teal-50 group-hover:bg-teal-100/80",
      iconColor: "text-brand-accent",
    },
    {
      value: 100,
      suffix: "%",
      label: "Modern Equipment",
      sublabel: "Painless lasers, digital scanners & full automation",
      icon: ShieldCheck,
      iconBg: "bg-emerald-50 group-hover:bg-emerald-100/80",
      iconColor: "text-emerald-500",
    },
    {
      value: 99,
      suffix: "%",
      label: "Patient Satisfaction",
      sublabel: "Consistently rated highest in patient clinical comfort",
      icon: Smile,
      iconBg: "bg-indigo-50 group-hover:bg-indigo-100/80",
      iconColor: "text-indigo-500",
    },
  ];

  return (
    <section className="relative py-12 bg-white border-y border-slate-100/80 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {statsData.map((stat, index) => (
            <StatCounter
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              sublabel={stat.sublabel}
              icon={stat.icon}
              iconBg={stat.iconBg}
              iconColor={stat.iconColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
