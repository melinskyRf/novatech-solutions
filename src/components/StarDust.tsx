import { useMemo } from "react";

interface Particle {
  id: number;
  size: number;
  top: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  hue: number;
}

export function StarDust({ count = 60 }: { count?: number }) {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: Math.random() * 25 + 18,
      delay: Math.random() * 12,
      drift: (Math.random() - 0.5) * 240,
      opacity: Math.random() * 0.5 + 0.5,
      hue: Math.random() > 0.55 ? 295 : Math.random() > 0.5 ? 320 : 250,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: `${p.top}%`,
            left: `${p.left}%`,
            opacity: p.opacity,
            background: `radial-gradient(circle, oklch(0.98 0.08 ${p.hue}) 0%, oklch(0.85 0.22 ${p.hue}) 60%, transparent 100%)`,
            boxShadow: `0 0 ${p.size * 3}px oklch(0.85 0.22 ${p.hue} / 0.95), 0 0 ${p.size * 6}px oklch(0.75 0.25 ${p.hue} / 0.6)`,
            animation: `dust-drift ${p.duration}s ease-in-out ${p.delay}s infinite, twinkle ${p.duration / 4}s ease-in-out ${p.delay}s infinite`,
            // @ts-expect-error css var
            "--drift-x": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
