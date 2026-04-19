import { useEffect, useRef } from "react";

interface Trail {
  x: number;
  y: number;
  size: number;
  hue: number;
  life: number;
  vx: number;
  vy: number;
}

export function StarCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailsRef = useRef<Trail[]>([]);
  const mouseRef = useRef({ x: -100, y: -100, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
      // Spawn particles
      const count = 2;
      for (let i = 0; i < count; i++) {
        trailsRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          size: Math.random() * 3 + 1.5,
          hue: Math.random() > 0.5 ? 295 : Math.random() > 0.5 ? 320 : 250,
          life: 1,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 + 0.3,
        });
      }
      if (trailsRef.current.length > 200) {
        trailsRef.current.splice(0, trailsRef.current.length - 200);
      }
    };
    const onLeave = () => { mouseRef.current.active = false; };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      // Draw trails
      trailsRef.current = trailsRef.current.filter((t) => t.life > 0);
      for (const t of trailsRef.current) {
        t.x += t.vx;
        t.y += t.vy;
        t.life -= 0.022;
        const alpha = Math.max(0, t.life);
        const r = t.size * alpha;
        ctx.beginPath();
        ctx.fillStyle = `oklch(0.92 0.18 ${t.hue} / ${alpha})`;
        ctx.shadowColor = `oklch(0.85 0.22 ${t.hue} / ${alpha * 0.9})`;
        ctx.shadowBlur = 14;
        ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw cursor core
      if (mouseRef.current.active) {
        const { x, y } = mouseRef.current;
        ctx.beginPath();
        ctx.fillStyle = "oklch(0.98 0.05 295 / 0.95)";
        ctx.shadowColor = "oklch(0.85 0.22 295 / 1)";
        ctx.shadowBlur = 22;
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.strokeStyle = "oklch(0.85 0.22 295 / 0.5)";
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
    />
  );
}
