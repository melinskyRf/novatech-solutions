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
      size: Math.random() * 3 + 0.5,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
      drift: (Math.random() - 0.5) * 200,
      opacity: Math.random() * 0.7 + 0.3,
      hue: Math.random() > 0.6 ? 295 : Math.random() > 0.5 ? 320 : 250,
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
            background: `oklch(0.95 0.15 ${p.hue})`,
            boxShadow: `0 0 ${p.size * 4}px oklch(0.85 0.2 ${p.hue} / 0.9)`,
            animation: `dust-drift ${p.duration}s ease-in-out ${p.delay}s infinite, twinkle ${p.duration / 4}s ease-in-out ${p.delay}s infinite`,
            // @ts-expect-error css var
            "--drift-x": `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
