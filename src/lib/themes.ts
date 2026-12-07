export type ThemeKey = "strong" | "abundant" | "brave" | "rising" | "leo";

type Theme = {
  /** Main accent colour */
  accent: string;
  /** Soft background tint */
  tint: string;
  /** Text colour that reads well on the accent */
  onAccent: string;
};

export const themes: Record<ThemeKey, Theme> = {
  strong: { accent: "#FF5A3C", tint: "#FFE7E1", onAccent: "#FFFFFF" },
  abundant: { accent: "#F2B705", tint: "#FFF4CC", onAccent: "#1F1A17" },
  brave: { accent: "#0F9D9A", tint: "#D9F3F2", onAccent: "#FFFFFF" },
  rising: { accent: "#7B3FE4", tint: "#EEE5FD", onAccent: "#FFFFFF" },
  leo: { accent: "#FF6FB5", tint: "#FFE4F1", onAccent: "#1F1A17" },
};

export function getTheme(key?: string | null): Theme {
  return themes[(key as ThemeKey) ?? "strong"] ?? themes.strong;
}

/** CSS custom properties so any component can use the pillar colour. */
export function themeStyle(key?: string | null): React.CSSProperties {
  const t = getTheme(key);
  return {
    "--accent": t.accent,
    "--tint": t.tint,
    "--on-accent": t.onAccent,
  } as React.CSSProperties;
}
