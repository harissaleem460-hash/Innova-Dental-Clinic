import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Menu, X, PhoneCall, Calendar } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Our Dentists", href: "#team" },
    { name: "Facilities", href: "#facilities" },
    { name: "FAQs", href: "#faqs" },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      const offset = 80; // height of navbar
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
    <>
      <motion.nav
        id="app-navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 backdrop-blur-md shadow-lg shadow-sky-100/30 border-b border-sky-100/50 py-3"
            : "bg-white shadow-sm border-b border-slate-200/70 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => handleScrollTo("#home")}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300">
                <Shield className="w-5.5 h-5.5 fill-white/10" />
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight text-slate-900 flex items-center gap-1">
                  INNOVA <span className="text-brand-primary font-medium text-sm tracking-widest bg-white py-0.5 px-1.5 rounded border border-sky-200">DENTAL</span>
                </span>
                <p className="text-[10px] text-slate-500 tracking-wider font-mono">Karachi, Pakistan</p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.href)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-brand-primary rounded-lg transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-brand-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                </button>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+923300620201"
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-primary transition-colors bg-slate-100/80 hover:bg-sky-50 px-3.5 py-2 rounded-xl border border-slate-200/50"
              >
                <PhoneCall className="w-4 h-4 text-brand-primary animate-pulse" />
                <span className="font-mono text-xs">+92 330 0620201</span>
              </a>
              <button
                id="navbar-book-btn"
                onClick={() => handleScrollTo("#booking")}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-secondary hover:to-brand-primary text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex items-center lg:hidden gap-3">
              <a
                href="tel:+923300620201"
                className="p-2 bg-sky-50 rounded-lg text-brand-primary border border-sky-100/50"
                aria-label="Call clinic"
              >
                <PhoneCall className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-brand-primary bg-slate-100/80 border border-slate-200/50 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-40 bg-white/95 backdrop-blur-lg border-b border-sky-100 shadow-xl lg:hidden max-h-[calc(100vh-80px)] overflow-y-auto"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.href)}
                  className="block w-full text-left px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:text-brand-primary hover:bg-sky-50/50 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-100 space-y-3 px-2">
                <a
                  href="tel:+923300620201"
                  className="flex items-center justify-center gap-3 w-full bg-slate-100 text-slate-700 font-semibold py-3 rounded-xl border border-slate-200/60"
                >
                  <PhoneCall className="w-4 h-4 text-brand-primary" />
                  <span className="font-mono text-sm">+92 330 0620201</span>
                </a>
                <button
                  onClick={() => handleScrollTo("#booking")}
                  className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold py-3 rounded-xl shadow-lg shadow-sky-500/20"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

