"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db, clock } from "@/lib/supabase/client";
import { makePoster } from "./poster";

type Quiz = { title: string; code: string; is_active: boolean; closes_at: string | null };
type Entry = { id: string; name: string; phone: string; score: number | null; total: number; started_at: string; submitted_at: string | null; deadline: string };
const btn = "rounded-xl bg-amber-400 px-4 py-2 font-bold text-slate-950 disabled:opacity-50";
const seconds = (e: Entry) => (Date.parse(e.submitted_at!) - Date.parse(e.started_at)) / 1000;

function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function QuizResults() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [poster, setPoster] = useState<{ file: File; url: string } | null>(null);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const [q, e] = await Promise.all([
      db().from("quizzes").select("title, code, is_active, closes_at").eq("id", id).single(),
      db().from("quiz_entries").select("*").eq("quiz_id", id),
    ]);
    if (q.error || e.error) return setMessage("Could not load the quiz.");
    setQuiz(q.data);
    setEntries(e.data);
  }, [id]);

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [load]);

  if (!quiz) return <p>{message || "Loading..."}</p>;

  const done = entries.filter((e) => e.submitted_at).sort((a, b) => b.score! - a.score! || seconds(a) - seconds(b));
  const rest = entries.filter((e) => !e.submitted_at);

  async function toggle() {
    const { error } = await db().from("quizzes").update({ is_active: !quiz!.is_active }).eq("id", id);
    setMessage(error ? error.message : "");
    load();
  }

  async function copy() {
    await navigator.clipboard.writeText(`${location.origin}/q/${quiz!.code}`);
    setMessage("Link copied.");
  }

  function csv() {
    const cell = (v: unknown) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const rows = [["Position", "Name", "Phone", "Score", "Total", "Seconds"],
      ...done.map((e, i) => [i + 1, e.name, e.phone, e.score, e.total, Math.round(seconds(e))])];
    download(new Blob(["\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" }), "results.csv");
  }

  async function make() {
    try {
      const file = await makePoster(quiz!.title, done.slice(0, 10));
      setPoster({ file, url: URL.createObjectURL(file) });
    } catch {
      setMessage("Could not create the image.");
    }
  }

  async function share() {
    if (navigator.canShare?.({ files: [poster!.file] })) {
      await navigator.share({ files: [poster!.file], text: `Congratulations! ${quiz!.title} top performers` }).catch(() => {});
    } else download(poster!.file, poster!.file.name);
  }

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-extrabold">{quiz.title}</h1>
      {quiz.closes_at && <p className="text-amber-300">Closes in {clock(Date.parse(quiz.closes_at) - Date.now())}</p>}
      <div className="flex flex-wrap gap-2">
        <button className={btn} onClick={toggle}>{quiz.is_active ? "Deactivate" : "Publish"}</button>
        <button className={btn} onClick={copy}>Copy quiz link</button>
        <button className={btn} onClick={csv} disabled={!done.length}>Download results</button>
        <button className={btn} onClick={make} disabled={!done.length}>Create Top 10 image</button>
      </div>
      <p role="status">{message}</p>
      {poster && (
        <div className="space-y-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster.url} alt="Top 10 poster" className="w-full rounded-2xl" />
          <button className={btn} onClick={share}>Share or download</button>
        </div>
      )}
      <ol className="space-y-1">
        {done.map((e, i) => <li key={e.id}>{i + 1}. {e.name} ({e.phone}): <b>{e.score}/{e.total}</b></li>)}
        {rest.map((e) => {
          const left = Date.parse(e.deadline) - Date.now();
          return <li key={e.id} className="text-slate-400">{e.name}: {left > 0 ? `writing, ${clock(left)} left` : "did not submit"}</li>;
        })}
      </ol>
    </div>
  );
}
