export type PlanetId =
  | 'memoria'
  | 'quiz'
  | 'constelacion'
  | 'radar'
  | 'feynman'
  | 'agujero'
  | 'simulador';

export type Difficulty = 'Básico' | 'Básico/Medio' | 'Medio' | 'Medio/Alto' | 'Alto' | 'Experto' | 'Maestro';

export interface PlanetActivity {
  id: PlanetId;
  day: 1 | 2 | 3;
  level: number;
  difficulty: Difficulty;
  name: string;
  method: string;
  description: string;
  /** Milliseconds after the previous activity's completion. */
  unlockAfterMs: number;
}

export const PLANETS: PlanetActivity[] = [
  { id: 'memoria', day: 1, level: 1, difficulty: 'Básico', name: 'Planeta Memoria', method: 'Visual-asociativa', description: 'Memorama de 6 pares concepto-definición con giro 3D.', unlockAfterMs: 0 },
  { id: 'quiz', day: 1, level: 2, difficulty: 'Básico/Medio', name: 'Estación Quiz', method: 'Reconocimiento', description: 'Trivia de 6 preguntas con retroalimentación inmediata.', unlockAfterMs: 20 * 60 * 1000 },
  { id: 'constelacion', day: 1, level: 3, difficulty: 'Medio', name: 'Constelación Lógica', method: 'Estructura', description: 'Ordena secuencialmente 5 etapas del proceso.', unlockAfterMs: 45 * 60 * 1000 },
  { id: 'radar', day: 1, level: 4, difficulty: 'Medio/Alto', name: 'Radar Auditivo', method: 'Escucha activa', description: 'Detecta los 2 datos falsos en un reporte narrado.', unlockAfterMs: 60 * 60 * 1000 },
  { id: 'feynman', day: 2, level: 5, difficulty: 'Alto', name: 'Nebulosa Feynman', method: 'Síntesis', description: 'Explica con tus palabras y marca los puntos clave incluidos.', unlockAfterMs: 24 * 60 * 60 * 1000 },
  { id: 'agujero', day: 2, level: 6, difficulty: 'Experto', name: 'Agujero Negro', method: 'Active Recall', description: '5 preguntas de respuesta corta con autoevaluación en dos pasos.', unlockAfterMs: 2 * 60 * 60 * 1000 },
  { id: 'simulador', day: 3, level: 7, difficulty: 'Maestro', name: 'Simulador de Misión', method: 'Transferencia', description: '3 casos prácticos de decisión sobre habitabilidad planetaria.', unlockAfterMs: 24 * 60 * 60 * 1000 },
];

export const DAY_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Día 1 · Consolidación Inicial',
  2: 'Día 2 · Retención tras el Sueño',
  3: 'Día 3 · Transferencia Real',
};

/** Unlock time for planet i: seal time (or previous completion) + interval, adjusted by the clock offset. */
export function unlockTimeFor(index: number, sealedAt: number, clockOffset: number, completedAt: number[]): number {
  const base = index === 0 ? sealedAt : completedAt[index - 1] ?? sealedAt;
  return base + PLANETS[index].unlockAfterMs + clockOffset;
}

/** How far ahead the clock must jump for the next pending activity to unlock. */
export function msToNextUnlock(now: number, sealedAt: number, clockOffset: number, completedAt: number[]): number | null {
  for (let i = 0; i < PLANETS.length; i++) {
    if (completedAt[i] !== undefined) continue;
    const unlockAt = unlockTimeFor(i, sealedAt, clockOffset, completedAt);
    return Math.max(0, unlockAt - now);
  }
  return null;
}

/* ---------------- Simulador de Misión: transfer cases ---------------- */
export interface MissionCase {
  scenario: string;
  question: string;
  options: string[];
  correct: number;
  feedback: string;
}

export const MISSION_CASES: MissionCase[] = [
  {
    scenario:
      'La nave Excelsior llega a un sistema con dos planetas rocosos. El planeta Alfa orbita a una estrella enana roja dentro de su zona habitable, pero sus astrónomos detectan que la estrella emite llamaradas frecuentes. El planeta Beta orbita una estrella similar al Sol, justo en el borde exterior de la zona habitable, con temperatura media de -30 °C.',
    question: '¿Cuál es la evaluación más científicamente sólida sobre la habitabilidad de estos mundos?',
    options: [
      'Alfa es ideal porque está en zona habitable; Beta debe descartarse por completo.',
      'Alfa podría haber perdido su atmósfera por las llamaradas de su estrella, y Beta podría ser habitable solo si cuenta con un efecto invernadero fuerte que caliente su superficie.',
      'Beta es más habitable porque su estrella es como el Sol; Alfa debe descartarse.',
      'Ambos planetas son imposibles de evaluar sin enviar sondas primero.',
    ],
    correct: 1,
    feedback:
      'Correcto: la zona habitable es una condición necesaria pero no suficiente. Las llamaradas pueden arrancar la atmósfera de Alfa, y en Beta un efecto invernadero denso (como el de Venus, pero mejor regulado) podría elevar la temperatura sobre el punto de congelación del agua.',
  },
  {
    scenario:
      'El espectrógrafo de la nave analiza la luz que atraviesa la atmósfera del planeta Gamma y detecta una cantidad inusual de oxígeno, pero ningún metano. Los sensores también registran que el planeta orbita una estrella joven muy caliente cuya radiación ultravioleta es extrema.',
    question: '¿Cuál es la interpretación más rigurosa de estos datos antes de declarar que hay vida?',
    options: [
      'El oxígeno confirma vida de forma definitiva; el metano sobra.',
      'Es un falso positivo probable: la radiación ultravioleta extrema puede separar moléculas de agua y generar oxígeno sin biología, por eso hay que buscar combinaciones químicas imposibles sin vida.',
      'La ausencia de metano anula cualquier valor del oxígeno.',
      'El planeta debe clasificarse como muerto sin más análisis.',
    ],
    correct: 1,
    feedback:
      'Correcto: la fotólisis del agua por radiación intensa puede producir oxígeno abiótico. Por eso las biosignaturas más sólidas son combinaciones químicas en desequilibrio (como oxígeno + metano), no gases aislados.',
  },
  {
    scenario:
      'La federación debe priorizar una sola misión con presupuesto limitado. El destino A es un sistema con una súper-Tierra a 400 años luz. El destino B es un minineptuno cercano. El destino C es una luna helada de un gigante gaseoso a 40 años luz, con evidencia de océano subsuperficial de agua líquida.',
    question: '¿Qué destino ofrece el mejor balance entre cercanía y probabilidad de encontrar vida según la lectura?',
    options: [
      'Destino A: las súper-Tierras son el tipo de planeta más común.',
      'Destino B: los minineptunos tienen las atmósferas más fáciles de analizar.',
      'Destino C: está mucho más cerca y el agua líquida subsuperficial es una biosignatura indirecta valiosa, alcanzable con sondas actuales.',
      'Ninguno: solo vale la pena ir a gemelos exactos de la Tierra.',
    ],
    correct: 2,
    feedback:
      'Correcto: la distancia importa tanto como la habitabilidad teórica. Un océano de agua líquida bajo el hielo (como en Europa o Encélado) es uno de los escenarios más prometedores y accesibles para buscar vida real.',
  },
];
