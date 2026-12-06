import { useState } from 'react';
import { ArrowUp, ArrowDown, Trophy } from 'lucide-react';
import { SEQUENCE_STEPS } from '@/data/planetary';

interface Props {
  onFinish: (score: number) => void;
}

function shuffled(): string[] {
  const arr = [...SEQUENCE_STEPS];
  do {
    arr.sort(() => Math.random() - 0.5);
  } while (arr.every((v, i) => v === SEQUENCE_STEPS[i]));
  return arr;
}

export default function PlanetConstelacion({ onFinish }: Props) {
  const [items, setItems] = useState<string[]>(shuffled);
  const [submitted, setSubmitted] = useState(false);

  const correctCount = items.filter((v, i) => v === SEQUENCE_STEPS[i]).length;
  const score = Math.round((correctCount / SEQUENCE_STEPS.length) * 100);

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
  };

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">Ordena la secuencia</p>
      <h3 className="mt-2 text-lg font-extrabold text-white">
        De la formación de una estrella hasta la detección de su planeta
      </h3>
      <p className="mt-1 text-xs text-slate-400">Usa las flechas para acomodar las 5 etapas en el orden correcto.</p>

      <div className="mt-5 space-y-2.5">
        {items.map((item, i) => (
          <div
            key={item}
            className={`flex items-center gap-3 rounded-xl border p-3 transition ${
              submitted
                ? item === SEQUENCE_STEPS[i]
                  ? 'border-astro-cyan bg-astro-cyan/10'
                  : 'border-rose-400/50 bg-rose-400/5'
                : 'border-white/10 bg-space-900/60'
            }`}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-astro-purple/20 text-sm font-extrabold text-astro-purple">
              {i + 1}
            </span>
            <span className="flex-1 text-xs font-semibold leading-snug text-slate-200 sm:text-sm">{item}</span>
            {!submitted && (
              <span className="flex flex-col gap-1">
                <button onClick={() => move(i, -1)} disabled={i === 0} className="rounded bg-white/10 p-1 text-slate-300 transition hover:bg-astro-cyan hover:text-space-950 disabled:opacity-30" aria-label="Subir">
                  <ArrowUp className="size-3.5" />
                </button>
                <button onClick={() => move(i, 1)} disabled={i === items.length - 1} className="rounded bg-white/10 p-1 text-slate-300 transition hover:bg-astro-cyan hover:text-space-950 disabled:opacity-30" aria-label="Bajar">
                  <ArrowDown className="size-3.5" />
                </button>
              </span>
            )}
          </div>
        ))}
      </div>

      {submitted ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-astro-cyan/40 bg-astro-cyan/10 p-6 text-center">
          <Trophy className="size-8 text-astro-cyan" />
          <p className="text-lg font-extrabold text-white">
            {correctCount} de {SEQUENCE_STEPS.length} en posición correcta
          </p>
          <p className="text-sm text-slate-300">
            Puntaje estructural: <span className="font-bold text-astro-cyan">{score}/100</span>
          </p>
          <button
            onClick={() => onFinish(score)}
            className="rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-2.5 text-sm font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
          >
            Registrar resultado
          </button>
        </div>
      ) : (
        <button
          onClick={() => setSubmitted(true)}
          className="mt-6 w-full rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-3 font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
        >
          Verificar secuencia
        </button>
      )}
    </div>
  );
}
