import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section className="bg-white py-16 lg:py-20 border-b border-slate-100">
      <div className="mx-auto max-w-5xl px-6 text-center space-y-6 sm:px-8">
        <span className="text-sm font-semibold uppercase tracking-wider text-brand-secondary">Who We Are</span>
        <h2 className="text-3xl font-extrabold text-brand-primary sm:text-4xl">
          Dedicated to Developing Confident & Skilled Professionals
        </h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
          PACE Academy is a trusted platform for postgraduate scholars and modern working executives. We deliver practical, industry-relevant, and academically sound learning experiences that build real competencies you can apply immediately in your workplace, business, or studies.
        </p>
        <div className="pt-2">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-secondary hover:text-brand-primary transition-colors"
          >
            Read Our Full Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
