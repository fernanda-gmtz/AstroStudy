import { useState } from 'react';
import { Lightbulb, Check, Trophy, CornerDownRight } from 'lucide-react';
import { RECALL } from '@/data/planetary';

interface Props {
  onFinish: (score: number) => void;
}

type Phase = 'write' | 'compare';

export default function PlanetAgujero({ onFinish }: Props) {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState('');
  const [hintShown, setHintShown] = useState(false);
  const [phase, setPhase] = useState<Phase>('write');
  const [selfScores, setSelfScores] = useState<number[]>([]);

  const current = RECALL[step];
  const done = step >= RECALL.length;
  const score = selfScores.length ? Math.round((selfScores.reduce((a, b) => a + b, 0) / RECALL.length) * 100) : 0;

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-astro-cyan/40 bg-astro-cyan/10 p-6 text-center">
        <Trophy className="size-8 text-astro-cyan" />
        <p className="text-lg font-extrabold text-white">Recall completado</p>
        <p className="text-sm text-slate-300">
          Autoevaluación: <span className="font-bold text-astro-cyan">{score}/100</span>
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

  const official = current.keywords.join(' · ');

  const save = (value: number) => {
    setSelfScores((s) => [...s, value]);
    setStep(step + 1);
    setAnswer('');
    setHintShown(false);
    setPhase('write');
  };

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">
        Pregunta {step + 1} de {RECALL.length}
      </p>
      <h3 className="mt-2 text-lg font-extrabold leading-snug text-white">{current.question}</h3>

      {phase === 'write' ? (
        <>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={3}
            placeholder="Escribe tu respuesta de memoria, sin consultar la bitácora..."
            className="mt-5 w-full rounded-xl border border-white/10 bg-space-950/70 p-3 text-sm text-slate-200 outline-none transition focus:border-astro-cyan"
          />

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setHintShown(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-xs font-bold text-amber-300 transition hover:bg-amber-400/20"
            >
              <Lightbulb className="size-3.5" /> {hintShown ? 'Pista mostrada' : 'Ver pista'}
            </button>
          </div>

          {hintShown && (
            <p className="mt-3 rounded-xl border border-amber-400/30 bg-amber-400/5 p-3 text-sm italic leading-relaxed text-amber-200">{current.hint}</p>
          )}

          <button
            onClick={() => setPhase('compare')}
            disabled={!answer.trim()}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-3 font-extrabold text-white shadow-glow-purple transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Comprobar respuesta
          </button>
        </>
      ) : (
        <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-space-900/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Tu respuesta</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{answer}</p>
            </div>
            <div className="rounded-xl border border-astro-cyan/40 bg-astro-cyan/10 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">Respuesta Oficial Correcta</p>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-astro-cyan">{official}</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              <CornerDownRight className="mr-1 inline size-3.5" /> Comparando ambas, ¿qué tan precisa fue tu respuesta?
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: 'Muy precisa', value: 1 },
                { label: 'Parcial', value: 0.5 },
                { label: 'No la sabía', value: 0 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => save(opt.value)}
                  className="rounded-xl border border-white/10 bg-space-900/60 p-3 text-sm font-bold text-slate-200 transition hover:border-astro-cyan/60 hover:bg-astro-cyan/10 hover:text-astro-cyan"
                >
                  <Check className="mx-auto mb-1 size-4 text-astro-cyan" />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
