import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";
import { FAQItem } from "../types";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq1");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const faqs: FAQItem[] = [
    {
      id: "faq1",
      category: "Booking",
      question: "How do I book an appointment?",
      answer: "Booking is simple! You can fill out the interactive Booking Form on this website, click the 'Book Appointment' button in the menu, or dial our priority coordinator line directly at +92 330 0620201. We will verify your requested date and secure a slot for you in under 2 hours."
    },
    {
      id: "faq2",
      category: "Treatments",
      question: "Do you offer dental implants?",
      answer: "Yes, we specialize in advanced, computer-guided dental implants. We use premium bio-compatible Swiss and German titanium rods that mimic natural tooth roots, capped with handmade zirconia teeth to restore 100% biting capability and original jaw appearance."
    },
    {
      id: "faq3",
      category: "Treatments",
      question: "Is clinical teeth whitening safe?",
      answer: "Absolutely. Our teeth whitening procedures are 100% enamel-safe. We utilize hydrogen-peroxide based medical whitening gels calibrated carefully to minimize tooth sensitivity, combined with cold-laser light activation. Your teeth can brighten by up to 8 shades in a single 45-minute visit."
    },
    {
      id: "faq4",
      category: "Pediatric",
      question: "Do you treat children?",
      answer: "Yes, we welcome patients of all ages, including infants, toddlers, and young teens. Dr. Yumna and our pediatric dental team provide gentle, zero-fear cavity preventative cleanings, protective fissure sealants, and early orthodontic screenings in a fun, relaxing environment."
    },
    {
      id: "faq5",
      category: "General",
      question: "What payment methods do you accept?",
      answer: "We accept all major credit and debit cards (Visa, MasterCard, PayPak), bank transfers (HBL, Meezan, etc.), cash payments, and EasyPaisa/JazzCash transfers. We also offer interest-free customized monthly installment plans for extensive cosmetic smile restorations and implants."
    },
    {
      id: "faq6",
      category: "General",
      question: "How often should I visit a dentist?",
      answer: "For healthy adults and kids, we recommend visiting Innova Dental Clinic every 6 months for a routine scaling, professional polishing, and comprehensive diagnostic checkup. This helps eliminate plaque buildup, prevents deep gum decay, and maintains healthy gums."
    }
  ];

  const categories = ["All", "Booking", "Treatments", "Pediatric", "General"];

  const filteredFaqs = selectedCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-24 bg-white relative z-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
            Common Questions
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Everything you need to know about booking, our advanced treatment options, pediatric safety, and dental hygiene schedules.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenId(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide uppercase border cursor-pointer transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-brand-primary text-white border-brand-primary shadow-md shadow-sky-500/10"
                  : "bg-slate-50 text-slate-500 border-slate-200/60 hover:border-slate-300 hover:text-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`glass-panel rounded-2xl border transition-all duration-300 ${
                    isOpen 
                      ? "border-sky-200 shadow-md bg-sky-50/10" 
                      : "border-slate-150 hover:border-slate-250"
                  }`}
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-bold text-slate-800 text-sm sm:text-base pr-4 leading-snug group-hover:text-brand-primary">
                      {faq.question}
                    </span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 shrink-0 transition-all duration-300 ${
                      isOpen ? "bg-brand-primary text-white border-brand-primary rotate-180" : "bg-slate-50 text-slate-400"
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Content Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-slate-100 text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Still have questions footer */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-slate-50/60 border border-slate-150">
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Still have questions? Chat directly with our doctors or get custom assistance.
          </p>
          <a
            href="tel:+923300620201"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-secondary mt-2 group"
          >
            Call Support Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
