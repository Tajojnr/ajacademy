// src/components/shared/mr-aj-welcome-modal.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/language-context";

const OPTIONS = [
  {
    lang: "ha",
    title: "Shiga da Harshen Hausa",
    hint: "Koyi Turanci a sauƙaƙe da bayanin Hausa",
  },
  {
    lang: "en",
    title: "Continue in English",
    hint: "Learn Hausa from scratch or explore in English",
  },
] as const;

export function MrAjWelcomeModal() {
  const { hasChosenLanguage, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  const open = mounted && !hasChosenLanguage;

  // Lock page scroll and move focus into the dialog while it is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  // Keep Tab inside the dialog
  const trapFocus = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const items = panelRef.current?.querySelectorAll<HTMLElement>("button");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="aj-overlay fixed inset-0 z-[999] overflow-y-auto bg-[var(--aj-bg)]/90 backdrop-blur-sm"
      onKeyDown={trapFocus}
    >
      <style>{`
        @keyframes ajm-enter{0%{opacity:0;transform:translateY(40px) scale(.6)}60%{opacity:1;transform:translateY(-12px) scale(1.06)}100%{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes ajm-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ajm-wave{0%,62%,100%{transform:rotate(0)}68%{transform:rotate(-5deg)}74%{transform:rotate(5deg)}80%{transform:rotate(-4deg)}86%{transform:rotate(3deg)}92%{transform:rotate(0)}}
        @keyframes ajm-glow{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:.9;transform:scale(1.12)}}
        @keyframes ajm-bubble{0%{opacity:0;transform:translateY(12px) scale(.94)}100%{opacity:1;transform:translateY(0) scale(1)}}
        .ajm-enter{animation:ajm-enter .9s cubic-bezier(.22,1,.36,1) both}
        .ajm-float{animation:ajm-float 3.4s ease-in-out infinite}
        .ajm-wave{animation:ajm-wave 6s ease-in-out 1.6s infinite;transform-origin:50% 90%}
        .ajm-glow{animation:ajm-glow 3.4s ease-in-out infinite}
        .ajm-bubble{animation:ajm-bubble .5s ease-out .5s both}
        @media (prefers-reduced-motion: reduce){.ajm-enter,.ajm-float,.ajm-wave,.ajm-glow,.ajm-bubble{animation:none}}
      `}</style>

      {/* min-h-full + items-center centers the dialog but still scrolls on short screens */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
          className="aj-panel w-full max-w-md rounded-3xl border aj-line aj-surface px-6 pb-6 pt-6 sm:px-8 sm:pb-8"
        >
          {/* Mr. AJ: large, no border, animated */}
          <div className="relative mx-auto flex h-60 w-full items-end justify-center sm:h-72">
            {/* soft glow behind him */}
            <div
              aria-hidden
              className="ajm-glow pointer-events-none absolute bottom-2 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[var(--aj-accent)]/30 blur-3xl sm:h-60 sm:w-60"
            />

            {/* three nested layers so enter, float and wave don't fight over transform */}
            <div className="ajm-enter relative h-full w-48 sm:w-60">
              <div className="ajm-float relative h-full w-full">
                <div className="ajm-wave relative h-full w-full">
                  <Image
                    src="/avatar/welcome.png"
                    alt="Mr. AJ welcoming you"
                    fill
                    priority
                    sizes="(max-width: 640px) 192px, 240px"
                    className="object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Name tag */}
          <div className="mt-2 text-center">
            <h2 id="welcome-title" className="text-xl font-semibold tracking-tight">
              AJ Academy
            </h2>
            <p className="text-sm aj-muted">Adam Jeta (Mr. AJ)</p>
          </div>

          {/* Speech bubble, tail pointing up at Mr. AJ.
              Both greetings are visible at once: no typing loop to wait through or to confuse screen readers */}
          <div className="ajm-bubble relative mt-5 rounded-2xl border aj-line px-4 py-3 text-center">
            <span
              aria-hidden
              className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l border-t aj-line aj-surface"
            />
            <p lang="ha" className="text-lg font-medium">
              Barka da zuwa! Zaɓi yaren da kake so.
            </p>
            <p className="aj-muted">Welcome. Choose your language.</p>
          </div>

          <div className="mt-6 space-y-3">
            {OPTIONS.map((o) => (
              <button
                key={o.lang}
                onClick={() => setLanguage(o.lang)}
                className="group flex w-full items-center justify-between gap-4 rounded-xl border aj-line p-4 text-left cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--aj-accent)]"
              >
                <span>
                  <span className="block font-semibold">{o.title}</span>
                  <span className="mt-0.5 block text-sm aj-muted">{o.hint}</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 aj-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--aj-accent)]"
                  aria-hidden
                />
              </button>
            ))}
          </div>

          <p className="mt-5 text-center text-xs aj-muted">
            You can change this later from the header.
          </p>
        </div>
      </div>
    </div>
  );
}