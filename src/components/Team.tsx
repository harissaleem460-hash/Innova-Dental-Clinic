import { motion } from "motion/react";
import { Facebook, Instagram, Linkedin, Award, Clock, GraduationCap } from "lucide-react";
import { Doctor } from "../types";
import drKhazinaImg from "../assets/images/dr_khazina_portrait_1782474905468.jpg";
import drZoyaImg from "../assets/images/dr_zoya_portrait_1782474923689.jpg";
import drYumnaImg from "../assets/images/dr_yumna_portrait_1782474951965.jpg";

export default function Team() {
  const doctors: Doctor[] = [
    {
      id: "khazina",
      name: "Dr. Khazina",
      qualifications: "BDS, FCPS (Prosthodontics & Implantology)",
      specialization: "Lead Implantologist & Prosthodontist",
      experience: "10+ Years Clinical Excellence",
      image: drKhazinaImg,
      bio: "Dr. Khazina is a highly regarded specialist in computer-guided dental implants, digital smile design, and complex full-mouth reconstructions. Her diagnostic precision ensures world-class results.",
      social: {
        facebook: "https://facebook.com",
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com",
      }
    },
    {
      id: "zoya",
      name: "Dr. Zoya",
      qualifications: "BDS, RDS (Aesthetic Dentistry & Smile Redesign)",
      specialization: "Cosmetic & Restorative Dentist",
      experience: "8+ Years Aesthetic Mastery",
      image: drZoyaImg,
      bio: "Dr. Zoya specializes in custom handcrafted porcelain veneers, composite bonding, and cold-laser teeth whitening. She is passionate about creating natural-looking Hollywood Smiles.",
      social: {
        facebook: "https://facebook.com",
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com",
      }
    },
    {
      id: "yumna",
      name: "Dr. Yumna",
      qualifications: "BDS, MDS (Pedodontics & Endodontics)",
      specialization: "Pediatric Dentist & Root Canal Specialist",
      experience: "6+ Years Gentle Care",
      image: drYumnaImg,
      bio: "Dr. Yumna specializes in microscope-guided painless root canals and gentle pediatric prevention programs. Her zero-fear approach ensures patients of all ages feel completely relaxed.",
      social: {
        facebook: "https://facebook.com",
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com",
      }
    }
  ];

  const handleBookDoctor = (docName: string) => {
    const element = document.getElementById("booking");
    if (element) {
      // Find the message text area and insert an automatic text choosing the doctor
      const messageField = document.getElementById("booking-message-field") as HTMLTextAreaElement;
      if (messageField) {
        messageField.value = `I would highly prefer to schedule my dental consultation with ${docName}.`;
        // Trigger synthetic change event to update react state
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
    <section id="team" className="py-24 bg-gradient-to-b from-white via-sky-50/25 to-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full text-brand-primary text-xs font-bold tracking-widest uppercase mb-4">
            Our Dental Artisans
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-4">
            Meet Karachi's Leading Cosmetic & Clinical Dentists
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Our board-certified specialists combine clinical rigor with an artist's vision to construct beautiful smiles with maximum safety and ultimate luxury comfort.
          </p>
        </div>

        {/* Doctor Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-panel p-6 sm:p-8 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl hover:shadow-sky-100/50 hover:border-sky-200 transition-all duration-500 group relative flex flex-col justify-between"
            >
              {/* Profile Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-100/30 rounded-full blur-3xl pointer-events-none transition-opacity duration-300 group-hover:opacity-100" />

              <div>
                {/* Doctor Portrait Container */}
                <div className="relative aspect-square w-full rounded-[2rem] overflow-hidden shadow-lg border-2 border-slate-100 bg-slate-100 mb-6">
                  <img
                    src={doctor.image}
                    alt={`${doctor.name} - ${doctor.specialization}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent pointer-events-none" />
                  
                  {/* Overlay Title */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-bold text-sky-200 tracking-widest uppercase font-mono bg-sky-950/40 backdrop-blur-sm py-1 px-2.5 rounded-md border border-white/10">
                      {doctor.specialization}
                    </span>
                  </div>
                </div>

                {/* Name & Title */}
                <h3 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight mb-2 group-hover:text-brand-primary transition-colors">
                  {doctor.name}
                </h3>

                {/* Quick Credentials Info Grid */}
                <div className="space-y-2.5 my-5">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                    <GraduationCap className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <span className="font-medium text-slate-700">{doctor.qualifications}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                    <Clock className="w-5 h-5 text-teal-500 shrink-0" />
                    <span className="font-medium text-slate-700">{doctor.experience}</span>
                  </div>
                </div>

                {/* Short Bio */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-sans">
                  {doctor.bio}
                </p>
              </div>

              {/* Social links & CTA footer */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 mt-auto">
                {/* Social icons */}
                <div className="flex items-center gap-3">
                  {doctor.social.facebook && (
                    <a
                      href={doctor.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-brand-primary flex items-center justify-center border border-slate-200/50 hover:border-sky-100 transition-colors"
                      aria-label="Facebook Profile"
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                  )}
                  {doctor.social.instagram && (
                    <a
                      href={doctor.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-brand-primary flex items-center justify-center border border-slate-200/50 hover:border-sky-100 transition-colors"
                      aria-label="Instagram Profile"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  )}
                  {doctor.social.linkedin && (
                    <a
                      href={doctor.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-brand-primary flex items-center justify-center border border-slate-200/50 hover:border-sky-100 transition-colors"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Schedule button */}
                <button
                  id={`book-doctor-${doctor.id}`}
                  onClick={() => handleBookDoctor(doctor.name)}
                  className="w-full sm:w-auto inline-flex items-center justify-center py-2.5 px-5 rounded-xl font-bold text-xs text-brand-primary bg-sky-50 hover:bg-brand-primary hover:text-white transition-all duration-300 border border-sky-100/50 hover:border-transparent cursor-pointer"
                >
                  Book with {doctor.name.split(" ")[1]}
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
