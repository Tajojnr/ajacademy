import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CompleteLessonButton from "@/components/shared/complete-lesson-button";

export default async function LessonPage({ params }: { params: Promise<{ slug: string; lessonId: string }> }) {
  const { slug, lessonId } = await params;
  const supabase = await createClient();
  const [{ data: course }, { data: lesson }] = await Promise.all([
    supabase.from("courses").select("id").eq("slug", slug).maybeSingle(),
    supabase.from("lessons").select("*").eq("id", lessonId).maybeSingle(),
  ]);
  if (!course || !lesson) notFound();

  return (
    <article className="max-w-3xl space-y-5">
      <Link href={`/dashboard/courses/${slug}`} className="text-sm text-amber-300">← Back to course</Link>
      <h1 className="text-2xl font-extrabold text-white">{lesson.title}</h1>
      {lesson.content_url?.startsWith("https://") && (
        <a href={lesson.content_url} target="_blank" rel="noreferrer" className="block underline">Open lesson media</a>
      )}
      <p className="whitespace-pre-wrap text-slate-300">{lesson.body_content}</p>
      {lesson.content_type === "quiz" ? (
        <Link href={`/dashboard/courses/${slug}/quiz/${lesson.id}`} className="inline-block rounded-xl bg-amber-400 px-5 py-2.5 font-bold text-slate-950">Take quiz</Link>
      ) : (
        <CompleteLessonButton lessonId={lesson.id} courseId={course.id} />
      )}
    </article>
  );
}
