"use client";

import { BookOpen, Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function Intro() {
  const fadeInUp = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } 
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className="bg-slate-50/40 py-16 sm:py-20 border-b border-slate-100 overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-6 sm:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Left Column: General Intro */}
          <motion.div variants={fadeInUp} className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-secondary">
              Empowering Minds
            </span>
            <h2 className="text-3xl font-extrabold text-brand-primary sm:text-4xl leading-tight">
              Strengthen Your Skills, Stay Competitive
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              PACE Academy is built to help ambitious professionals and students strengthen their skills and stay competitive in today’s fast-moving world. We offer practical, industry-focused masterclasses designed to build real competencies that you can apply immediately in your work, studies or business.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 rounded-lg bg-brand-light/50 border border-brand-light px-4 py-2.5 text-xs font-semibold text-brand-secondary">
                <GraduationCap className="h-4 w-4" /> 100% Practical & Result-Oriented
              </div>
            </div>
          </motion.div>

          {/* Right Column: Program Cards */}
          <motion.div variants={containerVariants} className="lg:col-span-7 space-y-6">

            {/* Academic Programs Card */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all space-y-4"
            >
              <div className="flex items-center gap-3 ">
                <div className="inline-flex rounded-xl bg-brand-light p-2.5 text-brand-secondary">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-brand-primary">Academic Programs</h3>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Our academic programs provide a strong platform for those engaged in scholarly or postgraduate work. We offer advanced courses such as Research Methodology, Quantitative and Qualitative Techniques, SPSS, NVivo and Smart PLS to help you plan, conduct and present academic work with clarity and precision.
              </p>
            </motion.div>

            {/* Professional Programs Card */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex rounded-xl bg-brand-light p-2.5 text-brand-secondary">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-brand-primary">Professional Programs</h3>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Our professional programs are designed to strengthen the practical skills every modern professional needs for day-to-day management and decision-making. These courses focus on essential areas that support effective leadership, clear communication and confident business execution. Whether someone is looking to understand core business functions, improve analytical thinking or enhance their ability to manage teams and operations, our programs provide practical knowledge that can be applied immediately in the workplace.
              </p>
            </motion.div>

          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
