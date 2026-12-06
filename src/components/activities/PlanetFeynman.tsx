import { useState } from 'react';
import { Trophy } from 'lucide-react';
import { FEYNMAN_CHAPTERS, FEYNMAN_KEY_POINTS } from '@/data/planetary';

interface Props {
  onFinish: (score: number) => void;
}

export default function PlanetFeynman({ onFinish }: Props) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [checked, setChecked] = useState<boolean[]>(Array(4).fill(false));
  const [phase, setPhase] = useState<'write' | 'review'>('write');

  const keyPoints = FEYNMAN_KEY_POINTS[chapterIndex];
  const included = checked.filter(Boolean).length;
  const score = Math.round((included / keyPoints.length) * 100);

  if (phase === 'review') {
    return (
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">Autodiagnóstico de síntesis</p>
        <h3 className="mt-2 text-lg font-extrabold text-white">¿Cuáles de estos puntos clave lograste incluir?</h3>
        <p className="mt-1 text-xs text-slate-400">Sé honesto: esto calibra tu método de estudio, no hay premio por engañar al radar.</p>

        <div className="mt-5 space-y-3">
          {keyPoints.map((point, i) => (
            <button
              key={i}
              onClick={() => setChecked((c) => c.map((v, ci) => (ci === i ? !v : v)))}
              className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                checked[i]
                  ? 'border-astro-cyan bg-astro-cyan/15 text-astro-cyan'
                  : 'border-white/10 bg-space-900/60 text-slate-200 hover:border-astro-cyan/60 hover:bg-astro-cyan/5'
              }`}
            >
              <span className={`grid size-5 shrink-0 place-items-center rounded border-2 text-[10px] ${checked[i] ? 'border-astro-cyan bg-astro-cyan text-space-950' : 'border-white/30'}`}>
                {checked[i] ? '✓' : ''}
              </span>
              {point}
            </button>
          ))}
        </div>

        <button
          onClick={() => onFinish(score)}
          className="mt-6 w-full rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-3 font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
        >
          Registrar resultado ({score}/100)
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">Explicación Feynman</p>
      <h3 className="mt-2 text-lg font-extrabold text-white">Elige el capítulo a explicar</h3>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {FEYNMAN_CHAPTERS.map((ch) => (
          <button
            key={ch.index}
            onClick={() => setChapterIndex(ch.index)}
            className={`rounded-xl border p-3 text-left text-xs font-bold transition sm:text-sm ${
              chapterIndex === ch.index
                ? 'border-astro-purple bg-astro-purple/15 text-purple-200 shadow-glow-purple'
                : 'border-white/10 bg-space-900/60 text-slate-300 hover:border-astro-purple/50'
            }`}
          >
            {ch.title}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm font-bold text-slate-300">
        Explica en 3 a 4 líneas, con tus propias palabras, la idea central de <span className="text-astro-cyan">{FEYNMAN_CHAPTERS[chapterIndex].title}</span>:
      </p>
      <textarea
        value={explanation}
        onChange={(e) => setExplanation(e.target.value)}
        rows={4}
        maxLength={600}
        placeholder="Si lo explicarás a un niño de 10 años, ¿qué dirías?..."
        className="mt-3 w-full rounded-xl border border-white/10 bg-space-950/70 p-3 text-sm text-slate-200 outline-none transition focus:border-astro-cyan"
      />
      <p className="mt-1 text-right text-xs text-slate-500">{explanation.length}/600</p>

      <button
        onClick={() => setPhase('review')}
        disabled={explanation.trim().split(/\s+/).length < 10}
        className="mt-4 w-full rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-3 font-extrabold text-white shadow-glow-purple transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Continuar al autodiagnóstico
      </button>
      <p className="mt-2 text-center text-xs text-slate-500">Escribe al menos 10 palabras para continuar.</p>
    </div>
  );
}
