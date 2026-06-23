import React from "react";
import { Skeleton, FormSkeleton } from "@/components/Skeleton";

export default function ContactLoading() {
  return (
    <div className="w-full min-h-screen bg-slate-50/50 animate-pulse flex flex-col">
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

      {/* Main Content Placeholder */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column (Sidebar details) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-4 w-24 bg-slate-200" />
              <Skeleton className="h-8 w-64 bg-slate-200" />
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full bg-slate-100" />
                <Skeleton className="h-3.5 w-full bg-slate-100" />
                <Skeleton className="h-3.5 w-4/5 bg-slate-100" />
              </div>
            </div>

            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 items-start">
                  <Skeleton className="h-12 w-12 rounded-full bg-slate-100 shrink-0" />
                  <div className="space-y-2 w-full">
                    <Skeleton className="h-4 w-24 bg-slate-200" />
                    <Skeleton className="h-3.5 w-32 bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Form) */}
          <div className="lg:col-span-7">
            <FormSkeleton fieldsCount={5} showTitle={true} showSubtitle={true} />
          </div>

        </div>
      </div>
    </div>
  );
}
