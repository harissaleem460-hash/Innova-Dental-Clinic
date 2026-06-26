import { MapPin, Phone, Clock, Compass, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function Location() {
  const clinicAddress = "Shop #7, M.L Apartment, 3 Jamshed Road, Jamshed Quarters Fatima Jinnah Colony, Karachi, Pakistan";
  const directionLink = `https://www.google.com/maps/dir/?api=1&destination=Innova+Dental+Clinic+Jamshed+Road+Karachi`;

  return (
    <section id="location" className="py-24 bg-slate-50 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
            Visit Our Clinic
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Centrally Located in Jamshed Quarters, Karachi
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Innova Dental Clinic is easily accessible from all primary neighborhoods in Karachi. Come experience our high-end dentistry first hand.
          </p>
        </div>

        {/* Content Layout: Map + Details */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Details Panel - Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              
              {/* Address card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-panel p-6 sm:p-8 rounded-[2rem] border border-slate-150/80 shadow-md hover:border-sky-100 transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 text-brand-primary flex items-center justify-center shrink-0 border border-sky-100">
                    <MapPin className="w-5.5 h-5.5 text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-950 text-sm uppercase tracking-wider mb-2">Our Address</h3>
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-sans font-medium">{clinicAddress}</p>
                  </div>
                </div>
              </motion.div>

              {/* Working Hours card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="glass-panel p-6 sm:p-8 rounded-[2rem] border border-slate-150/80 shadow-md hover:border-sky-100 transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-brand-accent flex items-center justify-center shrink-0 border border-teal-100">
                    <Clock className="w-5.5 h-5.5 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-950 text-sm uppercase tracking-wider mb-2">Working Hours</h3>
                    <div className="space-y-1 text-slate-700 text-xs sm:text-sm font-sans font-medium">
                      <p className="flex justify-between gap-4">
                        <span>Open Daily:</span>
                        <span className="text-brand-primary font-bold">11:00 AM – 9:00 PM</span>
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono mt-1">Weekend and Emergency Slots Available Daily</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Info card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-panel p-6 sm:p-8 rounded-[2rem] border border-slate-150/80 shadow-md hover:border-sky-100 transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100">
                    <Phone className="w-5.5 h-5.5 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-950 text-sm uppercase tracking-wider mb-2">Direct Contact</h3>
                    <div className="space-y-1.5 font-sans font-medium text-xs sm:text-sm text-slate-700">
                      <p className="flex items-center gap-1.5">
                        <span>Phone:</span>
                        <a href="tel:+923300620201" className="text-slate-900 font-bold font-mono hover:text-brand-primary transition-colors">+92 330 0620201</a>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <span>Email:</span>
                        <a href="mailto:innovadentalclinicpk@gmail.com" className="text-slate-900 hover:text-brand-primary transition-colors">innovadentalclinicpk@gmail.com</a>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Call to action direction button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a
                id="get-directions-btn"
                href={directionLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-secondary hover:to-brand-primary text-white font-bold text-base shadow-lg shadow-sky-500/25 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <Compass className="w-5 h-5" />
                Get Directions
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </motion.div>

          </div>

          {/* Map Frame Panel - Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative rounded-[2.5rem] overflow-hidden border-4 border-white shadow-xl min-h-[350px] sm:min-h-[400px] bg-slate-200"
          >
            {/* Real Embedded Google Maps Iframe */}
            <iframe
              title="Innova Dental Clinic Location Map - Jamshed Road Karachi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4491.264421192496!2d67.04753409678955!3d24.88423109999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f2053720dfb%3A0x38ed6f7f12f40ea!2sInnova%20Dental%20Clinic!5e1!3m2!1sen!2s!4v1782474770692!5m2!1sen!2s"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
