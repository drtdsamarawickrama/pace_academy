import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-brand-primary py-16 lg:py-20 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 -z-10 h-full w-full opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] bg-size-[16px_16px]" />
      <div className="mx-auto max-w-4xl px-6 sm:px-8 text-center space-y-6">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Take the Next Step in Your Career</h2>
        <p className="text-lg text-slate-300 max-w-xl mx-auto">
          Reserve your seat in our upcoming masterclasses and get training from qualified university lecturers and senior industry leaders.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          {/* Link changed from /register to /contact to collect student inquiries */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-secondary px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-white hover:text-brand-primary transition-all"
          >
            Contact Us to Enroll
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-transparent px-8 py-4 text-base font-semibold hover:bg-slate-800 transition-all"
          >
            View Course Calendar
          </Link>
        </div>
      </div>
    </section>
  );
}
