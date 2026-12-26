// src/app/(auth)/login/page.tsx  (use your existing path)
"use client";

import React, { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import Image from "next/image";
import {
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";

type Pose = "welcome" | "thinking" | "excited";

const POSES: Record<Pose, string> = {
  welcome: "/avatar/welcome.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
};

const MOTION: Record<Pose, string> = {
  welcome: "ajl-float",
  thinking: "ajl-sway",
  excited: "ajl-bounce",
};

const field = "w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white";

export default function LoginPage() {
  const { language } = useLanguage();
  const L = (en: string, ha: string) => (language === "ha" ? ha : en);

  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [missing, setMissing] = useState<Pose[]>([]);

  const pose: Pose = busy ? "thinking" : "welcome";
  const shown: Pose = missing.includes(pose) ? "welcome" : pose;
  const bubble = L("Welcome! Sign in to continue learning.", "Barka da zuwa! Shiga don ci gaba da karatu.");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { data, error } = signup
      ? await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${location.origin}/auth/callback`,
            data: { first_name: form.get("first_name"), last_name: form.get("last_name") },
          },
        })
      : await supabase.auth.signInWithPassword({ email, password });
    if (!error && data.session) return location.assign("/admin/quizzes");
    setBusy(false);
    setMessage(error ? error.message : L("Check your email to confirm your account.", "Duba email ɗinka don tabbatar da asusu."));
  }

  return (
    <div className="w-full max-w-md">
      <style>{`
        @keyframes ajl-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes ajl-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg) translateY(-4px)}}
        @keyframes ajl-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-20px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-10px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-4px)}}
        @keyframes ajl-enter{0%{opacity:0;transform:translateY(36px) scale(.7)}60%{opacity:1;transform:translateY(-10px) scale(1.05)}100%{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes ajl-glow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.15)}}
        @keyframes ajl-pop{0%{opacity:0;transform:scale(.94) translateY(6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes ajl-rise{0%{opacity:0;transform:translateY(16px)}100%{opacity:1;transform:translateY(0)}}
        .ajl-float{animation:ajl-float 3.2s ease-in-out infinite}
        .ajl-sway{animation:ajl-sway 1.4s ease-in-out infinite}
        .ajl-bounce{animation:ajl-bounce 1s ease-out both}
        .ajl-enter{animation:ajl-enter .9s cubic-bezier(.22,1,.36,1) both}
        .ajl-glow{animation:ajl-glow 3.2s ease-in-out infinite}
        .ajl-pop{animation:ajl-pop .3s ease-out both}
        .ajl-rise{animation:ajl-rise .5s ease-out both}
        @media (prefers-reduced-motion: reduce){.ajl-float,.ajl-sway,.ajl-bounce,.ajl-enter,.ajl-glow,.ajl-pop,.ajl-rise{animation:none}}
      `}</style>

      {/* Mr. AJ + speech bubble */}
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="ajl-enter relative h-44 w-36 sm:h-56 sm:w-44">
          <div
            aria-hidden
            className="ajl-glow pointer-events-none absolute bottom-2 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-amber-500/30 blur-3xl sm:h-40 sm:w-40"
          />
          {/* key restarts the motion whenever the pose changes */}
          <div key={shown} className={`relative h-full w-full ${MOTION[shown]}`}>
            {(Object.keys(POSES) as Pose[]).map((p) => (
              <Image
                key={p}
                src={POSES[p]}
                alt={p === shown ? "Mr. AJ" : ""}
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 144px, 176px"
                onError={() => setMissing((m) => (m.includes(p) ? m : [...m, p]))}
                className={`object-contain object-bottom drop-shadow-[0_12px_24px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
                  p === shown ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bubble, tail pointing up at him */}
        <div
          key={bubble}
          aria-live="polite"
          className="ajl-pop relative mt-3 w-full max-w-sm rounded-2xl bg-amber-50 px-5 py-3 text-sm font-bold leading-relaxed text-slate-900 shadow-2xl shadow-amber-500/10 sm:text-base"
        >
          <span
            aria-hidden
            className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-sm bg-amber-50"
          />
          {bubble}
        </div>
      </div>

      {/* Heading */}
      <div className="mb-5 text-center">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          <span>{L("Student Portal", "Ƙofar Dalibai")}</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {L("Welcome Back", "Barka da Dawowa")}
        </h1>
      </div>

      {/* Sign in / sign up */}
      <div className="space-y-4 rounded-3xl border border-slate-800/90 bg-slate-900/90 p-5 shadow-2xl sm:p-6">
        <form onSubmit={submit} className="space-y-3">
          {signup && (
            <>
              <input name="first_name" required placeholder={L("First name", "Sunan farko")} aria-label="First name" className={field} />
              <input name="last_name" required placeholder={L("Last name", "Sunan iyali")} aria-label="Last name" className={field} />
            </>
          )}
          <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={field} />
          <input name="password" type="password" required minLength={8} autoComplete={signup ? "new-password" : "current-password"} placeholder={L("Password", "Kalmar sirri")} aria-label="Password" className={field} />
          <button disabled={busy} className="w-full rounded-xl bg-amber-400 py-3 text-sm font-bold text-slate-950 disabled:opacity-60">
            {busy ? "..." : signup ? L("Create account", "Ƙirƙiri asusu") : L("Sign in", "Shiga")}
          </button>
        </form>
        <p role="status" className="text-center text-xs text-amber-300">{message}</p>
        <button type="button" onClick={() => { setSignup(!signup); setMessage(""); }} className="w-full text-xs text-slate-300 underline">
          {signup ? L("I already have an account", "Ina da asusu") : L("Create a new account", "Ƙirƙiri sabon asusu")}
        </button>

        {/* Admission link */}
        <div className="pt-1 text-center text-xs text-slate-400">
          {L("Need to register for real classes?", "Kana son yin rajista don ainihin karatu?")}{" "}
          <a
            href="https://wa.me/2349035105110"
            target="_blank"
            rel="noreferrer"
            className="ml-1 font-semibold text-amber-400 underline underline-offset-2 hover:text-amber-300"
          >
            {L("Apply via WhatsApp", "Nemi shiga ta WhatsApp")}
          </a>
        </div>
      </div>
    </div>
  );
}