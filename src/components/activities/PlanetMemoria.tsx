import { useMemo, useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import { MEMORY_PAIRS } from '@/data/planetary';

interface Props {
  onFinish: (score: number) => void;
}

interface Card {
  id: number;
  pairId: number;
  label: string;
  kind: 'concept' | 'definition';
}

function buildDeck(): Card[] {
  return MEMORY_PAIRS.flatMap((p, i) => [
    { id: i * 2, pairId: i, label: p.concept, kind: 'concept' as const },
    { id: i * 2 + 1, pairId: i, label: p.definition, kind: 'definition' as const },
  ]).sort(() => Math.random() - 0.5);
}

export default function PlanetMemoria({ onFinish }: Props) {
  const [deck, setDeck] = useState<Card[]>(buildDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const done = matched.length === deck.length;
  const score = useMemo(() => {
    if (!done) return 0;
    const perfect = MEMORY_PAIRS.length;
    return Math.max(0, Math.round(100 - (moves - perfect) * 8));
  }, [done, moves]);

  const flip = (id: number) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
    const next = [...flipped, id];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((cid) => deck.find((c) => c.id === cid)!);
      if (a.pairId === b.pairId && a.kind !== b.kind) {
        setMatched((m) => [...m, a.id, b.id]);
        setFlipped([]);
      } else {
        window.setTimeout(() => setFlipped([]), 900);
      }
    }
  };

  const restart = () => {
    setDeck(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-bold text-slate-300">
          Movimientos: <span className="text-astro-cyan">{moves}</span>
        </span>
        <span className="font-bold text-slate-300">
          Pares: <span className="text-astro-cyan">{matched.length / 2}/{MEMORY_PAIRS.length}</span>
        </span>
        <button onClick={restart} className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-slate-300 hover:bg-white/10">
          <RotateCcw className="size-3" /> Reiniciar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {deck.map((card) => {
          const isFaceUp = flipped.includes(card.id) || matched.includes(card.id);
          return (
            <button
              key={card.id}
              onClick={() => flip(card.id)}
              className="group h-36 [perspective:1000px]"
              aria-label={isFaceUp ? card.label : 'Carta boca abajo'}
            >
              <div
                className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
                  isFaceUp ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                <div className="absolute inset-0 grid place-items-center rounded-2xl border border-astro-purple/40 bg-gradient-to-br from-astro-purple/30 to-astro-cyan/20 [backface-visibility:hidden]">
                  <span className="text-3xl">🪐</span>
                </div>
                <div
                  className={`absolute inset-0 flex items-center justify-center rounded-2xl border p-3 text-center text-[11px] font-semibold leading-snug [backface-visibility:hidden] [transform:rotateY(180deg)] sm:text-xs ${
                    matched.includes(card.id)
                      ? 'border-astro-cyan bg-astro-cyan/15 text-astro-cyan'
                      : 'border-white/20 bg-space-900 text-slate-200'
                  }`}
                >
                  {card.label}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {done && (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-astro-cyan/40 bg-astro-cyan/10 p-6 text-center">
          <Trophy className="size-8 text-astro-cyan" />
          <p className="text-lg font-extrabold text-white">¡Constelación completa!</p>
          <p className="text-sm text-slate-300">
            Terminaste en <span className="font-bold text-astro-cyan">{moves} movimientos</span> · Puntaje:{' '}
            <span className="font-bold text-astro-cyan">{score}/100</span>
          </p>
          <button
            onClick={() => onFinish(score)}
            className="rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-2.5 text-sm font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
          >
            Registrar resultado
          </button>
        </div>
      )}
    </div>
  );
}
