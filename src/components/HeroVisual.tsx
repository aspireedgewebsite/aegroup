import { Cpu, GraduationCap, Megaphone } from "lucide-react";
import Logo from "@/components/Logo";

/** The three Aspireedge units, placed around the orbit (angle in degrees, 0 = top). */
const units = [
  { icon: Cpu, label: "Technical", angle: -60 },
  { icon: GraduationCap, label: "Learning", angle: 60 },
  { icon: Megaphone, label: "Marketing", angle: 180 },
];
/** Distance of the units from the middle, as a percentage of the graphic. */
const RADIUS = 44;

const place = (angle: number) => {
  const rad = (angle * Math.PI) / 180;
  return { x: 50 + RADIUS * Math.sin(rad), y: 50 - RADIUS * Math.cos(rad) };
};

/** Small glowing dots drifting around the graphic. */
const particles = [
  { x: "12%", y: "18%", size: 6, delay: 0 },
  { x: "85%", y: "12%", size: 4, delay: 0.8 },
  { x: "92%", y: "70%", size: 7, delay: 1.6 },
  { x: "8%", y: "78%", size: 5, delay: 0.4 },
  { x: "50%", y: "4%", size: 4, delay: 1.2 },
  { x: "76%", y: "92%", size: 5, delay: 2 },
];

/**
 * Hero graphic: the logo in the middle, rotating rings, and the units around it, joined to the logo by lines of light.
 * The endless loops are CSS animations (see "Hero loops" in index.css) so they run off the main thread.
 * Layers with data-depth follow the mouse (see HomeHero).
 */
const HeroVisual = () => (
  <div className="relative mx-auto w-full max-w-[min(17.5rem,68vw)] sm:max-w-[26rem] aspect-square select-none" aria-hidden="true">
    {/* Soft glow */}
    <div className="absolute -inset-[8%] hero-glow" />

    {/* Rotating rings */}
    <div className="absolute inset-[6%] rounded-full border-2 border-dashed border-accent/40 hero-spin" />
    <div className="absolute inset-[20%] rounded-full border border-secondary/50 hero-spin-reverse">
      {/* Dot travelling on the inner ring */}
      <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent))]" />
    </div>
    <div className="absolute inset-[33%] rounded-full border border-primary-foreground/10" />

    {/* Lines from the units to the logo, each with a dot of light travelling along it */}
    <div data-depth="6" className="absolute inset-0">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {units.map((u) => {
          const { x, y } = place(u.angle);
          return <line key={u.label} x1={x.toFixed(2)} y1={y.toFixed(2)} x2="50" y2="50" stroke="hsl(var(--accent))" strokeOpacity="0.5" strokeWidth="0.3" />;
        })}
      </svg>
      {units.map((u, i) => {
        const { x, y } = place(u.angle);
        return (
          // A track from the unit to the middle. The light moves over its whole length.
          <div
            key={u.label}
            className="absolute h-0 origin-left"
            style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%`, width: `${RADIUS}%`, transform: `rotate(${u.angle + 90}deg)` }}
          >
            <div className="travel w-full" style={{ animationDelay: `${i * 0.9}s` }}>
              <span className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_3px_hsl(var(--accent))]" />
            </div>
          </div>
        );
      })}
    </div>

    {/* Centre: full Aspireedge logo */}
    <div data-depth="4" className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[62%] logo-float">
        <div className="logo-glow absolute -inset-x-[22%] -inset-y-[60%]" />
        <div className="relative bg-white rounded-2xl px-5 py-4 shadow-2xl ring-4 ring-white/20">
          <Logo alt="" sizes="260px" priority className="w-full h-auto" />
        </div>
      </div>
    </div>

    {/* Unit chips around the orbit */}
    <div data-depth="9" className="absolute inset-0">
      {units.map((u, i) => {
        const { x, y } = place(u.angle);
        return (
          <div key={u.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}>
            <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-lg whitespace-nowrap hero-float" style={{ animationDelay: `${i * 0.6}s` }}>
              <span className="w-8 h-8 rounded-lg brand-gradient flex items-center justify-center">
                <u.icon size={16} className="text-white" />
              </span>
              <span className="text-sm font-semibold text-navy">{u.label}</span>
            </div>
          </div>
        );
      })}
    </div>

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

export default HeroVisual;
