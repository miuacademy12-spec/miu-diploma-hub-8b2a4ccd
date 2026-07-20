import { useEffect } from "react";
import { useSiteSettings } from "@/hooks/use-site-settings";

// Convert hex → oklch approximation (via css color-mix trick using hex directly).
// Modern browsers accept hex in oklch()? No — but we can just set CSS vars as hex,
// since tokens are used via var() in gradients and Tailwind arbitrary values.
export function ThemeApplier() {
  const s = useSiteSettings();
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary", s.primary_color);
    root.style.setProperty("--accent", s.accent_color);
    root.style.setProperty("--ring", s.accent_color);
    root.style.setProperty("--brand", s.brand_color);
    root.style.setProperty("--brand-accent", s.accent_color);
    root.style.setProperty("--radius", s.radius);
    root.style.setProperty(
      "--gradient-brand",
      `linear-gradient(135deg, ${s.brand_color}, ${s.accent_color})`,
    );
    root.style.setProperty(
      "--gradient-hero",
      `linear-gradient(135deg, ${s.brand_color} 0%, ${s.primary_color} 60%, ${s.accent_color} 100%)`,
    );
    root.style.setProperty("--font-display", `"${s.font_family}", "Noto Sans Bengali", system-ui, sans-serif`);
    root.style.setProperty("--font-sans", `"${s.font_family}", "Noto Sans Bengali", system-ui, sans-serif`);
  }, [s.primary_color, s.accent_color, s.brand_color, s.font_family, s.radius]);

  // Update <title> dynamically for the home page metadata baseline
  useEffect(() => {
    const home = s.seo?.home;
    if (home?.title && typeof document !== "undefined") {
      document.title = home.title;
    }
  }, [s.seo]);

  return null;
}
