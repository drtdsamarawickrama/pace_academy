import React from "react";
import { Skeleton } from "@/components/Skeleton";

export default function GlobalLoading() {
  return (
    <div className="w-full min-h-screen bg-slate-50/50 animate-pulse flex flex-col">
      {/* Shimmering Hero Banner Placeholder */}
      <div className="relative w-full h-[420px] bg-slate-900 flex items-center overflow-hidden">
        {/* Soft background grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full space-y-6 z-10">
          {/* Badge skeleton */}
          <Skeleton className="h-6 w-48 bg-slate-800" />
          
          {/* Headline skeleton */}
          <div className="space-y-3">
            <Skeleton className="h-10 w-3/4 sm:w-1/2 bg-slate-800" />
            <Skeleton className="h-10 w-2/3 sm:w-1/3 bg-slate-800" />
          </div>
          
          {/* Subtitle skeleton */}
          <Skeleton className="h-5 w-4/5 sm:w-1/2 bg-slate-800" />
          
          {/* CTA Buttons skeleton */}
          <div className="flex gap-4 pt-2">
            <Skeleton className="h-11 w-36 bg-slate-800 rounded-full" />
            <Skeleton className="h-11 w-32 bg-slate-800 rounded-full" />
          </div>
        </div>
      </div>

      {/* Feature cards placeholders */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-slate-200/60 p-8 rounded-2xl space-y-5 shadow-xs">
              <Skeleton className="h-12 w-12 rounded-xl bg-slate-100" />
              <Skeleton className="h-6 w-32 bg-slate-200" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full bg-slate-100" />
                <Skeleton className="h-4 w-full bg-slate-100" />
                <Skeleton className="h-4 w-5/6 bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
