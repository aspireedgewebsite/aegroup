import { motion, useReducedMotion } from "framer-motion";
import { Cpu, GraduationCap, Megaphone } from "lucide-react";
import logo from "@/assets/aspireedge-logo.png";

/** The three Aspireedge units, placed around the orbit (angle in degrees, 0 = top). */
const units = [
  { icon: Cpu, label: "Technical", angle: -60 },
  { icon: GraduationCap, label: "Learning", angle: 60 },
  { icon: Megaphone, label: "Marketing", angle: 180 },
];

/** Small glowing dots drifting around the graphic. */
const particles = [
  { x: "12%", y: "18%", size: 6, delay: 0 },
  { x: "85%", y: "12%", size: 4, delay: 0.8 },
  { x: "92%", y: "70%", size: 7, delay: 1.6 },
  { x: "8%", y: "78%", size: 5, delay: 0.4 },
  { x: "50%", y: "4%", size: 4, delay: 1.2 },
  { x: "60%", y: "95%", size: 5, delay: 2 },
];

/** Animated hero graphic: logo mark in the centre, rotating rings, floating unit chips. */
const HeroVisual = () => {
  const reduce = useReducedMotion();
  const loop = (duration: number, delay = 0) =>
    reduce ? undefined : { duration, delay, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <div className="relative mx-auto w-full max-w-[26rem] aspect-square select-none" aria-hidden="true">
      {/* Soft glow */}
      <div className="absolute inset-[15%] brand-gradient rounded-full opacity-40 blur-3xl" />

      {/* Rotating rings */}
      <motion.div
        className="absolute inset-[6%] rounded-full border-2 border-dashed border-accent/40"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={reduce ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[20%] rounded-full border border-secondary/50"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={reduce ? undefined : { duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {/* Dot travelling on the inner ring */}
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent))]" />
      </motion.div>
      <div className="absolute inset-[33%] rounded-full border border-primary-foreground/10" />

      {/* Centre: full Aspireedge logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-[62%] bg-white rounded-2xl px-5 py-4 shadow-2xl ring-4 ring-white/20"
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
          transition={loop(4)}
        >
          <img src={logo} alt="" className="w-full h-auto" />
        </motion.div>
      </div>

      {/* Unit chips around the orbit */}
      {units.map((u, i) => {
        const rad = (u.angle * Math.PI) / 180;
        const left = 50 + 44 * Math.sin(rad);
        const top = 50 - 44 * Math.cos(rad);
        return (
          <div
            key={u.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <motion.div
              className="flex items-center gap-2 bg-white/95 backdrop-blur rounded-xl px-3 py-2 shadow-lg whitespace-nowrap"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.3 + i * 0.15 },
                scale: { duration: 0.5, delay: 0.3 + i * 0.15 },
                y: loop(3.5, i * 0.6),
              }}
            >
              <span className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center">
                <u.icon size={16} className="text-white" />
              </span>
              <span className="text-sm font-semibold text-navy">{u.label}</span>
            </motion.div>
          </div>
        );
      })}

      {/* Particles */}
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent))]"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], y: [0, -14, 0] }}
          transition={loop(4, p.delay)}
        />
      ))}
    </div>
  );
};

export default HeroVisual;
