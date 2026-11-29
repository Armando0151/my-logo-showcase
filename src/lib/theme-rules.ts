// Règles pures du thème : testables sans navigateur.
export type Theme = "light" | "dark";
export type Preference = Theme | null;
export const THEME_KEY = "armandev-theme";
export function parsePreference(value: string | null): Preference {
  return value === "light" || value === "dark" ? value : null;
}
export function resolveTheme(preference: Preference, system: Theme): Theme { return preference ?? system; }
export function togglePreference(displayed: Theme, system: Theme): Preference {
  const target = displayed === "dark" ? "light" : "dark";
  return target === system ? null : target;
}
