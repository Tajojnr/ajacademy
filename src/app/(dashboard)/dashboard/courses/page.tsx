import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function CoursesPage() {
  const supabase = await createClient();
  const { data: courses, error } = await supabase.from("courses").select("id, slug, title, summary").eq("is_published", true).order("title");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold text-white">Courses</h1>
      {error && <p role="alert">Could not load courses.</p>}
      {courses?.length === 0 && <p>No courses yet.</p>}
      {courses?.map((c) => (
        <Link key={c.id} href={`/dashboard/courses/${c.slug}`} className="block rounded-2xl border border-slate-800 bg-slate-900 p-5 hover:border-amber-400">
          <h2 className="font-bold text-white">{c.title}</h2>
          <p className="text-sm text-slate-400">{c.summary}</p>
        </Link>
      ))}
    </div>
  );
}
