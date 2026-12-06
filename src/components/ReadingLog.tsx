import { useEffect, useRef, useState } from 'react';
import { Lock, ShieldAlert, BookOpen, CheckCircle2 } from 'lucide-react';
import { CHAPTERS, READING_TITLE } from '@/data/planetary';

interface Props {
  locked: boolean;
  onSeal: (progress: number) => void;
}

export default function ReadingLog({ locked, onSeal }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 100);
  };

  useEffect(() => {
    if (locked) return;
    const el = scrollRef.current;
    if (el) el.addEventListener('scroll', onScroll, { passive: true });
    return () => el?.removeEventListener('scroll', onScroll);
  }, [locked]);

  if (locked) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-24 sm:pt-28">
        <div className="glass border-astro-purple/30 flex flex-col items-center p-10 text-center">
          <span className="grid size-20 place-items-center rounded-full border-2 border-astro-purple/50 bg-astro-purple/10 shadow-glow-purple">
            <Lock className="size-9 text-astro-purple" />
          </span>
          <h1 className="mt-6 text-2xl font-extrabold text-white">Archivo Sellado durante la Misión Evaluativa</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            La bitácora quedó sellada al iniciar la evaluación. Podrás volver a consultarla cuando completes el Nivel 7
            en el Simulador de Misión. ¡Mucha suerte, astronauta!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="glass relative overflow-hidden p-6 sm:p-10">
        <div className="absolute -right-20 -top-20 size-56 rounded-full bg-astro-purple/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-astro-purple to-astro-cyan shadow-glow-purple">
              <BookOpen className="size-5 text-white" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">Bitácora de Lectura</p>
              <h1 className="text-lg font-extrabold leading-snug sm:text-2xl">{READING_TITLE}</h1>
            </div>
          </div>

          {/* Scroll-linked progress */}
          <div className="sticky top-20 z-10 mt-5">
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-astro-cyan to-astro-purple transition-[width] duration-150" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-1 text-right text-xs font-bold text-astro-cyan">{progress}% leído</p>
          </div>

          <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-400/10 p-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-300" />
              <p className="text-sm font-semibold leading-relaxed text-amber-200">
                Al finalizar la lectura, la bitácora se sellará automáticamente y no podrás volver a leerla hasta completar las 7 actividades de evaluación.
              </p>
            </div>
          </div>

          {/* Continuous scroll article */}
          <article
            ref={scrollRef}
            onScroll={onScroll}
            className="mt-6 max-h-[55vh] space-y-8 overflow-y-auto rounded-2xl border border-white/10 bg-space-950/60 p-5 [scrollbar-width:thin] sm:p-7"
          >
            {CHAPTERS.map((ch, ci) => (
              <section key={ci}>
                <h2 className="text-lg font-extrabold text-astro-purple sm:text-xl">{ch.title}</h2>
                <div className="mt-3 space-y-4">
                  {ch.paragraphs.map((p, pi) => (
                    <p key={pi} className="text-[15px] leading-[1.7] text-slate-100">
                      {p}
                    </p>
                  ))}
                </div>
                {ci < CHAPTERS.length - 1 && <div className="mt-8 border-t border-white/10" />}
              </section>
            ))}
          </article>

          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-space-900/60 p-4">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 size-4 accent-[#8B5CF6]"
            />
            <span className="text-sm font-semibold text-slate-200">
              Confirmo que leí la bitácora completa y entiendo que se sellará hasta terminar las 7 actividades.
            </span>
          </label>

          <button
            onClick={() => onSeal(progress)}
            disabled={!confirmed}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-4 font-extrabold text-white shadow-glow-purple transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {confirmed ? (
              <>
                <CheckCircle2 className="size-5" /> Sellar Lectura e Iniciar Evaluación
              </>
            ) : (
              'Marca la casilla de confirmación para sellar'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
