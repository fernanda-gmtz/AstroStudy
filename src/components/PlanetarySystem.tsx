import { useEffect, useMemo, useState } from 'react';
import {
  Lock, PlayCircle, CheckCircle2, Sparkles, Trophy, Globe2, Eye, Headphones, BookMarked, Hand,
  Timer, Rocket, RotateCcw, Zap, Brain, Radar as RadarIcon,
} from 'lucide-react';
import { PLANETS, DAY_LABELS, unlockTimeFor, msToNextUnlock, type PlanetId } from '@/data/planets';
import ReadingLog from '@/components/ReadingLog';
import PlanetMemoria from '@/components/activities/PlanetMemoria';
import PlanetQuiz from '@/components/activities/PlanetQuiz';
import PlanetAgujero from '@/components/activities/PlanetAgujero';
import PlanetFeynman from '@/components/activities/PlanetFeynman';
import PlanetConstelacion from '@/components/activities/PlanetConstelacion';
import PlanetRadar from '@/components/activities/PlanetRadar';
import PlanetSimulador from '@/components/activities/PlanetSimulador';
import type { PlanetaryState } from '@/store/usePlanetaryState';

const PLANET_GRADIENTS = [
  'from-cyan-400 to-blue-600',
  'from-fuchsia-400 to-purple-600',
  'from-emerald-400 to-teal-600',
  'from-rose-400 to-red-600',
  'from-amber-400 to-orange-600',
  'from-sky-400 to-indigo-600',
  'from-violet-400 to-fuchsia-600',
];

const LEVEL_ICONS = [Eye, Headphones, Zap, RadarIcon, Brain, BookMarked, Rocket];

interface Props {
  state: PlanetaryState;
  onSeal: (progress: number) => void;
  onCompleteActivity: (id: PlanetId, score: number) => void;
  onAdvanceClock: (ms: number) => void;
  onFinishMission: () => void;
  onReset: () => void;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (d > 0) return `${d}d ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function PlanetarySystem({ state, onSeal, onCompleteActivity, onAdvanceClock, onFinishMission, onReset }: Props) {
  const [active, setActive] = useState<PlanetId | 'final' | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const missionDone = state.completedAt['simulador'] !== undefined;

  const completionDates = useMemo(() => PLANETS.map((p) => state.completedAt[p.id] ?? null), [state.completedAt]);

  const planetStatus = PLANETS.map((p, i) => {
    const completed = completionDates[i] !== null;
    const unlockAt = unlockTimeFor(i, state.sealedAt ?? 0, state.clockOffset, completionDates);
    const locked = !completed && now < unlockAt;
    return { ...p, index: i, completed, locked, available: !completed && !locked, unlockAt };
  });

  const completedCount = planetStatus.filter((p) => p.completed).length;
  const missionProgress = Math.round((completedCount / PLANETS.length) * 100);

  const nextJump = missionDone || !state.sealedAt ? null : msToNextUnlock(now, state.sealedAt, state.clockOffset, completionDates);

  const handleFinishActivity = (id: PlanetId, score: number) => {
    onCompleteActivity(id, score);
    setActive(null);
    if (id === 'simulador') {
      onUnsealAndFinish();
    }
  };

  const onUnsealAndFinish = () => {
    onFinishMission();
  };

  if (!state.sealedAt && !missionDone) {
    return <ReadingLog locked={false} onSeal={onSeal} />;
  }

  if (active === 'final') {
    return <FinalDiagnosis state={state} onBack={() => setActive(null)} onReset={onReset} />;
  }

  if (activePlanetSafe(active)) {
    const planet = planetStatus.find((p) => p.id === active)!;
    return (
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
        <button
          onClick={() => setActive(null)}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-slate-400 transition hover:text-astro-cyan"
        >
          ← Volver al mapa planetario
        </button>
        <div className="glass relative overflow-hidden p-6 sm:p-10">
          <div className="absolute -right-20 -top-20 size-56 rounded-full bg-astro-purple/20 blur-3xl" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">
                Nivel {planet.level} · Método: {planet.method}
              </p>
              <span className="rounded-full border border-astro-purple/40 bg-astro-purple/15 px-2.5 py-0.5 text-[11px] font-extrabold text-purple-200">
                {planet.difficulty}
              </span>
            </div>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{planet.name}</h1>
            <div className="mt-6">
              {planet.id === 'memoria' && <PlanetMemoria onFinish={(s) => handleFinishActivity('memoria', s)} />}
              {planet.id === 'quiz' && <PlanetQuiz onFinish={(s) => handleFinishActivity('quiz', s)} />}
              {planet.id === 'constelacion' && <PlanetConstelacion onFinish={(s) => handleFinishActivity('constelacion', s)} />}
              {planet.id === 'radar' && <PlanetRadar onFinish={(s) => handleFinishActivity('radar', s)} />}
              {planet.id === 'feynman' && <PlanetFeynman onFinish={(s) => handleFinishActivity('feynman', s)} />}
              {planet.id === 'agujero' && <PlanetAgujero onFinish={(s) => handleFinishActivity('agujero', s)} />}
              {planet.id === 'simulador' && <PlanetSimulador onFinish={(s) => handleFinishActivity('simulador', s)} />}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const days: (1 | 2 | 3)[] = [1, 2, 3];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="glass relative overflow-hidden p-6 sm:p-8">
        <div className="absolute -left-16 -top-16 size-52 rounded-full bg-astro-purple/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">
              <Globe2 className="size-4" /> Sistema Planetario
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Recorrido de <span className="text-gradient">3 días</span> · 7 niveles
            </h1>
            <p className="mt-1 max-w-lg text-sm text-slate-400">
              Cada nivel se desbloquea al cumplirse su lapso desde el anterior. Mide con qué método retienes mejor la misma lectura.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            {nextJump !== null && nextJump > 0 && (
              <button
                onClick={() => onAdvanceClock(nextJump)}
                title="Adelantar al siguiente lapso"
                aria-label="Adelantar al siguiente lapso"
                className="group grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-slate-500 transition hover:border-astro-cyan/60 hover:text-astro-cyan"
              >
                <Rocket className="size-4" />
              </button>
            )}
            <div className="flex items-center gap-2 text-sm font-bold">
              <Sparkles className="size-4 text-astro-purple" fill="currentColor" />
              {state.finalBonus ? 'Bonus de misión reclamado (+50)' : 'Bonus final: +50 Bayas'}
            </div>
          </div>
        </div>

        <div className="relative mt-6">
          <div className="mb-1.5 flex justify-between text-xs font-bold text-slate-400">
            <span>Progreso de la misión</span>
            <span className="text-astro-cyan">{missionProgress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-astro-cyan to-astro-purple transition-all duration-500" style={{ width: `${missionProgress}%` }} />
          </div>
        </div>
      </div>

      {days.map((day) => {
        const dayPlanets = planetStatus.filter((p) => p.day === day);
        return (
          <div key={day} className="mt-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-full border border-astro-purple/50 bg-astro-purple/15 px-4 py-1.5 text-sm font-extrabold text-purple-200">
                {DAY_LABELS[day]}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-astro-purple/50 to-transparent" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dayPlanets.map((p) => {
                const Icon = LEVEL_ICONS[p.index];
                const score = state.scores[p.id];
                return (
                  <button
                    key={p.id}
                    onClick={() => p.available && setActive(p.id)}
                    disabled={!p.available}
                    className={`glass group relative overflow-hidden border p-5 text-left transition-all duration-300 ${
                      p.available
                        ? 'border-astro-purple/50 hover:-translate-y-1 hover:border-astro-cyan/60 hover:shadow-glow-cyan'
                        : 'cursor-not-allowed opacity-70'
                    }`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${PLANET_GRADIENTS[p.index]} to-transparent`} />
                    <div className="flex items-start justify-between gap-2">
                      <span className={`grid size-12 place-items-center rounded-2xl bg-gradient-to-br ${PLANET_GRADIENTS[p.index]} shadow-glow-purple transition group-hover:scale-110`}>
                        <Icon className="size-6 text-white" />
                      </span>
                      {p.completed ? (
                        <CheckCircle2 className="size-5 text-emerald-400" />
                      ) : p.locked ? (
                        <Lock className="size-5 text-slate-500" />
                      ) : (
                        <PlayCircle className="size-5 text-astro-cyan" />
                      )}
                    </div>

                    <p className="mt-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                      Nivel {p.level} · {p.difficulty}
                    </p>
                    <h3 className="mt-0.5 font-extrabold text-white">{p.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{p.description}</p>

                    <div className="mt-3">
                      {p.completed ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-extrabold text-emerald-300">
                          <Trophy className="size-3.5" /> {score}/100
                        </span>
                      ) : p.locked ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-astro-cyan/40 bg-astro-cyan/10 px-3 py-1 font-mono text-xs font-extrabold text-astro-cyan">
                          <Timer className="size-3.5" /> {formatCountdown(p.unlockAt - now)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-astro-cyan/15 px-3 py-1 text-xs font-extrabold text-astro-cyan">
                          <PlayCircle className="size-3.5" /> Disponible ahora
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {missionDone && (
        <div className="glass mt-8 border-astro-purple/40 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-astro-purple">
                <Trophy className="size-4" fill="currentColor" /> Diagnóstico comparativo final
              </p>
              <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Tu método ideal, comprobado en 3 días</h2>
            </div>
            <button
              onClick={() => setActive('final')}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-5 py-2.5 text-sm font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
            >
              Ver tablero comparativo
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function activePlanetSafe(id: PlanetId | 'final' | null): id is PlanetId {
  return id !== null && id !== 'final';
}

function FinalDiagnosis({ state, onBack, onReset }: { state: PlanetaryState; onBack: () => void; onReset: () => void }) {
  const results = PLANETS.map((p) => ({ ...p, score: state.scores[p.id] ?? 0 }));
  const best = results.reduce((a, b) => (b.score > a.score ? b : a), results[0]);
  const max = Math.max(...results.map((r) => r.score), 1);

  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <button onClick={onBack} className="mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-slate-400 transition hover:text-astro-cyan">
        ← Volver al mapa planetario
      </button>

      <div className="glass relative overflow-hidden p-6 sm:p-10">
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-astro-purple/25 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-astro-cyan/20 blur-3xl" />
        <div className="relative">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.35em] text-astro-cyan">
            <Trophy className="size-4" fill="currentColor" /> Diagnóstico comparativo
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Tu método ganador: <span className="text-gradient">{best.name}</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Con la misma lectura, retuviste mejor usando <span className="font-bold text-astro-cyan">{best.method}</span>. Integra este método en tus sesiones Pomodoro para maximizar tu memoria a largo plazo.
          </p>

          <div className="mt-8 space-y-4">
            {results.map((r, i) => (
              <div key={r.id} className="flex items-center gap-4">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${PLANET_GRADIENTS[i]} text-sm font-extrabold text-white`}>
                  {r.level}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-sm font-bold">
                    <span className={r.id === best.id ? 'text-astro-cyan' : 'text-slate-200'}>
                      {r.name} <span className="ml-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{r.difficulty}</span>
                    </span>
                    <span className={r.id === best.id ? 'text-astro-cyan' : 'text-slate-400'}>{r.score}/100</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${PLANET_GRADIENTS[i]} transition-all duration-700`}
                      style={{ width: `${(r.score / max) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Método: {r.method} · Día {r.day}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onReset}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-bold text-slate-400 transition hover:border-rose-400/50 hover:text-rose-300"
          >
            <RotateCcw className="size-3.5" /> Reiniciar misión completa (borra bitácora y puntajes)
          </button>
        </div>
      </div>
    </section>
  );
}
