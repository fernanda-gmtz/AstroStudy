export const READING_TITLE = 'La Vida Secreta de los Exoplanetas y la Búsqueda de Mundos Habitables';

export interface Chapter {
  title: string;
  paragraphs: string[];
}

export const CHAPTERS: Chapter[] = [
  {
    title: 'Capítulo 1 · Cazadores de mundos',
    paragraphs: [
      'Durante siglos, la humanidad solo conoció los planetas de nuestro propio sistema solar: Mercurio, Venus, Marte y los demás hermanos del Sol. Todo cambió en 1995, cuando dos astrónomos suizos, Michel Mayor y Didier Queloz, detectaron el primer exoplaneta orbitando una estrella similar al Sol. El mundo recibió el nombre de 51 Pegasi b, porque es el primer planeta descubierto alrededor de la estrella 51 Pegasi, en la constelación de Pegaso. Resultó ser un gigante gaseoso sorprendentemente cercano a su estrella. Este descubrimiento, que les valió el Premio Nobel de Física en 2019, abrió una nueva era en la astronomía y desató una verdadera carrera por encontrar mundos alrededor de otras estrellas.',
      'Los astrónomos usan principalmente dos técnicas para encontrar estos mundos tan lejanos. El método de tránsito mide la diminuta caída de brillo de una estrella cuando un planeta pasa frente a ella, como un eclipse en miniatura que se repite con cada órbita. Cuanto más grande es el planeta, más luz bloquea y más profunda es la caída que los telescopios registran. El método de la velocidad radial, en cambio, detecta el ligero bamboleo de la estrella causado por la gravedad del planeta que la orbita: la estrella no está fija, sino que gira alrededor de un punto común con su planeta, acercándose y alejándose de nosotros de forma periódica. Analizando la luz con espectrógrafos de altísima precisión, ese movimiento se traduce en la firma de un planeta invisible. Ninguno de los dos métodos ve el planeta directamente: ambos leen los efectos que el mundo provoca en su estrella, como un detective que deduce la presencia de alguien por las huellas que deja.',
      'La gran revolución llegó con la misión Kepler de la NASA, un telescopio espacial que entre 2009 y 2018 observó más de 150,000 estrellas simultáneamente en una sola región de la Vía Láctea. Su paciente vigilancia confirmó más de 2,600 exoplanetas y demostró que los planetas son más abundantes que las estrellas. Su sucesora, el telescopio espacial James Webb, analiza hoy las atmósferas de estos mundos con una sensibilidad sin precedentes, buscando huellas químicas de agua vapor y metano que podrían delatar procesos geológicos o incluso biológicos en planetas a cientos de años luz de distancia. Cada técnica tiene sus ciegas: el tránsito solo funciona cuando la órbita se ve de canto desde la Tierra, y la velocidad radial favorece planetas masivos cercanos a sus estrellas, por lo que los catálogos aún esconden más mundos de los que muestran.',
    ],
  },
  {
    title: 'Capítulo 2 · Los tipos de exoplanetas',
    paragraphs: [
      'Los exoplanetas conocidos se clasifican en cuatro grandes familias, y ninguna galaxia se parece a un catálogo ordenado. Los planetas rocosos o telúricos, como la Tierra y Marte, tienen superficies sólidas donde podría existir agua líquida en mares y ríos. Los gigantes gaseosos, como Júpiter y Saturno, están compuestos principalmente de hidrógeno y helio, sin suelo firme donde aterrizar, y poseen sistemas de anillos y decenas de lunas. Cada familia nace de la distancia a la que se forma el planeta y de los materiales disponibles en su zona del disco protoplanetario.',
      'Existen además dos categorías que no tienen equivalente en nuestro sistema solar. Los súper-Tierras son mundos rocosos hasta tres veces más masivos que nuestro planeta, muy comunes en la galaxia: estadísticas recientes sugieren que serían el tipo de planeta más frecuente de la Vía Láctea, aunque nosotros no tengamos ninguno. Los minineptunos, también llamados súper-Puffs, son esponjosos planetas de gas con densidades tan bajas que flotarían en una bañera cósmica; algunos son enormes pelotas de algodón de azúcar apenas más densas que el aire. Su existencia demuestra que la gravedad no siempre comprime: en discos jóvenes y ricos en gas, los mundos pueden inflarse antes de que el tiempo los condense.',
      'Una de las mayores sorpresas fueron los Júpiter calientes: gigantes gaseosos que orbitan tan cerca de sus estrellas que completan un año en solo días, y a veces en menos de 48 horas. Sus atmósferas alcanzan temperaturas de más de 2,000 grados Celsius, sufren vientos supersónicos y algunas despiden colas de vapor de hierro arrancado por el viento estelar. Su existencia obligó a reescribir las teorías de formación planetaria, porque ningún modelo predecía que un gigante de gas pudiera migrar desde las regiones frías del exterior hasta fundirse junto a su estrella.',
      'El nombre de todos estos mundos sigue una convención sencilla: primero va el nombre de la estrella madre, seguido de una letra minúscula en orden de descubrimiento. Así, Proxima Centauri b fue el primer planeta hallado alrededor de Proxima Centauri, y TRAPPIST-1 e es el cuarto planeta conocido del sistema TRAPPIST-1. Con más de 5,500 mundos confirmados, los catálogos astronómicos ya necesitaron crear reglas especiales para bautizar sistemas con seis, siete u ocho planetas en torno a una misma estrella. Cada familia, además, guarda pistas sobre su pasado: un gigante gaseoso junto a su estrella cuenta una historia de migración, mientras que una súper-Tierra en zona fría sugiere un disco rico en hielo y roca.',
    ],
  },
  {
    title: 'Capítulo 3 · La zona habitable',
    paragraphs: [
      'La zona habitable, apodada la "zona de Ricitos de Oro" por el cuento del porridge ni muy caliente ni muy frío, es el rango de distancia alrededor de una estrella donde un planeta con atmósfera adecuada puede mantener agua líquida en su superficie. Si un planeta orbita demasiado cerca, los océanos se evaporan y el vapor escapa al espacio, convirtiendo el mundo en un invernadero asfixiante como Venus. Si está demasiado lejos, el agua se congela permanentemente y la superficie se transforma en un desierto helado como Marte. Entre ambos extremos existe un corredor estrecho donde los mares pueden susurrar y la vida, tal como la conocemos, puede florecer.',
      'El ejemplo más famoso de este corredor es Proxima Centauri b, el exoplaneta más cercano a la Tierra, ubicado a solo 4.2 años luz en la constelación del Centauro. Orbita dentro de la zona habitable de su estrella enana roja, completando un año cada 11 días, aunque recibe radiación estelar tan intensa que cualquier atmósfera podría haber sido arrancada hace tiempo por el viento de partículas de la estrella. Aun así, su cercanía lo convierte en el objetivo prioritario de todas las agencias espaciales y en el destino soñado de las primeras sondas interestelares. A 4.2 años luz, incluso la luz que hoy parte de la Tierra tarda más de cuatro años en llegar, recordándonos la escala real del océano cósmico.',
      'El sistema TRAPPIST-1, a unos 40 años luz de nosotros, es el gran candidato colectivo: siete planetas rocosos del tamaño terrestre girando en torno a una única estrella enana roja, tan juntos que desde el quinto planeta se verían los otros como lunas gigantes en el cielo. Tres de sus mundos orbitan dentro de la zona habitable, y el telescopio James Webb ya comenzó a medir si conservan atmósferas o si quedaron desnudos. Sin embargo, las enanas rojas son estrellas temperamentales: aunque viven billones de años, emiten poderosas llamaradas de radiación en su juventud, explosiones violentas capaces de cocinar la vida de estos planetas o de evaporar sus océanos antes de que la vida llegue a nacer. La pregunta abierta es si estos mundos logran protegerse con magnetosferas o atmósferas densas, o si la verdadera vida florece en las lunas heladas de gigantes gaseosos, lejos de toda llamarada. Por eso, los astrónomos ya no buscan un solo planeta gemelo de la Tierra, sino toda una variedad de mundos donde el agua líquida pueda existir bajo condiciones inesperadas.',
    ],
  },
  {
    title: 'Capítulo 4 · Huellas químicas de vida',
    paragraphs: [
      'Para detectar vida no necesitamos viajar: analizamos la luz que atraviesa las atmósferas de los exoplanetas. Cuando un planeta transita frente a su estrella, una mínima fracción de la luz estelar atraviesa el borde de su atmósfera antes de llegar a nuestros telescopios. Los gases de esa atmósfera absorben longitudes de onda específicas, dejando un espectro que los instrumentos pueden leer como un código de barras químico: cada elemento y cada molécula deja sus líneas oscuras característica, una firma inconfundible que los astrónomos aprendieron a traducir.',
      'Los científicos buscan "biosignaturas": gases que en la Tierra son producidos por seres vivos y que sin la vida desaparecerían. El oxígeno y el metano juntos son la firma más prometedora, pues sin vida que los renueve reaccionarían entre sí y desaparecerían en pocos miles de años. En nuestro planeta, las plantas y las algas marinas liberan oxígeno mediante la fotosíntesis, mientras que bacterias y animales lo consumen y liberan metano; esa renovación constante mantiene ambos gases en la atmósfera al mismo tiempo. Detectar esa misma pareja química en un exoplaneta sería una evidencia formidable de que algo, allá lejos, está respirando y produciendo.',
      'También existen las "tecnofirmas", indicios de civilizaciones avanzadas: luces de ciudades nocturnas en el lado oscuro de un planeta, contaminación industrial detectable como gases de combustión, o señales de radio que se filtrarían al espacio como ya lo hace la nuestra desde hace un siglo. Estos destellos serían tan inconfundibles como una linterna encendida en medio de la noche en un bosque oscuro. Aunque por ahora solo son especulación, los telescopios futuros podrían detectarlas en mundos cercanos. La astrónoma Jill Tarter lo resumió así: buscar tecnofirmas es preguntarse si nosotros somos el único adolescete cósmico que aprende a usar la radio sin medidas de precaución.',
      'El desafío de las biosignaturas es descartar los falsos positivos. Existen procesos sin vida que también producen oxígeno, como la fotólisis del agua en atmósferas muy calientes, o metano de origen volcánico. Por eso los astrónomos no buscan un solo gas, sino combinaciones químicas imposibles de mantener sin algo que las renueve continuamente. Esa regla de oro guía hoy el diseño de cada misión de astrobiología. La vida, en el fondo, se delata por el desequilibrio que provoca en la química de su mundo, Ese desequilibrio queda escrito en la luz que nos llega, y aprender a leerlo es la meta de la astrobiología moderna.',
    ],
  },
  {
    title: 'Capítulo 5 · El futuro de la búsqueda',
    paragraphs: [
      'La próxima generación de misiones promete responder la pregunta más antigua de la humanidad: ¿estamos solos? El telescopio Habitable Worlds Observatory de la NASA buscará directamente la luz reflejada por planetas gemelos de la Tierra, bloqueando el resplandor de sus estrellas con parasoles de precisión. Será el primer observatorio diseñado desde su origen para fotografiar mundos azules: su espejo recolectará fotones que partieron de esos planetas años o décadas atrás, y sus espectrógrafos analizarán si sus cielos contienen la firma del agua, del ozono y del oxígeno en cantidades imposibles de explicar sin océanos ni biología.',
      'La misión PLATO de la Agencia Espacial Europea estudiará planetas rocosos alrededor de estrellas de tipo solar, midiendo con precisión sus tamaños, masas y edades para identificar los mejores candidatos a "gemelos terrestres". Al mismo tiempo, en el suelo, telescopios de 30 metros de diámetro en Chile y Hawái intentarán medir la masa de esos mundos y las primeras atmósferas rocosas mediante la velocidad radial, complementando desde la Tierra lo que los observatorios espaciales descubren desde la órbita. Ambos enfoques, espacial y terrestre, trabajarán juntos como dos mitades de un mismo observatorio gigante. El proyecto Breakthrough Starshot propone ir más allá: enviar sondas del tamaño de un sello propulsadas por láseres terrestres a bordo de velas luminosas, capaces de alcanzar el 20% de la velocidad de la luz para visitar Proxima Centauri en solo 20 años de viaje.',
      'Pero antes de buscar vida conviene entender cómo nacen los mundos. Las estrellas se forman cuando nubes de gas y polvo colapsan por su propia gravedad; alrededor de la joven estrella queda un disco protoplanetario de material sobrante. En ese disco, los granos de polvo se agrupan en planetesimales por choques sucesivos, y los planetesimales crecen hasta convertirse en protoplanetas y, finalmente, en planetas. Es por eso que los telescopios como Kepler o James Webb pueden detectar el planeta por tránsito o bamboleo: el proceso de formación es tan común que la mayoría de las estrellas terminan acompañadas por mundos. Cada nuevo descubrimiento nos enseña que la galaxia es diversa y abundante. Con miles de millones de planetas potencialmente habitables solo en la Vía Láctea, la vida podría ser más común de lo que imaginamos: tal vez el universo entero está lleno de cielos con dos soles o lunas gigantes, esperando a alguien que los contemple.',
    ],
  },
];

/* ---------------- Activity 1: Memorama ---------------- */
export const MEMORY_PAIRS: { concept: string; definition: string }[] = [
  { concept: 'Método de tránsito', definition: 'Mide la caída de brillo cuando un planeta pasa frente a su estrella' },
  { concept: 'Súper-Tierra', definition: 'Mundo rocoso hasta tres veces más masivo que nuestro planeta' },
  { concept: 'Zona habitable', definition: 'Rango de distancia donde puede existir agua líquida en superficie' },
  { concept: 'Biosignatura', definition: 'Gas como oxígeno y metano que solo la vida renueva constantemente' },
  { concept: 'Júpiter caliente', definition: 'Gigante gaseoso que orbita muy cerca de su estrella en pocos días' },
  { concept: 'Proxima Centauri b', definition: 'El exoplaneta más cercano a la Tierra, a 4.2 años luz' },
];

/* ---------------- Activity 2: Quiz ---------------- */
export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  feedback: string;
}

export const QUIZ: QuizQuestion[] = [
  {
    question: '¿Quiénes detectaron el primer exoplaneta alrededor de una estrella similar al Sol?',
    options: ['Mayor y Queloz', 'Kepler y Galileo', 'Hubble y Webb', 'Tycho y Copérnico'],
    correct: 0,
    feedback: 'Mayor y Queloz descubrieron 51 Pegasi b en 1995 y ganaron el Nobel de Física 2019.',
  },
  {
    question: '¿Qué mide el método de la velocidad radial?',
    options: ['El color de la estrella', 'El bamboleo de la estrella por la gravedad del planeta', 'La temperatura del planeta', 'La rotación del planeta'],
    correct: 1,
    feedback: 'Detecta el ligero bamboleo de la estrella causado por la gravedad del planeta que la orbita.',
  },
  {
    question: '¿Cuántos planetas tiene el sistema TRAPPIST-1?',
    options: ['Tres', 'Cuatro', 'Siete', 'Once'],
    correct: 2,
    feedback: 'TRAPPIST-1 tiene siete planetas rocosos; tres orbitan dentro de la zona habitable.',
  },
  {
    question: '¿Qué son los minineptunos o súper-Puffs?',
    options: ['Planetas de gas muy poco densos', 'Asteroides con hielo', 'Lunas capturadas', 'Estrellas fallidas'],
    correct: 0,
    feedback: 'Son planetas de gas tan esponjosos que tendrían densidades muy bajas.',
  },
  {
    question: '¿Por qué la combinación oxígeno + metano es una biosignatura tan prometedora?',
    options: ['Porque brillan en el infrarrojo', 'Porque ambos son raros en el universo', 'Porque sin vida se destruirían entre sí y desaparecerían', 'Porque forman ozono'],
    correct: 2,
    feedback: 'Sin algo que los renueve continuamente, reaccionan y desaparecen; solo la vida los mantiene.',
  },
  {
    question: '¿Qué propone el proyecto Breakthrough Starshot?',
    options: ['Enviar sondas diminutas propulsadas por láser a gran velocidad', 'Construir una base lunar', 'Minerar asteroides', 'Encender una segunda estrella'],
    correct: 0,
    feedback: 'Sondas del tamaño de un sello con velas luminosas, al 20% de la velocidad de la luz.',
  },
];

/* ---------------- Activity 3: Active Recall ---------------- */
export interface RecallQuestion {
  question: string;
  hint: string;
  keywords: string[];
}

export const RECALL: RecallQuestion[] = [
  {
    question: '¿En qué año se detectó el primer exoplaneta alrededor de una estrella similar al Sol y cómo se llama ese planeta?',
    hint: 'Es el mismo año en que se estrenó Toy Story; el planeta lleva el nombre de su estrella: 51...',
    keywords: ['1995', '51 pegasi b'],
  },
  {
    question: '¿Cuáles son los dos métodos principales para detectar exoplanetas según la lectura?',
    hint: 'Uno mira la luz que baja; el otro, el bamboleo. Empiezan con "t" y "v".',
    keywords: ['tránsito', 'velocidad radial'],
  },
  {
    question: '¿Qué es la zona habitable de una estrella?',
    hint: 'Se le conoce como la zona de "Ricitos de Oro": ni muy caliente ni muy frío.',
    keywords: ['agua líquida', 'distancia', 'superficie'],
  },
  {
    question: '¿Qué gases forman la firma química de vida más prometedora?',
    hint: 'Uno respiremos los animales y el otro lo emiten plantas y organismos; juntos son inestables.',
    keywords: ['oxígeno', 'metano'],
  },
  {
    question: '¿Por qué las enanas rojas pueden ser un peligro para la vida en sus planetas?',
    hint: 'Además de radiación constante, sueltan explosiones llamadas... ¿qué?',
    keywords: ['llamaradas', 'radiación'],
  },
];

/* ---------------- Activity 4: Feynman ---------------- */
export const FEYNMAN_CHAPTERS = CHAPTERS.map((c, i) => ({ index: i, title: c.title }));

export const FEYNMAN_KEY_POINTS: Record<number, string[]> = {
  0: ['Fue en 1995 con 51 Pegasi b', 'Métodos de tránsito y velocidad radial', 'La misión Kepler confirmó más de 2,600 exoplanetas', 'El telescopio James Webb analiza atmósferas'],
  1: ['Cuatro familias: rocosos, gigantes gaseosos, súper-Tierras y minineptunos', 'Los súper-Tierras son hasta 3 veces más masivos que la Tierra', 'Los minineptunos son muy poco densos ("súper-Puffs")', 'Los Júpiter calientes completan un año en días y superan los 2,000 °C'],
  2: ['La zona habitable permite agua líquida en superficie', 'Proxima Centauri b está a 4.2 años luz', 'TRAPPIST-1 tiene 7 planetas, 3 en zona habitable', 'Las enanas rojas emiten llamaradas peligrosas'],
  3: ['La luz que atraviesa la atmósfera deja un espectro "código de barras"', 'Oxígeno + metano juntos indican vida activa', 'Las tecnofirmas incluyen luces urbanas y señales de radio', 'Los gases absorben longitudes de onda específicas'],
  4: ['Habitable Worlds Observatory buscará gemelos de la Tierra', 'PLATO estudiará planetas rocosos alrededor de estrellas solares', 'Breakthrough Starshot enviará sondas láser al 20% de la velocidad de la luz', 'La Vía Láctea tiene miles de millones de mundos potencialmente habitables'],
};

/* ---------------- Activity 5: Sequencing ---------------- */
export const SEQUENCE_STEPS = [
  'Una estrella forma nubes de gas y polvo que colapsan por gravedad',
  'Nace la estrella y a su alrededor se forma un disco protoplanetario',
  'El polvo del disco se agrupa en planetesimales por choques sucesivos',
  'Los planetesimales crecen hasta convertirse en protoplanetas y planetas',
  'Telescopios como Kepler o James Webb detectan el planeta por tránsito o bamboleo',
];

/* ---------------- Activity 6: Radar Auditivo ---------------- */
export interface RadarStatement {
  text: string;
  isFalse: boolean;
}

export const RADAR_REPORT: RadarStatement[] = [
  { text: 'Primer informe de la misión. El primer exoplaneta fue descubierto en 1995 y recibió el nombre de 51 Pegasi b.', isFalse: false },
  { text: 'Según nuestros sensores, el planeta rocoso más cercano a la Tierra se encuentra a unos 42 años luz de distancia.', isFalse: true },
  { text: 'Registro atmosférico: el sistema TRAPPIST-1 alberga siete planetas, de los cuales tres se ubican dentro de la zona habitable.', isFalse: false },
  { text: 'Advertencia final: las gigantes azules son las estrellas más comunes de la galaxia y las principales candidatas para albergar planetas habitables.', isFalse: true },
];
