import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: course } = await supabase.from("courses").select("id, title, summary").eq("slug", slug).maybeSingle();
  if (!course) notFound();

  const [{ data: enrollment }, { data: modules }] = await Promise.all([
    supabase.from("enrollments").select("id, progress_percent").eq("user_id", user.id).eq("course_id", course.id).maybeSingle(),
    supabase.from("modules").select("id, title, sort_order").eq("course_id", course.id).order("sort_order"),
  ]);
  const { data: lessons } = await supabase.from("lessons").select("id, module_id, title, duration_minutes")
    .in("module_id", (modules ?? []).map((m) => m.id)).order("sort_order");

  const courseId = course.id;
  async function enrol() {
    "use server";
    const db = await createClient();
    const { data: { user } } = await db.auth.getUser();
    if (!user) redirect("/login");
    const { error } = await db.from("enrollments").insert({ user_id: user.id, course_id: courseId });
    if (error && error.code !== "23505") throw new Error("Could not enrol");
    revalidatePath(`/dashboard/courses/${slug}`);
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-white">{course.title}</h1>
      <p className="text-slate-400">{course.summary}</p>
      {enrollment ? (
        <p className="text-amber-300">Progress: {Number(enrollment.progress_percent)}%</p>
      ) : (
        <form action={enrol}><button className="rounded-xl bg-amber-400 px-5 py-2.5 font-bold text-slate-950">Enrol</button></form>
      )}
      {modules?.map((m) => (
        <section key={m.id} className="space-y-2">
          <h2 className="font-bold text-white">{m.title}</h2>
          {lessons?.filter((l) => l.module_id === m.id).map((l) => (
            <Link key={l.id} href={`/dashboard/courses/${slug}/lesson/${l.id}`} className="block rounded-2xl border border-slate-800 bg-slate-900 p-5">
              {l.title} · {l.duration_minutes} mins
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
