// Simulateur, formules, processus, à propos, secteurs, témoignages, FAQ, contact
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import * as Icons from "lucide-react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Github, Linkedin, Loader2, Mail, MapPin, MessageCircle, Plus } from "lucide-react";
import { about, defaultWaMessage, faq, packs, process, sectors, site, techs, testimonials, waLink } from "@/data/content";
import { CodeGlyphs, Magnetic, Reveal, SectionTitle } from "./primitives";
import { cn } from "@/lib/utils";

const types = ["Site professionnel", "Application web", "Application de gestion", "Autre"];
const levels = ["Simple", "Intermédiaire", "Complet"];
const delays = ["Dès que possible", "Dans 1 mois", "Dans 2 à 3 mois", "Pas pressé"];

function Choice({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={cn("rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-all", active ? "border-orange bg-orange/15 text-foreground" : "border-line text-muted-foreground hover:border-line")}>
      {label}
    </button>
  );
}

export function Simulator() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ type: "", level: "", delay: "", name: "", phone: "" });
  const [done, setDone] = useState(false);
  const canNext = step === 0 ? !!d.type : step === 1 ? !!d.level && !!d.delay : d.name.trim().length > 1 && /^[+\d\s]{8,20}$/.test(d.phone.trim());
  const msg = `Bonjour Armand, je suis ${d.name.trim()}. Projet : ${d.type}. Niveau : ${d.level}. Délai : ${d.delay}. Mon WhatsApp : ${d.phone.trim()}. Pouvez-vous me faire une proposition ?`;
  return (
    <section id="devis" className="relative overflow-hidden bg-surface-high py-24 text-foreground sm:py-32">
      <div className="diagonal-lines absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl px-5 sm:px-8">
        <SectionTitle dark eyebrow="Simulateur" title={<>Estimez votre projet en <span className="text-gradient">30 secondes</span></>} />
        <Reveal>
          <div className="rounded-3xl glass p-6 sm:p-10">
            {!done && (
              <div className="mb-8">
                <div className="mb-2 flex justify-between text-xs text-muted-foreground"><span>Étape {step + 1} sur 3</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-background/10"><motion.div className="bg-accent-gradient h-full" animate={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
              </div>
            )}
            <AnimatePresence mode="wait">
              <motion.div key={done ? "done" : step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
                {done ? (
                  <div className="text-center">
                    <div className="bg-accent-gradient mx-auto grid h-16 w-16 place-items-center rounded-full text-on-accent"><Check className="h-8 w-8" /></div>
                    <p className="mt-6 text-xl font-semibold">Merci {d.name.trim()} ! Je prépare une proposition adaptée et je vous réponds sous 24 h.</p>
                    <Magnetic href={waLink(msg)} external className="mt-8 bg-whatsapp text-on-accent"><MessageCircle className="h-5 w-5" /> Envoyer sur WhatsApp</Magnetic>
                  </div>
                ) : step === 0 ? (
                  <><h3 className="mb-4 text-lg font-semibold">Quel type de projet ?</h3><div className="grid gap-3 sm:grid-cols-2">{types.map((t) => <Choice key={t} label={t} active={d.type === t} onClick={() => setD({ ...d, type: t })} />)}</div></>
                ) : step === 1 ? (
                  <><h3 className="mb-4 text-lg font-semibold">Quel niveau de besoin ?</h3><div className="grid gap-3 sm:grid-cols-3">{levels.map((t) => <Choice key={t} label={t} active={d.level === t} onClick={() => setD({ ...d, level: t })} />)}</div>
                    <h3 className="mt-8 mb-4 text-lg font-semibold">Délai souhaité ?</h3><div className="grid gap-3 sm:grid-cols-2">{delays.map((t) => <Choice key={t} label={t} active={d.delay === t} onClick={() => setD({ ...d, delay: t })} />)}</div></>
                ) : (
                  <div className="grid gap-4">
                    <label className="text-sm font-semibold">Votre prénom<input value={d.name} maxLength={60} onChange={(e) => setD({ ...d, name: e.target.value })} className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-foreground outline-hidden focus:border-orange" /></label>
                    <label className="text-sm font-semibold">Votre numéro WhatsApp<input value={d.phone} maxLength={20} inputMode="tel" placeholder="+225 …" onChange={(e) => setD({ ...d, phone: e.target.value })} className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-foreground outline-hidden focus:border-orange" /></label>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            {!done && (
              <div className="mt-8 flex justify-between">
                <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} className="inline-flex items-center gap-1 text-sm text-muted-foreground disabled:invisible"><ArrowLeft className="h-4 w-4" /> Retour</button>
                <button type="button" disabled={!canNext} onClick={() => (step === 2 ? setDone(true) : setStep(step + 1))} className="bg-accent-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-on-accent disabled:opacity-40">
                  {step === 2 ? "Voir le résultat" : "Suivant"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Packs() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="Formules" title={<>Des formules <span className="text-gradient">claires</span></>} />
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {packs.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div className={cn("relative flex h-full flex-col rounded-3xl p-8 shadow-soft", p.featured ? "bg-surface-high text-foreground ring-2 ring-orange md:-translate-y-4" : "border border-line bg-surface text-foreground")}>
                {p.featured && <span className="bg-accent-gradient absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold text-on-accent">Le plus demandé</span>}
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className={cn("mt-3 font-display text-xl font-semibold", p.featured ? "text-accent-text" : "text-muted-foreground")}>{p.price ? `À partir de ${p.price}` : "Sur devis"}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">{p.items.map((it) => <li key={it} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />{it}</li>)}</ul>
                <a href={waLink(`Bonjour Armand, la formule ${p.name} m'intéresse.`)} target="_blank" rel="noopener noreferrer" className={cn("mt-8 rounded-full py-3 text-center font-semibold transition-transform hover:scale-[1.02]", p.featured ? "bg-accent-gradient text-on-accent" : "bg-surface-high text-on-accent")}>Choisir cette formule</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="processus" className="relative overflow-hidden bg-surface-high py-24 text-foreground sm:py-32">
      <CodeGlyphs className="text-foreground" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle dark eyebrow="Comment je travaille" title={<>Un processus simple, en <span className="text-gradient">4 étapes</span></>} />
        <div ref={ref} className="relative pl-12">
          <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-background/10"><motion.div style={{ height: h }} className="bg-accent-gradient w-full" /></div>
          {process.map((s, i) => (
            <Reveal key={s.title} className="relative mb-12 last:mb-0">
              <span className="bg-accent-gradient absolute top-0 -left-12 grid h-9 w-9 place-items-center rounded-full font-display font-bold text-on-accent shadow-glow">{i + 1}</span>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="a-propos" className="bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[2fr_3fr]">
        <Reveal className="relative mx-auto w-64 sm:w-80">
          <div className="bg-accent-gradient absolute -right-4 -bottom-4 h-full w-full rotate-6 rounded-3xl" aria-hidden="true" />
          <img src={site.avatar} alt="Armand Koffi, développeur web à San Pedro" loading="lazy" width={320} height={400} className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-soft" />
        </Reveal>
        <div>
          <Reveal><p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent-text uppercase">À propos</p>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Développeur web à San Pedro, pour vos projets en Côte d'Ivoire et ailleurs</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">{about.text}</p></Reveal>
          <Reveal delay={0.1}><h3 className="mt-8 font-bold text-foreground">Pourquoi Armandev ?</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">{about.why.map((w) => <li key={w} className="flex items-center gap-2 rounded-xl bg-surface p-3 text-sm font-semibold text-foreground ring-1 ring-line"><Check className="h-4 w-4 text-accent-text" />{w}</li>)}</ul></Reveal>
          <Reveal delay={0.2}><ul className="mt-6 flex flex-wrap gap-2">{techs.map((t) => <li key={t} className="rounded-full bg-surface-high px-3 py-1 text-xs font-medium text-foreground">{t}</li>)}</ul></Reveal>
        </div>
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section className="border-t border-line bg-background pb-24">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold text-foreground">Pour qui ?</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {sectors.map((s, i) => {
            const I = (Icons as unknown as Record<string, Icons.LucideIcon>)[s.icon] ?? Icons.Building;
            return (
              <Reveal key={s.label} delay={i * 0.05}>
                <div className="group flex h-full flex-col items-center gap-3 rounded-2xl bg-surface p-5 text-center ring-1 ring-line transition-all hover:-translate-y-1 hover:ring-orange">
                  <I className="h-8 w-8 text-accent-text transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                  <span className="text-sm font-semibold text-foreground">{s.label}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Masquée tant qu'aucun vrai témoignage n'est renseigné */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-surface-high py-24 text-foreground">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionTitle dark eyebrow="Témoignages" title="Ils m'ont fait confiance" />
        <div className="flex snap-x gap-6 overflow-x-auto pb-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="min-w-[85%] snap-center rounded-3xl glass p-8 sm:min-w-[60%]">
              <blockquote className="text-lg">« {t.text} »</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{t.name}, {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle eyebrow="FAQ" title="Questions fréquentes" />
        <div className="space-y-3">
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-foreground">
                  {f.q}<Plus className={cn("h-5 w-5 shrink-0 text-accent-text transition-transform duration-300", open === i && "rotate-45")} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <p className="px-5 pb-5 text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const v = { name: String(fd.get("name") ?? "").trim(), email: String(fd.get("email") ?? "").trim(), type: String(fd.get("type") ?? ""), message: String(fd.get("message") ?? "").trim() };
    const err: Record<string, string> = {};
    if (v.name.length < 2 || v.name.length > 100) err["name"] = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) || v.email.length > 255) err["email"] = "Adresse email invalide.";
    if (v.message.length < 10 || v.message.length > 1000) err["message"] = "Votre message doit faire entre 10 et 1000 caractères.";
    setErrors(err);
    if (Object.keys(err).length) return;
    const formId = import.meta.env["VITE_FORMSPREE_ID"] as string | undefined;
    if (!formId) {
      // Formulaire non branché : on bascule vers WhatsApp pour ne perdre aucune demande
      window.open(waLink(`Bonjour Armand, je suis ${v.name} (${v.email}). Projet : ${v.type}. ${v.message}`), "_blank", "noopener");
      setState("ok");
      return;
    }
    setState("loading");
    try {
      const r = await fetch(`https://formspree.io/f/${formId}`, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error();
      setState("ok");
      form.reset();
    } catch {
      setState("error");
    }
  };
  const input = "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-foreground outline-hidden focus:border-orange";
  return (
    <section id="contact" className="relative overflow-hidden bg-surface-high py-24 text-foreground sm:py-32">

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle dark eyebrow="Contact" title={<>Parlons de votre <span className="text-gradient">projet</span></>} />
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <Reveal>
            <Magnetic href={waLink(defaultWaMessage)} external className="w-full bg-whatsapp py-5 text-lg text-on-accent"><MessageCircle className="h-6 w-6" /> Discuter sur WhatsApp</Magnetic>
            <p className="mt-3 text-center text-sm text-muted-foreground">Réponse sous 24 h</p>
            <ul className="mt-8 space-y-4 text-muted-foreground">
              <li className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-accent-text" />{site.whatsappDisplay}</li>
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-accent-text" /><a href={`mailto:${site.email}`} className="break-all hover:text-accent-text">{site.email}</a></li>
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-accent-text" />{site.city} · clients à l'international</li>
            </ul>
            <div className="mt-8 flex gap-3">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full glass hover:text-accent-text"><Github className="h-5 w-5" /></a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full glass hover:text-accent-text"><Linkedin className="h-5 w-5" /></a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-3xl glass p-6 sm:p-8">
              {state === "ok" ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                  <div className="bg-accent-gradient mx-auto grid h-16 w-16 place-items-center rounded-full text-on-accent"><Check className="h-8 w-8" /></div>
                  <p className="mt-4 text-lg font-semibold">Merci ! Votre message est bien parti. Je vous réponds sous 24 h.</p>
                </motion.div>
              ) : (
                <>
                  <label className="text-sm font-semibold">Nom<input name="name" maxLength={100} className={input} />{errors["name"] && <span className="mt-1 block text-xs text-accent-text">{errors["name"]}</span>}</label>
                  <label className="text-sm font-semibold">Email<input name="email" type="email" maxLength={255} className={input} />{errors["email"] && <span className="mt-1 block text-xs text-accent-text">{errors["email"]}</span>}</label>
                  <label className="text-sm font-semibold">Type de projet
                    <span className="relative block"><select name="type" className={cn(input, "appearance-none")}>{types.map((t) => <option key={t}>{t}</option>)}</select><ChevronDown className="pointer-events-none absolute top-1/2 right-4 mt-1 h-4 w-4 -translate-y-1/2" /></span>
                  </label>
                  <label className="text-sm font-semibold">Message<textarea name="message" rows={4} maxLength={1000} className={input} />{errors["message"] && <span className="mt-1 block text-xs text-accent-text">{errors["message"]}</span>}</label>
                  {state === "error" && <p className="text-sm text-accent-text">L'envoi a échoué. Réessayez ou écrivez-moi sur WhatsApp.</p>}
                  <button type="submit" disabled={state === "loading"} className="bg-accent-gradient mt-2 inline-flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-on-accent shadow-glow disabled:opacity-60">
                    {state === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" /> Envoi…</> : <>Envoyer ma demande <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
