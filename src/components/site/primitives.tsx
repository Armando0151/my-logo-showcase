// Briques réutilisables : apparition au scroll, bouton magnétique, symbole du logo, titres de section
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

/** Apparition : fondu + glissement + flou qui se dissipe, joué une seule fois */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Bouton/lien avec effet magnétique (desktop) */
export function Magnetic({ children, href, className, external, onClick }: { children: ReactNode; href?: string; className?: string; external?: boolean; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const reduce = useReducedMotion();
  const move = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.25);
  };
  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      style={{ x, y }}
      onMouseMove={move}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.96 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange", className)}
    >
      {children}
    </motion.a>
  );
}

/** Symbole « A </> » recréé en SVG. `draw` = animation de tracé (loader) */
export function LogoSymbol({ className, draw = false, light = true }: { className?: string; draw?: boolean; light?: boolean }) {
  const main = light ? "var(--foreground)" : "var(--paper-ink)";
  const dur = 0.9;
  const pathProps = (d: number) =>
    draw
      ? { initial: { pathLength: 0, fillOpacity: 0 }, animate: { pathLength: 1, fillOpacity: 1 }, transition: { pathLength: { duration: dur, delay: d }, fillOpacity: { duration: 0.3, delay: d + dur - 0.2 } } }
      : {};
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <motion.path d="M8 54 L29 12 Q32 7 35 12 L44 30 L38 30 L32 18 L15 54 Z" fill={main} stroke={main} strokeWidth="1" {...pathProps(0)} />
      <motion.path d="M36 34 H46 L56 52 Q57 55 53 55 H34 L42 44 Z" fill="var(--orange)" stroke="var(--orange)" strokeWidth="1" {...pathProps(0.15)} />
      <motion.path d="M24 40 L19 44 L24 48 M28 50 L32 38 M35 40 L40 44 L35 48" stroke="var(--orange)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" {...(draw ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: dur, delay: 0.3 } } : {})} />
    </svg>
  );
}

export function SectionTitle({ eyebrow, title, dark = false, className }: { eyebrow: string; title: ReactNode; dark?: boolean; className?: string }) {
  return (
    <Reveal className={cn("mx-auto mb-14 max-w-3xl text-center", className)}>
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">{eyebrow}</p>
      <h2 className={cn("text-3xl leading-tight font-bold sm:text-4xl md:text-5xl", dark ? "text-foreground" : "text-foreground")}>{title}</h2>
    </Reveal>
  );
}

/** Symboles de code en arrière-plan, faible opacité */
export function CodeGlyphs({ className }: { className?: string }) {
  const glyphs = [
    { t: "</>", c: "top-[12%] left-[6%] text-6xl" },
    { t: "{ }", c: "top-[60%] left-[12%] text-5xl" },
    { t: "</>", c: "top-[20%] right-[8%] text-4xl" },
    { t: "{ }", c: "bottom-[10%] right-[18%] text-7xl" },
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden font-mono font-bold", className)}>
      {glyphs.map((g, i) => (
        <span key={i} className={cn("animate-float absolute opacity-[0.06]", g.c)} style={{ animationDelay: `${i * 1.3}s` }}>{g.t}</span>
      ))}
    </div>
  );
}
