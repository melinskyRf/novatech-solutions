import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  poster?: string;
}

/**
 * Cosmic video background with adaptive contrast overlay.
 * Samples average luminance of the visible frame ~3x/sec and adjusts
 * the dark overlay opacity so text on top stays readable in any scene.
 */
export function AdaptiveVideoBackground({ src, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sampleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [overlay, setOverlay] = useState(0.32);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!sampleCanvasRef.current) {
      sampleCanvasRef.current = document.createElement("canvas");
      sampleCanvasRef.current.width = 32;
      sampleCanvasRef.current.height = 18;
    }
    const canvas = sampleCanvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      try {
        if (video.readyState >= 2 && video.videoWidth > 0) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
          let total = 0;
          const px = data.length / 4;
          for (let i = 0; i < data.length; i += 4) {
            // Rec. 709 luminance
            total += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
          }
          const avg = total / px / 255; // 0..1
          // Map: bright frame (avg=0.7) -> overlay 0.55; dark (avg=0.05) -> overlay 0.15
          const target = Math.max(0.12, Math.min(0.6, 0.12 + avg * 0.7));
          setOverlay((prev) => prev + (target - prev) * 0.25);
        }
      } catch {
        // ignore CORS/security errors
      }
    };
    const id = window.setInterval(tick, 350);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <video
        ref={videoRef}
        className="absolute left-1/2 top-1/2 h-full w-full min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover object-[50%_42%] sm:object-[50%_45%] md:object-center"
        style={{
          // Force GPU compositing + high-quality scaling for crisp 4K rendering
          transform: "translate3d(-50%, -50%, 0)",
          willChange: "transform",
          backfaceVisibility: "hidden",
          imageRendering: "high-quality",
          // @ts-expect-error vendor prefix for Safari/Chromium high-quality scaling
          WebkitBackfaceVisibility: "hidden",
        }}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        // Hint browser to keep full source resolution
        disablePictureInPicture
        disableRemotePlayback
        crossOrigin="anonymous"
      />
      {/* Adaptive dark overlay — opacity tracks frame luminance */}
      <div
        className="absolute inset-0 bg-background transition-[opacity] duration-700"
        style={{ opacity: overlay }}
      />
      {/* Soft bottom fade so the page blends into the background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
      {/* Subtle vignette */}
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_55%,oklch(0_0_0/0.45)_100%)]" />
    </div>
  );
}
