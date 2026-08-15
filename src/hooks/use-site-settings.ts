import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type SeoEntry = { title: string; description: string; keywords: string };
export type SeoMap = Record<string, SeoEntry>;

export type SiteSettings = {
  // Header / brand
  logo_url: string;
  brand_name: string;
  brand_subtitle: string;
  phone: string;
  email: string;
  cta_label: string;
  cta_url: string;
  // Footer
  about: string;
  address: string;
  facebook: string;
  facebook_group: string;
  instagram: string;
  youtube: string;
  // General
  site_name: string;
  tagline: string;
  copyright: string;
  // Theme
  primary_color: string;   // hex
  accent_color: string;    // hex
  brand_color: string;     // hex (dark)
  font_family: string;
  radius: string;          // e.g. "0.75rem"
  // SEO per page
  seo: SeoMap;
};

export const SEO_PAGES = ["home", "program", "books", "teachers", "live-class", "contact"] as const;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  logo_url: "/assets/miu-logo-DnXq2mei.jpg",
  brand_name: "MIU",
  brand_subtitle: "Learn · Grow · Succeed",
  phone: "",
  email: "miuacademy12@gmail.com",
  cta_label: "রেজিস্ট্রেশন করুন",
  cta_url: "/auth?mode=signup",
  about: "MIU – Diploma Line এর প্রফেশনাল একাডেমিক প্ল্যাটফর্ম",
  address: "",
  facebook: "",
  facebook_group: "",
  instagram: "",
  youtube: "",
  site_name: "MIU",
  tagline: "Learn · Grow · Succeed",
  copyright: `© ${new Date().getFullYear()} MIU. All rights reserved.`,
  primary_color: "#3b6bff",
  accent_color: "#6d28d9",
  brand_color: "#0f1f4a",
  font_family: "Hind Siliguri",
  radius: "0.75rem",
  seo: SEO_PAGES.reduce((acc, p) => {
    acc[p] = { 
      title: `${p === 'home' ? 'MIU — Learn Grow Succeed | ডিপ্লোমা শিক্ষার্থীদের সেরা প্ল্যাটফর্ম' : p.charAt(0).toUpperCase() + p.slice(1) + ' — MIU'}`, 
      description: "MIU — বাংলাদেশের ডিপ্লোমা শিক্ষার্থীদের জন্য অনলাইন একাডেমিক প্ল্যাটফর্ম। লাইভ ক্লাস, পরীক্ষা, ম্যাটেরিয়ালস ও বই এক জায়গায়।", 
      keywords: "diploma, engineering, bd, miu, polytechnic" 
    };
    return acc;
  }, {} as SeoMap),
};

const CACHE_KEY = "site_settings_cache_v3";
const EVENT = "site-settings-updated";

let globalFetchPromise: Promise<SiteSettings> | null = null;
let lastFetchTimestamp = 0;
const CACHE_EXPIRY = 5 * 60 * 1000; // 5 minutes

function readCache(): SiteSettings {
  if (typeof window === "undefined") return DEFAULT_SITE_SETTINGS;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return DEFAULT_SITE_SETTINGS;
    const parsed = JSON.parse(raw);
    // Safety check: ensure brand is correct
    if (parsed.brand_name !== "MIU") return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...parsed };
  } catch { return DEFAULT_SITE_SETTINGS; }
}

function writeCache(s: SiteSettings) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(s)); } catch {}
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const now = Date.now();
  if (globalFetchPromise && (now - lastFetchTimestamp < CACHE_EXPIRY)) {
    return globalFetchPromise;
  }

  globalFetchPromise = (async () => {
    try {
      const { data } = await supabase.from("site_settings").select("key,value").in("key", ["header", "footer", "general", "theme", "seo"]);
      const map: Record<string, any> = {};
      (data ?? []).forEach((r: any) => { map[r.key] = r.value || {}; });
      const header = map.header || {};
      const footer = map.footer || {};
      const general = map.general || {};
      const theme = map.theme || {};
      const seo = map.seo || {};
      
      const s = {
        ...DEFAULT_SITE_SETTINGS,
        logo_url: header.logo_url || DEFAULT_SITE_SETTINGS.logo_url,
        brand_name: header.brand_name || DEFAULT_SITE_SETTINGS.brand_name,
        brand_subtitle: header.brand_subtitle || DEFAULT_SITE_SETTINGS.brand_subtitle,
        phone: header.phone || footer.phone || general.phone || "",
        email: header.email || footer.email || general.email || DEFAULT_SITE_SETTINGS.email,
        cta_label: header.cta_label || DEFAULT_SITE_SETTINGS.cta_label,
        cta_url: header.cta_url || DEFAULT_SITE_SETTINGS.cta_url,
        about: footer.about || DEFAULT_SITE_SETTINGS.about,
        address: footer.address || general.address || "",
        facebook: footer.facebook || "",
        facebook_group: footer.facebook_group || "",
        instagram: footer.instagram || "",
        youtube: footer.youtube || "",
        site_name: general.site_name || DEFAULT_SITE_SETTINGS.site_name,
        tagline: general.tagline || DEFAULT_SITE_SETTINGS.tagline,
        copyright: general.copyright || DEFAULT_SITE_SETTINGS.copyright,
        primary_color: theme.primary_color || DEFAULT_SITE_SETTINGS.primary_color,
        accent_color: theme.accent_color || DEFAULT_SITE_SETTINGS.accent_color,
        brand_color: theme.brand_color || DEFAULT_SITE_SETTINGS.brand_color,
        font_family: theme.font_family || DEFAULT_SITE_SETTINGS.font_family,
        radius: theme.radius || DEFAULT_SITE_SETTINGS.radius,
        seo: { ...DEFAULT_SITE_SETTINGS.seo, ...seo },
      };
      
      lastFetchTimestamp = Date.now();
      return s;
    } catch (err) {
      console.error("Fetch settings failed, using defaults:", err);
      return DEFAULT_SITE_SETTINGS;
    }
  })();

  return globalFetchPromise;
}

export async function saveSiteSettingsSection(key: "header" | "footer" | "general" | "theme" | "seo", value: any) {
  const { error } = await supabase.from("site_settings").upsert({ key, value } as any, { onConflict: "key" });
  if (error) throw error;
  notifySiteSettingsUpdated();
}

export function notifySiteSettingsUpdated() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(() => readCache());

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const s = await fetchSiteSettings();
        if (!mounted) return;
        setSettings(s);
        writeCache(s);
        window.dispatchEvent(new CustomEvent(EVENT));
      } catch {}
    }
    void load();
    const onUpdate = () => {
      // Clear promise to force refetch on manual update
      globalFetchPromise = null;
      void load();
    };
    window.addEventListener(EVENT, onUpdate);
    window.addEventListener("storage", (e) => { if (e.key === CACHE_KEY) onUpdate(); });
    return () => {
      mounted = false;
      window.removeEventListener(EVENT, onUpdate);
    };
  }, []);

  return settings;
}
