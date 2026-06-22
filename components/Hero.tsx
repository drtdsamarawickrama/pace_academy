import Link from "next/link";
import { Award, ArrowRight, BookOpen, Briefcase } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-light via-white to-white py-20 lg:py-32">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-brand-accent/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-brand-secondary/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-secondary/10 px-3 py-1 text-xs font-semibold text-brand-secondary">
            <Award className="h-3.5 w-3.5" /> Sri Lanka's Trusted Skill Development Partner
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-primary sm:text-5xl lg:text-6xl">
            Move Your Career <span className="text-brand-secondary">Forward</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-xl">
            PACE Academy is built to help ambitious professionals and students strengthen their skills and stay competitive in today's fast-moving world. We offer practical, industry-focused masterclasses designed to build real competencies you can apply immediately.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-brand-secondary px-6 py-3.5 text-base font-semibold text-white shadow hover:bg-brand-primary transition-all hover:scale-105"
            >
              Explore Master Classes
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-all hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Banner Graphic / Right side stats */}
        <div className="mt-16 lg:mt-0 lg:col-span-5 flex items-center justify-center">
          <div className="relative rounded-2xl border border-slate-100 bg-white p-8 shadow-xl w-full max-w-md">
            <div className="absolute -top-4 -left-4 rounded-xl bg-brand-primary p-3 text-white shadow-lg">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-primary mb-4 pt-2">Our Competency Tracks</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-lg bg-blue-50 p-2 text-brand-secondary">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Academic Masterclasses</h4>
                  <p className="text-sm text-slate-500">Research foundations, Quantitative, Qualitative, SPSS, NVivo & SmartPLS.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 rounded-lg bg-blue-50 p-2 text-brand-secondary">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Professional Training</h4>
                  <p className="text-sm text-slate-500">Finance for non-finance, Marketing, Labor Law, Business Analytics & Events.</p>
                </div>
              </div>
            </div>
            <div className="mt-6 border-t border-slate-100 pt-6 grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-brand-secondary">100%</p>
                <p className="text-xs text-slate-500 font-medium">Practical Focus</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-secondary">Expert</p>
                <p className="text-xs text-slate-500 font-medium">State University Faculty</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
