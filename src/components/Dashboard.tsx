import { Sparkles, Flame, Award, Globe2, Timer, ArrowRight, ClipboardCheck, Layers } from 'lucide-react';
import type { AstroState } from '@/store/useAstroState';

interface Props {
  state: AstroState;
  onGo: (view: 'test' | 'planetas' | 'pomodoro' | 'flashcards') => void;
}

const CARDS: {
  title: string;
  desc: string;
  icon: typeof Globe2;
  target: 'test' | 'planetas' | 'pomodoro' | 'flashcards';
  ring: string;
}[] = [
  { title: 'Descubrir mi estilo', desc: 'Responde el Test de Astronauta y gana tu insignia de aprendizaje.', icon: ClipboardCheck, target: 'test', ring: 'from-astro-purple/40' },
  { title: 'Explorar planetas', desc: 'Recorrido de 3 días para descubrir tu método ideal.', icon: Globe2, target: 'planetas', ring: 'from-astro-cyan/40' },
  { title: 'Mis Flashcards', desc: 'Crea mazos propios y repásalos en tarjetas giratorias 3D.', icon: Layers, target: 'flashcards', ring: 'from-astro-purple/40' },
  { title: 'Iniciar Pomodoro', desc: 'Enfócate con ciclos y gana Bayas Estelares.', icon: Timer, target: 'pomodoro', ring: 'from-astro-cyan/40' },
];

export default function Dashboard({ state, onGo }: Props) {
  const stats = [
    { icon: Sparkles, label: 'Bayas Estelares', value: state.berries, tint: 'text-astro-purple' },
    { icon: Flame, label: 'Racha de días', value: `${state.streak} día${state.streak === 1 ? '' : 's'}`, tint: 'text-astro-cyan' },
    { icon: Award, label: 'Insignia', value: state.badge ?? 'Sin completar', tint: 'text-amber-300' },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
      <div className="glass relative overflow-hidden p-6 sm:p-10">
        <div className="absolute -right-20 -top-20 size-64 rounded-full bg-astro-purple/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 size-64 rounded-full bg-astro-cyan/20 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-astro-cyan">Cabina Principal</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Bienvenido a bordo, <span className="text-gradient">astronauta</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Tu nave de estudio espacial. Gana Bayas Estelares mientras aprendes y equípale accesorios a tu compañero.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {stats.map(({ icon: Icon, label, value, tint }) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-space-900/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Icon className={`size-4 ${tint}`} />
                  {label}
                </div>
                <p className={`mt-2 text-2xl font-extrabold ${tint}`}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="mb-4 mt-10 text-lg font-bold text-slate-200">Acceso rápido</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map(({ title, desc, icon: Icon, target, ring }) => (
          <button
            key={title}
            onClick={() => onGo(target)}
            className="glass group relative overflow-hidden p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-astro-cyan/40 hover:shadow-glow-cyan"
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${ring} to-transparent`} />
            <span className="grid size-11 place-items-center rounded-xl bg-white/5 text-astro-cyan transition group-hover:scale-110">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-4 font-bold">{title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-astro-purple transition group-hover:gap-2">
              Ir <ArrowRight className="size-3.5" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
