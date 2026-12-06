import { useEffect, useRef, useState } from 'react';
import { Volume2, Radar, Pause, Trophy } from 'lucide-react';
import { RADAR_REPORT } from '@/data/planetary';

interface Props {
  onFinish: (score: number) => void;
}

export default function PlanetRadar({ onFinish }: Props) {
  const [supported, setSupported] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [caught, setCaught] = useState<number[]>([]);
  const [falsePositives, setFalsePositives] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const falseCount = RADAR_REPORT.filter((s) => s.isFalse).length;
  const caughtAll = caught.length >= falseCount;
  const allVisible = visibleCount >= RADAR_REPORT.length;

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const speak = () => {
    const text = RADAR_REPORT.map((s, i) => `Afirmación ${i + 1}. ${s.text}`).join(' ');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES';
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utterRef.current = u;
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  const stop = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const detect = () => {
    const current = visibleCount;
    if (current >= RADAR_REPORT.length) return;
    const statement = RADAR_REPORT[current];
    if (statement.isFalse) {
      setCaught((c) => [...c, current]);
      setFalsePositives((f) => (f.includes(current) ? f : [...f, current]));
    }
    setVisibleCount((v) => v + 1);
  };

  const score = Math.round((caught.length / falseCount) * 100);

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-astro-cyan/40 bg-astro-cyan/10 p-6 text-center">
        <Trophy className="size-8 text-astro-cyan" />
        <p className="text-lg font-extrabold text-white">
          Radar completado: {caught.length} de {falseCount} anomalías detectadas
        </p>
        <p className="text-sm text-slate-300">
          Puntaje de escucha activa: <span className="font-bold text-astro-cyan">{score}/100</span>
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-astro-cyan">Reporte narrado de la misión</p>
        <span className="rounded-full border border-astro-purple/40 bg-astro-purple/10 px-3 py-1 text-xs font-bold text-purple-200">
          Anomalías detectadas: {caught.length}/{falseCount}
        </span>
      </div>

      <h3 className="mt-2 text-lg font-extrabold text-white">Escucha con atención y presiona "¡Detectar Error!" cuando escuches una inconsistencia.</h3>

      {!supported && (
        <p className="mt-3 rounded-xl border border-amber-400/30 bg-amber-400/5 p-3 text-xs font-semibold text-amber-200">
          Tu navegador no soporta narración por voz; el reporte se muestra como texto sincronizado.
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        {!speaking ? (
          <button
            onClick={speak}
            disabled={!supported || caughtAll}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-5 py-2.5 text-sm font-extrabold text-white shadow-glow-purple transition hover:brightness-110 disabled:opacity-40"
          >
            <Volume2 className="size-4" /> {supported ? 'Narrar reporte' : 'Narración no disponible'}
          </button>
        ) : (
          <button
            onClick={stop}
            className="inline-flex items-center gap-2 rounded-full border border-rose-400/50 bg-rose-400/10 px-5 py-2.5 text-sm font-extrabold text-rose-300 transition hover:bg-rose-400/20"
          >
            <Pause className="size-4" /> Detener
          </button>
        )}
        <button
          onClick={detect}
          disabled={caughtAll || allVisible}
          className="inline-flex items-center gap-2 rounded-full border-2 border-astro-cyan bg-astro-cyan/10 px-5 py-2.5 text-sm font-extrabold text-astro-cyan transition hover:bg-astro-cyan hover:text-space-950 active:scale-95 disabled:opacity-40"
        >
          <Radar className="size-4" /> ¡Detectar Error!
        </button>
      </div>

      <div className="mt-6 space-y-3">
        {RADAR_REPORT.slice(0, visibleCount).map((s, i) => (
          <div
            key={i}
            className={`rounded-xl border p-4 text-sm leading-relaxed transition ${
              falsePositives.includes(i)
                ? 'border-astro-cyan bg-astro-cyan/10 text-astro-cyan'
                : s.isFalse
                  ? 'border-rose-400/50 bg-rose-400/10 text-rose-300'
                  : 'border-white/10 bg-space-900/60 text-slate-300'
            }`}
          >
            <span className="mr-2 font-extrabold">Afirmación {i + 1}:</span>
            {s.text}
            {(falsePositives.includes(i) || (!speaking && allVisible && s.isFalse)) && (
              <span className="mt-1 block text-xs font-bold uppercase tracking-wider">
                {falsePositives.includes(i) ? 'Anomalía detectada a tiempo' : 'Anomalía no detectada (dato falso)'}
              </span>
            )}
          </div>
        ))}
      </div>

      {allVisible && (
        <button
          onClick={() => setFinished(true)}
          className="mt-6 w-full rounded-full bg-gradient-to-r from-astro-purple to-astro-cyan px-6 py-3 font-extrabold text-white shadow-glow-purple transition hover:brightness-110"
        >
          Finalizar misión evaluativa
        </button>
      )}
    </div>
  );
}
