"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Briefcase, Calendar, User, Check, Search, ArrowRight, ChevronDown, ChevronUp, Clock, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import courses from "@/data/courses.json";

export default function Courses() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const toggleExpand = (courseId: string) => {
    if (expandedCourse === courseId) {
      setExpandedCourse(null);
    } else {
      setExpandedCourse(courseId);
    }
  };

  // Filter & Search Logic
  const filteredCourses = courses.filter((course) => {
    const matchesFilter = filter === "all" || course.category === filter;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Waterfall (cascading) animations for drawer details
  const waterfallContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  };

  const waterfallItem = {
    hidden: { opacity: 0, y: -15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50/50">
      
      {/* Banner */}
      <section className="relative w-full h-[420px] flex items-center justify-center text-center overflow-hidden bg-brand-primary text-white">
        <div className="absolute inset-0 bg-linear-to-r from-brand-primary to-brand-secondary opacity-90" />
        {/* Background abstract patterns to match Hero slider */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,#3b82f61a,transparent)] pointer-events-none" />
        
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8 space-y-4 z-10">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent">Course Directory</span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Our Master Classes</h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            Practical, industry-relevant learning experiences to scale your academic and professional capacity.
          </p>
        </div>
      </section>

      {/* Course List Controller */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          
          {/* Search and Filters Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 pb-6 border-b border-slate-200">
            
            {/* Category Tabs */}
            <div className="flex bg-slate-100 p-1.5 rounded-full w-full md:w-auto">
              <button
                onClick={() => setFilter("all")}
                className={`flex-1 md:flex-initial rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  filter === "all"
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-slate-600 hover:text-brand-primary"
                }`}
              >
                All Courses
              </button>
              <button
                onClick={() => setFilter("academic")}
                className={`flex-1 md:flex-initial rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  filter === "academic"
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-slate-600 hover:text-brand-primary"
                }`}
              >
                Academic Masterclasses
              </button>
              <button
                onClick={() => setFilter("professional")}
                className={`flex-1 md:flex-initial rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  filter === "professional"
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-slate-600 hover:text-brand-primary"
                }`}
              >
                Professional Masterclasses
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Search className="h-5 w-5" />
              </span>
              <input
                type="text"
                placeholder="Search masterclasses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary"
              />
            </div>

          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredCourses.map((course) => {
                const isExpanded = expandedCourse === course.id;
                return (
                  <div
                    key={course.id}
                    className={`flex flex-col h-full rounded-2xl border bg-white shadow-sm overflow-hidden transition-all duration-300 ${
                      isExpanded ? "border-brand-secondary ring-1 ring-brand-secondary/30" : "border-slate-200/60 hover:shadow-md"
                    }`}
                  >
                    <div className="p-8 flex flex-col flex-1">
                      
                      {/* Top section wrapper that expands to push button row to bottom */}
                      <div className="space-y-4 grow mb-6">
                        {/* Top Header Card */}
                        <div className="flex justify-between items-start gap-4">
                          <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                            course.category === "academic"
                              ? "bg-indigo-50 text-indigo-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}>
                            {course.category === "academic" ? (
                              <GraduationCap className="h-3.5 w-3.5" />
                            ) : (
                              <Briefcase className="h-3.5 w-3.5" />
                            )}
                            {course.category === "academic" ? "Academic" : "Professional"}
                          </span>
                          
                          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-brand-secondary" />
                              {course.duration}
                            </span>
                          </div>
                        </div>

                        {/* Title and Short Desc */}
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-brand-primary leading-snug">
                            {course.title}
                          </h3>
                          <p className="text-slate-600 text-sm leading-relaxed">
                            {course.description}
                          </p>
                        </div>

                        {/* Instructor Meta */}
                        <div className="flex items-center gap-2 text-xs font-semibold text-brand-primary bg-slate-50 p-2.5 rounded-lg border border-slate-100/50">
                          <User className="h-4 w-4 text-brand-secondary" />
                          <span>Conducted by: {course.instructor}</span>
                        </div>

                        {/* Expanded Section (Objectives, Highlights, etc.) with smooth waterfall animation */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <motion.div
                                variants={waterfallContainer}
                                initial="hidden"
                                animate="show"
                                className="pt-6 border-t border-slate-100 space-y-6"
                              >
                                {/* Objectives */}
                                <motion.div variants={waterfallItem} className="space-y-3">
                                  <h4 className="font-bold text-brand-primary text-sm uppercase tracking-wider">Course Objectives</h4>
                                  <ul className="grid grid-cols-1 gap-2">
                                    {course.objectives.map((obj, i) => (
                                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                                        <Check className="h-4 w-4 text-brand-accent mt-0.5 shrink-0" />
                                        <span>{obj}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </motion.div>

                                {/* Who is it for */}
                                <motion.div variants={waterfallItem} className="space-y-2">
                                  <h4 className="font-bold text-brand-primary text-sm uppercase tracking-wider">Who Is It For</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {course.for.map((f, i) => (
                                      <span key={i} className="bg-slate-100/80 border border-slate-200/50 text-slate-700 text-xs px-3 py-1 rounded-full font-medium">
                                        {f}
                                      </span>
                                    ))}
                                  </div>
                                </motion.div>

                                {/* Program Highlights */}
                                <motion.div variants={waterfallItem} className="space-y-3">
                                  <h4 className="font-bold text-brand-primary text-sm uppercase tracking-wider">Program Highlights</h4>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                                    {course.highlights.map((h, i) => (
                                      <li key={i} className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 bg-brand-secondary rounded-full shrink-0" />
                                        <span>{h}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </motion.div>

                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Expand Button & Action - pinned to the bottom */}
                      <div className="pt-4 border-t border-slate-100/60 flex justify-between items-center gap-4 mt-auto">
                        <button
                          onClick={() => toggleExpand(course.id)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-brand-secondary transition-colors"
                        >
                          {isExpanded ? (
                            <>
                              Collapse Details
                              <ChevronUp className="h-4 w-4" />
                            </>
                          ) : (
                            <>
                              View Course Details
                              <ChevronDown className="h-4 w-4" />
                            </>
                          )}
                        </button>

                        <Link
                          href={`/contact?course=${course.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-brand-secondary hover:bg-brand-primary text-white text-xs font-bold px-4 py-2 shadow-sm transition-all"
                        >
                          Enroll Now
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl">
              <p className="text-slate-500 font-medium">No masterclasses found matching your search.</p>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
