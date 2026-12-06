import { Sparkle, MoonStar } from 'lucide-react';

export type BearAccessories = {
  scarf: boolean;
  sunglasses: boolean;
  goldensuit: boolean;
  antenna: boolean;
};

interface Props {
  mode: 'awake' | 'sleepy';
  accessories: BearAccessories;
}

export default function SpaceBear({ mode, accessories }: Props) {
  const awake = mode === 'awake';

  return (
    <div className="relative h-full w-full">
      {awake && (
        <>
          <Sparkle className="absolute left-1 top-8 size-4 animate-sparkle-out text-cyan-400" fill="currentColor" />
          <Sparkle className="absolute right-2 top-4 size-3 animate-sparkle-out text-purple-400 [animation-delay:0.7s]" fill="currentColor" />
          <Sparkle className="absolute bottom-12 left-4 size-3 animate-sparkle-out text-cyan-300 [animation-delay:1.2s]" fill="currentColor" />
          <Sparkle className="absolute bottom-20 right-6 size-4 animate-sparkle-out text-purple-300 [animation-delay:0.4s]" fill="currentColor" />
        </>
      )}

      {!awake && (
        <div className="pointer-events-none absolute right-0 top-0 z-20 h-16 w-16">
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 40 40"
              className="absolute right-0 top-0 size-6 animate-zzz-rise text-cyan-300"
              style={{ animationDelay: `${i * 0.85}s` }}
              fill="none"
            >
              <text x="2" y="26" className="fill-current" style={{ font: 'bold 26px Inter, sans-serif' }}>
                Z
              </text>
            </svg>
          ))}
        </div>
      )}

      <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]" fill="none">
        <defs>
          {/* Helmet glass */}
          <radialGradient id="helmetGlass" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
            <stop offset="35%" stopColor="rgba(103,232,249,0.18)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0.08)" />
          </radialGradient>
          <linearGradient id="helmetRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="scarfGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="goldenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <radialGradient id="bodyShade" cx="40%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#4C5B8F" />
            <stop offset="100%" stopColor="#2E3A67" />
          </radialGradient>
        </defs>

        {/* ---------- Antenna (behind helmet) ---------- */}
        {accessories.antenna && (
          <g>
            <line x1="120" y1="52" x2="120" y2="22" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="120" cy="16" r="7" fill="#8B5CF6" opacity="0.9" />
            <circle cx="120" cy="16" r="7" fill="url(#helmetGlass)" />
            <circle cx="118" cy="14" r="2" fill="#E9D5FF" />
            <circle cx="120" cy="16" r="11" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.4" className="animate-ping" style={{ transformOrigin: '120px 16px' }} />
          </g>
        )}

        {/* ---------- Ears ---------- */}
        <circle cx="82" cy="86" r="17" fill="url(#bodyShade)" />
        <circle cx="158" cy="86" r="17" fill="url(#bodyShade)" />
        <circle cx="82" cy="86" r="9" fill="#F5E3CB" />
        <circle cx="158" cy="86" r="9" fill="#F5E3CB" />

        {/* ---------- Head ---------- */}
        <ellipse cx="120" cy="108" rx="55" ry="46" fill="url(#bodyShade)" />
        {/* Face patch (cream) */}
        <ellipse cx="120" cy="120" rx="37" ry="28" fill="#F5E3CB" />
        {/* Muzzle */}
        <ellipse cx="120" cy="128" rx="17" ry="12" fill="#FBF0DF" />
        <ellipse cx="120" cy="122" rx="6" ry="4.5" fill="#2A2140" />
        <path d="M120 126 L120 131" stroke="#2A2140" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M114 133 Q120 138 126 133" stroke="#2A2140" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        {awake ? (
          <>
            {/* Happy eyes */}
            <circle cx="101" cy="106" r="7" fill="#2A2140" />
            <circle cx="139" cy="106" r="7" fill="#2A2140" />
            <circle cx="103.5" cy="103.5" r="2.2" fill="#fff" />
            <circle cx="141.5" cy="103.5" r="2.2" fill="#fff" />
            {/* Blush */}
            <ellipse cx="90" cy="120" rx="7.5" ry="4.5" fill="#A855F7" opacity="0.4" />
            <ellipse cx="150" cy="120" rx="7.5" ry="4.5" fill="#A855F7" opacity="0.4" />
            {/* Berry in paw (chewed) */}
            <g className="animate-chew" style={{ transformOrigin: '176px 138px' }}>
              <circle cx="176" cy="136" r="8" fill="#A855F7" />
              <circle cx="173" cy="133" r="2.4" fill="#E9D5FF" />
              <path d="M176 128 L176 124" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            {/* Arm holding berry */}
            <ellipse cx="170" cy="150" rx="12" ry="16" fill="#2E3A67" transform="rotate(-24 170 150)" />
            <circle cx="176" cy="136" r="8" fill="#A855F7" opacity="0.35" />
          </>
        ) : (
          <>
            {/* Closed sleepy eyes */}
            <path d="M93 107 Q101 113 109 107" stroke="#2A2140" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M131 107 Q139 113 147 107" stroke="#2A2140" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Tiny snore bubble mouth */}
            <ellipse cx="120" cy="134" rx="4" ry="3" fill="#2A2140" opacity="0.7" />
          </>
        )}

        {/* ---------- Body ---------- */}
        <ellipse cx="120" cy="182" rx="50" ry="38" fill="url(#bodyShade)" />
        {/* Belly (cream) */}
        <ellipse cx="120" cy="188" rx="32" ry="25" fill="#F5E3CB" />

        {/* Golden suit chest plate */}
        {accessories.goldensuit && (
          <g>
            <path
              d="M92 168 Q120 156 148 168 L148 200 Q120 214 92 200 Z"
              fill="url(#goldenGrad)"
              stroke="#B45309"
              strokeWidth="2"
            />
            <circle cx="120" cy="184" r="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <path d="M116 184 L120 180 L124 184 L120 188 Z" fill="#F59E0B" />
            <circle cx="99" cy="176" r="3" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
            <circle cx="141" cy="176" r="3" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
          </g>
        )}

        {/* Feet */}
        <ellipse cx="96" cy="216" rx="14" ry="10" fill="#2E3A67" />
        <ellipse cx="144" cy="216" rx="14" ry="10" fill="#2E3A67" />
        <ellipse cx="96" cy="217" rx="7" ry="4.5" fill="#F5E3CB" />
        <ellipse cx="144" cy="217" rx="7" ry="4.5" fill="#F5E3CB" />
        {/* Left arm resting */}
        <ellipse cx="74" cy="176" rx="11" ry="15" fill="#2E3A67" transform="rotate(16 74 176)" />

        {/* ---------- Scarf ---------- */}
        {accessories.scarf && (
          <g>
            <path d="M78 148 Q120 166 162 148" stroke="url(#scarfGrad)" strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M158 152 L170 178 L158 174 L152 186 L146 170 Z" fill="url(#scarfGrad)" />
            <circle cx="161" cy="160" r="1.5" fill="#67E8F9" />
            <circle cx="165" cy="170" r="1.2" fill="#FDE68A" />
          </g>
        )}

        {/* ---------- Sunglasses ---------- */}
        {accessories.sunglasses && (
          <g>
            <rect x="88" y="97" width="28" height="17" rx="8" fill="#111827" stroke="#06B6D4" strokeWidth="1.5" />
            <rect x="124" y="97" width="28" height="17" rx="8" fill="#111827" stroke="#06B6D4" strokeWidth="1.5" />
            <path d="M116 103 L124 103" stroke="#06B6D4" strokeWidth="2.5" />
            <path d="M88 100 L78 96" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M152 100 L162 96" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M93 101 L99 105" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" />
            <path d="M129 101 L135 105" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {/* ---------- Base helmet (always on) ---------- */}
        <g>
          {/* Collar / neck ring */}
          <path d="M76 152 Q120 172 164 152" stroke="url(#helmetRim)" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M76 152 Q120 172 164 152" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Glass dome */}
          <circle cx="120" cy="96" r="76" fill="url(#helmetGlass)" stroke="rgba(103,232,249,0.65)" strokeWidth="3.5" />
          {/* Rim highlight */}
          <path d="M52 74 A72 72 0 0 1 108 22" stroke="rgba(255,255,255,0.85)" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M196 88 A76 76 0 0 0 176 38" stroke="rgba(103,232,249,0.7)" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Small screws on collar */}
          <circle cx="80" cy="155" r="2.5" fill="#E2E8F0" />
          <circle cx="160" cy="155" r="2.5" fill="#E2E8F0" />
        </g>
      </svg>

      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {awake ? (
          <span className="inline-flex items-center gap-1 text-astro-cyan">
            <Sparkle className="size-3" fill="currentColor" /> Modo enfoque activo
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-astro-purple">
            <MoonStar className="size-3" /> Descanso orbital
          </span>
        )}
      </div>
    </div>
  );
}
