import { motion } from "framer-motion";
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

/**
 * Animated hero graphic: logo mark in the centre, rotating rings, floating unit chips.
 * The endless loops are CSS animations (see "Hero loops" in index.css) so they run off the main thread.
 */
const HeroVisual = () => {
  return (
    <div className="relative mx-auto w-full max-w-[26rem] aspect-square select-none" aria-hidden="true">
      {/* Soft glow */}
      <div className="absolute -inset-[8%] hero-glow" />

      {/* Rotating rings */}
      <div className="absolute inset-[6%] rounded-full border-2 border-dashed border-accent/40 hero-spin" />
      <div className="absolute inset-[20%] rounded-full border border-secondary/50 hero-spin-reverse">
        {/* Dot travelling on the inner ring */}
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent))]" />
      </div>
      <div className="absolute inset-[33%] rounded-full border border-primary-foreground/10" />

      {/* Centre: full Aspireedge logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[62%] bg-white rounded-2xl px-5 py-4 shadow-2xl ring-4 ring-white/20 hero-pulse">
          <img src={logo} alt="" className="w-full h-auto" />
        </div>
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
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
            >
              <div
                className="flex items-center gap-2 bg-white/95 rounded-xl px-3 py-2 shadow-lg whitespace-nowrap hero-float"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                <span className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center">
                  <u.icon size={16} className="text-white" />
                </span>
                <span className="text-sm font-semibold text-navy">{u.label}</span>
              </div>
            </motion.div>
          </div>
        );
      })}

      {/* Particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent))] hero-particle"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size, animationDelay: `${p.delay}s` }}
        />
      ))}
    </div>
  );
};

export default HeroVisual;
