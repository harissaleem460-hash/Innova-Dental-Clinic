import React, { useState } from "react";
import { 
  Shield, 
  Mail, 
  PhoneCall, 
  MapPin, 
  Facebook, 
  Instagram, 
  Linkedin, 
  ArrowUp,
  Sparkles,
  Send,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 4000);
    }, 1200);
  };

  const servicesLinks = [
    { name: "General Dentistry", id: "general" },
    { name: "Teeth Whitening", id: "whitening" },
    { name: "Dental Implants", id: "implants" },
    { name: "Root Canal", id: "rootcanal" },
    { name: "Porcelain Veneers", id: "veneers" },
    { name: "Orthodontics", id: "ortho" }
  ];

  const quickLinks = [
    { name: "Home", href: "home" },
    { name: "About Clinic", href: "about" },
    { name: "Our Services", href: "services" },
    { name: "Smile Gallery", href: "gallery" },
    { name: "Meet Our Dentists", href: "team" },
    { name: "Facilities", href: "facilities" },
    { name: "Common FAQs", href: "faqs" }
  ];

  return (
    <footer className="relative bg-slate-900 text-slate-300 pt-20 pb-8 overflow-hidden border-t border-white/5 z-20">
      
      {/* Decorative vectors */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Segment: Brand logo & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 items-center">
          
          {/* Logo & Bio info */}
          <div className="lg:col-span-5 space-y-4">
            <div onClick={handleScrollToTop} className="flex items-center gap-2.5 cursor-pointer group w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white shadow-md shadow-sky-500/10">
                <Shield className="w-5.5 h-5.5 fill-white/10" />
              </div>
              <span className="font-display font-extrabold text-white text-xl tracking-tight uppercase">
                INNOVA <span className="text-brand-primary font-medium text-xs tracking-widest bg-white/10 py-0.5 px-2 rounded ml-1">DENTAL</span>
              </span>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Providing luxury dental care, smile aesthetics, and painless treatments in Karachi. Experience world-class dental workflows and supreme patient-centric warmth.
            </p>
          </div>

          {/* Newsletter Input Box */}
          <div className="lg:col-span-7 bg-white/5 p-6 sm:p-8 rounded-[2rem] border border-white/5 space-y-4">
            <div>
              <h3 className="font-display font-bold text-white text-base sm:text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-primary" /> Join Our Dental Newsletter
              </h3>
              <p className="text-slate-400 text-xs mt-1">Get monthly aesthetic tips, dental hygiene tutorials, and exclusive priority booking news.</p>
            </div>

            <form onSubmit={handleSubscribe} className="relative flex flex-col sm:flex-row items-stretch gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-950/40 border border-white/10 rounded-xl focus:border-brand-primary outline-none text-white text-sm transition-colors font-sans"
                  required
                  disabled={isSubmitting || isSubscribed}
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting || isSubscribed}
                className="py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:from-brand-secondary hover:to-brand-primary shadow-lg shadow-sky-500/10 shrink-0 flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Subscribe <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <AnimatePresence>
              {isSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-xs font-semibold text-emerald-400 font-mono flex items-center gap-1.5"
                >
                  ✓ Subscribed successfully! Thank you for joining.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Middle Segment: Navigation Links Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16">
          
          {/* Services Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display">Specialist Services</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {servicesLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScrollTo("services")}
                    className="hover:text-brand-primary transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleScrollTo(link.href)}
                    className="hover:text-brand-primary transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact Details */}
          <div className="col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display">Clinical Contacts</h4>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  Shop #7, M.L Apartment, 3 Jamshed Road, Jamshed Quarters Fatima Jinnah Colony, Karachi, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="w-5 h-5 text-teal-500 shrink-0" />
                <a href="tel:+923300620201" className="text-white hover:text-brand-primary transition-colors font-mono font-bold">
                  +92 330 0620201
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
                <a href="mailto:innovadentalclinicpk@gmail.com" className="text-slate-400 hover:text-white transition-colors">
                  innovadentalclinicpk@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Segment: Copyright & social handles */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Social Platforms handles */}
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-primary text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-white/5"
              aria-label="Follow on Facebook"
            >
              <Facebook className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-primary text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-white/5"
              aria-label="Follow on Instagram"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-brand-primary text-slate-400 hover:text-white flex items-center justify-center transition-colors border border-white/5"
              aria-label="Follow on LinkedIn"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>

          <div className="text-center md:text-right text-[11px] text-slate-500 font-medium">
            <p>© {new Date().getFullYear()} Innova Dental Clinic Karachi. All rights reserved.</p>
            <p className="mt-1 flex items-center justify-center md:justify-end gap-1 font-mono">
              Designed & Calibrated to Luxury Healthcare Standards
            </p>
          </div>

        </div>

      </div>

      {/* Floating back to top button anchor bottom right */}
      <button
        onClick={handleScrollToTop}
        className="fixed bottom-24 right-6 z-40 p-3.5 rounded-full bg-brand-primary hover:bg-brand-secondary text-white shadow-xl shadow-sky-500/20 cursor-pointer hover:-translate-y-1 active:translate-y-0 transition-all duration-300 opacity-80 hover:opacity-100 hidden sm:block border border-white/10"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-4 h-4 stroke-[2.5]" />
      </button>

    </footer>
  );
}
