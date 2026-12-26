"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { db, clock } from "@/lib/supabase/client";

type Info = { title: string; minutes: number; closes_at: string | null; open: boolean; now: string };
type Paper = { id: string; deadline: string; offset: number; questions: { q: string; options: string[] }[]; answers: Record<number, number> };
const box = "w-full rounded-xl border border-slate-700 bg-slate-900 p-3";
const btn = "w-full rounded-xl bg-amber-400 p-3 font-bold text-slate-950 disabled:opacity-60";

export default function PublicQuiz() {
  const { code } = useParams<{ code: string }>();
  const key = `aj-quiz-${code}`;
  const [info, setInfo] = useState<Info | null>(null);
  const [paper, setPaper] = useState<Paper | null>(null);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);
  const offset = useRef(0); // server time minus phone time
  const sent = useRef(false);

  useEffect(() => {
    db().rpc("quiz_info", { p_code: code }).then(({ data, error }) => {
      if (error || !data) return setError("Quiz not found.");
      offset.current = Date.parse(data.now) - Date.now();
      setInfo(data);
      try {
        const saved = localStorage.getItem(key);
        if (saved) setPaper(JSON.parse(saved));
      } catch {}
    });
    const t = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [code, key]);

  function save(p: Paper) {
    setPaper(p);
    try { localStorage.setItem(key, JSON.stringify(p)); } catch {}
  }

  async function start(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const { data, error } = await db().rpc("quiz_start", { p_code: code, p_name: f.get("name"), p_phone: f.get("phone") });
    setBusy(false);
    if (error) return setError(error.message);
    offset.current = Date.parse(data.now) - Date.now();
    save({ ...data, offset: offset.current, answers: {} });
  }

  async function submit() {
    if (!paper || sent.current) return;
    sent.current = true;
    setBusy(true);
    setError("");
    const { data, error } = await db().rpc("quiz_submit", { p_entry: paper.id, p_answers: paper.answers });
    setBusy(false);
    if (error) {
      sent.current = false;
      return setError(error.message);
    }
    setResult(`You scored ${data.score} out of ${data.total}. Well done for taking part!`);
  }

  const now = Date.now() + (paper?.offset ?? offset.current);
  const left = paper ? Date.parse(paper.deadline) - now : 0;

  useEffect(() => {
    if (paper && left <= 0 && !result) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, paper]);

  return (
    <main className="mx-auto min-h-screen max-w-lg space-y-4 p-4 text-slate-100">
      <h1 className="text-2xl font-extrabold">{info?.title ?? "AJ Academy Quiz"}</h1>
      {result ? (
        <p className="text-lg text-emerald-300">{result}</p>
      ) : paper ? (
        <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-4">
          <p className="sticky top-0 bg-slate-950 py-2 text-center text-3xl font-extrabold text-amber-300">{clock(left)}</p>
          {paper.questions.map((q, n) => (
            <fieldset key={n} className="space-y-2 rounded-2xl border border-slate-800 p-4">
              <legend className="font-bold">{n + 1}. {q.q}</legend>
              {q.options.map((o, i) => (
                <label key={i} className="flex gap-3 py-1">
                  <input type="radio" name={`q${n}`} disabled={left <= 0} checked={paper.answers[n] === i}
                    onChange={() => save({ ...paper, answers: { ...paper.answers, [n]: i } })} />
                  {o}
                </label>
              ))}
            </fieldset>
          ))}
          <button disabled={busy} className={btn}>Submit</button>
        </form>
      ) : info && !info.open ? (
        <p>This quiz is closed.</p>
      ) : info ? (
        <form onSubmit={start} className="space-y-3">
          <p>You have {info.minutes} minutes. One attempt per phone number. Your name and score may be shared.</p>
          {info.closes_at && <p className="text-amber-300">Quiz closes in {clock(Date.parse(info.closes_at) - now)}</p>}
          <input name="name" required placeholder="Full name" aria-label="Full name" className={box} />
          <input name="phone" required type="tel" placeholder="Phone number" aria-label="Phone number" className={box} />
          <button disabled={busy} className={btn}>Start quiz</button>
        </form>
      ) : null}
      <p role="alert" className="text-rose-300">{error}</p>
    </main>
  );
}
