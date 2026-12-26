import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const card = "rounded-2xl border border-slate-800 bg-slate-900 p-5";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [profile, enrollments, certificates] = await Promise.all([
    supabase.from("profiles").select("first_name").eq("id", user.id).maybeSingle(),
    supabase.from("enrollments").select("id, course_id, progress_percent").eq("user_id", user.id),
    supabase.from("certificates").select("id", { count: "exact", head: true }).eq("user_id", user.id),
  ]);
  const mine = enrollments.data ?? [];
  const [courses, progress] = await Promise.all([
    supabase.from("courses").select("id, slug, title").in("id", mine.map((e) => e.course_id)),
    supabase.from("lesson_progress").select("id", { count: "exact", head: true })
      .in("enrollment_id", mine.map((e) => e.id)).eq("is_completed", true),
  ]);
  const stats = [
    ["Courses", mine.length],
    ["Lessons completed", progress.count ?? 0],
    ["Certificates", certificates.count ?? 0],
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative h-28 w-24 shrink-0">
          <Image src="/avatar/welcome.png" alt="Mr. AJ" fill className="object-contain" />
        </div>
        <h1 className="text-2xl font-extrabold text-white">Welcome, {profile.data?.first_name || "student"}!</h1>
      </div>
      {(profile.error || enrollments.error) && <p role="alert">Could not load your data.</p>}
      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-3xl font-extrabold text-amber-300">{value}</p>
            <p className="text-sm text-slate-400">{label}</p>
          </div>
        ))}
      </div>
      {!mine.length && (
        <Link href="/dashboard/courses" className="block text-amber-300 underline">You have no courses yet. Choose one.</Link>
      )}
      {courses.data?.map((c) => {
        const pct = Number(mine.find((e) => e.course_id === c.id)?.progress_percent ?? 0);
        return (
          <Link key={c.id} href={`/dashboard/courses/${c.slug}`} className={`block ${card}`}>
            <p className="font-bold text-white">{c.title}</p>
            <div className="my-2 h-2 rounded-full bg-slate-800"><div className="h-2 rounded-full bg-amber-400" style={{ width: `${pct}%` }} /></div>
            <p className="text-sm text-slate-400">{pct}% complete</p>
          </Link>
        );
      })}
    </div>
  );
}
