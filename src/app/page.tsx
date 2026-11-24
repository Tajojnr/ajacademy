// src/app/page.tsx
"use client";

import type { MouseEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { MrAjAiAssistant } from "@/components/shared/mr-aj-ai-assistant";
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Globe,
  GraduationCap,
  MessageCircle,
  Mic,
  Star,
} from "lucide-react";

const WHATSAPP = "https://wa.me/2349035105110";
const enrollLink = (course: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(`Hello Mr. AJ, I want to enroll in ${course}!`)}`;

/** Pointer-tracked spotlight, consumed by .aj-card::before */
function trackPointer(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function SectionHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl mb-12">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">{title}</h2>
      {subtitle && <p className="mt-3 aj-muted leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function Section({ id, children, tinted }: { id?: string; children: ReactNode; tinted?: boolean }) {
  return (
    <section id={id} className={`py-24 border-t aj-line ${tinted ? "aj-surface" : ""}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const { t, toggleLanguage } = useLanguage();

  const courses = [
    { ...t.coursesSection.course1, wa: "Mastering English Through Hausa" },
    { ...t.coursesSection.course2, wa: "Complete Hausa Mastery for English Speakers" },
  ];

  const methods = [
    { Icon: Globe, title: t.methodSection.item1Title, desc: t.methodSection.item1Desc },
    { Icon: Mic, title: t.methodSection.item2Title, desc: t.methodSection.item2Desc },
    { Icon: MessageCircle, title: t.methodSection.item3Title, desc: t.methodSection.item3Desc },
    { Icon: Award, title: t.methodSection.item4Title, desc: t.methodSection.item4Desc },
  ];

  const reviews = [
    { text: t.reviewsSection.r1Text, name: t.reviewsSection.r1Name, role: t.reviewsSection.r1Role },
    { text: t.reviewsSection.r2Text, name: t.reviewsSection.r2Name, role: t.reviewsSection.r2Role },
    { text: t.reviewsSection.r3Text, name: t.reviewsSection.r3Name, role: t.reviewsSection.r3Role },
  ];

  const heroStats = [
    { value: t.hero.statsStudents, label: t.hero.statsStudentsLabel },
    { value: t.hero.statsRating, label: t.hero.statsRatingLabel },
    { value: t.hero.statsCompletion, label: t.hero.statsCompletionLabel },
  ];

  const aboutStats = [
    { value: t.aboutSection.stat1Number, label: t.aboutSection.stat1Label },
    { value: t.aboutSection.stat2Number, label: t.aboutSection.stat2Label },
    { value: t.aboutSection.stat3Number, label: t.aboutSection.stat3Label },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[var(--aj-accent)] selection:text-[var(--aj-accent-ink)]">
      {/* ─── Header ─── */}
      <header className="sticky top-0 z-40 border-b aj-line bg-[var(--aj-bg)]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
              <Image src="/logo.webp" alt="Mr. AJ Logo" fill sizes="36px" className="object-cover" priority />
            </span>
            <span className="leading-tight">
              <span className="block font-semibold tracking-tight">{t.nav.brand}</span>
              <span className="block text-[11px] aj-muted">{t.nav.tagline}</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm" aria-label="Primary">
            <a href="#courses" className="aj-link">{t.nav.courses}</a>
            <a href="#about" className="aj-link">{t.nav.about}</a>
            <a href="#method" className="aj-link">{t.nav.method}</a>
            <a href="#reviews" className="aj-link">{t.nav.reviews}</a>
            <Link href="/quiz" className="aj-link">Level test</Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="aj-btn aj-btn-ghost !py-2 !px-3.5 !text-xs !rounded-full"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden />
              {t.nav.switchLang}
            </button>
            <Link
              href="/login"
              className="aj-btn aj-btn-ghost !py-2 !px-3.5 !text-xs !rounded-full"
            >
              Login
            </Link>
            <a href="#courses" className="aj-btn aj-btn-primary !py-2 !px-4 !text-xs hidden sm:inline-flex">
              {t.nav.applyNow}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ─── Hero ─── */}
        <section className="pt-20 pb-24 sm:pt-32 sm:pb-32">
          <div className="aj-hero max-w-6xl mx-auto px-5 sm:px-8">
            <p className="text-sm aj-accent font-medium">{t.hero.badge}</p>

            <h1 className="mt-5 max-w-3xl text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08] text-balance">
              {t.hero.headlinePrefix} {t.hero.headlineHighlight}
            </h1>

            <p className="mt-6 max-w-xl text-lg aj-muted leading-relaxed">{t.hero.subheadline}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#courses" className="aj-btn aj-btn-primary">
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4 aj-nudge" aria-hidden />
              </a>
              <Link href="/quiz" className="aj-btn aj-btn-ghost">
                Take the level test
              </Link>
            </div>

            <dl className="mt-20 grid grid-cols-3 max-w-xl gap-6 border-t aj-line pt-8">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums">{s.value}</dd>
                  <p className="mt-1 text-xs aj-muted" aria-hidden>{s.label}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ─── Courses ─── */}
        <Section id="courses" tinted>
          <SectionHead title={t.coursesSection.title} subtitle={t.coursesSection.subtitle} />

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((c) => (
              <article key={c.title} onMouseMove={trackPointer} className="aj-card p-8 flex flex-col">
                <span className="self-start rounded-full border aj-line px-3 py-1 text-xs aj-muted">
                  {c.badge}
                </span>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-1 text-sm aj-accent">{c.nativeTitle}</p>
                <p className="mt-4 text-sm aj-muted leading-relaxed">{c.description}</p>

                <ul className="mt-6 space-y-2.5 text-sm">
                  {c.features.map((f: string) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 aj-accent" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <div className="flex items-center justify-between border-t aj-line pt-5 text-xs aj-muted">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden />
                      {c.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden />
                      {c.level}
                    </span>
                  </div>
                  <a
                    href={enrollLink(c.wa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aj-btn aj-btn-primary w-full mt-5"
                  >
                    {c.enrollBtn}
                    <ArrowRight className="w-4 h-4 aj-nudge" aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* ─── About ─── */}
        <Section id="about">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <figure className="relative w-72 sm:w-80 aspect-[4/5] rounded-2xl overflow-hidden border aj-line aj-surface">
                <Image
                  src="/avatar/neutral.png"
                  alt="Adam Jeta (Mr. AJ)"
                  fill
                  sizes="(min-width: 640px) 320px, 288px"
                  className="object-cover object-top"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[var(--aj-bg)] to-transparent">
                  <p className="font-semibold">Adam Jeta</p>
                  <p className="text-xs aj-muted">@English-with-AJ · 570K followers · 4M likes</p>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
                {t.aboutSection.title}
              </h2>
              <p className="mt-2 aj-accent">{t.aboutSection.subtitle}</p>

              <div className="mt-6 space-y-4 aj-muted leading-relaxed max-w-prose">
                <p>{t.aboutSection.bio1}</p>
                <p>{t.aboutSection.bio2}</p>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-6 border-t aj-line pt-6">
                {aboutStats.map((s) => (
                  <div key={s.label}>
                    <dd className="text-2xl font-semibold tabular-nums">{s.value}</dd>
                    <dt className="mt-0.5 text-xs aj-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>

              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="aj-btn aj-btn-wa mt-8">
                <MessageCircle className="w-4 h-4" aria-hidden />
                {t.aboutSection.contactAjBtn}
              </a>
            </div>
          </div>
        </Section>

        {/* ─── Method ─── */}
        <Section id="method" tinted>
          <SectionHead title={t.methodSection.title} subtitle={t.methodSection.subtitle} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {methods.map(({ Icon, title, desc }) => (
              <div key={title} className="group">
                <Icon
                  className="w-5 h-5 aj-muted transition-colors duration-200 group-hover:text-[var(--aj-accent)]"
                  aria-hidden
                />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm aj-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ─── Reviews ─── */}
        <Section id="reviews">
          <SectionHead title={t.reviewsSection.title} subtitle={t.reviewsSection.subtitle} />

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <figure key={r.name} className="aj-card p-6 flex flex-col" onMouseMove={trackPointer}>
                <div className="flex gap-0.5 aj-accent" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-auto pt-6">
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs aj-muted">{r.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>

        {/* ─── Level test + closing CTA ─── */}
        <Section tinted>
          <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center max-w-4xl mx-auto">
            <div className="relative w-28 h-32 rounded-xl overflow-hidden border aj-line mx-auto md:mx-0">
              <Image
                src="/avatar/thinking.png"
                alt="Mr. AJ"
                fill
                sizes="112px"
                className="object-cover object-top"
              />
            </div>

            <div className="text-center md:text-left">
              <h2 className="text-3xl font-semibold tracking-tight text-balance">{t.ctaSection.title}</h2>
              <p className="mt-3 aj-muted max-w-xl">{t.ctaSection.subtitle}</p>

              <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3">
                <Link href="/quiz" className="aj-btn aj-btn-primary">
                  Take the 5-minute level test
                  <ArrowRight className="w-4 h-4 aj-nudge" aria-hidden />
                </Link>
                <a href="#courses" className="aj-btn aj-btn-ghost">{t.ctaSection.primaryBtn}</a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="aj-btn aj-btn-wa">
                  <MessageCircle className="w-4 h-4" aria-hidden />
                  {t.ctaSection.whatsappBtn}
                </a>
              </div>
            </div>
          </div>
        </Section>
      </main>

      {/* ─── Footer ─── */}
      <footer id="contact" className="border-t aj-line py-12 text-sm">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row gap-6 sm:items-center justify-between">
          <div>
            <p className="font-semibold">AJ Academy</p>
            <p className="mt-1 text-xs aj-muted">English and Hausa, taught by Adam Jeta (Mr. AJ)</p>
          </div>
          <div className="text-xs aj-muted space-y-1 sm:text-right">
            <p>
              <a className="aj-link" href="tel:+2349035105110">09035105110</a>
              {" · "}
              <a className="aj-link" href="mailto:mrajofficial3510@gmail.com">mrajofficial3510@gmail.com</a>
              {" · "}
              <Link className="aj-link" href="/login">Portal Login</Link>
            </p>
            <p>© {new Date().getFullYear()} AJ Academy</p>
          </div>
        </div>
      </footer>

      <MrAjAiAssistant />
    </div>
  );
}