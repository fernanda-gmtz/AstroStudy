import { useMemo } from 'react';

interface Star {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

export default function StarField() {
  const stars = useMemo<Star[]>(() => {
    const rng = (seed: number) => {
      const x = Math.sin(seed * 999) * 10000;
      return x - Math.floor(x);
    };
    return Array.from({ length: 90 }, (_, i) => ({
      left: `${rng(i + 1) * 100}%`,
      top: `${rng(i + 7) * 100}%`,
      size: rng(i + 13) * 2.2 + 1,
      delay: `${rng(i + 29) * 4}s`,
      duration: `${rng(i + 41) * 2.5 + 2}s`,
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.10),transparent_55%)]" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
    </div>
  );
}
