import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const LINK = 150;

/**
 * Drifting dots joined by thin lines, behind the homepage hero. Loaded by HeroMotion after the page is idle, and only
 * on larger screens. It stops while the hero is off-screen or the tab is in the background.
 */
const HeroNetwork = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().split(/\s+/).join(", ");
    const color = (alpha: number) => `hsla(${accent}, ${alpha.toFixed(3)})`;
    const mouse = { x: -9999, y: -9999 };
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let last = 0;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(70, Math.round((width * height) / 18000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.5) * 14, r: 1 + Math.random() * 1.6,
      }));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.x < 0 || d.x > width) d.vx = d.x < 0 ? Math.abs(d.vx) : -Math.abs(d.vx);
        if (d.y < 0 || d.y > height) d.vy = d.y < 0 ? Math.abs(d.vy) : -Math.abs(d.vy);
        // Dots near the pointer lean gently towards it
        const mx = mouse.x - d.x;
        const my = mouse.y - d.y;
        const m = Math.hypot(mx, my);
        if (m < 180 && m > 30) {
          d.x += (mx / m) * 10 * dt;
          d.y += (my / m) * 10 * dt;
        }
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > LINK) continue;
          const near = Math.hypot(mouse.x - a.x, mouse.y - a.y) < 180 ? 0.35 : 0.18;
          ctx.strokeStyle = color((1 - dist / LINK) * near);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.fillStyle = color(0.12);
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 3, 0, 7);
        ctx.fill();
        ctx.fillStyle = color(0.6);
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, 7);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    resize();
    const size = new ResizeObserver(resize);
    size.observe(hero);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(hero);
    document.addEventListener("visibilitychange", update);
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-out" });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", update);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
};

export default HeroNetwork;
