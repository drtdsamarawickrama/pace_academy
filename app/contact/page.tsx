"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const courseList = [
  { id: "research-foundations", title: "Mastering Research Foundations" },
  { id: "quantitative-research", title: "Quantitative Research: Tools & Techniques" },
  { id: "qualitative-research", title: "Mastering Qualitative Research" },
  { id: "spss-mastery", title: "Hands-On SPSS: Basics to Advanced" },
  { id: "nvivo-mastery", title: "NVivo Mastery for Qualitative Data" },
  { id: "smartpls", title: "SmartPLS for Research" },
  { id: "marketing-non-marketing", title: "Marketing for Non-Marketing Practitioners" },
  { id: "finance-non-finance", title: "Finance for Non-Finance Professionals" },
  { id: "labour-law", title: "Labour Law for Everyone" },
  { id: "business-analytics-sinhala", title: "Business Analytics in Sinhala" },
  { id: "event-success", title: "Event Success Formula (Event Management)" },
  { id: "strategy-bootcamp", title: "Strategy Boot Camp for Entrepreneurs" }
];

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const courseId = searchParams.get("course");
    if (courseId) {
      const match = courseList.find(c => c.id === courseId);
      if (match) {
        setSelectedCourse(match.title);
      }
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Front-end simulation of successful enrollment request submission
    setIsSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Contact info sidebar */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-secondary">Get in Touch</span>
            <h2 className="text-3xl font-extrabold text-brand-primary">Start Your Learning Journey</h2>
            <p className="text-slate-600 leading-relaxed">
              Have questions about our syllabus, scheduling, or payment options? Fill out the registration form, and our academic support team will contact you within 24 hours.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-brand-primary">Call Support</h4>
                <p className="text-slate-600 font-medium mt-1">+94 (0) 77 123 4567</p>
                <p className="text-slate-500 text-sm">+94 (0) 11 234 5678</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-brand-primary">Email Inquiries</h4>
                <a href="mailto:info@paceacademy.lk" className="text-slate-600 font-medium hover:text-brand-secondary transition-colors mt-1 block">
                  info@paceacademy.lk
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-brand-light p-3.5 text-brand-secondary shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-brand-primary">Location</h4>
                <p className="text-slate-600 leading-relaxed mt-1">
                  PACE Academy,<br />
                  Colombo, Sri Lanka.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/60 p-8 shadow-sm">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4 animate-fadeIn">
              <div className="inline-flex rounded-full bg-emerald-50 p-4 text-emerald-600">
                <CheckCircle className="h-12 w-12" />
              </div>
              <h3 className="text-2xl font-bold text-brand-primary">Inquiry Submitted Successfully!</h3>
              <p className="text-slate-600 max-w-md mx-auto">
                Thank you, <span className="font-bold text-slate-800">{formData.name}</span>. We have received your inquiry for <span className="font-semibold text-brand-secondary">{selectedCourse || "our Masterclasses"}</span>. Our program coordinator will call or email you shortly.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", phone: "", message: "" });
                  setSelectedCourse("");
                }}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-secondary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-brand-primary">Enrollment & Inquiry Form</h3>
                <p className="text-sm text-slate-500">Please provide your details below.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary bg-slate-50/30"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary bg-slate-50/30"
                    placeholder="e.g. 0771234567"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary bg-slate-50/30"
                  placeholder="name@example.com"
                />
              </div>

              {/* Select Masterclass */}
              <div className="space-y-1.5">
                <label htmlFor="course" className="text-sm font-semibold text-slate-700">Select Master Class *</label>
                <select
                  id="course"
                  required
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary bg-slate-50/30 text-slate-800"
                >
                  <option value="">-- Choose a course --</option>
                  {courseList.map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message / Inquiries</label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="block w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary bg-slate-50/30"
                  placeholder="Ask about start dates, payment installments, etc."
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-secondary px-6 py-3.5 text-sm font-bold text-white shadow transition-all hover:bg-brand-primary hover:scale-[1.01]"
              >
                Submit Enrollment Request
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-500 font-semibold">Loading Page Content...</div>}>
      <ContactFormContent />
    </Suspense>
  );
}
