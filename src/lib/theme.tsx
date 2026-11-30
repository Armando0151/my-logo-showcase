// Thème partagé : toute lecture/écriture du stockage reste protégée.
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { gsap } from "gsap";

export type Theme = "light" | "dark";
export type Preference = Theme | null;
const KEY = "armandev-theme";
let preference: Preference = null;
let resolved: Theme = "light";
let initialized = false;
let switching = false;
const listeners = new Set<() => void>();
let snapshot: { preference: Preference; resolved: Theme } = { preference, resolved };
const system = (): Theme => window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const read = (): Preference => { try { const v = localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : null; } catch { return preference; } };
function emit() { snapshot = { preference, resolved }; listeners.forEach((fn) => fn()); }
function apply(p: Preference) {
  preference = p;
  resolved = p ?? system();
  document.documentElement.dataset["theme"] = resolved;
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = bg; });
  emit();
}
function init() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  apply(read());
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (preference === null) void change(null);
  });
  window.addEventListener("storage", (e) => { if (e.key === KEY || e.key === null) void change(read()); });
}
function subscribe(fn: () => void) { listeners.add(fn); init(); return () => { listeners.delete(fn); }; }
const serverSnapshot = { preference: null as Preference, resolved: "light" as Theme };

async function change(p: Preference, button?: HTMLElement) {
  if (switching) return;
  switching = true;
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const low = window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
  try { p === null ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, p); } catch { /* Stockage indisponible : préférence en mémoire. */ }
  root.classList.add("theme-switching");
  try {
    if (reduce) { apply(p); return; }
    const rect = button?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : innerHeight / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const circle = !!button && !low;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
    if (doc.startViewTransition) {
      const t = doc.startViewTransition(() => apply(p));
      await t.ready;
      const animation = root.animate(circle ? { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] } : { opacity: [0, 1] }, { duration: circle ? 800 : 250, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" });
      await animation.finished;
      await t.finished;
    } else {
      const overlay = document.createElement("div");
      overlay.className = "theme-overlay";
      overlay.dataset["target"] = p ?? system();
      document.body.append(overlay);
      await new Promise<void>((finish) => {
        gsap.fromTo(overlay, circle ? { clipPath: `circle(0px at ${x}px ${y}px)` } : { opacity: 0 }, { ...(circle ? { clipPath: `circle(${radius}px at ${x}px ${y}px)` } : { opacity: 1 }), duration: circle ? .8 : .25, ease: "power3.out", onComplete: finish });
      });
      apply(p);
      await new Promise<void>((finish) => { gsap.to(overlay, { opacity: 0, duration: .15, onComplete: finish }); });
      overlay.remove();
    }
  } catch { apply(p); document.querySelector(".theme-overlay")?.remove(); }
  finally { root.classList.remove("theme-switching"); switching = false; button?.focus({ preventScroll: true }); }
}
const ThemeContext = createContext(true);
export function ThemeProvider({ children }: { children: ReactNode }) { return <ThemeContext.Provider value={true}>{children}</ThemeContext.Provider>; }
export function useTheme() {
  useContext(ThemeContext);
  const state = useSyncExternalStore(subscribe, () => snapshot, () => serverSnapshot);
  return { ...state, setTheme: (p: Preference, button?: HTMLElement) => change(p, button), toggle: (button: HTMLElement) => { const target = resolved === "dark" ? "light" : "dark"; return change(target === system() ? null : target, button); } };
}
