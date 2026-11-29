import { useEffect, useId, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";
import type { Preference } from "@/lib/theme-rules";

// Soleil à rayons diagonaux et lune creusée par un masque mobile.
export function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  const svg = useRef<SVGSVGElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const id = useId().replace(/:/g, "");
  const dark = resolved === "dark";
  useEffect(() => {
    const node = svg.current;
    if (!node) return;
    const ctx = gsap.context(() => {
      timeline.current = gsap.timeline({ paused: true })
        .to(".sun-ray", { scale: 0, rotation: -45, transformOrigin: "center", stagger: .03, duration: .25, ease: "power2.inOut" }, 0)
        .to(".moon-cutout", { attr: { cx: 16, cy: 8 }, duration: .45, ease: "power2.inOut" }, .05)
        .to(".sun-disc", { rotation: 12, transformOrigin: "center", duration: .2, ease: "back.out(1.4)" }, .35);
      timeline.current.progress(dark ? 1 : 0);
    }, node);
    return () => { timeline.current = null; ctx.revert(); };
  }, []);
  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) tl.progress(dark ? 1 : 0).pause();
    else dark ? tl.play() : tl.reverse();
  }, [dark]);
  const action = `Passer au thème ${dark ? "clair" : "sombre"}`;
  return (
    <span className="theme-toggle-wrap">
      <Button type="button" variant="theme" size="theme" aria-label={action}
        onClick={(e) => void toggle(e.currentTarget)}
        onMouseEnter={() => { if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.to(svg.current, { rotation: 12, scale: 1.06, duration: .2, ease: "power2.out" }); }}
        onMouseLeave={() => { gsap.to(svg.current, { rotation: 0, scale: 1, duration: .2 }); }}
        onPointerDown={(e) => { if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.to(e.currentTarget, { scale: .94, duration: .12 }); }}
        onPointerUp={(e) => { gsap.to(e.currentTarget, { scale: 1, duration: .12 }); }}
        onPointerCancel={(e) => { gsap.set(e.currentTarget, { scale: 1 }); }}>
        <svg ref={svg} viewBox="0 0 24 24" aria-hidden="true">
          <defs><mask id={id}><rect width="24" height="24" fill="var(--mask-visible)" /><circle className="moon-cutout" cx="30" cy="-6" r="6" fill="var(--mask-hidden)" /></mask></defs>
          <circle className="sun-disc" cx="12" cy="12" r="5.5" fill="currentColor" mask={`url(#${id})`} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => <g key={angle} transform={`rotate(${angle} 12 12)`}><path className="sun-ray" d="M11 2.5 L13 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></g>)}
        </svg>
        <span className="sr-only">{action}</span>
      </Button>
      <span className="theme-tooltip" aria-hidden="true">Mode {dark ? "clair" : "sombre"}</span>
    </span>
  );
}
export function ThemeChoices({ location }: { location: string }) {
  const { preference, resolved, setTheme } = useTheme();
  const choices: { value: Preference; label: string }[] = [{ value: null, label: `Automatique (${resolved === "dark" ? "sombre" : "clair"})` }, { value: "light", label: "Clair" }, { value: "dark", label: "Sombre" }];
  return (
    <fieldset className="theme-choices"><legend className="sr-only">Thème — {location}</legend>
      {choices.map((c) => <label key={c.value ?? "auto"}><input type="radio" name={`theme-${location}`} value={c.value ?? "auto"} checked={preference === c.value} onChange={() => void setTheme(c.value)} /><span>{c.label}</span></label>)}
    </fieldset>
  );
}
export function ThemeAnnouncement() {
  const { resolved } = useTheme();
  return <span className="sr-only" aria-live="polite" aria-atomic="true">Thème {resolved === "dark" ? "sombre" : "clair"} activé</span>;
}
