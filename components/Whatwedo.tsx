import Link from "next/link";
import { BookOpen, Briefcase, CheckCircle, ArrowRight } from "lucide-react";

export default function WhatWeDo() {
  return (
    <section className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">
            Specialized Programs Tailored to Your Growth
          </h2>
          <p className="text-lg text-slate-600">
            Whether you are conducting academic research or steering business operations, our masterclasses provide immediately applicable knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Academic Category Card */}
          <div className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-brand-accent/30 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex rounded-xl bg-brand-light p-3 text-brand-secondary">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-brand-primary">Academic Programs</h3>
              <p className="text-slate-600">
                Providing a strong platform for postgraduate candidates and academic scholars. Gain clarity and precision in designing, analyzing, and presenting research.
              </p>
              <ul className="space-y-3">
                {["Research Methodology Foundations", "Quantitative & Qualitative Analysis", "Hands-on SPSS & NVivo Mastery", "SmartPLS structural equation modeling"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <CheckCircle className="h-4 w-4 text-brand-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-8">
              <Link
                href="/courses?category=academic"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-secondary hover:text-brand-primary transition-colors"
              >
                View Academic Masterclasses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Professional Category Card */}
          <div className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-brand-accent/30 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex rounded-xl bg-brand-light p-3 text-brand-secondary">
                <Briefcase className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-brand-primary">Professional Programs</h3>
              <p className="text-slate-600">
                Designed to strengthen key leadership, management, and operational competencies. Acquire the practical insights needed for everyday organizational decision-making.
              </p>
              <ul className="space-y-3">
                {["Finance for Non-Finance Managers", "Labour Law for Sri Lankan workplaces", "Business Analytics delivered in Sinhala", "Strategy Bootcamp for Entrepreneurs"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <CheckCircle className="h-4 w-4 text-brand-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-8">
              <Link
                href="/courses?category=professional"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-secondary hover:text-brand-primary transition-colors"
              >
                View Professional Masterclasses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
