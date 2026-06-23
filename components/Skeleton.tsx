import React from "react";

// Generic primitive skeleton shape with pulse animation
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-slate-200 rounded-md ${className || ""}`}
    />
  );
}

// Reusable Form Card Skeleton (perfect for Login, Register, Contact, etc.)
export function FormSkeleton({ 
  fieldsCount = 4, 
  showTitle = true, 
  showSubtitle = true 
}: { 
  fieldsCount?: number; 
  showTitle?: boolean; 
  showSubtitle?: boolean; 
}) {
  return (
    <div className="w-full max-w-md mx-auto bg-white border border-slate-200/80 rounded-2xl p-8 shadow-md relative overflow-hidden animate-pulse">
      {/* Visual top design circle */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-slate-100 rounded-full pointer-events-none" />

      {/* Header Area */}
      {(showTitle || showSubtitle) && (
        <div className="space-y-3 text-center mb-8">
          {showTitle && <div className="h-7 w-40 bg-slate-200 rounded-lg mx-auto" />}
          {showSubtitle && <div className="h-4 w-60 bg-slate-100 rounded-lg mx-auto" />}
        </div>
      )}

      {/* Form Fields */}
      <div className="space-y-4">
        {Array.from({ length: fieldsCount }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3.5 w-24 bg-slate-200 rounded" />
            <div className="h-10.5 w-full bg-slate-100/50 rounded-xl" />
          </div>
        ))}

        {/* Checkbox / Terms row skeleton */}
        <div className="flex items-center gap-2 pt-1">
          <div className="h-4 w-4 bg-slate-200 rounded" />
          <div className="h-3 w-48 bg-slate-150 rounded" />
        </div>

        {/* Button */}
        <div className="h-11 w-full bg-slate-200 rounded-xl mt-6" />
        
        {/* Redirect Link */}
        <div className="h-4 w-40 bg-slate-100 rounded mx-auto mt-4" />
      </div>
    </div>
  );
}

// Reusable Course Card Skeleton (for Catalog grid pages)
export function CourseCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-xs flex flex-col h-full animate-pulse">
      {/* Category badge */}
      <div className="h-5 w-24 bg-slate-200 rounded-full mb-4" />
      
      {/* Title */}
      <div className="space-y-2 mb-3">
        <div className="h-5 w-full bg-slate-200 rounded" />
        <div className="h-5 w-4/5 bg-slate-200 rounded" />
      </div>

      {/* Description lines */}
      <div className="space-y-2 mb-6">
        <div className="h-3.5 w-full bg-slate-100 rounded" />
        <div className="h-3.5 w-full bg-slate-100 rounded" />
        <div className="h-3.5 w-3/4 bg-slate-100 rounded" />
      </div>

      {/* Duration and Instructor info row */}
      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
        <div className="h-4 w-28 bg-slate-150 rounded" />
        <div className="h-4 w-20 bg-slate-150 rounded" />
      </div>

      {/* Buttons */}
      <div className="mt-5 pt-3 border-t border-slate-100/60 flex items-center justify-between">
        <div className="h-4 w-32 bg-slate-150 rounded" />
        <div className="h-8 w-24 bg-slate-200 rounded-full" />
      </div>
    </div>
  );
}

// Reusable Course Details Page Skeleton
export function CourseDetailSkeleton() {
  return (
    <div className="w-full min-h-screen bg-slate-50/50 py-12 px-6 sm:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left main content skeleton */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="h-4 w-32 bg-slate-200 rounded" />
            <div className="h-10 w-full bg-slate-200 rounded-lg" />
            <div className="h-6 w-3/4 bg-slate-200 rounded-lg" />
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-200">
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-4 w-5/6 bg-slate-100 rounded" />
          </div>

          <div className="space-y-4 pt-8">
            <div className="h-6 w-40 bg-slate-200 rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="h-5 w-5 bg-slate-200 rounded-full shrink-0" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sticky widget skeleton */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="h-6 w-24 bg-slate-200 rounded" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 w-20 bg-slate-100 rounded" />
                  <div className="h-4 w-28 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
            <div className="h-12 w-full bg-slate-200 rounded-xl mt-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
