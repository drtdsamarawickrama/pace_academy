import React from "react";
import { Skeleton, CourseCardSkeleton } from "@/components/Skeleton";

export default function CoursesLoading() {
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

      {/* Filters and Search Placeholders */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 w-full space-y-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-10 w-32 bg-slate-200 rounded-full" />
            ))}
          </div>
          {/* Search bar */}
          <Skeleton className="h-10.5 w-full sm:w-80 bg-slate-200 rounded-xl" />
        </div>
      </div>

      {/* Courses Catalog Grid Placeholder */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CourseCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
