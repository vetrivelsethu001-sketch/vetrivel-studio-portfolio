import { useEffect, useRef } from "react";
import { prefersReducedMotion, isCoarse } from "@/lib/motion";

type P = { x: number; y: number; z: number; r: number; s: number; hue: number };

/**
 * Lightweight canvas particle field: drifting embers + distant stars.
 * Density and motion scale down on mobile and stop under reduced motion.
 */
export function StarField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const mobile = isCoarse();
    const count = mobile ? 34 : 110;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.75);

    let w = 0;
    let h = 0;
    let particles: P[] = [];

    const seed = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        r: Math.random() * 1.5 + 0.3,
        s: Math.random() * 0.25 + 0.05,
        hue: Math.random() > 0.78 ? 28 : 210,
      }));
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 26;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 18;
    };
    if (!mobile && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    let raf = 0;
    let t = 0;
    let visible = true;
    let onScreen = true;
    let last = 0;
    const frameGap = mobile ? 1000 / 30 : 1000 / 60;
    const onVis = () => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVis);

    // Stop burning frames once the field has scrolled out of view.
    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
      },
      { rootMargin: "120px" },
    );
    io.observe(canvas);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || !onScreen) return;
      if (now - last < frameGap) return;
      last = now;
      t += 0.006;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduced) {
          p.y -= p.s * p.z * 1.6;
          p.x += Math.sin(t + p.y * 0.01) * 0.12 * p.z;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
        }
        const px = p.x + pointerX * p.z;
        const py = p.y + pointerY * p.z;
        const alpha = p.hue === 28 ? 0.55 * p.z : 0.32 * p.z;
        ctx.beginPath();
        ctx.fillStyle =
          p.hue === 28
            ? `rgba(255, 168, 92, ${alpha})`
            : `rgba(198, 224, 255, ${alpha})`;
        ctx.arc(px, py, p.r * p.z, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    draw(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full ${className}`} />;
}
