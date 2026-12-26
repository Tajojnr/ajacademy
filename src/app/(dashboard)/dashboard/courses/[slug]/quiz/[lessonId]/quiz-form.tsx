"use client";

import React, { useState } from "react";
import type { Json } from "@/types/database";

type Question = { id: string; question_text: string; options: Json };

export default function QuizForm({ courseId, lessonId, questions }: { courseId: string; lessonId: string; questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/lms/submit-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, lessonId, userAnswers: answers }),
      });
      const data = await res.json();
      setResult(res.ok ? `${data.scorePercent}%: ${data.passed ? "Passed" : "Try again"}` : data.error);
    } catch {
      setResult("Could not submit. Check your connection.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-5">
      {questions.map((q, n) => (
        <fieldset key={q.id} className="space-y-2 rounded-2xl border border-slate-800 p-4">
          <legend className="font-bold text-white">{n + 1}. {q.question_text}</legend>
          {(q.options as string[]).map((option, i) => (
            <label key={i} className="flex gap-2">
              <input type="radio" name={q.id} required onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))} />
              {option}
            </label>
          ))}
        </fieldset>
      ))}
      <button disabled={busy} className="rounded-xl bg-amber-400 px-5 py-2.5 font-bold text-slate-950">Submit</button>
      <p role="status" className="text-amber-300">{result}</p>
    </form>
  );
}
