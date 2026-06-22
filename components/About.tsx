"use client";

import Image from "next/image";
import { Award, Users, Target, Laptop, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const highlights = [
    {
      title: "Qualified University Lecturers",
      desc: "Conducted by experienced state university faculty members and senior corporate industry professionals.",
      icon: Award,
      iconColor: "text-brand-primary bg-brand-light"
    },
    {
      title: "Bilingual Instruction (Sinhala/English)",
      desc: "Masterclasses are conducted in a student-friendly bilingual environment to ensure absolute clarity.",
      icon: Users,
      iconColor: "text-brand-secondary bg-brand-light"
    },
    {
      title: "100% Practical Orientation",
      desc: "Hands-on projects, data analyses, and real-world case discussions rather than just dry theory.",
      icon: Target,
      iconColor: "text-brand-accent bg-brand-light"
    },
    {
      title: "Flexible Live Online Learning",
      desc: "Structured online schedules that comfortably fit into busy professional and academic routines.",
      icon: Laptop,
      iconColor: "text-brand-primary bg-brand-light"
    },
    {
      title: "Comprehensive Study Kits",
      desc: "Detailed slide decks, SPSS/NVivo templates, reference kits, and recording access.",
      icon: BookOpen,
      iconColor: "text-brand-secondary bg-brand-light"
    },
    {
      title: "Formal Certificate of Completion",
      desc: "Add credential value to your resume with formal certificates provided for all sessions.",
      icon: Award,
      iconColor: "text-brand-accent bg-brand-light"
    }
  ];

  // Framer Motion animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const fadeInUp = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="bg-slate-50/50 py-16 lg:py-24 border-b border-slate-100 overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-6 sm:px-8 space-y-12"
      >
        
        {/* 1. SECTION HEADER (PACE style) */}
        <motion.div variants={fadeInUp} className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary">
            WHO WE ARE
          </span>
          <h2 className="text-3xl font-extrabold text-brand-primary sm:text-4xl">
            About Us
          </h2>
          <p className="text-sm italic text-slate-400">
            Move Your Career Forward
          </p>
          <div className="flex justify-center gap-1 pt-2">
            <div className="w-8 h-1 bg-brand-primary rounded-full" />
            <div className="w-4 h-1 bg-brand-accent rounded-full" />
          </div>
        </motion.div>

        {/* 2. TOP GRID (Large blue box & Small logo box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Large Card (Navy Blue) */}
          <motion.div 
            variants={fadeInUp}
            className="lg:col-span-8 rounded-3xl bg-brand-primary p-8 md:p-10 text-white shadow-xl flex flex-col justify-between relative overflow-hidden border border-white/5 min-h-[320px]"
          >
            <div className="absolute -right-24 -top-24 w-72 h-72 bg-brand-secondary/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-4 relative z-10 max-w-2xl">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 text-[10px] font-bold tracking-wider uppercase border border-white/10">
                SRI LANKA'S PREMIER ACADEMIC & PROFESSIONAL ACADEMY
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold leading-tight">
                The Home of Academic & Professional Excellence
              </h3>
              <div className="w-12 h-0.5 bg-white/30 my-4" />
              <p className="text-sm md:text-base text-slate-200 leading-relaxed font-light">
                PACE Academy serves as a center of excellence for academic research foundations and high-impact professional mastery, preparing students and executives for success in a rapidly changing world.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-8 relative z-10">
              {["EDUCATE", "PRACTICAL", "DEVELOP", "LEAD"].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-[9px] font-bold tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Small Card (Royal Blue to Navy Gradient) */}
          <motion.div 
            variants={fadeInUp}
            className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-brand-secondary to-brand-primary p-8 text-white shadow-xl flex flex-col justify-center items-center text-center relative overflow-hidden border border-white/5 min-h-[320px]"
          >
            <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="bg-white/10 border border-white/15 backdrop-blur-sm p-6 rounded-2xl mb-4 relative z-10 flex items-center justify-center w-24 h-24">
              <Image
                src="/logo.jpg"
                alt="PACE Academy"
                width={120}
                height={120}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </div>
            <h4 className="font-extrabold text-xl relative z-10">PACE Academy</h4>
            <p className="text-xs text-brand-light/80 mt-1 italic relative z-10">Move Your Career Forward</p>
          </motion.div>
        </div>

        {/* 3. HIGHLIGHTS GRID (6 White boxes with stagger effect) */}
        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4"
        >
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-white border border-slate-100/80 p-6 rounded-2xl shadow-sm flex items-start gap-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className={`p-3 rounded-2xl shrink-0 ${item.iconColor}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-brand-primary text-base leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </motion.div>
    </section>
  );
}
