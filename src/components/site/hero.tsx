// Section d'accueil : dégradé animé, halo curseur, titre mot par mot, machine à écrire, mockups 3D
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { defaultWaMessage, hero, waLink } from "@/data/content";
import { CodeGlyphs, Magnetic } from "./primitives";

function Typing() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState(reduce ? hero.typing[0]! : "");
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const full = hero.typing[i] ?? "";
    const t = setTimeout(() => {
      if (!del) {
        const next = full.slice(0, txt.length + 1);
        setTxt(next);
        if (next === full) setTimeout(() => setDel(true), 1600);
      } else {
        const next = full.slice(0, txt.length - 1);
        setTxt(next);
        if (next === "") { setDel(false); setI((i + 1) % hero.typing.length); }
      }
    }, del ? 30 : 55);
    return () => clearTimeout(t);
  }, [txt, del, i, reduce]);
  return (
    <p className="mt-6 min-h-[2rem] text-lg text-paper/90 sm:text-xl" aria-live="off">
      <span className="text-paper/60">{hero.typingPrefix} </span>
      <span className="font-semibold text-orange">{txt}</span>
      <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-orange" />
    </p>
  );
}

function Mockups({ mx, my }: { mx: ReturnType<typeof useMotionValue<number>>; my: ReturnType<typeof useMotionValue<number>> }) {
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 20 });
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }} className="relative mx-auto w-full max-w-xl" aria-hidden="true">
      {/* Laptop : tableau de bord */}
      <div className="animate-float">
        <div className="rounded-t-2xl border border-paper/15 bg-navy-2 p-2 shadow-soft">
          <div className="mb-2 flex gap-1.5 px-1"><span className="h-2 w-2 rounded-full bg-orange" /><span className="h-2 w-2 rounded-full bg-line/40" /><span className="h-2 w-2 rounded-full bg-line/40" /></div>
          <div className="grid aspect-[16/10] grid-cols-[22%_1fr] gap-2 rounded-lg bg-navy p-2">
            <div className="space-y-2 rounded-md bg-paper/5 p-2">{[0, 1, 2, 3, 4].map((k) => <div key={k} className={`h-2 rounded ${k === 1 ? "bg-orange" : "bg-paper/15"}`} />)}</div>
            <div className="grid grid-rows-[auto_1fr] gap-2">
              <div className="grid grid-cols-3 gap-2">{["Ventes", "Stock", "Clients"].map((l) => <div key={l} className="rounded-md bg-paper/5 p-2"><p className="text-[8px] text-paper/50">{l}</p><div className="mt-1 h-2 w-2/3 rounded bg-paper/30" /></div>)}</div>
              <div className="flex items-end gap-1.5 rounded-md bg-paper/5 p-2">
                {[40, 65, 50, 80, 60, 90, 75, 95].map((h, k) => (
                  <motion.div key={k} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 1.6 + k * 0.08, duration: 0.6 }} className="bg-accent-gradient flex-1 rounded-t" />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-xl bg-line/30" />
      </div>
      {/* Téléphone : site vitrine */}
      <div className="animate-float absolute -bottom-8 -left-2 w-[30%] sm:-left-8" style={{ animationDelay: "1.5s" }}>
        <div className="rounded-[1.4rem] border-4 border-navy-2 bg-paper p-2 shadow-soft">
          <div className="mx-auto mb-2 h-1 w-8 rounded bg-line" />
          <div className="bg-accent-gradient mb-2 h-14 rounded-lg" />
          <div className="mb-1 h-1.5 w-3/4 rounded bg-navy/70" />
          <div className="mb-3 h-1.5 w-1/2 rounded bg-line" />
          <div className="grid grid-cols-2 gap-1">{[0, 1, 2, 3].map((k) => <div key={k} className="h-8 rounded bg-line/60" />)}</div>
          <div className="mt-2 h-4 rounded-full bg-orange" />
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const [glow, setGlow] = useState({ x: -500, y: -500 });
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    setGlow({ x: e.clientX - r.left, y: e.clientY - r.top });
  };
  const words = [
    ...hero.titleBefore.split(" ").map((w) => ({ w, hl: false })),
    { w: hero.titleHighlight, hl: true },
    ...hero.titleAfter.split(" ").map((w) => ({ w, hl: false })),
  ];
  return (
    <section id="accueil" onMouseMove={onMove} className="relative overflow-hidden bg-navy pt-32 pb-24 text-paper lg:min-h-screen lg:pt-40">
      {/* Mesh gradient animé */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-mesh absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-orange/25 blur-3xl" />
        <div className="animate-mesh absolute -bottom-40 -left-20 h-[30rem] w-[30rem] rounded-full bg-navy-2 blur-3xl" style={{ animationDelay: "-7s" }} />
        <div className="diagonal-lines absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute hidden h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/15 blur-3xl transition-[left,top] duration-200 ease-out lg:block" style={{ left: glow.x, top: glow.y }} />
      <CodeGlyphs className="text-paper" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-paper/90">
            <span className="relative flex h-2.5 w-2.5"><span className="animate-pulse-ring absolute inset-0 rounded-full bg-whatsapp" /><span className="relative h-2.5 w-2.5 rounded-full bg-whatsapp" /></span>
            {hero.badge}
          </motion.span>
          <h1 className="mt-6 text-4xl leading-[1.1] font-bold sm:text-5xl lg:text-6xl">
            {words.map((x, k) => (
              <motion.span key={k} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 1.5 + k * 0.07, duration: 0.5 }} className={`mr-[0.25em] inline-block ${x.hl ? "relative text-gradient" : ""}`}>
                {x.w}
                {x.hl && (
                  <svg viewBox="0 0 300 12" className="absolute -bottom-2 left-0 w-full" aria-hidden="true" preserveAspectRatio="none">
                    <motion.path d="M2 9 Q150 -2 298 8" stroke="var(--orange)" strokeWidth="4" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.4, duration: 0.8 }} />
                  </svg>
                )}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="mt-6 max-w-xl text-base text-paper/70 sm:text-lg">{hero.subtitle}</motion.p>
          <Typing />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic href={waLink(defaultWaMessage)} external className="bg-accent-gradient text-navy shadow-glow">
              Demander un devis gratuit <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Magnetic>
            <Magnetic href="#realisations" className="border border-paper/25 text-paper hover:border-orange">Voir mes réalisations</Magnetic>
          </motion.div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/70">
            {hero.reassurance.map((r) => <li key={r} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-orange" />{r}</li>)}
          </ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.7, duration: 0.8 }}>
          <Mockups mx={mx} my={my} />
        </motion.div>
      </div>
      <a href="#chiffres" aria-label="Défiler vers la suite" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-paper/50 lg:block">
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
