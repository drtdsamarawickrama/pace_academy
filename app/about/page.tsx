"use client";

import { Award, Compass, Eye, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  // Framer motion variants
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
    <div className="flex flex-col w-full bg-slate-50/20">

      {/* Page Header */}
      <section className="relative w-full h-[420px] flex items-center justify-center text-center overflow-hidden bg-brand-primary text-white">
        {/* Background Image */}
        <img
          src="/about_1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-primary/86 to-brand-secondary/76 z-10" />
        {/* Background abstract patterns to match Hero slider */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,#3b82f61a,transparent)] pointer-events-none z-10" />
        
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8 space-y-4 z-20">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent">Get to Know Us</span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl drop-shadow-md">About PACE Academy</h1>
          <p className="text-lg text-slate-200 max-w-xl mx-auto drop-shadow-sm">
            Sri Lanka's premier training hub for advanced academic research foundations and high-impact professional mastery.
          </p>
        </div>
      </section>

      {/* Main Philosophy Section with scroll animation */}
      <section className="bg-white py-16 lg:py-24 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={containerVariants}
          className="mx-auto max-w-7xl px-6 sm:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Side: Statement */}
            <motion.div variants={fadeInUp} className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-bold text-brand-primary">
                "Move Your Career Forward"
              </h2>
              <p className="text-slate-600 leading-relaxed">
                PACE Academy is dedicated to developing confident, skilled and future-ready professionals. We provide practical, high-quality masterclasses that help learners strengthen their competencies and excel in both academic and workplace environments.
              </p>
              <p className="text-slate-600 leading-relaxed">
                With a strong focus on relevance and real-world application, our programs are designed to support individuals who want to advance their careers, perform at a higher level and stay competitive in today's dynamic professional landscape. At PACE, we believe that learning should be accessible, engaging and directly useful in everyday decision-making.
              </p>
            </motion.div>

            {/* Right Side: Key Highlights Grid */}
            <motion.div 
              variants={containerVariants}
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {[
                { num: "01", title: "Expert Lecturers", desc: "Classes conducted by university faculty and industry veterans." },
                { num: "02", title: "Sinhala & English", desc: "Delivered in easy-to-understand bilingual instructions where needed." },
                { num: "03", title: "100% Online", desc: "Live online masterclasses to fit into busy working schedules." },
                { num: "04", title: "Certificates", desc: "Formal certificates of completion provided for all sessions." }
              ].map((item) => (
                <motion.div 
                  key={item.num}
                  variants={fadeInUp}
                  className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 space-y-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="text-2xl font-bold text-brand-secondary">{item.num}</span>
                  <h4 className="font-semibold text-brand-primary">{item.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* Vision & Mission Cards with scroll animation */}
      <section className="bg-slate-50 py-16 lg:py-20 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={containerVariants}
          className="mx-auto max-w-7xl px-6 sm:px-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Vision Card */}
            <motion.div 
              variants={fadeInUp}
              className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm flex items-start gap-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="rounded-xl bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <Eye className="h-7 w-7" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-brand-primary">Our Vision</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To be Sri Lanka's most trusted academy for professional and academic skill development, empowering individuals to achieve excellence in their careers.
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div 
              variants={fadeInUp}
              className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm flex items-start gap-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="rounded-xl bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <Target className="h-7 w-7" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-brand-primary">Our Mission</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To deliver practical, industry-relevant and academically sound learning experiences that enhance competencies, inspire growth and support professional advancement.
                </p>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* Core Values Detail Section with scroll animation */}
      <section className="bg-white py-16 lg:py-24 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={containerVariants}
          className="mx-auto max-w-7xl px-6 sm:px-8"
        >
          <motion.div variants={fadeInUp} className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-secondary">Guided by Principles</span>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">Our Core Values</h2>
            <p className="text-slate-500">
              We focus on delivering high-quality, practical experiences to empower our student community.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Excellence",
                desc: "We uphold high standards in teaching, content and learner experience. We continuously improve our course delivery mechanics.",
                icon: Award,
              },
              {
                title: "Integrity",
                desc: "We operate with honesty, responsibility and respect for every learner. Transparency in syllabus outlines and fees is guaranteed.",
                icon: ShieldCheck,
              },
              {
                title: "Practicality",
                desc: "We focus on knowledge that can be applied immediately in real-world settings. Practical SPSS sessions, case analyses, and exercises.",
                icon: Target,
              },
              {
                title: "Continuous Growth",
                desc: "We embrace lifelong learning and encourage our learners to evolve with the demands of their careers and scholarly updates.",
                icon: TrendingUp,
              },
              {
                title: "Inclusivity",
                desc: "We provide learning opportunities that welcome individuals from diverse backgrounds, academic streams, and skill levels.",
                icon: Users,
              },
            ].map((value) => {
              const IconComponent = value.icon;
              return (
                <motion.div 
                  key={value.title} 
                  variants={fadeInUp}
                  className="rounded-xl border border-slate-100 bg-white p-8 shadow-sm flex gap-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="rounded-full bg-brand-light p-3 text-brand-secondary shrink-0 h-12 w-12 flex items-center justify-center">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-brand-primary text-lg">{value.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{value.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
