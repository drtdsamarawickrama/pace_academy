import type { Metadata } from "next";
import { Suspense } from "react";
import RegisterForm from "./RegisterForm";
import { FormSkeleton } from "@/components/Skeleton";

export const metadata: Metadata = {
  title: "Register | PACE Academy",
  description: "Register for a student account to enroll in our academic and professional masterclasses at PACE Academy.",
};

export default function RegisterPage() {
  return (
    <div className="grow flex flex-col justify-center items-center py-16 px-4 sm:px-6 lg:px-8 relative bg-slate-50/60 overflow-hidden">
      {/* Soft background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a04_1px,transparent_1px),linear-gradient(to_bottom,#0f172a04_1px,transparent_1px)] bg-size-[32px_32px] pointer-events-none" />
      
      {/* Decorative gradient blur circles */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand-secondary/5 rounded-full pointer-events-none blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 bg-brand-accent/5 rounded-full pointer-events-none blur-3xl" />
      
      <div className="w-full max-w-md relative z-10">
        <Suspense fallback={<FormSkeleton fieldsCount={5} />}>
          <RegisterForm />
        </Suspense>
      </div>
    </div>
  );
}
