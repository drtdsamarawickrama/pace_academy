"use client";

import { TrendingUp, GraduationCap, Laptop, Briefcase } from "lucide-react";

const CARDS_DATA = [
    {
        id: 1,
        title: "Professional Growth",
        description: "Enhance your skills and advance confidently in your professional career journey with industry credentials.",
        icon: TrendingUp,
        containerClass: "bg-brand-primary text-white border border-white/5",
        iconWrapperClass: "bg-white/10 text-brand-accent",
        titleClass: "text-white",
        descClass: "text-slate-200"
    },
    {
        id: 2,
        title: "Academic Excellence",
        description: "Build respected research models and thesis data foundations utilizing SPSS, NVivo, and SmartPLS.",
        icon: GraduationCap,
        containerClass: "bg-white text-slate-800 border border-slate-100",
        iconWrapperClass: "bg-brand-light text-brand-secondary",
        titleClass: "text-brand-primary",
        descClass: "text-slate-500"
    },
    {
        id: 3,
        title: "Flexible Learning",
        description: "Study anytime and anywhere through interactive, flexible, and live online masterclasses.",
        icon: Laptop,
        containerClass: "bg-white text-slate-800 border border-slate-100",
        iconWrapperClass: "bg-brand-light text-brand-secondary",
        titleClass: "text-brand-primary",
        descClass: "text-slate-500"
    },
    {
        id: 4,
        title: "Industry Expertise",
        description: "Learn from experienced university faculty members and industry experts with real-world case discussions.",
        icon: Briefcase,
        containerClass: "bg-brand-secondary text-white border border-white/5",
        iconWrapperClass: "bg-white/10 text-brand-accent",
        titleClass: "text-white",
        descClass: "text-slate-200"
    }
];

export default function FeatureCards() {
    return (
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 -mt-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {CARDS_DATA.map((card) => {
                    const Icon = card.icon;
                    // Dark cards සහ White cards වලට ගැලපෙන විදියට colors තෝරනවා
                    const isDark = card.containerClass.includes("bg-brand-");
                    const circleColor = isDark ? "bg-white/10" : "bg-brand-secondary/5";
                    const hrColor = isDark ? "bg-white/20" : "bg-brand-primary/10";

                    // Added 'group' class to parent to trigger child group-hover animations on icon hover
                    return (
                        <div
                            key={card.id}
                            className={`relative overflow-hidden rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:-translate-y-2 group ${card.containerClass}`}
                        >
                            {/* Decorative background circles (කැපී පෙනෙන වෘත්තාකාර හැඩතල) */}
                            <div className={`absolute -top-12 -right-12 w-36 h-36 rounded-full pointer-events-none ${circleColor}`} />
                            <div className={`absolute -bottom-10 -left-10 w-24 h-24 rounded-full pointer-events-none ${circleColor}`} />

                            <div className="space-y-4 relative z-10">
                                <div className={`inline-flex rounded-xl p-2.5 ${card.iconWrapperClass}`}>
                                   <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-120 group-hover:rotate-6" />
                                </div>
                                <div>
                                    <h3 className={`text-lg font-bold ${card.titleClass}`}>{card.title}</h3>
                                    {/* Divider Line (Title එක යටින් තියෙන පුංචි ඉර) */}
                                    <div className={`w-12 h-0.5 rounded ${hrColor} mt-2 mb-3`} />
                                    <p className={`text-xs leading-relaxed ${card.descClass}`}>
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
