import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, saveSiteSettingsSection } from "@/hooks/use-site-settings";
import { Loader2, Check, Palette } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings/theme")({ component: ThemeS });

const presets = [
  { name: "MIU Indigo", primary: "#3b6bff", accent: "#6d28d9", brand: "#0f1f4a" },
  { name: "Emerald", primary: "#10b981", accent: "#059669", brand: "#064e3b" },
  { name: "Rose", primary: "#f43f5e", accent: "#e11d48", brand: "#500724" },
  { name: "Amber", primary: "#f59e0b", accent: "#d97706", brand: "#78350f" },
  { name: "Cyan", primary: "#06b6d4", accent: "#0891b2", brand: "#0c4a6e" },
  { name: "Violet", primary: "#8b5cf6", accent: "#7c3aed", brand: "#2e1065" },
];

const fonts = ["Hind Siliguri", "Noto Sans Bengali", "Poppins", "Inter", "Roboto", "Manrope"];
const radiuses = [
  { label: "Sharp", value: "0.25rem" },
  { label: "Default", value: "0.5rem" },
  { label: "Round", value: "0.75rem" },
  { label: "Extra", value: "1rem" },
];

function ThemeS() {
  const [form, setForm] = useState({
    primary_color: DEFAULT_SITE_SETTINGS.primary_color,
    accent_color: DEFAULT_SITE_SETTINGS.accent_color,
    brand_color: DEFAULT_SITE_SETTINGS.brand_color,
    font_family: DEFAULT_SITE_SETTINGS.font_family,
    radius: DEFAULT_SITE_SETTINGS.radius,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const s = await fetchSiteSettings();
      setForm({
        primary_color: s.primary_color, accent_color: s.accent_color, brand_color: s.brand_color,
        font_family: s.font_family, radius: s.radius,
      });
      setLoading(false);
    })();
  }, []);

  async function save() {
    setSaving(true);
    try {
      await saveSiteSettingsSection("theme", form);
      toast.success("Theme সেভ হয়েছে — পুরো সাইটে apply হবে");
    } catch (err: any) { toast.error(err?.message || "Save failed"); }
    finally { setSaving(false); }
  }

  if (loading) return <Card className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></Card>;

  const labelCls = "text-xs font-semibold text-slate-600 mb-2 block";

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <div className="font-display font-bold text-lg text-[oklch(0.36_0.18_268)] mb-4 inline-flex items-center gap-2"><Palette className="w-5 h-5" /> Color Presets</div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {presets.map((p) => {
            const active = p.primary === form.primary_color;
            return (
              <button key={p.name} onClick={() => setForm({ ...form, primary_color: p.primary, accent_color: p.accent, brand_color: p.brand })}
                className={`p-3 rounded-xl border-2 text-left transition ${active ? "border-[oklch(0.6_0.22_258)] ring-2 ring-[oklch(0.6_0.22_258)]/30" : "border-slate-200 hover:border-slate-300"}`}>
                <div className="flex gap-1 mb-2">
                  <span className="w-6 h-6 rounded-md" style={{ background: p.brand }} />
                  <span className="w-6 h-6 rounded-md" style={{ background: p.primary }} />
                  <span className="w-6 h-6 rounded-md" style={{ background: p.accent }} />
                </div>
                <div className="text-xs font-bold text-slate-800">{p.name}</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { k: "brand_color" as const, label: "Brand (Dark)" },
            { k: "primary_color" as const, label: "Primary" },
            { k: "accent_color" as const, label: "Accent" },
          ].map((c) => (
            <div key={c.k}>
              <label className={labelCls}>{c.label}</label>
              <div className="flex items-center gap-2">
                <input type="color" value={form[c.k]} onChange={(e) => setForm({ ...form, [c.k]: e.target.value })} className="w-11 h-11 rounded-xl border border-slate-200 cursor-pointer" />
                <input value={form[c.k]} onChange={(e) => setForm({ ...form, [c.k]: e.target.value })} className="flex-1 h-11 px-2 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-xs font-mono" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${form.brand_color}, ${form.primary_color}, ${form.accent_color})` }}>
          <div className="text-xs opacity-80 mb-1">Preview</div>
          <div className="text-lg font-bold" style={{ fontFamily: form.font_family }}>MIU — Diploma Line</div>
          <div className="text-xs opacity-90" style={{ fontFamily: form.font_family }}>Learn · Grow · Succeed</div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="font-display font-bold text-lg text-[oklch(0.36_0.18_268)] mb-4">Typography</div>
        <label className={labelCls}>Font Family</label>
        <div className="space-y-2 mb-6">
          {fonts.map((f) => (
            <label key={f} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${form.font_family === f ? "border-[oklch(0.6_0.22_258)] bg-[oklch(0.6_0.22_258)]/5" : "border-slate-200 hover:bg-slate-50"}`}>
              <input type="radio" name="font" checked={form.font_family === f} onChange={() => setForm({ ...form, font_family: f })} />
              <span className="font-medium text-slate-800" style={{ fontFamily: f }}>{f}</span>
              <span className="ml-auto text-sm text-slate-500" style={{ fontFamily: f }}>শিক্ষা · Learning</span>
            </label>
          ))}
        </div>

        <label className={labelCls}>Border Radius</label>
        <div className="grid grid-cols-4 gap-2 mb-6">
          {radiuses.map((r) => (
            <button key={r.value} onClick={() => setForm({ ...form, radius: r.value })}
              className={`p-3 border-2 transition ${form.radius === r.value ? "border-[oklch(0.6_0.22_258)] bg-[oklch(0.6_0.22_258)]/5" : "border-slate-200 hover:border-slate-300"}`}
              style={{ borderRadius: r.value }}>
              <div className="w-full h-8 bg-slate-200 mb-1" style={{ borderRadius: r.value }} />
              <div className="text-[11px] font-semibold text-slate-700">{r.label}</div>
            </button>
          ))}
        </div>

        <div className="flex justify-end"><BtnPrimary onClick={save} disabled={saving} icon={saving ? Loader2 : Check}>Apply Theme</BtnPrimary></div>
      </Card>
    </div>
  );
}
