// src/app/(auth)/login/page.tsx  (use your existing path)
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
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

type Hover = "none" | "student" | "admin";

export default function LoginPage() {
  const { language } = useLanguage();
  const L = (en: string, ha: string) => (language === "ha" ? ha : en);

  const [hover, setHover] = useState<Hover>("none");
  const [missing, setMissing] = useState<Pose[]>([]);

  const pose: Pose =
    hover === "student" ? "excited" : hover === "admin" ? "thinking" : "welcome";
  const shown: Pose = missing.includes(pose) ? "welcome" : pose;

  const bubble =
    hover === "student"
      ? L(
          "Learner? Lessons, streaks and me as your AI teacher!",
          "Dalibi? Darussa, ci gaba a kullum, ni kuma malaminka na AI!"
        )
      : hover === "admin"
      ? L(
          "Admin? Admissions, finance and certificates, all in one place.",
          "Mai gudanarwa? Shiga, kuɗi da takardar shaida, duka a wuri ɗaya."
        )
      : L(
          "Welcome! Pick a role and I'll show you around the demo.",
          "Barka da zuwa! Zaɓi matakin da kake so, in nuna maka yadda manhajar take aiki."
        );

  const hoverProps = (h: Hover) => ({
    onMouseEnter: () => setHover(h),
    onMouseLeave: () => setHover("none"),
    onFocus: () => setHover(h),
    onBlur: () => setHover("none"),
  });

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
          <span>{L("Demo Access Portal", "Ƙofar Gwajin Manhajar")}</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {L("Choose Your Role", "Zaɓi Matakinka")}
        </h1>
      </div>

      {/* Role cards */}
      <div className="space-y-4 rounded-3xl border border-slate-800/90 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
        <Link
          href="/dashboard"
          {...hoverProps("student")}
          style={{ animationDelay: "150ms" }}
          className="ajl-rise group relative block overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/60 to-slate-950/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                <GraduationCap className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white transition-colors group-hover:text-emerald-300 sm:text-base">
                  {L("Student Dashboard", "Dashboard ɗin Dalibi")}
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {L(
                    "Courses, lessons, streak, AI teacher & certificate",
                    "Darussa, ci gaba, malamin AI da takardar shaida"
                  )}
                </p>
              </div>
            </div>
            <ArrowRight
              className="ml-2 h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:translate-x-1 group-hover:text-emerald-400"
              aria-hidden
            />
          </div>
        </Link>

        <Link
          href="/admin"
          {...hoverProps("admin")}
          style={{ animationDelay: "280ms" }}
          className="ajl-rise group relative block overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/60 to-slate-950/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-400 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                <ShieldCheck className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white transition-colors group-hover:text-amber-300 sm:text-base">
                  {L("Admin Dashboard", "Dashboard ɗin Admin")}
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  {L(
                    "Admissions, finance, cohorts & certificate generator",
                    "Shiga, kuɗi, ajujuwa da ƙirƙirar takardar shaida"
                  )}
                </p>
              </div>
            </div>
            <ArrowRight
              className="ml-2 h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:translate-x-1 group-hover:text-amber-400"
              aria-hidden
            />
          </div>
        </Link>

        {/* Notes */}
        <div className="space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
            <span>
              {L(
                "Demo data is loaded automatically; no password required.",
                "An ɗora bayanan gwaji kai tsaye; ba sai da kalmar sirri ba."
              )}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
            <span>
              {L(
                "Fully interactive with live quizzes, AI practice & lessons.",
                "Gwaje-gwaje, atisayen AI da darussa duk suna aiki kai tsaye."
              )}
            </span>
          </div>
        </div>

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