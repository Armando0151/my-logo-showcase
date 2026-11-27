// Chiffres, services, avant/après, réalisations
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import * as Icons from "lucide-react";
import { ArrowRight, Clock, ExternalLink, Github, ShieldCheck, Gauge, GripVertical } from "lucide-react";
import { benefits, projectFilters, projects, services, stats, techs, waLink, type Project } from "@/data/content";
import { CodeGlyphs, Reveal, SectionTitle } from "./primitives";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function Stats() {
  return (
    <section id="chiffres" className="relative border-y border-paper/10 bg-navy py-16 text-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center">
            <p className="font-display text-4xl font-bold text-gradient sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></p>
            <p className="mt-2 text-sm text-paper/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-12">
          {[...techs, ...techs].map((t, i) => <span key={i} className="font-display text-xl font-semibold whitespace-nowrap text-paper/40">{t}</span>)}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 150, damping: 15 });
  const [g, setG] = useState({ x: 50, y: 50 });
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x); my.set(y); setG({ x: x * 100, y: y * 100 });
  };
  return (
    <motion.div onMouseMove={move} onMouseLeave={() => { mx.set(0.5); my.set(0.5); }} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative h-full rounded-3xl border border-line bg-white p-7 shadow-soft transition-colors hover:border-orange">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity group-hover:opacity-100" style={{ background: `radial-gradient(300px at ${g.x}% ${g.y}%, color-mix(in oklab, var(--orange) 14%, transparent), transparent)` }} />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="Services" title={<>Ce que je peux faire <span className="text-gradient">pour vous</span></>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[s.icon] ?? Icons.Code;
            return (
              <Reveal key={s.title} delay={i * 0.1}>
                <TiltCard>
                  <div className="bg-accent-gradient grid h-14 w-14 place-items-center rounded-2xl text-navy shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{s.text}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink">{s.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />{p}</li>)}</ul>
                  <a href={waLink(`Bonjour Armand, je souhaite un devis pour : ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
                    Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const setFrom = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const icons = [Clock, ShieldCheck, Gauge];
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-paper sm:py-32">
      <CodeGlyphs className="text-paper" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle dark eyebrow="Avant / Après" title={<>Du cahier à <span className="text-gradient">l'application</span></>} />
        <Reveal>
          <div ref={ref} className="relative aspect-[4/5] touch-none overflow-hidden rounded-3xl border border-paper/15 select-none sm:aspect-[16/8]"
            onPointerDown={(e) => { drag.current = true; setFrom(e.clientX); }}
            onPointerMove={(e) => drag.current && setFrom(e.clientX)}
            onPointerUp={() => (drag.current = false)} onPointerLeave={() => (drag.current = false)}>
            {/* APRÈS (fond) */}
            <div className="absolute inset-0 bg-navy-2 p-6 sm:p-10">
              <p className="text-right text-sm font-semibold text-orange">Après</p>
              <div className="ml-auto mt-4 grid max-w-md gap-3 sm:w-1/2">
                <div className="grid grid-cols-3 gap-2">{["Ventes", "Stock", "Clients"].map((l, k) => <div key={l} className="rounded-xl bg-paper/10 p-3"><p className="text-xs text-paper/60">{l}</p><p className="font-display text-lg font-bold">{["+18 %", "OK", "124"][k]}</p></div>)}</div>
                <div className="flex h-28 items-end gap-2 rounded-xl bg-paper/10 p-3">{[30, 55, 45, 70, 60, 85, 95].map((h, k) => <div key={k} className="bg-accent-gradient flex-1 rounded-t" style={{ height: `${h}%` }} />)}</div>
                <p className="text-sm text-paper/80">Un tableau de bord clair, tout au même endroit, en temps réel.</p>
                <p className="text-[10px] text-paper/40">Illustration</p>
              </div>
            </div>
            {/* AVANT (calque coupé) */}
            <div className="absolute inset-0 bg-paper p-6 text-navy sm:p-10" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <p className="text-sm font-semibold text-ink">Avant</p>
              <div className="relative mt-4 max-w-md sm:w-1/2">
                <div className="rotate-[-3deg] rounded-lg border border-line bg-white p-4 shadow-soft" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 22px, var(--line) 22px 23px)" }}>
                  {["Vente 12/03 … 15 000 ?", "Stock riz : ??", "Client M. K. — à rappeler", "Total : erreur"].map((l) => <p key={l} className="font-mono text-xs leading-[23px] text-ink line-through decoration-orange/60">{l}</p>)}
                </div>
                <div className="absolute -right-4 top-20 rotate-6 rounded-md border border-line bg-white px-3 py-2 font-mono text-[10px] shadow-soft">ventes_final_v3(2).xlsx</div>
                <p className="mt-8 text-sm text-ink">Cahiers, fichiers Excel éparpillés, erreurs, temps perdu.</p>
              </div>
            </div>
            {/* Poignée */}
            <div className="absolute inset-y-0 w-0.5 bg-orange" style={{ left: `${pos}%` }}>
              <button type="button" aria-label="Glisser pour comparer avant et après" role="slider" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
                onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }}
                className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-orange text-navy shadow-glow">
                <GripVertical className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {benefits.map((b, i) => {
            const I = icons[i] ?? Clock;
            return <Reveal key={b} delay={i * 0.15}><div className="flex items-center gap-3 rounded-2xl glass p-5"><I className="h-6 w-6 shrink-0 text-orange" /><p className="font-semibold">{b}</p></div></Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
      <div className="relative bg-navy p-4 pb-0">
        <div className="overflow-hidden rounded-t-xl border border-paper/10">
          <div className="flex gap-1 bg-navy-2 px-3 py-2"><span className="h-1.5 w-1.5 rounded-full bg-orange" /><span className="h-1.5 w-1.5 rounded-full bg-paper/30" /><span className="h-1.5 w-1.5 rounded-full bg-paper/30" /></div>
          <div className="relative aspect-[16/10] overflow-hidden">
            {p.image ? (
              <img src={p.image} alt={`Capture du projet ${p.title}`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <div className="diagonal-lines grid h-full w-full place-items-center bg-navy-2 transition-transform duration-700 group-hover:scale-105">
                <span className="font-display text-3xl font-bold text-gradient">{p.title}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/40" />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-wider text-orange uppercase">{p.subtitle}</p>
        <h3 className="mt-1 text-xl font-bold text-navy">{p.title}</h3>
        <dl className="mt-4 space-y-2 text-sm text-ink">
          <div><dt className="inline font-semibold text-navy">Problème : </dt><dd className="inline">{p.problem}</dd></div>
          <div><dt className="inline font-semibold text-navy">Solution : </dt><dd className="inline">{p.solution}</dd></div>
        </dl>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink ring-1 ring-line">{t}</li>)}</ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <a href={p.projectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-paper hover:bg-orange hover:text-navy">Voir le projet <ExternalLink className="h-3.5 w-3.5" /></a>
          <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-orange">Voir le code <Github className="h-3.5 w-3.5" /></a>
          {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-orange px-4 py-2 text-sm font-semibold text-orange">Démo en ligne</a>}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("Tous");
  const main = projects.filter((p) => !p.experimental && (filter === "Tous" || p.category === filter));
  const lab = projects.filter((p) => p.experimental);
  return (
    <section id="realisations" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="Réalisations" title={<>Des projets concrets, conçus pour de <span className="text-gradient">vrais besoins</span></>} />
        <div role="tablist" aria-label="Filtrer les projets" className="mb-10 flex flex-wrap justify-center gap-2">
          {projectFilters.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className="relative rounded-full px-4 py-2 text-sm font-semibold text-navy">
              {filter === f && <motion.span layoutId="filter-pill" className="bg-accent-gradient absolute inset-0 rounded-full" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{main.map((p) => <ProjectCard key={p.title} p={p} />)}</AnimatePresence>
        </motion.div>
        {filter === "Tous" && lab.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-6 text-center text-lg font-semibold text-ink">Projets d'expérimentation</h3>
            <div className="mx-auto grid max-w-md gap-6">{lab.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
          </div>
        )}
      </div>
    </section>
  );
}
