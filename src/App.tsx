import { useCallback, useState } from 'react';
import TopNav, { type ViewId } from '@/components/TopNav';
import StarField from '@/components/StarField';
import Dashboard from '@/components/Dashboard';
import PomodoroStation from '@/components/PomodoroStation';
import AstronautTest from '@/components/AstronautTest';
import PlanetarySystem from '@/components/PlanetarySystem';
import Flashcards from '@/components/Flashcards';
import { useAstroState } from '@/store/useAstroState';
import { usePlanetaryState } from '@/store/usePlanetaryState';
import type { PlanetId } from '@/data/planets';

export default function App() {
  const [view, setView] = useState<ViewId>('cabina');
  const { state, completeFocus, completeTest, buyAccessory, toggleEquip, addBerries } = useAstroState();
  const planetary = usePlanetaryState();

  const go = (target: 'test' | 'planetas' | 'pomodoro' | 'flashcards') => {
    setView(target);
  };

  const handleFinishMission = useCallback(() => {
    if (!planetary.state.finalBonus) addBerries(50);
  }, [planetary.state.finalBonus, addBerries]);

  return (
    <div className="flex min-h-screen flex-col">
      <StarField />
      <TopNav view={view} onChange={setView} />

      <main>
        {view === 'cabina' && <Dashboard state={state} onGo={go} />}
        {view === 'test' && <AstronautTest state={state} onCompleteTest={completeTest} onGoPlanetas={() => setView('planetas')} />}
        {view === 'planetas' && (
          <PlanetarySystem
            state={planetary.state}
            onSeal={planetary.sealReading}
            onCompleteActivity={planetary.completeActivity}
            onAdvanceClock={planetary.advanceClock}
            onFinishMission={handleFinishMission}
            onReset={planetary.resetMission}
          />
        )}
        {view === 'flashcards' && <Flashcards />}
        {view === 'pomodoro' && (
          <PomodoroStation
            state={state}
            onCompleteFocus={completeFocus}
            onBuy={buyAccessory}
            onToggleEquip={toggleEquip}
          />
        )}
      </main>

      <footer className="mt-auto border-t border-white/10 px-4 py-8">
        <div className="mx-auto max-w-3xl space-y-2 text-center">
          <p className="text-xs leading-relaxed text-slate-300">
            Nota de la estación: Los resultados del Test de Astronauta y del Sistema Planetario se basan en pruebas
            prácticas de retención y preferencias de aprendizaje con fines educativos; no sustituyen una valoración
            médica o psicopedagógica profesional.
          </p>
          <p className="text-xs leading-relaxed text-slate-400">
            Aviso metodológico: AstroStudy es una herramienta educativa y de autoexploración diseñada para identificar
            estrategias de estudio mediante ejercicios prácticos. Sus resultados tienen fines exclusivamente
            pedagógicos y no constituyen un diagnóstico médico, psicológico ni neuropsicológico.
          </p>
        </div>
      </footer>
    </div>
  );
}
