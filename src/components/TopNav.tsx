import { Rocket, ClipboardCheck, Globe2, Timer, Layers } from 'lucide-react';

export type ViewId = 'cabina' | 'test' | 'planetas' | 'flashcards' | 'pomodoro';

export const VIEWS: { id: ViewId; label: string; icon: typeof Rocket }[] = [
  { id: 'cabina', label: 'Cabina Principal', icon: Rocket },
  { id: 'test', label: 'Test de Astronauta', icon: ClipboardCheck },
  { id: 'planetas', label: 'Sistema Planetario', icon: Globe2 },
  { id: 'flashcards', label: 'Mis Flashcards', icon: Layers },
  { id: 'pomodoro', label: 'Estación Pomodoro', icon: Timer },
];

interface Props {
  view: ViewId;
  onChange: (v: ViewId) => void;
}

export default function TopNav({ view, onChange }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-space-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button onClick={() => onChange('cabina')} className="flex items-center gap-2 text-left">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-astro-purple to-astro-cyan shadow-glow-purple">
            <Rocket className="size-5 text-white" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Astro<span className="text-gradient">Study</span>
          </span>
        </button>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md">
          {VIEWS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                view === id
                  ? 'bg-gradient-to-r from-astro-purple to-astro-cyan text-white shadow-glow-cyan'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="size-4" />
              <span className="hidden md:inline">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
