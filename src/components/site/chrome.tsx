// En-tête, loader d'entrée, barre de progression, bouton WhatsApp flottant, pied de page
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Menu, MessageCircle, X } from "lucide-react";
import logo from "@/assets/armandev_logo.png.asset.json";
import { defaultWaMessage, nav, site, waLink } from "@/data/content";
import { LogoSymbol } from "./primitives";
import { cn } from "@/lib/utils";
import { ThemeAnnouncement, ThemeChoices, ThemeToggle } from "./theme-controls";

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-surface-high"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <LogoSymbol draw className="h-24 w-24" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="bg-accent-gradient fixed inset-x-0 top-0 z-[60] h-1 origin-left" />;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "bg-surface py-3 shadow-soft backdrop-blur-lg" : "py-5")}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#accueil" aria-label="Armandev, retour à l'accueil" className="relative z-50">
          <img src={logo.url} alt="Armandev" width={1920} height={453} className={cn("w-auto transition-all duration-500", scrolled ? "h-8" : "h-10")} />
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ThemeAnnouncement />
          <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="bg-accent-gradient hidden rounded-full px-5 py-2.5 text-sm font-semibold text-on-accent shadow-glow transition-transform hover:scale-105 sm:inline-flex">
            Devis gratuit
          </a>
          <button onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} className="relative z-50 grid h-11 w-11 place-items-center rounded-full glass text-foreground lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="diagonal-lines fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-surface-high px-8 lg:hidden"
          >
            {nav.map((n, i) => (
              <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }} className="py-2 font-display text-3xl font-bold text-foreground hover:text-accent-text">
                {n.label}
              </motion.a>
            ))}
            <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="bg-accent-gradient mt-6 rounded-full px-6 py-4 text-center font-semibold text-on-accent">
              Devis gratuit sur WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function FloatingWhatsApp() {
  const [tip, setTip] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setTip(true), 5000);
    const h = setTimeout(() => setTip(false), 14000);
    return () => { clearTimeout(t); clearTimeout(h); };
  }, []);
  return (
    <div className="fixed right-5 bottom-5 z-50 flex items-center gap-3">
      <AnimatePresence>
        {tip && (
          <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="hidden rounded-2xl bg-background px-4 py-2 text-sm font-medium text-foreground shadow-soft sm:block">
            Une question ? Écrivez-moi
          </motion.span>
        )}
      </AnimatePresence>
      <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp" className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-on-accent shadow-soft transition-transform hover:scale-110">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-whatsapp" />
        <MessageCircle className="relative h-7 w-7" />
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-surface-high pt-16 pb-10 text-muted-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="Armandev" loading="lazy" width={1920} height={453} className="h-10 w-auto" />
          <p className="mt-4 text-sm">{site.slogan}</p>
          <ThemeChoices location="pied de page" />
        </div>
        <nav aria-label="Liens du pied de page" className="grid grid-cols-2 gap-2 text-sm">
          {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-accent-text">{n.label}</a>)}
        </nav>
        <div className="flex gap-3 md:justify-end">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full glass hover:text-accent-text"><Github className="h-5 w-5" /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full glass hover:text-accent-text"><Linkedin className="h-5 w-5" /></a>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl items-center justify-between px-5 text-xs sm:px-8">
        <p>© 2026 Armandev. Tous droits réservés.</p>
        <a href="#accueil" aria-label="Retour en haut" className="group mr-20 grid h-10 w-10 place-items-center rounded-full border border-line hover:border-orange">
          <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
