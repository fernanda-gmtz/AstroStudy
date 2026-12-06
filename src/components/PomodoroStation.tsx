import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, ShoppingBag, Sparkles, Check, X } from 'lucide-react';
import SpaceBear, { type BearAccessories } from '@/components/SpaceBear';
import { ACCESSORIES, type AccessoryId, type AstroState } from '@/store/useAstroState';

type ModeId = 'focus' | 'short' | 'deep';

const MODES: Record<ModeId, { label: string; minutes: number }> = {
  focus: { label: 'Enfoque', minutes: 25 },
  short: { label: 'Descanso Corto', minutes: 5 },
  deep: { label: 'Sesión Profunda', minutes: 50 },
};

interface Props {
  state: AstroState;
  onCompleteFocus: () => void;
  onBuy: (id: AccessoryId) => boolean;
  onToggleEquip: (id: AccessoryId) => void;
}

export default function PomodoroStation({ state, onCompleteFocus, onBuy, onToggleEquip }: Props) {
  const [mode, setMode] = useState<ModeId>('focus');
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.minutes * 60);
  const [running, setRunning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [shopOpen, setShopOpen] = useState(false);
  const tickRef = useRef<number | null>(null);

  const total = MODES[mode].minutes * 60;
  const progress = 1 - secondsLeft / total;

  useEffect(() => {
    if (!running) return;
    tickRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(tickRef.current ?? undefined);
          setRunning(false);
          if (mode === 'focus') {
            onCompleteFocus();
            setToast('¡Ciclo completado! +10 Bayas Estelares');
          } else {
            setToast('Descanso terminado, ¡de vuelta al enfoque!');
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (tickRef.current) window.clearInterval(tickRef.current);
    };
  }, [running, mode, onCompleteFocus]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const pickMode = (id: ModeId) => {
    setMode(id);
    setRunning(false);
    setSecondsLeft(MODES[id].minutes * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const bearMode: 'awake' | 'sleepy' = running && mode === 'focus' ? 'awake' : 'sleepy';
  const accessories: BearAccessories = {
    scarf: state.equipped.includes('scarf'),
    sunglasses: state.equipped.includes('sunglasses'),
    goldensuit: state.equipped.includes('goldensuit'),
    antenna: state.equipped.includes('antenna'),
  };

  const ringColor = mode === 'focus' ? '#8B5CF6' : '#06B6D4';
  const R = 118;
  const CIRC = 2 * Math.PI * R;

  const orbitPlanets = useMemo(
    () => [
      { angle: 0, r: 5, color: '#67E8F9' },
      { angle: 150, r: 4, color: '#C4B5FD' },
    ],
    [],
  );

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">Estación Pomodoro</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
            Órbita de <span className="text-gradient">concentración</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass flex items-center gap-2 px-4 py-2 text-sm font-bold">
            <Sparkles className="size-4 text-astro-purple" fill="currentColor" />
            {state.berries} <span className="font-medium text-slate-400">Bayas</span>
          </div>
          <button
            onClick={() => setShopOpen(true)}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-astro-purple to-astro-cyan px-4 py-2 text-sm font-bold text-white shadow-glow-purple transition hover:brightness-110"
          >
            <ShoppingBag className="size-4" /> Tienda Estelar
          </button>
        </div>
      </div>

      <div className="relative grid gap-6">
        {/* Timer panel */}
        <div className="glass relative flex flex-col items-center overflow-hidden p-6 sm:p-10">
          <div className="absolute -left-20 top-1/3 size-56 rounded-full bg-astro-purple/10 blur-3xl" />
          <div className="absolute -right-16 bottom-0 size-56 rounded-full bg-astro-cyan/10 blur-3xl" />

          <div className="relative z-10 flex gap-2 rounded-full border border-white/10 bg-white/5 p-1">
            {(Object.keys(MODES) as ModeId[]).map((id) => (
              <button
                key={id}
                onClick={() => pickMode(id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition sm:px-4 sm:text-sm ${
                  mode === id ? 'bg-gradient-to-r from-astro-purple to-astro-cyan text-white' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {MODES[id].label} ({MODES[id].minutes} min)
              </button>
            ))}
          </div>

          {/* Orbit timer */}
          <div className="relative my-8 aspect-square w-64 sm:w-80">
            <svg viewBox="0 0 280 280" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="140" cy="140" r={R} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
              <circle
                cx="140"
                cy="140"
                r={R}
                stroke={ringColor}
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={CIRC}
                strokeDashoffset={CIRC * (1 - progress)}
                style={{ transition: 'stroke-dashoffset 0.6s linear', filter: `drop-shadow(0 0 8px ${ringColor})` }}
              />
              <ellipse cx="140" cy="140" rx="140" ry="44" stroke="rgba(255,255,255,0.06)" strokeWidth="2" fill="none" />
              {orbitPlanets.map((p, i) => (
                <circle
                  key={i}
                  cx={140 + R * Math.cos((p.angle * Math.PI) / 180)}
                  cy={140 + R * Math.sin((p.angle * Math.PI) / 180)}
                  r={p.r}
                  fill={p.color}
                  opacity="0.9"
                />
              ))}
            </svg>

            <div className="absolute inset-[14%] grid place-items-center">
              <SpaceBear mode={bearMode} accessories={accessories} />
            </div>
          </div>

          <p className="z-10 font-mono text-5xl font-extrabold tabular-nums tracking-widest sm:text-6xl">
            <span className={running && secondsLeft <= 10 ? 'text-rose-400' : ''}>{mm}:{ss}</span>
          </p>

          <div className="z-10 mt-6 flex items-center gap-3">
            <button
              onClick={() => setRunning((r) => !r)}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-7 py-3 font-bold text-white shadow-glow-purple transition hover:brightness-110 active:scale-95"
            >
              {running ? <Pause className="size-5" /> : <Play className="size-5" fill="currentColor" />}
              {running ? 'Pausar' : secondsLeft < total ? 'Reanudar' : 'Iniciar'}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(total);
              }}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-bold text-slate-200 transition hover:bg-white/10 active:scale-95"
            >
              <RotateCcw className="size-4" /> Reiniciar
            </button>
          </div>
        </div>

        {/* Shop modal */}
        {shopOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-space-950/80 backdrop-blur-sm" onClick={() => setShopOpen(false)} />
            <div className="glass relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto border-astro-purple/40 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-extrabold uppercase tracking-wider text-white">
                    <ShoppingBag className="size-4 text-astro-cyan" /> Tienda Estelar
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">Canjea tus Bayas Estelares por accesorios equipables al instante.</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 rounded-full border border-astro-purple/40 bg-astro-purple/15 px-3 py-1 text-sm font-extrabold text-purple-200">
                    <Sparkles className="size-3.5" fill="currentColor" /> {state.berries}
                  </span>
                  <button onClick={() => setShopOpen(false)} className="grid size-8 place-items-center rounded-full border border-white/15 text-slate-400 transition hover:bg-white/10 hover:text-white" aria-label="Cerrar tienda">
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {(Object.keys(ACCESSORIES) as AccessoryId[]).map((id) => {
                  const item = ACCESSORIES[id];
                  const owned = state.ownedAccessories.includes(id);
                  const equipped = state.equipped.includes(id);
                  const affordable = state.berries >= item.cost;
                  return (
                    <li key={id} className="flex items-center gap-4 rounded-xl border border-white/10 bg-space-900/70 p-3.5 transition hover:border-astro-cyan/40">
                      {/* Mini preview drawn on the bear */}
                      <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-astro-cyan/30 bg-space-950/80">
                        <svg viewBox="0 0 240 240" className="size-11">
                          <SpaceBearPreview id={id} />
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-extrabold text-white">{item.name}</p>
                        <p className="text-xs font-bold text-astro-purple">{item.cost} Bayas Estelares</p>
                      </div>
                      {owned ? (
                        equipped ? (
                          <button
                            onClick={() => onToggleEquip(id)}
                            className="inline-flex items-center gap-1 rounded-full border border-astro-cyan/50 bg-astro-cyan/15 px-3 py-1.5 text-xs font-extrabold text-astro-cyan transition hover:bg-astro-cyan/25"
                          >
                            <Check className="size-3.5" /> Quitar
                          </button>
                        ) : (
                          <button
                            onClick={() => onToggleEquip(id)}
                            className="rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:brightness-110"
                          >
                            Equipar
                          </button>
                        )
                      ) : (
                        <button
                          onClick={() => {
                            if (onBuy(id)) setToast(`¡${item.name} canjeado y equipado!`);
                          }}
                          disabled={!affordable}
                          className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-3.5 py-1.5 text-xs font-extrabold text-white transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {affordable ? 'Canjear' : `${item.cost} Bayas`}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-float-soft rounded-2xl border border-astro-cyan/40 bg-space-900/90 px-5 py-3 text-sm font-bold text-astro-cyan shadow-glow-cyan backdrop-blur-xl">
          {toast}
        </div>
      )}
    </section>
  );
}

function SpaceBearPreview({ id }: { id: AccessoryId }) {
  return (
    <g>
      <circle cx="82" cy="86" r="17" fill="#2E3A67" />
      <circle cx="158" cy="86" r="17" fill="#2E3A67" />
      <ellipse cx="120" cy="108" rx="55" ry="46" fill="#2E3A67" />
      <ellipse cx="120" cy="182" rx="50" ry="38" fill="#2E3A67" />
      <ellipse cx="120" cy="120" rx="37" ry="28" fill="#F5E3CB" />
      <ellipse cx="120" cy="188" rx="32" ry="25" fill="#F5E3CB" />
      {id === 'scarf' && (
        <path d="M78 148 Q120 166 162 148" stroke="url(#scarfGrad)" strokeWidth="12" strokeLinecap="round" fill="none" />
      )}
      {id === 'sunglasses' && (
        <g>
          <rect x="88" y="97" width="28" height="17" rx="8" fill="#111827" stroke="#06B6D4" strokeWidth="1.5" />
          <rect x="124" y="97" width="28" height="17" rx="8" fill="#111827" stroke="#06B6D4" strokeWidth="1.5" />
        </g>
      )}
      {id === 'goldensuit' && (
        <path d="M92 168 Q120 156 148 168 L148 200 Q120 214 92 200 Z" fill="url(#goldenGrad)" stroke="#B45309" strokeWidth="2" />
      )}
      {id === 'antenna' && (
        <g>
          <line x1="120" y1="52" x2="120" y2="22" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="120" cy="16" r="7" fill="#8B5CF6" />
        </g>
      )}
      <circle cx="120" cy="96" r="76" fill="url(#helmetGlass)" stroke="rgba(103,232,249,0.65)" strokeWidth="3.5" />
      <path d="M76 152 Q120 172 164 152" stroke="url(#helmetRim)" strokeWidth="9" strokeLinecap="round" fill="none" />
    </g>
  );
}
