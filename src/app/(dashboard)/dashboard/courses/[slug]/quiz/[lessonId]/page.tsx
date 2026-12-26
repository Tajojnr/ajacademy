import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import QuizForm from "./quiz-form";

export default async function QuizPage({ params }: { params: Promise<{ slug: string; lessonId: string }> }) {
  const { slug, lessonId } = await params;
  const supabase = await createClient();
  const [{ data: course }, { data: questions }] = await Promise.all([
    supabase.from("courses").select("id").eq("slug", slug).maybeSingle(),
    // Never select the correct answer here: this data reaches the browser.
    supabase.from("quiz_questions").select("id, question_text, options").eq("lesson_id", lessonId).order("sort_order"),
  ]);
  if (!course || !questions?.length) notFound();
  return <QuizForm courseId={course.id} lessonId={lessonId} questions={questions} />;
}
