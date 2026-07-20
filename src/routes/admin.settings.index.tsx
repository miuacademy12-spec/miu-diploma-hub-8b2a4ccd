import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, saveSiteSettingsSection } from "@/hooks/use-site-settings";
import { Loader2, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings/")({ component: General });

function General() {
  const [form, setForm] = useState({
    site_name: DEFAULT_SITE_SETTINGS.site_name,
    tagline: DEFAULT_SITE_SETTINGS.tagline,
    email: DEFAULT_SITE_SETTINGS.email,
    phone: "",
    address: "",
    copyright: DEFAULT_SITE_SETTINGS.copyright,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const s = await fetchSiteSettings();
      setForm({
        site_name: s.site_name, tagline: s.tagline, email: s.email,
        phone: s.phone, address: s.address, copyright: s.copyright,
      });
      setLoading(false);
    })();
  }, []);

  async function save() {
    setSaving(true);
    try {
      await saveSiteSettingsSection("general", form);
      toast.success("General settings সেভ হয়েছে");
    } catch (err: any) { toast.error(err?.message || "Save failed"); }
    finally { setSaving(false); }
  }

  if (loading) return <Card className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></Card>;

  const labelCls = "text-xs font-semibold text-slate-600 mb-1 block";
  const inputCls = "w-full h-11 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm";

  return (
    <Card className="p-6 max-w-3xl">
      <div className="font-display font-bold text-lg text-[oklch(0.36_0.18_268)] mb-1">General Settings</div>
      <p className="text-xs text-slate-500 mb-6">সাইটের নাম, ট্যাগলাইন, যোগাযোগ ও কপিরাইট — যেকোনো জায়গায় update হয়ে যাবে।</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className={labelCls}>Site Name</label><input value={form.site_name} onChange={(e) => setForm({ ...form, site_name: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>Tagline</label><input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>Contact Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>Contact Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+8801XXXXXXXXX" /></div>
        <div className="md:col-span-2"><label className={labelCls}>Address</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputCls} placeholder="ঢাকা, বাংলাদেশ" /></div>
        <div className="md:col-span-2"><label className={labelCls}>Copyright Text</label><input value={form.copyright} onChange={(e) => setForm({ ...form, copyright: e.target.value })} className={inputCls} /></div>
      </div>
      <div className="mt-6 flex justify-end"><BtnPrimary onClick={save} disabled={saving} icon={saving ? Loader2 : Check}>Save</BtnPrimary></div>
    </Card>
  );
}
