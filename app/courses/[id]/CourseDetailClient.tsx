"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  User,
  Check,
  GraduationCap,
  Briefcase,
  Award,
  BookOpen,
  ShieldCheck,
  Users,
  Calendar
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  instructor: string;
  description: string;
  objectives: string[];
  for: string[];
  highlights: string[];
}

export default function CourseDetailClient({ course }: { course: Course }) {
  // Page entry animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col w-full pb-20">
      
      {/* Hero Banner Section */}
      <section className="relative w-full overflow-hidden bg-brand-primary text-white pt-12 pb-16 md:pt-16 md:pb-24">
        {/* Background Gradients & Abstract Grid Patterns */}
        <div className="absolute inset-0 bg-linear-to-r from-brand-primary via-[#001848] to-[#002f80] opacity-95" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,#00a2e81c,transparent)] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 z-10 space-y-6">
          {/* Breadcrumbs with clean fade-in */}
          <motion.nav 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-xs font-semibold text-slate-300"
          >
            <Link href="/" className="hover:text-brand-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-brand-accent transition-colors">
              Courses
            </Link>
            <span>/</span>
            <span className="text-white truncate max-w-xs sm:max-w-md">{course.title}</span>
          </motion.nav>

          {/* Back to Catalog button */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:text-white transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Directory
            </Link>
          </motion.div>

          {/* Heading Info - slides in smoothly */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-4 max-w-4xl"
          >
            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
              course.category === "academic"
                ? "bg-indigo-500/20 text-indigo-200 border border-indigo-500/30"
                : "bg-emerald-500/20 text-emerald-200 border border-emerald-500/30"
            }`}>
              {course.category === "academic" ? (
                <GraduationCap className="h-3.5 w-3.5" />
              ) : (
                <Briefcase className="h-3.5 w-3.5" />
              )}
              {course.category === "academic" ? "Academic Course" : "Professional Course"}
            </span>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
              {course.title}
            </h1>

            {/* Quick Metadata */}
            <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-slate-300 pt-2 font-medium">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4.5 w-4.5 text-brand-accent" />
                {course.duration}
              </span>
              <span className="hidden sm:inline text-slate-500">|</span>
              <span className="flex items-center gap-1.5">
                <User className="h-4.5 w-4.5 text-brand-accent" />
                Conducted by: {course.instructor}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Layout Grid with staggered entrance */}
      <section className="relative -mt-8 md:-mt-12 px-6 sm:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          
          {/* Left Column (Main details) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview / Description Card */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-xs space-y-4">
              <h2 className="text-xl font-bold text-brand-primary flex items-center gap-2 border-b border-slate-100 pb-3">
                <BookOpen className="h-5 w-5 text-brand-secondary" />
                Course Overview
              </h2>
              <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </motion.div>

            {/* Course Objectives Checklist */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-xs space-y-5">
              <h2 className="text-xl font-bold text-brand-primary flex items-center gap-2 border-b border-slate-100 pb-3">
                <Award className="h-5 w-5 text-brand-secondary" />
                Learning Objectives
              </h2>
              <p className="text-slate-500 text-sm font-medium">
                By the end of this training module, participants will be able to:
              </p>
              <ul className="grid grid-cols-1 gap-3.5">
                {course.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <div className="mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 text-white shadow-sm shadow-emerald-500/30">
                      <Check className="h-3.5 w-3.5 stroke-[3.5]" />
                    </div>
                    <span className="text-sm md:text-base leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Syllabus Modules Outline */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-xs space-y-6">
              <h2 className="text-xl font-bold text-brand-primary flex items-center gap-2 border-b border-slate-100 pb-3">
                <Calendar className="h-5 w-5 text-brand-secondary" />
                Syllabus Outline
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {course.highlights.map((h, i) => {
                  const moduleMatch = h.match(/^(Module \d+):\s*(.*)$/i);
                  
                  return (
                    <div
                      key={i}
                      className="group flex flex-col md:flex-row md:items-center gap-4 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/50 hover:border-brand-secondary/30 p-5 rounded-xl transition-all duration-200"
                    >
                      {moduleMatch ? (
                        <>
                          <div className="bg-brand-primary/10 border border-brand-primary/10 text-brand-primary font-extrabold text-xs tracking-wider uppercase px-3 py-1.5 rounded-lg w-fit md:w-32 text-center shrink-0">
                            {moduleMatch[1]}
                          </div>
                          <span className="font-bold text-slate-700 text-base leading-snug group-hover:text-brand-primary transition-colors">
                            {moduleMatch[2]}
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-secondary/10 border border-brand-secondary/10 text-brand-secondary font-bold text-xs shrink-0">
                            {i + 1}
                          </div>
                          <span className="font-bold text-slate-700 text-base leading-snug group-hover:text-brand-primary transition-colors">
                            {h}
                          </span>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Who is it for Section */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-xs space-y-5">
              <h2 className="text-xl font-bold text-brand-primary flex items-center gap-2 border-b border-slate-100 pb-3">
                <Users className="h-5 w-5 text-brand-secondary" />
                Target Audience
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.for.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl bg-indigo-50/30 border border-indigo-100/30 hover:border-indigo-100 transition-colors"
                  >
                    <span className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
                    <span className="text-sm font-semibold text-slate-700 leading-normal">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column (Sticky Enrollment Widget) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            
            {/* CTA Card */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-brand-primary">Course Summary</h3>
                
                <div className="divide-y divide-slate-100 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-slate-500 font-medium shrink-0">Instructor</span>
                    <span className="text-brand-primary font-bold text-right">{course.instructor}</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-slate-500 font-medium shrink-0">Duration</span>
                    <span className="text-brand-primary font-bold text-right">{course.duration}</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-slate-500 font-medium shrink-0">Access</span>
                    <span className="text-brand-primary font-bold text-right">Lifetime updates</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-slate-500 font-medium shrink-0">Format</span>
                    <span className="text-brand-primary font-bold text-right">Interactive sessions</span>
                  </div>
                </div>
              </div>

              {/* Registration Buttons */}
              <div className="space-y-3 pt-2">
                {/* Link to contact page with course details pre-selected */}
                <Link
                  href={`/contact?course=${course.id}`}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-secondary hover:bg-brand-primary text-white text-sm font-extrabold py-3.5 shadow-sm transition-all group"
                >
                  Enroll / Register Now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                
                <p className="text-center text-xs text-slate-400 font-medium">
                  Enrollment requests will be processed in 24 hours.
                </p>
              </div>

              {/* Guarantee Perks List */}
              <div className="border-t border-slate-100 pt-5 space-y-3 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-brand-secondary shrink-0" />
                  <span>ISO aligned course certificate on completion</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-brand-secondary shrink-0" />
                  <span>Direct query sessions with university lecturers</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4.5 w-4.5 text-brand-secondary shrink-0" />
                  <span>Practical assignments & datasets provided</span>
                </div>
              </div>
            </motion.div>

            {/* Support Card */}
            <motion.div variants={itemVariants} className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 text-center space-y-3">
              <h4 className="font-bold text-brand-primary text-sm">Need Help or Have Questions?</h4>
              <p className="text-xs text-slate-500 leading-normal">
                If you have inquiries about custom schedules or institutional discounts, reach out directly.
              </p>
              <div className="pt-2 flex flex-col gap-1.5">
                <a href="tel:+94771234567" className="text-xs font-bold text-brand-secondary hover:text-brand-primary transition-colors">
                  Call: +94 (0) 77 123 4567
                </a>
                <a href="mailto:info@paceacademy.lk" className="text-xs font-bold text-brand-secondary hover:text-brand-primary transition-colors">
                  Email: info@paceacademy.lk
                </a>
              </div>
            </motion.div>

          </div>

        </motion.div>
      </section>

    </div>
  );
}
