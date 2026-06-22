"use client";

import { Eye, Target, Award, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function VisionMission() {
  const fadeInUp = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-slate-100 overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          
          {/* Card 1: Our Vision (Deep Navy Blue) */}
          <motion.div 
            variants={fadeInUp}
            className="relative overflow-hidden rounded-3xl bg-brand-primary p-8 md:p-10 text-white shadow-xl flex flex-col justify-between min-h-[420px] border border-white/5"
          >
            {/* Soft decorative background circles */}
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-brand-secondary/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              {/* Badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-3.5 py-1.5 text-[10px] font-bold tracking-widest uppercase text-brand-accent">
                <Eye className="h-3.5 w-3.5" /> OUR VISION
              </span>

              {/* Title & Icon */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-white/10 text-brand-accent shrink-0">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold leading-tight">
                  Empowering Careers. Inspiring Excellence.
                </h3>
              </div>

              <div className="w-12 h-0.5 bg-white/20" />

              {/* Description */}
              <p className="text-sm md:text-base text-slate-200 leading-relaxed font-light">
                To be Sri Lanka's most trusted academy for professional and academic skill development, empowering individuals to achieve excellence in their careers.
              </p>
            </div>

            {/* Bottom tags */}
            <div className="flex flex-wrap gap-2 mt-8 relative z-10">
              {["Trusted Training", "Practical Focus", "Career Growth"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-[9px] font-bold tracking-widest uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Our Mission (Royal Blue to Deep Blue Gradient) */}
          <motion.div 
            variants={fadeInUp}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-secondary to-blue-800 p-8 md:p-10 text-white shadow-xl flex flex-col justify-between min-h-[420px] border border-white/5"
          >
            {/* Soft decorative background circles */}
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-brand-primary/20 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              {/* Badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-3.5 py-1.5 text-[10px] font-bold tracking-widest uppercase text-brand-accent">
                <Target className="h-3.5 w-3.5" /> OUR MISSION
              </span>

              {/* Title & Icon */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-white/10 text-brand-accent shrink-0">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold leading-tight">
                  Educating Professionals. Developing Leaders.
                </h3>
              </div>

              <div className="w-12 h-0.5 bg-white/20" />

              {/* Description */}
              <p className="text-sm md:text-base text-slate-200 leading-relaxed font-light">
                To deliver practical, industry-relevant and academically sound learning experiences that enhance competencies, inspire growth and support professional advancement.
              </p>
            </div>

            {/* Bottom tags */}
            <div className="flex flex-wrap gap-2 mt-8 relative z-10">
              {["Bilingual Support", "Expert Faculty", "Result Oriented"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-[9px] font-bold tracking-widest uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
