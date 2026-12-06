# Project memory

## Product intent & audience

- AstroStudy: educational, space-themed study web app, no registration/auth; persistence via localStorage (try-catch wrapped with React-state fallback for sandbox environments).
- Audience: students; gamified learning drives engagement.
- Modules: Cabina Principal (dashboard), Test de Astronauta (learning-style diagnostic), Estación Pomodoro, Sistema Planetario (3-day evaluative lab), Mis Flashcards (independent deck tool), plus a global footer on every view.
- Gamification: "Bayas Estelares" (+10 per focus cycle, +5 first Test completion, +50 for finishing the Nivel-7 mission), day streaks, learning-profile badge, Tienda Estelar shop with equippable vector accessories.
- Test profiles: Visual→"Explorador Visual", Auditivo→"Navegante Auditivo", Lectura/Escritura→"Analista de Bitácora", Kinestésico→"Comandante Práctico"; tie-break favors first category to reach top score.
- User terminology fixed platform-wide: "astronauta" (never "cadete"); brand stays "AstroStudy" in top nav.
- Global footer carries two fixed legal/educational disclaimers (exact user-supplied wording): "Nota de la estación" (results are educational, not medical/psychopedagogical assessment) and "Aviso metodológico" (pedagogical purposes only, no diagnosis). Treat wording as fixed; do not alter.

## Brand personality & voice

- Friendly, playful, kawaii-inspired space companion (SpaceBear: deep-blue body, cream belly, round translucent-glass astronaut helmet with cyan (#06B6D4) reflections and silver metallic collar — worn at all times as base), navy + cream, clean vector SVG only, no external images.
- Spanish-language UI; encouraging tone ("En órbita", "En calibración", "Archivo Sellado durante la Misión Evaluativa", "¡Mucha suerte, astronauta!").

## Visual design & UX direction

- Dark mode: deep navy #0B0F19, glassmorphism cards with purple-neon (#8B5CF6) borders, neon accents purple + cyan #06B6D4; hover glow in cyan; countdowns in cyan.
- Clean sans-serif typography; fully responsive; subtle twinkling-star background; fixed top nav with internal-state tabs.
- Global footer: minimalist, at bottom of all views; top border `border-white/10`, centered content in `max-w-3xl mx-auto`, `text-xs`; note 1 in `text-slate-300`, aviso metodológico below in `text-slate-400` — matches clean space aesthetic.
- Quiz UX: one question per screen, back button, top progress bar with rocket icon.
- Pomodoro: circular timer with orbital-planet progress; Enfoque 25m / Descanso Corto 5m / Sesión Profunda 50m. Bear awake/happy eating glowing purple berry during Focus; asleep with cyan "Zzz" during Pause. Accessories render on top of the bear in real time.
- Tienda Estelar: modal with glassmorphism cards, miniature bear preview per accessory, berry price, dynamic button ("Canjear"/disabled/"Equipar"/"Quitar"); immediate visual feedback.
- Sistema Planetario: planets under day separators ("Día 1 · Consolidación Inicial", "Día 2 · Retención tras el Sueño", "Día 3 · Transferencia Real"), per-planet difficulty labels, clear enabled/disabled states; mission progress bar; discreet rocket-icon advance button with tooltip "Adelantar al siguiente lapso".
- Reading (Bitácora): single scrollable view, max 5 chapters, scroll-linked progress bar; seal requires confirmation checkbox; fixed seal-warning wording; no external-reading upload option.
- Flashcards: Concepto/Pregunta + Definición/Respuesta cards; review via 3D flip cards with prev/next and random-card button.
- Agujero Negro flow: 2 mandatory steps — text input + "Comprobar respuesta" (disabled until input), then side-by-side user answer vs "Respuesta Oficial Correcta" before self-evaluation buttons.

## Decisions, constraints & rationale

- Stack: React + Vite + Tailwind CSS + lucide-react only (per `.bolt/prompt`); no other UI/icon packages; `@/` path alias.
- localStorage over database because registration-free; React-state fallback guards sandbox storage errors.
- Shared UI state (e.g. active view) lives in App; dedicated progress store handles persisted data (berries, streak, badge, profile, accessories, planetario mission state, flashcard decks).
- Footer implemented globally in App (below the view switch) so it appears on all views without touching module logic; no existing functionality modified.
- Sistema Planetario: 7 activities ordered by increasing cognitive difficulty, sequential time-gated unlocks: N1 Planeta Memoria (memorama, 0 min), N2 Estación Quiz (+20 min), N3 Constelación Lógica (+45 min), N4 Radar Auditivo (+1 h), N5 Nebulosa Feynman (+24 h), N6 Agujero Negro (+2 h), N7 Simulador de Misión (+24 h). Completing N7 unseals the reading, grants +50 berries, unlocks comparative diagnostic board.
- Store keeps timestamps for unlock gating; demo time-advance jumps exactly the needed interval (including 24 h jumps).
- Radar Auditivo uses native `window.speechSynthesis` (Spanish) with synchronized-text fallback — no audio packages.
- Flashcards fully independent of the Bitácora de Lectura; dashboard entry is "Mis Flashcards"; "En calibración" placeholder removed. Pomodoro timing and Test logic intentionally untouched.
- Accessory catalog: 4 items — Bufanda Galáctica (15), Lentes Cósmicos (25), Antena Nebulosa (30), Traje Estelar Dorado (40). Old-name purchases shown as unbought — accepted migration break.
- Type-check and build pass after footer addition.

## Open questions & assumptions

- Shop prices vs berry earn rates balance unverified.
- Whether unlock intervals should be user-configurable is unresolved; the discreet demo advance button covers testing.
- Per-activity scoring thresholds for the "most effective method" diagnosis are provisional until user feedback.
- Assumed single shared base article ("La Vida Secreta de los Exoplanetas…") underlies all 7 evaluations; seal requires explicit checkbox confirmation.
- Old-name accessory ownership silently dropped rather than migrated; worth watching.
- Footer disclaimer wording assumed final from user; no localization or link-out (e.g. to full terms) requested yet.