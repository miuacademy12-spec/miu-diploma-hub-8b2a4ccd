import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type SiteSettings = {
  logo_url: string;
  brand_name: string;
  brand_subtitle: string;
  phone: string;
  email: string;
  cta_label: string;
  cta_url: string;
  about: string;
  address: string;
  facebook: string;
  instagram: string;
  youtube: string;
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  logo_url: "",
  brand_name: "MIU",
  brand_subtitle: "Learn · Grow · Succeed",
  phone: "",
  email: "miuacademy12@gmail.com",
  cta_label: "শুরু করুন",
  cta_url: "/auth",
  about: "MIU – Diploma Line এর প্রফেশনাল একাডেমিক প্ল্যাটফর্ম",
  address: "",
  facebook: "",
  instagram: "",
  youtube: "",
};

const CACHE_KEY = "site_settings_cache_v1";
const EVENT = "site-settings-updated";

function readCache(): SiteSettings {
  if (typeof window === "undefined") return DEFAULT_SITE_SETTINGS;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(raw) };
  } catch { return DEFAULT_SITE_SETTINGS; }
}

function writeCache(s: SiteSettings) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(s)); } catch {}
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const { data } = await supabase.from("site_settings").select("key,value").in("key", ["header", "footer"]);
  const header = (data?.find((r: any) => r.key === "header")?.value as any) || {};
  const footer = (data?.find((r: any) => r.key === "footer")?.value as any) || {};
  return {
    ...DEFAULT_SITE_SETTINGS,
    logo_url: header.logo_url || "",
    brand_name: header.brand_name || DEFAULT_SITE_SETTINGS.brand_name,
    brand_subtitle: header.brand_subtitle || DEFAULT_SITE_SETTINGS.brand_subtitle,
    phone: header.phone || footer.phone || "",
    email: header.email || footer.email || DEFAULT_SITE_SETTINGS.email,
    cta_label: header.cta_label || DEFAULT_SITE_SETTINGS.cta_label,
    cta_url: header.cta_url || DEFAULT_SITE_SETTINGS.cta_url,
    about: footer.about || DEFAULT_SITE_SETTINGS.about,
    address: footer.address || "",
    facebook: footer.facebook || "",
    instagram: footer.instagram || "",
    youtube: footer.youtube || "",
  };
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
      } catch {}
    }
    void load();
    const onUpdate = () => void load();
    window.addEventListener(EVENT, onUpdate);
    window.addEventListener("storage", (e) => { if (e.key === CACHE_KEY) onUpdate(); });
    return () => {
      mounted = false;
      window.removeEventListener(EVENT, onUpdate);
    };
  }, []);

  return settings;
}
