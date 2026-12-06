import { useState } from 'react';
import { Layers, Plus, Trash2, RotateCcw, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { useFlashcards } from '@/store/usePlanetaryState';

export default function Flashcards() {
  const { cards, addCard, removeCard } = useFlashcards();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [studyIndex, setStudyIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const hasCards = cards.length > 0;
  const current = cards[studyIndex % Math.max(cards.length, 1)];

  const submit = () => {
    if (!front.trim() || !back.trim()) return;
    addCard(front.trim(), back.trim());
    setFront('');
    setBack('');
  };

  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="glass relative overflow-hidden p-6 sm:p-10">
        <div className="absolute -right-20 -top-20 size-56 rounded-full bg-astro-cyan/15 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-astro-purple to-astro-cyan shadow-glow-purple">
              <Layers className="size-5 text-white" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">Mis Flashcards</p>
              <h1 className="text-lg font-extrabold sm:text-2xl">Crea y repasa tus propios mazos</h1>
            </div>
          </div>

          {/* Creation form */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-space-900/60 p-5">
            <p className="flex items-center gap-2 text-sm font-extrabold text-white">
              <Plus className="size-4 text-astro-cyan" /> Nueva tarjeta
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Concepto / Pregunta</label>
                <textarea
                  value={front}
                  onChange={(e) => setFront(e.target.value)}
                  rows={3}
                  placeholder="¿Qué es la zona habitable?"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-space-950/70 p-3 text-sm text-slate-200 outline-none transition focus:border-astro-cyan"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Definición / Respuesta</label>
                <textarea
                  value={back}
                  onChange={(e) => setBack(e.target.value)}
                  rows={3}
                  placeholder="El rango de distancia donde un planeta puede mantener agua líquida en superficie."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-space-950/70 p-3 text-sm text-slate-200 outline-none transition focus:border-astro-cyan"
                />
              </div>
            </div>
            <button
              onClick={submit}
              disabled={!front.trim() || !back.trim()}
              className="mt-4 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-2.5 text-sm font-extrabold text-white shadow-glow-purple transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Agregar al mazo
            </button>
          </div>

          {/* Study mode */}
          {hasCards ? (
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="flex items-center gap-2 text-sm font-extrabold text-white">
                  <GraduationCap className="size-4 text-astro-purple" /> Modo repaso
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setFlipped(false);
                      setStudyIndex((i) => (i - 1 + cards.length) % cards.length);
                    }}
                    className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <span className="min-w-16 text-center text-xs font-bold text-slate-400">
                    {(studyIndex % cards.length) + 1} / {cards.length}
                  </span>
                  <button
                    onClick={() => {
                      setFlipped(false);
                      setStudyIndex((i) => (i + 1) % cards.length);
                    }}
                    className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10"
                    aria-label="Siguiente"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                  <button
                    onClick={() => {
                      setFlipped(false);
                      setStudyIndex(Math.floor(Math.random() * cards.length));
                    }}
                    className="grid size-9 place-items-center rounded-full border border-astro-purple/40 bg-astro-purple/10 text-purple-300 transition hover:bg-astro-purple/20"
                    aria-label="Tarjeta al azar"
                  >
                    <RotateCcw className="size-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => setFlipped((f) => !f)}
                className="group h-56 w-full [perspective:1200px]"
                aria-label="Girar tarjeta"
              >
                <div
                  className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
                    flipped ? '[transform:rotateY(180deg)]' : ''
                  }`}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-astro-purple/50 bg-gradient-to-br from-space-800 to-space-900 p-6 [backface-visibility:hidden] shadow-glow-purple">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">Concepto / Pregunta</span>
                    <p className="mt-3 text-center text-lg font-extrabold leading-snug text-white sm:text-xl">{current?.front}</p>
                    <span className="mt-4 text-xs text-slate-500 group-hover:text-astro-cyan">Toca para ver la respuesta</span>
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-astro-cyan/50 bg-gradient-to-br from-space-900 to-space-950 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-glow-cyan">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-astro-cyan">Definición / Respuesta</span>
                    <p className="mt-3 text-center text-base font-semibold leading-relaxed text-slate-100 sm:text-lg">{current?.back}</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  removeCard(current.id);
                  setFlipped(false);
                  setStudyIndex(0);
                }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-rose-400"
              >
                <Trash2 className="size-3.5" /> Eliminar esta tarjeta
              </button>
            </div>
          ) : (
            <p className="mt-8 rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-slate-500">
              Tu mazo está vacío. Crea tu primera tarjeta arriba y aparecerá aquí para repasarla.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
