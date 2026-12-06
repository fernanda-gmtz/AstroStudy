import { useMemo, useState } from 'react';
import { Eye, Headphones, BookOpen, Hand, Rocket, ChevronLeft, RotateCcw, Globe2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { QUESTIONS, PROFILES, scoreTest, type OptionIndex } from '@/data/astronautTest';
import type { AstroState } from '@/store/useAstroState';

interface Props {
  state: AstroState;
  onCompleteTest: (profileTitle: string) => void;
  onGoPlanetas: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const PROFILE_ICONS = [Eye, Headphones, BookOpen, Hand];

export default function AstronautTest({ state, onCompleteTest, onGoPlanetas }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(OptionIndex | null)[]>(Array(QUESTIONS.length).fill(null));
  const [finished, setFinished] = useState(false);

  const savedProfileIndex = useMemo(() => {
    if (!state.profile) return null;
    return PROFILES.findIndex((p) => p.title === state.profile);
  }, [state.profile]);

  const isReview = finished && savedProfileIndex !== null;
  const progress = isReview ? 100 : Math.round((step / QUESTIONS.length) * 100);

  const select = (option: OptionIndex) => {
    const next = [...answers];
    next[step] = option;
    setAnswers(next);
    if (step === QUESTIONS.length - 1) {
      const winner = scoreTest(next);
      setFinished(true);
      onCompleteTest(PROFILES[winner].title);
    } else {
      setStep(step + 1);
    }
  };

  const restart = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setStep(0);
    setFinished(false);
  };

  const profile = isReview ? PROFILES[savedProfileIndex] : null;
  const ProfileIcon = profile ? PROFILE_ICONS[PROFILES.indexOf(profile as (typeof PROFILES)[number])] : null;

  return (
    <section className="mx-auto max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      {/* Progress bar with rocket */}
      <div className="relative mb-8 h-2 rounded-full bg-white/10">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-astro-cyan to-astro-purple transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
        <span
          className="absolute -top-4 transition-all duration-500"
          style={{ left: `calc(${progress}% - 12px)` }}
        >
          <Rocket className={`size-6 -rotate-45 ${progress >= 100 ? 'text-astro-purple' : 'text-astro-cyan'}`} fill="currentColor" />
        </span>
        <span className="absolute -top-7 right-0 text-xs font-bold text-slate-400">{progress}%</span>
      </div>

      {isReview && profile ? (
        /* Space credential */
        <div className="glass relative overflow-hidden border-astro-purple/30 p-8 sm:p-10">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-astro-purple/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-astro-cyan/20 blur-3xl" />
          <div className="relative text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-astro-cyan">Credencial espacial</p>
            <div
              className="mx-auto mt-6 grid size-24 place-items-center rounded-full border-4 shadow-glow-purple"
              style={{ borderColor: profile.color, background: `${profile.color}22` }}
            >
              {ProfileIcon && <ProfileIcon className="size-11" style={{ color: profile.color }} />}
            </div>
            <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl" style={{ color: profile.color }}>
              {profile.title}
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">{profile.strength}</p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-astro-purple/40 bg-astro-purple/15 px-4 py-1.5 text-xs font-bold text-purple-200">
              <Sparkles className="size-3.5" fill="currentColor" />
              Recomendado para ti: {profile.recommended}
            </div>

            <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
              {profile.tips.map((tip, i) => (
                <div key={i} className="rounded-xl border border-white/10 bg-space-900/70 p-4">
                  <CheckCircle2 className="size-4 text-astro-cyan" />
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{tip}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={onGoPlanetas}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-7 py-3 font-bold text-white shadow-glow-purple transition hover:brightness-110 active:scale-95 sm:w-auto"
              >
                Ir a Sistema Planetario <ArrowRight className="size-4" />
              </button>
              <button
                onClick={restart}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 font-bold text-slate-200 transition hover:bg-white/10 active:scale-95 sm:w-auto"
              >
                <RotateCcw className="size-4" /> Repetir Test
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Question card */
        <div className="glass relative overflow-hidden p-6 sm:p-10">
          <div className="absolute -left-20 -top-20 size-56 rounded-full bg-astro-cyan/15 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">
              Pregunta {step + 1} de {QUESTIONS.length}
            </p>
            <h1 className="mt-3 text-xl font-extrabold leading-snug sm:text-2xl">{QUESTIONS[step].prompt}</h1>

            <div className="mt-8 space-y-3">
              {QUESTIONS[step].options.map((opt, i) => {
                const selected = answers[step] === i;
                return (
                  <button
                    key={i}
                    onClick={() => select(i as OptionIndex)}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 active:scale-[0.98] ${
                      selected
                        ? 'border-astro-cyan bg-astro-cyan/10 shadow-glow-cyan'
                        : 'border-white/10 bg-space-900/60 hover:border-astro-cyan/60 hover:bg-astro-cyan/5 hover:shadow-glow-cyan'
                    }`}
                  >
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold transition ${
                        selected
                          ? 'bg-astro-cyan text-space-950'
                          : 'bg-white/10 text-astro-cyan group-hover:bg-astro-cyan group-hover:text-space-950'
                      }`}
                    >
                      {OPTION_LETTERS[i]}
                    </span>
                    <span className="text-sm leading-relaxed text-slate-200 sm:text-base">{opt}</span>
                  </button>
                );
              })}
            </div>

            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-slate-400 transition hover:text-astro-cyan"
              >
                <ChevronLeft className="size-4" /> Pregunta anterior
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
