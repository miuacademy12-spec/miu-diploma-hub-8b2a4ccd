import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, notifySiteSettingsUpdated } from "@/hooks/use-site-settings";
import { Facebook, Youtube, Instagram, Loader2, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings/footer")({ component: FooterS });

function FooterS() {
  const [form, setForm] = useState({
    about: DEFAULT_SITE_SETTINGS.about,
    address: "",
    email: DEFAULT_SITE_SETTINGS.email,
    phone: "",
    facebook: "",
    facebook_group: "",
    youtube: "",
    instagram: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const s = await fetchSiteSettings();
      setForm({
        about: s.about, address: s.address, email: s.email, phone: s.phone,
        facebook: s.facebook, facebook_group: s.facebook_group, youtube: s.youtube, instagram: s.instagram,
      });
      setLoading(false);
    })();
  }, []);

  async function save() {
    setSaving(true);
    try {
      const { error } = await supabase.from("site_settings").upsert({ key: "footer", value: form } as any, { onConflict: "key" });
      if (error) throw error;
      notifySiteSettingsUpdated();
      toast.success("সেভ হয়েছে");
    } catch (err: any) {
      toast.error(err?.message || "Save failed");
    } finally { setSaving(false); }
  }

  if (loading) return <Card className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></Card>;

  const labelCls = "text-xs font-semibold text-slate-600 mb-1 block";
  const inputCls = "w-full h-11 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm";

  return (
    <Card className="p-6 max-w-3xl">
      <div className="font-display font-bold text-lg text-[oklch(0.36_0.18_268)] mb-1">Footer Settings</div>
      <p className="text-xs text-slate-500 mb-6">সাইটের ফুটার — যোগাযোগ ও সোশ্যাল লিঙ্ক।</p>

      <label className={labelCls}>About Text</label>
      <textarea rows={3} value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })}
        className="w-full mt-1 mb-5 px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />

      <div className="grid md:grid-cols-2 gap-4 mb-5">
        <div>
          <label className={labelCls}>ইমেইল</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>ফোন</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+8801XXXXXXXXX" />
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>ঠিকানা</label>
          <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputCls} placeholder="Dhaka, Bangladesh" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {([
          { i: Facebook, l: "Facebook Page", k: "facebook" as const, ph: "https://facebook.com/yourpage" },
          { i: Facebook, l: "Facebook Group", k: "facebook_group" as const, ph: "https://facebook.com/groups/..." },
          { i: Youtube, l: "YouTube", k: "youtube" as const, ph: "https://youtube.com/@..." },
          { i: Instagram, l: "Instagram", k: "instagram" as const, ph: "https://instagram.com/..." },
        ]).map((s) => {
          const I = s.i;
          return (
            <div key={s.k}>
              <label className={`${labelCls} inline-flex items-center gap-1.5`}><I className="w-3 h-3" /> {s.l}</label>
              <input value={form[s.k]} onChange={(e) => setForm({ ...form, [s.k]: e.target.value })} className={inputCls} placeholder={s.ph} />
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500">এই social link গুলো home page-এর "যুক্ত হও আমাদের সাথে" section এবং footer-এ দেখা যাবে।</p>

      <div className="mt-6 flex justify-end">
        <BtnPrimary onClick={save} disabled={saving} icon={saving ? Loader2 : Check}>Save</BtnPrimary>
      </div>
    </Card>
  );
}

