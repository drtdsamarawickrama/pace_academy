import { Award, Compass, Eye, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      
      {/* Page Header */}
      <section className="bg-brand-primary text-white py-16 lg:py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-90" />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8 space-y-4">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-accent">Get to Know Us</span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">About PACE Academy</h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto">
            Sri Lanka's premier training hub for advanced academic research foundations and high-impact professional mastery.
          </p>
        </div>
      </section>

      {/* Main Philosophy Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: Statement */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-bold text-brand-primary">
                "Move Your Career Forward"
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                PACE Academy is dedicated to developing confident, skilled and future-ready professionals. We provide practical, high-quality masterclasses that help learners strengthen their competencies and excel in both academic and workplace environments.
              </p>
              <p className="text-slate-600 leading-relaxed">
                With a strong focus on relevance and real-world application, our programs are designed to support individuals who want to advance their careers, perform at a higher level and stay competitive in today's dynamic professional landscape. At PACE, we believe that learning should be accessible, engaging and directly useful in everyday decision-making.
              </p>
            </div>

            {/* Right Side: Key Highlights Grid */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 space-y-3">
                <span className="text-2xl font-bold text-brand-secondary">01</span>
                <h4 className="font-semibold text-brand-primary">Expert Lecturers</h4>
                <p className="text-sm text-slate-500">Classes conducted by university faculty and industry veterans.</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 space-y-3">
                <span className="text-2xl font-bold text-brand-secondary">02</span>
                <h4 className="font-semibold text-brand-primary">Sinhala & English</h4>
                <p className="text-sm text-slate-500">Delivered in easy-to-understand bilingual instructions where needed.</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 space-y-3">
                <span className="text-2xl font-bold text-brand-secondary">03</span>
                <h4 className="font-semibold text-brand-primary">100% Online</h4>
                <p className="text-sm text-slate-500">Live online masterclasses to fit into busy working schedules.</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 space-y-3">
                <span className="text-2xl font-bold text-brand-secondary">04</span>
                <h4 className="font-semibold text-brand-primary">Certificates</h4>
                <p className="text-sm text-slate-500">Formal certificates of completion provided for all sessions.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Vision Card */}
            <div className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm flex items-start gap-5">
              <div className="rounded-xl bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <Eye className="h-7 w-7" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-brand-primary">Our Vision</h3>
                <p className="text-slate-600 leading-relaxed">
                  To be Sri Lanka's most trusted academy for professional and academic skill development, empowering individuals to achieve excellence in their careers.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm flex items-start gap-5">
              <div className="rounded-xl bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <Target className="h-7 w-7" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-brand-primary">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed">
                  To deliver practical, industry-relevant and academically sound learning experiences that enhance competencies, inspire growth and support professional advancement.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values Detail Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-secondary">Guided by Principles</span>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">Our Core Values</h2>
            <p className="text-slate-500">
              We focus on delivering high-quality, practical experiences to empower our student community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <div key={value.title} className="rounded-xl border border-slate-100 bg-white p-8 shadow-sm flex gap-5">
                  <div className="rounded-full bg-brand-light p-3 text-brand-secondary shrink-0 h-12 w-12 flex items-center justify-center">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-brand-primary text-lg">{value.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
