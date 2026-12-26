"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/supabase/client";

type Quiz = { id: string; title: string; is_active: boolean; closes_at: string | null };
type Q = { q: string; options: string[]; answer: number };
const blank = (): Q => ({ q: "", options: ["", "", "", ""], answer: 0 });
const box = "w-full rounded-xl border border-slate-700 bg-slate-900 p-3";
const btn = "rounded-xl bg-amber-400 px-4 py-2 font-bold text-slate-950";

export default function AdminQuizzes() {
  const [list, setList] = useState<Quiz[]>([]);
  const [questions, setQuestions] = useState<Q[]>([blank()]);
  const [message, setMessage] = useState("");

  async function load() {
    const { data, error } = await db().from("quizzes").select("id, title, is_active, closes_at").order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    setList(data ?? []);
  }
  useEffect(() => { load(); }, []);

  const change = (n: number, q: Partial<Q>) => setQuestions(questions.map((x, i) => (i === n ? { ...x, ...q } : x)));

  async function create(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const closes = String(f.get("closes"));
    const { error } = await db().from("quizzes").insert({
      title: f.get("title"),
      duration_minutes: Number(f.get("minutes")),
      closes_at: closes ? new Date(closes).toISOString() : null,
      questions,
    });
    if (error) return setMessage(error.message);
    form.reset();
    setQuestions([blank()]);
    setMessage("Saved as a draft. Open it below to publish.");
    load();
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold">Quizzes</h1>
      <form onSubmit={create} className="space-y-3">
        <input name="title" required placeholder="Quiz title" aria-label="Quiz title" className={box} />
        <label className="block">Minutes per person<input name="minutes" type="number" min={1} max={180} defaultValue={10} required className={box} /></label>
        <label className="block">Close automatically at (optional)<input name="closes" type="datetime-local" className={box} /></label>
        {questions.map((q, n) => (
          <fieldset key={n} className="space-y-2 rounded-2xl border border-slate-800 p-4">
            <legend>Question {n + 1} (tick the correct answer)</legend>
            <input required value={q.q} onChange={(e) => change(n, { q: e.target.value })} placeholder="Question" aria-label="Question" className={box} />
            {q.options.map((o, i) => (
              <div key={i} className="flex gap-2">
                <input type="radio" name={`a${n}`} checked={q.answer === i} onChange={() => change(n, { answer: i })} aria-label={`Option ${i + 1} is correct`} />
                <input required value={o} placeholder={`Option ${i + 1}`} aria-label={`Option ${i + 1}`} className={box}
                  onChange={(e) => change(n, { options: q.options.map((v, j) => (j === i ? e.target.value : v)) })} />
              </div>
            ))}
            {questions.length > 1 && <button type="button" className="text-rose-300" onClick={() => setQuestions(questions.filter((_, i) => i !== n))}>Remove</button>}
          </fieldset>
        ))}
        <button type="button" className="mr-3 underline" onClick={() => setQuestions([...questions, blank()])}>Add question</button>
        <button className={btn}>Save quiz</button>
        <p role="status">{message}</p>
      </form>
      {list.map((q) => (
        <Link key={q.id} href={`/admin/quizzes/${q.id}`} className="block rounded-2xl border border-slate-800 p-4">
          {q.title} · {q.closes_at && Date.parse(q.closes_at) < Date.now() ? "Closed" : q.is_active ? "Live" : "Not active"}
        </Link>
      ))}
    </div>
  );
}
