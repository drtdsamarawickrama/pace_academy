import { Metadata } from "next";
import { notFound } from "next/navigation";
import courses from "@/data/courses.json";
import CourseDetailClient from "./CourseDetailClient";

type Props = {
  params: Promise<{ id: string }>;
};

// Next.js Static Site Generation
export function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }));
}

// Next.js Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return {
      title: "Course Not Found | PACE Academy",
    };
  }

  return {
    title: `${course.title} | PACE Academy`,
    description: course.description,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);

  if (!course) {
    notFound();
  }

  return <CourseDetailClient course={course} />;
}
