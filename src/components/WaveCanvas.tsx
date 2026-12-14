import { useEffect, useRef } from "react";
import { isPhone, motionOff } from "@/lib/motion";

/**
 * Flowing strands of light with bright points travelling along them. Drawn behind the hero text.
 * Stops while it is off-screen or the tab is in the background. With reduced motion it is a still picture.
 */
const WaveCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const box = canvas.parentElement!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const phone = isPhone();
    const still = motionOff();
    const strands = phone ? 7 : 16;
    const step = phone ? 9 : 14;
    const spread = phone ? 0.42 : 0.62;
    const interval = 1000 / (phone ? 24 : 40);
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().split(/\s+/).join(", ");
    const color = (alpha: number) => `hsla(${accent}, ${alpha})`;
    const points = Array.from({ length: phone ? 4 : 11 }, (_, i) => ({
      strand: (i * 5) % strands, at: (i * 0.37) % 1, speed: 0.025 + ((i * 7) % 5) * 0.008,
    }));

    // One soft light, drawn once and then copied
    const light = document.createElement("canvas");
    light.width = light.height = 48;
    const lightCtx = light.getContext("2d")!;
    const glow = lightCtx.createRadialGradient(24, 24, 0, 24, 24, 24);
    glow.addColorStop(0, "#fff");
    glow.addColorStop(0.15, color(0.9));
    glow.addColorStop(1, color(0));
    lightCtx.fillStyle = glow;
    lightCtx.fillRect(0, 0, 48, 48);

    let width = 0;
    let height = 0;
    let stroke: CanvasGradient | string = color(0.3);
    let frame = 0;
    let visible = false;
    let last = 0;
    let time = 20;

    /** The strands open and close like a ribbon and meet at the right edge. */
    const y = (u: number, k: number) => {
      const open = Math.sin(u * 4.4 + time * 0.22 + k * 1.1) * (1 - u ** 5);
      const swell = Math.sin(u * 5.2 - time * 0.35) * 0.1 * (1 - u * 0.7);
      return height * (0.66 + k * spread * open + swell);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < strands; i++) {
        const k = i / (strands - 1) - 0.5;
        ctx.moveTo(0, y(0, k));
        for (let x = step; x < width + step; x += step) ctx.lineTo(x, y(Math.min(1, x / width), k));
      }
      ctx.stroke();
      for (const p of points) {
        const size = 14 + (p.strand % 3) * 7;
        ctx.globalAlpha = Math.sin(p.at * Math.PI);
        ctx.drawImage(light, p.at * width - size / 2, y(p.at, p.strand / (strands - 1) - 0.5) - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < interval) return;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      time += dt;
      for (const p of points) p.at = (p.at + p.speed * dt) % 1;
      draw();
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (still || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const scale = phone ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = box.clientWidth;
      height = box.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const fade = ctx.createLinearGradient(0, 0, width, 0);
      fade.addColorStop(0, color(0.04));
      fade.addColorStop(0.6, color(0.26));
      fade.addColorStop(1, color(0.55));
      stroke = fade;
      draw();
    };

    const size = new ResizeObserver(resize);
    size.observe(box);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(box);
    document.addEventListener("visibilitychange", update);
    if (!still) canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-out" });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
};

export default WaveCanvas;
