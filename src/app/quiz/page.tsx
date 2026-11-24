// src/app/quiz/page.tsx
"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import {
  getRandomQuestions,
  levelFromScore,
  Question,
  Subject,
  Difficulty,
} from "@/lib/quiz/question-bank";
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Flame,
} from "lucide-react";

export type AjEmotion = "welcome" | "neutral" | "thinking" | "excited" | "sad";
type Lang = "en" | "ha";

const AVATAR_MAP: Record<AjEmotion, string> = {
  welcome: "/avatar/welcome.png",
  neutral: "/avatar/neutral.png",
  thinking: "/avatar/thinking.png",
  excited: "/avatar/excited.png",
  sad: "/avatar/sad.png",
};

const EMOTIONS = Object.keys(AVATAR_MAP) as AjEmotion[];

const MOTION: Record<AjEmotion, string> = {
  welcome: "aj-float",
  neutral: "aj-float",
  thinking: "aj-sway",
  excited: "aj-bounce",
  sad: "aj-shake",
};

const REACTIONS = {
  correct: {
    en: ["Masha'Allah! Excellent!", "Spot on! You're sharp!", "Yes! That's the one!", "Brilliant! Keep it up!"],
    ha: ["Masha'Allah! Madalla!", "Daidai ne! Kai gwani ne!", "Eh! Haka ne!", "Kyakkyawan aiki! Ci gaba!"],
  },
  wrong: {
    en: ["Not quite, but now you'll never forget it!", "So close! Read the explanation.", "No worries, that's how we learn!"],
    ha: ["Ba daidai ba, amma yanzu ba za ka manta ba!", "Kusa sosai! Karanta bayanin.", "Ba komai, haka ake koyo!"],
  },
};

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const LEVEL_INFO: Record<
  Subject,
  Record<Difficulty, { label: Record<Lang, string>; message: Record<Lang, string> }>
> = {
  english: {
    beginner: {
      label: { en: "Beginner", ha: "Mafari" },
      message: {
        en: "Great attempt! Every expert started here. My 'Mastering English through Hausa' course is built exactly for you.",
        ha: "Kyakkyawan ƙoƙari! Kowane gwani daga nan ya fara. Kwas ɗina na 'Mastering English through Hausa' an tsara shi daidai da kai.",
      },
    },
    intermediate: {
      label: { en: "Intermediate", ha: "Matsakaici" },
      message: {
        en: "Good foundation! You know the essential rules. With structured conversation practice you'll speak with 100% confidence.",
        ha: "Tushenka yana da kyau! Ka san muhimman ƙa'idoji. Da horon tattaunawa za ka yi magana da cikakken kwarin gwiwa.",
      },
    },
    advanced: {
      label: { en: "Advanced", ha: "Gwani" },
      message: {
        en: "Exceptional! Your vocabulary and grammar are strong. My Advanced Fluency Track will take you to native-level mastery.",
        ha: "Abin mamaki! Ƙamusunka da nahawunka suna da ƙarfi. Advanced Fluency Track ɗina zai kai ka matakin masu yaren.",
      },
    },
  },
  hausa: {
    beginner: {
      label: { en: "Beginner", ha: "Mafari" },
      message: {
        en: "Great start! Hausa is a joy to learn, and my beginner track will have you greeting and chatting in no time.",
        ha: "Farawa mai kyau! Hausa harshe ne mai daɗi, kuma kwas ɗina na farko zai sa ka yi gaisuwa da hira nan da nan.",
      },
    },
    intermediate: {
      label: { en: "Intermediate", ha: "Matsakaici" },
      message: {
        en: "Nice work! You already understand a lot of Hausa. Guided practice will turn that into real fluency.",
        ha: "Aiki mai kyau! Ka riga ka fahimci Hausa da yawa. Horo na jagora zai mayar da hakan ƙwarewa ta gaske.",
      },
    },
    advanced: {
      label: { en: "Advanced", ha: "Gwani" },
      message: {
        en: "Impressive! Your Hausa is genuinely strong. Let's polish it into true mastery.",
        ha: "Abin burgewa! Hausarka tana da ƙarfi sosai. Mu goge ta ta zama cikakkiyar ƙwarewa.",
      },
    },
  },
};

/* ───────────────────────── Hooks & small components ───────────────────────── */

function useTypewriter(text: string, speed = 14) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const chars = Array.from(text);
    setOut("");
    if (chars.length === 0) {
      setDone(true);
      return;
    }
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(chars.slice(0, i).join(""));
      if (i >= chars.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return { out, done };
}

function Typed({ text, speed = 16 }: { text: string; speed?: number }) {
  const { out, done } = useTypewriter(text, speed);
  return (
    <>
      {out}
      {!done && <span className="aj-caret" />}
    </>
  );
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.35,
        duration: 1.3 + Math.random() * 0.9,
        size: 6 + Math.random() * 8,
        color: ["#f59e0b", "#10b981", "#fbbf24", "#34d399", "#f43f5e", "#38bdf8"][i % 6],
        round: i % 3 === 0,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="aj-fall absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.round ? 1 : 1.6),
            background: p.color,
            borderRadius: p.round ? "9999px" : "2px",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Mr. AJ + his speech bubble. All five poses are stacked so they cross-fade and never flicker. */
function Stage({
  emotion,
  large = false,
  children,
}: {
  emotion: AjEmotion;
  large?: boolean;
  children: React.ReactNode;
}) {
  const size = large ? "w-36 h-48 sm:w-56 sm:h-72" : "w-28 h-40 sm:w-44 sm:h-60";
  return (
    <div className="flex items-end gap-3 sm:gap-5">
      <div className="shrink-0 flex flex-col items-center">
        <div key={emotion} className={`relative ${size} ${MOTION[emotion]}`}>
          {EMOTIONS.map((e) => (
            <Image
              key={e}
              src={AVATAR_MAP[e]}
              alt={e === emotion ? `Mr. AJ ${e}` : ""}
              fill
              priority
              sizes="(max-width: 640px) 150px, 230px"
              className={`object-contain object-bottom drop-shadow-[0_12px_24px_rgba(245,158,11,0.25)] transition-opacity duration-300 ${
                e === emotion ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Mr. AJ
        </span>
      </div>

      <div className="relative mb-8 min-w-0 flex-1">
        <div className="aj-pop relative rounded-3xl rounded-bl-md bg-amber-50 p-4 text-slate-900 shadow-2xl shadow-amber-500/10 sm:p-6">
          {children}
        </div>
        <span className="absolute -left-[7px] bottom-6 h-4 w-4 rotate-45 rounded-sm bg-amber-50" />
      </div>
    </div>
  );
}

/* ───────────────────────────────── Page ───────────────────────────────── */

export default function QuizPage() {
  const { language: siteLang } = useLanguage();

  const [step, setStep] = useState<"welcome" | "active" | "results">("welcome");
  const [test, setTest] = useState<Subject>("english");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [emotion, setEmotion] = useState<AjEmotion>("welcome");
  const [reaction, setReaction] = useState("");
  const [confetti, setConfetti] = useState(false);

  const emotionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const confettiTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // English test is taken by Hausa speakers (Mr. AJ speaks Hausa to them), and vice versa
  const uiLang: Lang = test === "english" ? "ha" : "en";
  const welcomeLang: Lang = siteLang === "ha" ? "ha" : "en";

  const currentQuestion = questions[currentIndex];
  const { out: typedQuestion, done: questionDone } = useTypewriter(
    step === "active" && currentQuestion ? currentQuestion.question : ""
  );

  /** Show an emotion for `ms`, then settle back to `then`. Pass ms = 0 to keep it. */
  const flashEmotion = useCallback((e: AjEmotion, ms = 2000, then: AjEmotion = "neutral") => {
    if (emotionTimer.current) clearTimeout(emotionTimer.current);
    setEmotion(e);
    if (ms > 0) {
      emotionTimer.current = setTimeout(() => setEmotion(then), ms);
    }
  }, []);

  const burstConfetti = useCallback(() => {
    if (confettiTimer.current) clearTimeout(confettiTimer.current);
    setConfetti(false);
    requestAnimationFrame(() => setConfetti(true));
    confettiTimer.current = setTimeout(() => setConfetti(false), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (emotionTimer.current) clearTimeout(emotionTimer.current);
      if (confettiTimer.current) clearTimeout(confettiTimer.current);
    };
  }, []);

  const handleStartQuiz = (subject: Subject) => {
    setTest(subject);
    setQuestions(getRandomQuestions(subject, 10));
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setReaction("");
    setStep("active");
    flashEmotion("thinking", 2000);
  };

  const handleSelectOption = useCallback(
    (index: number) => {
      if (isAnswered || !currentQuestion) return;
      setSelectedOption(index);
      setIsAnswered(true);

      if (index === currentQuestion.correctIndex) {
        setScore((s) => s + 1);
        setStreak((s) => s + 1);
        setReaction(pick(REACTIONS.correct[uiLang]));
        flashEmotion("excited", 2000);
        burstConfetti();
      } else {
        setStreak(0);
        setReaction(pick(REACTIONS.wrong[uiLang]));
        flashEmotion("sad", 2000);
      }
    },
    [isAnswered, currentQuestion, uiLang, flashEmotion, burstConfetti]
  );

  const handleNextQuestion = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setReaction("");
      flashEmotion("thinking", 2000);
    } else {
      setStep("results");
      const level = levelFromScore(score, questions.length);
      flashEmotion(level === "advanced" ? "excited" : "welcome", 0);
      if (level !== "beginner") burstConfetti();
    }
  }, [currentIndex, questions.length, score, flashEmotion, burstConfetti]);

  // Keyboard: 1-4 to answer, Enter for next
  useEffect(() => {
    if (step !== "active") return;
    const onKey = (e: KeyboardEvent) => {
      if (!isAnswered && questionDone && ["1", "2", "3", "4"].includes(e.key)) {
        handleSelectOption(Number(e.key) - 1);
      } else if (isAnswered && e.key === "Enter") {
        handleNextQuestion();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, isAnswered, questionDone, handleSelectOption, handleNextQuestion]);

  const level = levelFromScore(score, questions.length || 10);
  const info = LEVEL_INFO[test][level];
  const total = questions.length || 10;
  const ringCircumference = 2 * Math.PI * 54;

  const whatsappHref = `https://wa.me/2349035105110?text=${encodeURIComponent(
    `Hello Mr. AJ, I just completed the ${test === "english" ? "English" : "Hausa"} level test and scored ${score}/${total} (${info.label.en}). I want to enroll.`
  )}`;

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-950 font-sans text-slate-100 selection:bg-amber-500 selection:text-slate-950 overflow-hidden">
      <style>{`
        @keyframes aj-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes aj-sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg) translateY(-3px)}}
        @keyframes aj-bounce{0%{transform:translateY(0) scale(1)}20%{transform:translateY(-26px) scale(1.06)}40%{transform:translateY(0) scale(1)}60%{transform:translateY(-14px) scale(1.03)}80%{transform:translateY(0)}100%{transform:translateY(-6px)}}
        @keyframes aj-shake{0%,100%{transform:translateX(0) rotate(0)}15%{transform:translateX(-10px) rotate(-3deg)}30%{transform:translateX(10px) rotate(3deg)}45%{transform:translateX(-8px) rotate(-2deg)}60%{transform:translateX(8px) rotate(2deg)}75%{transform:translateX(-4px)}}
        @keyframes aj-pop{0%{opacity:0;transform:scale(.92) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes aj-rise{0%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:translateY(0)}}
        @keyframes aj-fall{0%{transform:translateY(-30px) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(620deg);opacity:0}}
        @keyframes aj-blink{0%,100%{opacity:1}50%{opacity:0}}
        .aj-float{animation:aj-float 3.2s ease-in-out infinite}
        .aj-sway{animation:aj-sway 1.6s ease-in-out infinite}
        .aj-bounce{animation:aj-bounce 1s ease-out both}
        .aj-shake{animation:aj-shake .7s ease-in-out both}
        .aj-pop{animation:aj-pop .35s ease-out both}
        .aj-rise{animation:aj-rise .4s ease-out both}
        .aj-fall{animation-name:aj-fall;animation-timing-function:ease-in;animation-fill-mode:forwards}
        .aj-caret{display:inline-block;width:2px;height:1em;margin-left:2px;background:currentColor;vertical-align:-0.12em;animation:aj-blink .8s steps(1) infinite}
        @media (prefers-reduced-motion: reduce){.aj-float,.aj-sway,.aj-bounce,.aj-shake{animation:none}}
      `}</style>

      {confetti && <Confetti />}

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />

      {/* Header */}
      <header className="relative z-20 mx-auto flex h-20 w-full max-w-4xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-4 py-2 text-xs font-bold text-slate-400 transition-colors hover:text-amber-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8 overflow-hidden rounded-xl border border-amber-400/40 bg-slate-900 p-0.5">
            <Image src="/logo.webp" alt="AJ Logo" fill className="object-contain" />
          </div>
          <span className="hidden text-sm font-extrabold tracking-tight text-white sm:inline">
            AJ Level Evaluation Engine
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 pb-10 pt-2 sm:px-6">
        {/* ───────────── 1. WELCOME ───────────── */}
        {step === "welcome" && (
          <div className="space-y-8">
            <Stage emotion={emotion} large>
              <p className="text-base font-bold leading-relaxed sm:text-xl">
                <Typed
                  text={
                    welcomeLang === "ha"
                      ? "Barka da zuwa! Ni ne Mr. AJ. Zan tambaye ka tambayoyi 10 don gano ainihin matakinka, sannan in ba ka kwas ɗin da ya dace da kai."
                      : "Welcome! I'm Mr. AJ. I'll ask you 10 quick questions to discover your exact level, then recommend the perfect course for you."
                  }
                />
              </p>
            </Stage>

            <div>
              <p className="mb-4 flex items-center justify-center gap-2 text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                Select your test / Zaɓi gwajin da kake so
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  onClick={() => handleStartQuiz("english")}
                  className="group cursor-pointer rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/70 to-slate-900 p-5 text-left shadow-lg transition-all hover:scale-[1.02] hover:border-amber-400"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-3xl">🇬🇧</span>
                    <ArrowRight className="h-5 w-5 text-amber-400 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="text-base font-bold text-white group-hover:text-amber-300">
                    Gwajin Turanci (English Test)
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    Gwada kwarewarka a amfani da Turanci
                  </div>
                </button>

                <button
                  onClick={() => handleStartQuiz("hausa")}
                  className="group cursor-pointer rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/70 to-slate-900 p-5 text-left shadow-lg transition-all hover:scale-[1.02] hover:border-emerald-400"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-3xl">🇳🇬</span>
                    <ArrowRight className="h-5 w-5 text-emerald-400 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="text-base font-bold text-white group-hover:text-emerald-300">
                    Hausa Mastery Test
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    Test your Hausa fluency for English speakers
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ───────────── 2. ACTIVE QUIZ ───────────── */}
        {step === "active" && currentQuestion && (
          <div className="space-y-6">
            {/* Progress */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span className="uppercase tracking-wider text-amber-400">
                  {uiLang === "ha" ? "Tambaya" : "Question"} {currentIndex + 1} / {questions.length}
                </span>
                <div className="flex items-center gap-2">
                  {streak >= 2 && (
                    <span className="aj-pop inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-amber-400">
                      <Flame className="h-3.5 w-3.5" /> {streak}
                    </span>
                  )}
                  <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1">
                    {uiLang === "ha" ? "Maki" : "Score"}: {score}
                  </span>
                </div>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 transition-all duration-500"
                  style={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Mr. AJ asks the question */}
            <Stage emotion={emotion}>
              <div key={currentIndex}>
                <h3 className="text-lg font-extrabold leading-snug sm:text-2xl">
                  {typedQuestion}
                  {!questionDone && <span className="aj-caret" />}
                </h3>

                {isAnswered && (
                  <div className="aj-rise mt-4 border-t border-amber-300/60 pt-3">
                    <p
                      className={`text-sm font-extrabold sm:text-base ${
                        selectedOption === currentQuestion.correctIndex ? "text-emerald-700" : "text-rose-700"
                      }`}
                    >
                      {reaction}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {currentQuestion.explanation[uiLang]}
                    </p>
                  </div>
                )}
              </div>
            </Stage>

            {/* Options */}
            {questionDone && (
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  let style =
                    "border-slate-800 bg-slate-900 text-slate-200 hover:border-amber-500/60 hover:bg-slate-800";

                  if (isAnswered) {
                    if (idx === currentQuestion.correctIndex) {
                      style = "border-emerald-500 bg-emerald-950/90 font-bold text-emerald-200 shadow-lg shadow-emerald-500/20";
                    } else if (idx === selectedOption) {
                      style = "border-rose-500 bg-rose-950/90 font-bold text-rose-200";
                    } else {
                      style = "border-slate-900 bg-slate-950/40 text-slate-600 opacity-40";
                    }
                  }

                  return (
                    <button
                      key={`${currentIndex}-${idx}`}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      style={{ animationDelay: `${idx * 70}ms` }}
                      className={`aj-rise flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all sm:p-5 ${style}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-950/70 text-xs font-extrabold text-amber-400">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-semibold sm:text-base">{option}</span>
                      </span>
                      {isAnswered && idx === currentQuestion.correctIndex && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      )}
                      {isAnswered && idx === selectedOption && idx !== currentQuestion.correctIndex && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}

                {isAnswered && (
                  <button
                    onClick={handleNextQuestion}
                    className="aj-rise flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 py-4 text-sm font-extrabold tracking-wide text-slate-950 shadow-xl shadow-amber-500/20 transition-all hover:from-amber-400 hover:to-amber-500"
                  >
                    <span>
                      {currentIndex + 1 === questions.length
                        ? uiLang === "ha" ? "Gama Gwaji" : "Finish Evaluation"
                        : uiLang === "ha" ? "Tambaya ta Gaba" : "Next Question"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* ───────────── 3. RESULTS ───────────── */}
        {step === "results" && (
          <div className="space-y-8">
            <Stage emotion={emotion} large>
              <p className="mb-1 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                {uiLang === "ha" ? "Matakinka" : "Your level"}: {info.label[uiLang]}
              </p>
              <p className="text-base font-bold leading-relaxed sm:text-lg">
                <Typed text={info.message[uiLang]} speed={12} />
              </p>
            </Stage>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 text-center shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="relative mx-auto h-36 w-36">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" strokeWidth="10" />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="url(#ajGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringCircumference * (1 - score / total)}
                    style={{ transition: "stroke-dashoffset 1.2s ease-out" }}
                  />
                  <defs>
                    <linearGradient id="ajGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold text-amber-400">{score}</span>
                  <span className="text-xs font-bold text-slate-500">/ {total}</span>
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-white">
                {uiLang === "ha" ? "An Kammala Gwaji!" : "Evaluation Complete!"}
              </h2>

              <div className="flex flex-col items-center justify-center gap-4 pt-6 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-xl shadow-emerald-600/30 transition-all hover:bg-emerald-500 sm:w-auto"
                >
                  <span>Chat with Mr. AJ on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  onClick={() => handleStartQuiz(test)}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-800 bg-slate-950 px-6 py-4 text-xs font-bold text-slate-200 transition-all hover:bg-slate-900 sm:w-auto"
                >
                  <RotateCcw className="h-4 w-4 text-amber-400" />
                  <span>{uiLang === "ha" ? "Sake Gwadawa" : "Retake Test (New Questions)"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}