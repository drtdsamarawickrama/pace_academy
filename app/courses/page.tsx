"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Briefcase, Calendar, User, Check, Search, ArrowRight, ChevronDown, ChevronUp, Clock, GraduationCap } from "lucide-react";

// Full Course Database
const courses = [
  // Academic Courses
  {
    id: "research-foundations",
    title: "Mastering Research Foundations: A Practical Guide to Academic Research",
    category: "academic",
    duration: "6 Weeks (Online)",
    instructor: "Senior University Professor",
    description: "Designed for postgraduate candidates and academic researchers to build strong methodological foundations.",
    objectives: [
      "Develop clear, testable research questions and hypotheses",
      "Understand standard research design principles and methodology frameworks",
      "Formulate a structured research proposal and literature review",
      "Apply citation standards and reference management tools"
    ],
    for: ["Postgraduate Students", "MPhil & PhD Candidates", "Academic Researchers", "Lecturers & Educators"],
    highlights: [
      "Structuring research proposals",
      "Literature review mechanics",
      "Research design and ethics",
      "Referencing and avoiding plagiarism"
    ]
  },
  {
    id: "quantitative-research",
    title: "Quantitative Research: Tools, Techniques and Insights",
    category: "academic",
    duration: "4 Weeks (Online)",
    instructor: "Qualified Academia (State University Lecturer)",
    description: "Master the tools, techniques, and statistical processes involved in empirical quantitative research.",
    objectives: [
      "Understand quantitative methodologies and sampling frameworks",
      "Formulate structural models and variable hypotheses",
      "Analyze numeric datasets with statistical precision",
      "Interpret regression results and significance levels"
    ],
    for: ["Researchers", "Data Analysts", "Postgraduate Students", "Business Analysts"],
    highlights: [
      "Hypothesis development",
      "Sampling techniques and bias control",
      "Regression and correlation models",
      "Reporting quantitative findings"
    ]
  },
  {
    id: "qualitative-research",
    title: "Mastering Qualitative Research and Analysis",
    category: "academic",
    duration: "4 Weeks (Online)",
    instructor: "Qualitative Research Expert",
    description: "Gain hands-on competencies in qualitative methodologies, coding, and thematic analysis.",
    objectives: [
      "Differentiate qualitative frameworks (Ground Theory, Phenomenology, Case Study)",
      "Conduct effective semi-structured interviews and focus groups",
      "Perform thematic analysis and construct coding trees",
      "Validate qualitative findings and establish trustworthiness"
    ],
    for: ["Social Science Researchers", "Postgraduate Students", "UX Researchers", "HR Analysts"],
    highlights: [
      "Interview techniques and transcription",
      "Qualitative coding procedures",
      "Thematic framework mapping",
      "Writing qualitative reports"
    ]
  },
  {
    id: "spss-mastery",
    title: "Hands-On SPSS: From Basics to Advanced Analytics",
    category: "academic",
    duration: "8 Days (Masterclass)",
    instructor: "State University Lecturer",
    description: "Learn to analyze research data with confidence using IBM SPSS Statistics, from descriptive metrics to multivariate regression.",
    objectives: [
      "Manage datasets, import files, and clean research data in SPSS",
      "Perform standard descriptive statistics and reliability testing",
      "Execute inferential tests (t-tests, ANOVA, Chi-Square, Correlation)",
      "Conduct and interpret simple and multiple linear regression models"
    ],
    for: ["Students & Researchers", "Academics", "Market Research Professionals", "Data analysts"],
    highlights: [
      "Data management and variable definition in SPSS",
      "Normality and assumption testing",
      "Hypothesis testing (Parametric and Non-parametric)",
      "Interpreting SPSS outputs and formatting tables for APA"
    ]
  },
  {
    id: "nvivo-mastery",
    title: "NVivo Mastery for Qualitative Data Analysis",
    category: "academic",
    duration: "3 Days (Intensive)",
    instructor: "Certified NVivo Trainer",
    description: "Unlock the power of computer-assisted qualitative data analysis software (CAQDAS) to organize and code text, audio, and video.",
    objectives: [
      "Import and organize text documents, PDFs, transcripts, and multimedia in NVivo",
      "Create nodes, code data, and establish thematic nodes hierarchies",
      "Use NVivo queries (Word Frequency, Text Search, Coding Comparison)",
      "Visualize qualitative relationships using charts, maps, and diagrams"
    ],
    for: ["Postgraduate Students", "Qualitative Researchers", "Social Scientists", "UX Researchers"],
    highlights: [
      "Setting up a project database in NVivo",
      "Manual and auto-coding structures",
      "Word clouds and text queries",
      "Generating visual coding maps"
    ]
  },
  {
    id: "smartpls",
    title: "SmartPLS for Research",
    category: "academic",
    duration: "4 Days (Masterclass)",
    instructor: "Structural Equation Modeling Expert",
    description: "Learn Partial Least Squares Structural Equation Modeling (PLS-SEM) to analyze complex path models with confidence.",
    objectives: [
      "Understand the principles of PLS-SEM path modeling",
      "Evaluate measurement models (reflect and format reliability & validity)",
      "Assess structural model relationships, paths, and R-squared values",
      "Perform mediation, moderation, and bootstrapping in SmartPLS"
    ],
    for: ["MPhil/PhD Candidates", "Academic Researchers", "Advanced Data Analysts", "Marketing Researchers"],
    highlights: [
      "Constructing path diagrams in SmartPLS",
      "Cronbach's Alpha, Composite Reliability, and HTMT validation",
      "Bootstrapping and significance testing",
      "Reporting PLS-SEM results for journal publication"
    ]
  },
  // Professional Courses
  {
    id: "marketing-non-marketing",
    title: "Marketing for Non-Marketing Practitioners",
    category: "professional",
    duration: "1 Day (Masterclass)",
    instructor: "Senior Marketing Consultant",
    description: "Demystify marketing principles, digital strategies, and branding concepts for non-marketing managers.",
    objectives: [
      "Understand the customer-centric marketing philosophy",
      "Interpret market segmentation, targeting, and brand positioning (STP)",
      "Leverage digital channels and social media fundamentals for sales growth",
      "Evaluate marketing campaigns and understand customer acquisition metrics"
    ],
    for: ["Entrepreneurs", "Operations Managers", "HR Professionals", "Project Managers", "Technical Leads"],
    highlights: [
      "Core marketing and sales fundamentals",
      "Developing a customer value proposition",
      "Digital marketing channels overview",
      "Branding and market positioning"
    ]
  },
  {
    id: "finance-non-finance",
    title: "Finance for Non-Finance Managers",
    category: "professional",
    duration: "1 Day (Masterclass)",
    instructor: "Chartered Accountant & Finance Director",
    description: "Equip non-finance managers with the essential financial knowledge required to understand numbers, interpret financial information and make sound decisions in their daily roles.",
    objectives: [
      "Understand the fundamental concepts and language of business finance",
      "Interpret financial statements such as the Income Statement, Balance Sheet and Cash Flow Statement",
      "Recognize the financial impact of day-to-day business decisions",
      "Apply basic financial ratios to assess organizational performance",
      "Improve budgeting and cost-control decision making",
      "Strengthen communication with finance teams and senior management"
    ],
    for: [
      "Marketing and Sales Managers",
      "HR Managers",
      "Operations and Supply Chain Managers",
      "Project Managers and Coordinators",
      "Entrepreneurs and Business Owners",
      "Engineers, Administrators and Legal Officers",
      "Any professional who handles budgets or makes operational decisions"
    ],
    highlights: [
      "Understanding the role of finance in business",
      "Key financial statements and how they work",
      "Costs, revenues and profit: what every manager must know",
      "Ratio analysis for non-finance professionals",
      "Budgeting, forecasting and cost control",
      "How everyday decisions affect company financials"
    ]
  },
  {
    id: "labour-law",
    title: "Labour Law for Everyone",
    category: "professional",
    duration: "1 Day (Masterclass)",
    instructor: "Legal Counsel & Employment Law Attorney",
    description: "This practical one-day training programme provides a clear and accessible overview of the key principles of Sri Lankan labour law for managers, supervisors and professionals.",
    objectives: [
      "Understand the core principles of Sri Lankan labour law",
      "Recognize employer and employee rights and obligations",
      "Apply regulations related to hiring, termination and contract management",
      "Navigate leave entitlements, working hours and statutory benefits",
      "Handle disciplinary procedures in a legally compliant manner",
      "Strengthen decision making and documentation related to HR practices"
    ],
    for: [
      "HR Managers and Executives",
      "Line Managers and Supervisors",
      "Entrepreneurs and Business Owners",
      "Administrators and Office Managers",
      "Project Managers and Coordinators",
      "Anyone involved in managing people or HR processes"
    ],
    highlights: [
      "Overview of Sri Lankan labour regulations",
      "Types of employment and contract requirements",
      "Working hours, leave and statutory entitlements",
      "Termination procedures and legal considerations",
      "Disciplinary actions and documentation",
      "Avoiding common compliance mistakes"
    ]
  },
  {
    id: "business-analytics-sinhala",
    title: "Business Analytics in Sinhala (ව්‍යාපාරික විශ්ලේෂණ)",
    category: "professional",
    duration: "1 Day (Masterclass)",
    instructor: "Industry Analytics Consultant",
    description: "Learn how to use data effectively to support day-to-day management activities and key analytical concepts, delivered entirely in Sinhala.",
    objectives: [
      "Understand the fundamentals of business analytics and its importance",
      "Learn how to interpret basic data, trends and performance indicators",
      "Use simple analytical tools to support business decision making",
      "Identify insights that improve operations, marketing, finance and HR outcomes",
      "Build confidence in using data to communicate findings and recommendations",
      "Apply practical techniques relevant to real business environments"
    ],
    for: [
      "Managers and Executives in any industry",
      "Entrepreneurs and Small Business Owners",
      "Sales, Marketing and Operations Staff",
      "HR and Administration Professionals",
      "Students and early-career professionals seeking analytical skills",
      "Anyone who prefers learning analytics in Sinhala"
    ],
    highlights: [
      "Introduction to business analytics",
      "Understanding data, KPIs and performance dashboards",
      "Identifying patterns and trends for better decisions",
      "Using basic analytical tools and techniques",
      "Practical examples from Sri Lankan business contexts",
      "Presenting simple insights with clarity"
    ]
  },
  {
    id: "event-success",
    title: "Event Success Formula (Event Management Basics)",
    category: "professional",
    duration: "1 Day (Masterclass)",
    instructor: "Senior Event Director",
    description: "This practical one-day training programme provides a clear introduction to the fundamentals of event planning and execution lifecycle, supplier coordination, and risk management.",
    objectives: [
      "Understand the essential stages of event planning and execution",
      "Develop event concepts that align with objectives and target audiences",
      "Manage budgets, suppliers and logistical arrangements",
      "Identify risks and implement effective contingency planning",
      "Coordinate teams and stakeholders for smooth event delivery",
      "Evaluate event performance and gather feedback for improvement"
    ],
    for: [
      "Marketing and Corporate Communication Teams",
      "HR and Administration Staff",
      "Front Office and Guest Relations Executives",
      "Entrepreneurs and Small Business Owners",
      "Students and early-career professionals interested in event management",
      "Anyone involved in organizing corporate or social events"
    ],
    highlights: [
      "Understanding the event planning process",
      "Setting objectives and defining target audiences",
      "Creating event concepts and themes",
      "Supplier management and budget control",
      "Event logistics and on-site coordination",
      "Risk management and contingency planning",
      "Post-event evaluation and reporting"
    ]
  },
  {
    id: "strategy-bootcamp",
    title: "Strategy Boot Camp for Entrepreneurs",
    category: "professional",
    duration: "1 Day (Intensive)",
    instructor: "Corporate Strategist & Venture Builder",
    description: "An intensive boot camp designed to help entrepreneurs understand core strategy principles and apply them to build competitive startups.",
    objectives: [
      "Understand the fundamentals of business strategy and strategic thinking",
      "Assess internal strengths and external market conditions effectively",
      "Identify strategic opportunities, competitive advantages and risks",
      "Develop clear value propositions and positioning for the business",
      "Make informed decisions on growth, diversification and resource allocation",
      "Build a practical strategic roadmap for short- and medium-term progress"
    ],
    for: [
      "Entrepreneurs and startup founders",
      "Small and medium business owners",
      "Managers preparing to launch new business units",
      "Professionals transitioning into entrepreneurship",
      "Anyone involved in developing business strategy or growth plans"
    ],
    highlights: [
      "What strategy really means in a business context",
      "Understanding customers, competition and market dynamics",
      "Business models and value proposition design",
      "Strategic tools such as SWOT, PESTEL and Porter's Five Forces",
      "Growth strategies and competitive positioning",
      "Turning strategy into actionable plans",
      "Case studies and practical exercises for real businesses"
    ]
  }
];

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

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50/50">
      
      {/* Banner */}
      <section className="bg-brand-primary text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-95" />
        <div className="relative mx-auto max-w-4xl px-6 sm:px-8 space-y-4">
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
                    className={`rounded-2xl border bg-white shadow-sm overflow-hidden transition-all duration-300 ${
                      isExpanded ? "border-brand-secondary ring-1 ring-brand-secondary/30" : "border-slate-200/60 hover:shadow-md"
                    }`}
                  >
                    <div className="p-8 space-y-4">
                      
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

                      {/* Expanded Section (Objectives, Highlights, etc.) */}
                      {isExpanded && (
                        <div className="pt-6 border-t border-slate-100 space-y-6 animate-fadeIn">
                          
                          {/* Objectives */}
                          <div className="space-y-3">
                            <h4 className="font-bold text-brand-primary text-sm uppercase tracking-wider">Course Objectives</h4>
                            <ul className="grid grid-cols-1 gap-2">
                              {course.objectives.map((obj, i) => (
                                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                                  <Check className="h-4 w-4 text-brand-accent mt-0.5 shrink-0" />
                                  <span>{obj}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Who is it for */}
                          <div className="space-y-2">
                            <h4 className="font-bold text-brand-primary text-sm uppercase tracking-wider">Who Is It For</h4>
                            <div className="flex flex-wrap gap-2">
                              {course.for.map((f, i) => (
                                <span key={i} className="bg-slate-100/80 border border-slate-200/50 text-slate-700 text-xs px-3 py-1 rounded-full font-medium">
                                  {f}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Program Highlights */}
                          <div className="space-y-3">
                            <h4 className="font-bold text-brand-primary text-sm uppercase tracking-wider">Program Highlights</h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                              {course.highlights.map((h, i) => (
                                <li key={i} className="flex items-center gap-2">
                                  <span className="h-1.5 w-1.5 bg-brand-secondary rounded-full shrink-0" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                        </div>
                      )}

                      {/* Expand Button & Action */}
                      <div className="pt-4 border-t border-slate-100/60 flex justify-between items-center gap-4">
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
