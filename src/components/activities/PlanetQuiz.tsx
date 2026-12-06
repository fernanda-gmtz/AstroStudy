import { useState } from 'react';
import { CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { QUIZ } from '@/data/planetary';

interface Props {
  onFinish: (score: number) => void;
}

export default function PlanetQuiz({ onFinish }: Props) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const current = QUIZ[step];
  const done = step >= QUIZ.length;
  const score = Math.round((correctCount / QUIZ.length) * 100);

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-astro-cyan/40 bg-astro-cyan/10 p-6 text-center">
        <Trophy className="size-8 text-astro-cyan" />
        <p className="text-lg font-extrabold text-white">
          {correctCount} de {QUIZ.length} correctas
        </p>
        <p className="text-sm text-slate-300">
          Puntaje de reconocimiento: <span className="font-bold text-astro-cyan">{score}/100</span>
        </p>
        <button
          onClick={() => onFinish(score)}
          className="rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-2.5 text-sm font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
        >
          Registrar resultado
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">
        Pregunta {step + 1} de {QUIZ.length}
      </p>
      <h3 className="mt-2 text-lg font-extrabold leading-snug text-white">{current.question}</h3>

      <div className="mt-6 space-y-3">
        {current.options.map((opt, i) => {
          const isCorrect = i === current.correct;
          const showState = picked !== null;
          return (
            <button
              key={i}
              onClick={() => {
                if (picked !== null) return;
                setPicked(i);
                if (isCorrect) setCorrectCount((c) => c + 1);
              }}
              disabled={picked !== null}
              className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                showState && isCorrect
                  ? 'border-astro-cyan bg-astro-cyan/15 text-astro-cyan'
                  : showState && picked === i
                    ? 'border-rose-400 bg-rose-400/10 text-rose-300'
                    : 'border-white/10 bg-space-900/60 text-slate-200 hover:border-astro-cyan/60 hover:bg-astro-cyan/5'
              }`}
            >
              {showState && isCorrect ? <CheckCircle2 className="size-4 shrink-0" /> : showState && picked === i ? <XCircle className="size-4 shrink-0" /> : <span className="size-4 shrink-0" />}
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-5 rounded-xl border border-astro-purple/40 bg-astro-purple/10 p-4">
          <p className="text-sm leading-relaxed text-purple-200">{current.feedback}</p>
        </div>
      )}

      <button
        onClick={() => {
          setStep(step + 1);
          setPicked(null);
        }}
        disabled={picked === null}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-3 font-extrabold text-white shadow-glow-purple transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {step === QUIZ.length - 1 ? 'Ver resultados' : 'Siguiente pregunta'}
      </button>
    </div>
  );
}
