import React from "react";
import { Skeleton } from "@/components/Skeleton";

export default function AboutLoading() {
  return (
    <div className="w-full min-h-screen bg-slate-50/20 animate-pulse flex flex-col">
      {/* Header Placeholder */}
      <div className="relative w-full h-[420px] bg-brand-primary flex items-center justify-center overflow-hidden">
        {/* Soft background grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />
        
        <div className="max-w-4xl px-6 sm:px-8 w-full text-center space-y-4 z-10">
          <Skeleton className="h-4 w-32 bg-white/10 rounded-full mx-auto" />
          <Skeleton className="h-10 w-64 bg-white/10 rounded-lg mx-auto" />
          <Skeleton className="h-5 w-96 bg-white/10 rounded mx-auto" />
        </div>
      </div>

      {/* Main Philosophy Section Placeholder */}
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column (Statement) */}
          <div className="lg:col-span-7 space-y-6">
            <Skeleton className="h-8 w-64 bg-slate-200" />
            <div className="space-y-3">
              <Skeleton className="h-4 w-full bg-slate-100" />
              <Skeleton className="h-4 w-full bg-slate-100" />
              <Skeleton className="h-4 w-5/6 bg-slate-100" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-full bg-slate-100" />
              <Skeleton className="h-4 w-full bg-slate-100" />
              <Skeleton className="h-4 w-2/3 bg-slate-100" />
            </div>
          </div>

          {/* Right Column (Highlights grid) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/50 p-6 space-y-3">
                <Skeleton className="h-6 w-8 bg-slate-200" />
                <Skeleton className="h-4 w-24 bg-slate-200" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-full bg-slate-100" />
                  <Skeleton className="h-3 w-3/4 bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vision & Mission Card Placeholder */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white border border-slate-200/60 p-8 rounded-2xl flex items-start gap-5 shadow-xs">
              <Skeleton className="h-12 w-12 rounded-xl bg-slate-100 shrink-0" />
              <div className="space-y-3 w-full">
                <Skeleton className="h-6 w-28 bg-slate-200" />
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-full bg-slate-100" />
                  <Skeleton className="h-3.5 w-full bg-slate-100" />
                  <Skeleton className="h-3.5 w-4/5 bg-slate-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
