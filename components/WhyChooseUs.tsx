import { Award, ShieldCheck, Target, Users, Compass } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">Our Core Values</h2>
          <p className="text-lg text-slate-600">
            The fundamental principles that guide our teaching standards and student learning experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: "Excellence", desc: "High standards in teaching, content, and student support.", icon: Award },
            { title: "Integrity", desc: "Honesty, accountability, and respect for every learner.", icon: ShieldCheck },
            { title: "Practicality", desc: "Focus on knowledge applied directly in academic & business tasks.", icon: Target },
            { title: "Continuous Growth", desc: "Encouraging lifelong learning to evolve with career demands.", icon: Users },
            { title: "Inclusivity", desc: "Welcoming individuals from diverse backgrounds and skill levels.", icon: Compass },
          ].map((value) => {
            const IconComponent = value.icon;
            return (
              <div key={value.title} className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm text-center flex flex-col items-center space-y-4 transition-all hover:scale-105">
                <div className="rounded-full bg-brand-light p-3 text-brand-secondary">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-brand-primary text-base">{value.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{value.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
