import { motion } from "motion/react";
import { PhoneCall, AlertTriangle, HelpCircle, ArrowRight } from "lucide-react";

export default function EmergencyBanner() {
  const handleScrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      // Pre-fill the service with Emergency/Tooth Extraction or generic
      const dropdown = document.getElementById("booking-service-select") as HTMLSelectElement;
      if (dropdown) {
        dropdown.value = "Tooth Extraction";
        const event = new Event('change', { bubbles: true });
        dropdown.dispatchEvent(event);
      }
      
      const messageField = document.getElementById("booking-message-field") as HTMLTextAreaElement;
      if (messageField) {
        messageField.value = "EMERGENCY: I am experiencing a sudden, severe toothache and need immediate attention.";
        const event = new Event('input', { bubbles: true });
        messageField.dispatchEvent(event);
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
    <section className="relative py-16 bg-slate-900 overflow-hidden z-20">
      {/* Dynamic Pulsing Background Lights */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-rose-500/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel-dark rounded-[2.5rem] p-8 sm:p-12 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Text and Urgency details */}
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-extrabold uppercase tracking-widest mx-auto lg:mx-0">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              24/7 Priority Clinical Line
            </div>
            
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight leading-tight">
              Dental Emergency? We're Here to Help.
            </h2>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Severe toothaches, bleeding gums, broken crowns, or dental trauma? Do not suffer in pain. Our emergency dentist on-call in Karachi provides priority treatments and relief slots.
            </p>
          </div>

          {/* Large CTA & Calls Column */}
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
            
            <a
              href="tel:+923300620201"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-lg shadow-rose-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <PhoneCall className="w-5.5 h-5.5 animate-bounce" />
              <span className="font-mono">+92 330 0620201</span>
            </a>

            <button
              onClick={handleScrollToBooking}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm px-6 py-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              Request Urgent Slot
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}
