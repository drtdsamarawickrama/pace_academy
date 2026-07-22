"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, BookOpen, Briefcase, Award } from "lucide-react";
import FeatureCards from "./FeatureCards";

const slides = [
  {
    title: "Move Your Career Forward",
    highlight: "Forward",
    subtitle: "Practical, industry-focused masterclasses in Finance, Marketing, Labour Law, Business Analytics & Event Management.",
    btnText: "Explore Courses",
    btnLink: "/courses?category=professional",
    icon: Briefcase,
    badge: "Professional Competencies",
    bgClass: "from-brand-primary via-slate-900 to-brand-secondary",
    image: "/hero_1.png"
  },
  {
    title: "Empower Your Academic Research",
    highlight: "Academic Research",
    subtitle: "Build publication-grade research frameworks. Master SPSS, NVivo, SmartPLS and advanced qualitative/quantitative methodologies.",
    btnText: "Research Masterclasses",
    btnLink: "/courses?category=academic",
    icon: BookOpen,
    badge: "Postgraduate & Academic Focus",
    bgClass: "from-slate-950 via-brand-primary to-brand-accent",
    image: "/hero_2.png"
  },
  {
    title: "Strengthen Your Real-World Skills",
    highlight: "Real-World Skills",
    subtitle: "Learn directly from qualified state university lecturers and senior industry leaders with 100% practical, hands-on projects.",
    // Button updated to point to external moodle LMS
    btnText: "LMS Login",
    btnLink: "https://moodle.paceacademy.lk/login/index.php",
    icon: Award,
    badge: "100% Practical Orientation",
    bgClass: "from-brand-secondary via-slate-900 to-brand-primary",
    image: "/hero_3.png"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="w-full bg-slate-50/50 pb-16">

      {/* 1. SLIDESHOW CONTAINER */}
      <section className="relative w-full h-[420px] bg-slate-950 overflow-hidden select-none">
        <div className="relative w-full h-full">
          {slides.map((slide, index) => {
            const isActive = index === current;
            const Icon = slide.icon;
            return (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full flex items-center bg-linear-to-br ${slide.bgClass} transition-opacity duration-1000 ease-in-out ${isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
              >
                {/* Background Image (covers entire slide background) */}
                {slide.image && (
                  <>
                    <img
                      src={slide.image}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
                    />
                    {/* Dark gradient overlay for text legibility */}
                    <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-900/60 to-transparent z-10" />
                  </>
                )}

                {/* Background abstract patterns */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none z-10" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,#3b82f61a,transparent)] pointer-events-none z-10" />

                <div className="mx-auto max-w-7xl px-6 sm:px-8 w-full z-20">
                  <div className="max-w-3xl space-y-6 text-left pb-10">

                    {/* Badge */}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-brand-accent tracking-wide uppercase">
                      <Icon className="h-3.5 w-3.5" /> {slide.badge}
                    </span>

                    {/* Headline */}
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
                      {slide.title.split(slide.highlight)[0]}
                      <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-accent to-white block sm:inline">
                        {slide.highlight}
                      </span>
                      {slide.title.split(slide.highlight)[1]}
                    </h1>

                    {/* Subtitle */}
                    <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl leading-relaxed">
                      {slide.subtitle}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4 pt-2">
                      <Link
                        href={slide.btnLink}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-secondary px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-white hover:text-brand-primary transition-all duration-300 hover:scale-[1.03]"
                      >
                        {slide.btnText}
                        <ArrowRight className="h-4.5 w-4.5" />
                      </Link>
                      <Link
                        href="/about"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-white hover:text-brand-primary transition-all duration-300 hover:scale-[1.03]"
                      >
                        Learn More
                      </Link>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/25 text-white hover:bg-brand-secondary border border-white/10 transition-all hover:scale-105"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/25 text-white hover:bg-brand-secondary border border-white/10 transition-all hover:scale-105"
          aria-label="Next Slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-16 left-0 right-0 z-30 flex justify-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2.5 rounded-full transition-all ${index === current ? "w-8 bg-brand-accent" : "w-2.5 bg-white/40 hover:bg-white"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/*  FEATURE CARDS  */}
      <div className="mt-30">
        <FeatureCards />
      </div>


    </div>
  );
}
