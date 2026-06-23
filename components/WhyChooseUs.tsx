"use client";

import { Award, ShieldCheck, Target, Users, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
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
        staggerChildren: 0.08
      }
    }
  };

  return (
    <section className="bg-white py-20 lg:py-24 overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="mx-auto max-w-7xl px-6 sm:px-8"
      >
        <motion.div variants={fadeInUp} className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">Our Core Values</h2>
          <p className="text-lg text-slate-600">
            The fundamental principles that guide our teaching standards and student learning experience.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {[
            { title: "Excellence", desc: "High standards in teaching, content, and student support.", icon: Award },
            { title: "Integrity", desc: "Honesty, accountability, and respect for every learner.", icon: ShieldCheck },
            { title: "Practicality", desc: "Focus on knowledge applied directly in academic & business tasks.", icon: Target },
            { title: "Continuous Growth", desc: "Encouraging lifelong learning to evolve with career demands.", icon: Users },
            { title: "Inclusivity", desc: "Welcoming individuals from diverse backgrounds and skill levels.", icon: Compass },
          ].map((value) => {
            const IconComponent = value.icon;
            return (
              <motion.div 
                key={value.title} 
                variants={fadeInUp}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm text-center flex flex-col items-center space-y-4 transition-all hover:scale-105"
              >
                <div className="rounded-full bg-brand-light p-3 text-brand-secondary">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-brand-primary text-base">{value.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{value.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
