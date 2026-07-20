import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import { DEFAULT_SITE_SETTINGS, SEO_PAGES, fetchSiteSettings, saveSiteSettingsSection, type SeoMap } from "@/hooks/use-site-settings";
import { Loader2, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings/seo")({ component: SEO });

const labels: Record<string, string> = {
  home: "Home", program: "Program", books: "Suggestions", teachers: "Teachers", "live-class": "Live Class", contact: "Contact",
};

function SEO() {
  const [seo, setSeo] = useState<SeoMap>(DEFAULT_SITE_SETTINGS.seo);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [savingAll, setSavingAll] = useState(false);

  useEffect(() => {
    void (async () => {
      const s = await fetchSiteSettings();
      setSeo(s.seo);
      setLoading(false);
    })();
  }, []);

  async function save(page?: string) {
    if (page) setSaving(page); else setSavingAll(true);
    try {
      await saveSiteSettingsSection("seo", seo);
      toast.success(page ? `${labels[page]} SEO সেভ হয়েছে` : "সব SEO সেভ হয়েছে");
    } catch (err: any) { toast.error(err?.message || "Save failed"); }
    finally { setSaving(null); setSavingAll(false); }
  }

  function update(page: string, field: "title" | "description" | "keywords", val: string) {
    setSeo((prev) => ({ ...prev, [page]: { ...(prev[page] || { title: "", description: "", keywords: "" }), [field]: val } }));
  }

  if (loading) return <Card className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></Card>;

  return (
    <div className="space-y-4">
      <Card className="p-4 flex items-center justify-between">
        <div>
          <div className="font-display font-bold text-[oklch(0.36_0.18_268)]">SEO Meta Tags</div>
          <div className="text-xs text-slate-500">প্রতিটি page-এর জন্য alada title, description ও keywords — search engine এ শো করবে।</div>
        </div>
        <BtnPrimary onClick={() => save()} disabled={savingAll} icon={savingAll ? Loader2 : Check}>Save All</BtnPrimary>
      </Card>

      {SEO_PAGES.map((p) => {
        const entry = seo[p] || { title: "", description: "", keywords: "" };
        return (
          <Card key={p} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-display font-bold text-[oklch(0.36_0.18_268)]">{labels[p]} Page</div>
              <button onClick={() => save(p)} disabled={saving === p} className="h-9 px-4 rounded-xl text-white text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60" style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>
                {saving === p ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />} Save
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-500">Meta Title <span className="text-slate-400">({entry.title.length}/60)</span></label>
                <input value={entry.title} onChange={(e) => update(p, "title", e.target.value)} className="w-full h-10 mt-1 px-3 rounded-lg border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />
              </div>
              <div>
                <label className="text-xs text-slate-500">Keywords (comma-separated)</label>
                <input value={entry.keywords} onChange={(e) => update(p, "keywords", e.target.value)} className="w-full h-10 mt-1 px-3 rounded-lg border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs text-slate-500">Meta Description <span className="text-slate-400">({entry.description.length}/160)</span></label>
                <textarea rows={2} value={entry.description} onChange={(e) => update(p, "description", e.target.value)} className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
