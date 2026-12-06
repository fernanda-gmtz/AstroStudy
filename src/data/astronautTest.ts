export type OptionIndex = 0 | 1 | 2 | 3;

export interface Question {
  prompt: string;
  options: [string, string, string, string];
}

export const QUESTIONS: Question[] = [
  {
    prompt: 'Te asignan pilotar una nave desconocida antes de despegar. ¿Cómo prefieres aprender a usar los controles?',
    options: [
      'Revisar un diagrama con el mapa de botones y luces del tablero.',
      'Escuchar las instrucciones paso a paso por el comunicador de voz.',
      'Leer el manual de operaciones escrito en la bitácora.',
      'Probar las palancas y botones directamente en un simulador de vuelo.',
    ],
  },
  {
    prompt: 'Descubres una constelación nueva y quieres memorizar sus estrellas principales. ¿Qué haces?',
    options: [
      'Dibujo la figura que forman en el cielo usando colores llamativos.',
      'Invento una rima o canción corta con los nombres de las estrellas.',
      'Escribo una lista detallada con sus nombres y características.',
      'Trazo la forma en el aire con mis manos mientras recorro el mapa estelar.',
    ],
  },
  {
    prompt: 'Estás estudiando cómo funciona un agujero negro para una misión científica. ¿Qué recurso eliges?',
    options: [
      'Una infografía animada o video con esquemas espaciales.',
      'Un pódcast o debate donde dos astrofísicos lo expliquen en voz alta.',
      'Un artículo científico detallado donde pueda subrayar ideas clave.',
      'Una maqueta interactiva donde pueda manipular la gravedad y observar efectos.',
    ],
  },
  {
    prompt: 'Durante una lluvia de meteoritos debes recordar el protocolo de emergencia. ¿Qué te viene primero a la mente?',
    options: [
      'La imagen visual de la página o gráfica donde estaba el protocolo.',
      'La voz de tu instructor repitiendo las alertas de seguridad.',
      'Las palabras exactas del resumen que redactaste antes del viaje.',
      'La sensación física de haber practicado la maniobra en entrenamiento.',
    ],
  },
  {
    prompt: 'Para explicar el sistema solar a nuevos reclutas de la estación, tú prefieres:',
    options: [
      'Mostrar mapas planetarios, fotos y presentaciones visuales.',
      'Dar una charla dinámica explicándolo con ejemplos hablados.',
      'Entregarles una guía de estudio escrita y bien estructurada.',
      'Armar una dinámica grupal o modelo a escala para que interactúen.',
    ],
  },
  {
    prompt: 'Cuando repasas tus apuntes en la cabina durante un turno Pomodoro, sueles:',
    options: [
      'Hacer mapas mentales, flechas y códigos de color.',
      'Leer tus notas en voz alta o explicarte el tema como si dieras clase.',
      'Reescribir tus apuntes con tus propias palabras y hacer cuestionarios escritos.',
      'Caminar mientras repasas, usar tarjetas físicas o resolver ejercicios prácticos.',
    ],
  },
  {
    prompt: 'Llegas a una estación espacial alienígena sin señal y necesitas ubicarte. ¿Qué haces?',
    options: [
      'Buscas un mapa visual o plano general de las instalaciones.',
      'Preguntas indicaciones verbales a los tripulantes que encuentres.',
      'Lees los letreros, directorios y señalizaciones escritas en los pasillos.',
      'Empiezas a explorar los pasillos guiándote por tu sentido de orientación.',
    ],
  },
  {
    prompt: 'Al terminar una misión de estudio exitosa, sientes que aprendiste mejor cuando:',
    options: [
      'Pudiste visualizar los conceptos en gráficos o imágenes claras.',
      'Pudiste discutir el tema, escucharlo o repetirlo en voz alta.',
      'Pudiste redactar resúmenes, definiciones o respuestas precisas.',
      'Pudiste ponerlo a prueba mediante retos, juegos o ejercicios activos.',
    ],
  },
];

export interface Profile {
  title: string;
  strength: string;
  tips: string[];
  recommended: string;
  color: string;
  icon: 'eye' | 'headphones' | 'book' | 'hand';
}

export const PROFILES: [Profile, Profile, Profile, Profile] = [
  {
    title: 'Explorador Visual',
    strength:
      'Tu fortaleza es transformar conceptos en imágenes: los mapas, esquemas y colores te ayudan a recordar con claridad asombrosa.',
    tips: [
      'Usa mapas mentales y diagramas de color para resumir cada tema.',
      'Convierte listas largas en tarjetas con íconos y dibujos.',
      'Repasa mirando tus propios esquemas antes que releyendo el texto.',
    ],
    recommended: 'Planeta Memoria',
    color: '#06B6D4',
    icon: 'eye',
  },
  {
    title: 'Navegante Auditivo',
    strength:
      'Tu fortaleza es el sonido: escuchar explicaciones, debatir y repetir en voz alta fija los conocimientos en tu memoria.',
    tips: [
      'Graba resúmenes en voz alta y escúchalos en tus traslados.',
      'Explica el tema a alguien (o a tu compañero espacial) como si dieras una clase.',
      'Convierte datos difíciles en rimas, canciones o siglas sonoras.',
    ],
    recommended: 'Estación Quiz',
    color: '#8B5CF6',
    icon: 'headphones',
  },
  {
    title: 'Analista de Bitácora',
    strength:
      'Tu fortaleza es la palabra escrita: leer, subrayar y redactar con precisión te convierte en un analista riguroso.',
    tips: [
      'Reescribe los apuntes con tus propias palabras tras cada sesión.',
      'Crea cuestionarios escritos y respóndelos de memoria.',
      'Organiza tus notas en guías estructuradas con títulos y numeración.',
    ],
    recommended: 'Agujero Negro',
    color: '#38BDF8',
    icon: 'book',
  },
  {
    title: 'Comandante Práctico',
    strength:
      'Tu fortaleza es la acción: aprender haciendo, manipulando y experimentando convierte la teoría en habilidad real.',
    tips: [
      'Resuelve ejercicios y retos prácticos desde el primer día.',
      'Usa tarjetas físicas, modelos o gestos para repasar en movimiento.',
      'Simula exámenes reales con tiempo límite y puesta a prueba activa.',
    ],
    recommended: 'Constelación Lógica',
    color: '#22D3EE',
    icon: 'hand',
  },
];

export function scoreTest(answers: (OptionIndex | null)[]): OptionIndex {
  const scores = [0, 0, 0, 0];
  answers.forEach((a) => {
    if (a !== null) scores[a] += 1;
  });
  let winner: OptionIndex = 0;
  scores.forEach((s, i) => {
    if (s > scores[winner]) winner = i as OptionIndex;
  });
  return winner;
}
