import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, notifySiteSettingsUpdated } from "@/hooks/use-site-settings";
import { Upload, Loader2, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings/header")({ component: HeaderS });

async function compressToDataUrl(file: File, maxSize = 320, quality = 0.9): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bmp, 0, 0, w, h);
  return canvas.toDataURL("image/webp", quality);
}

function HeaderS() {
  const [form, setForm] = useState({
    logo_url: "",
    brand_name: DEFAULT_SITE_SETTINGS.brand_name,
    brand_subtitle: DEFAULT_SITE_SETTINGS.brand_subtitle,
    phone: "",
    email: DEFAULT_SITE_SETTINGS.email,
    cta_label: DEFAULT_SITE_SETTINGS.cta_label,
    cta_url: DEFAULT_SITE_SETTINGS.cta_url,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void (async () => {
      const s = await fetchSiteSettings();
      setForm({
        logo_url: s.logo_url,
        brand_name: s.brand_name,
        brand_subtitle: s.brand_subtitle,
        phone: s.phone,
        email: s.email,
        cta_label: s.cta_label,
        cta_url: s.cta_url,
      });
      setLoading(false);
    })();
  }, []);

  async function onPickLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error("সর্বোচ্চ 5MB"); return; }
    setUploading(true);
    try {
      const dataUrl = await compressToDataUrl(file);
      setForm((f) => ({ ...f, logo_url: dataUrl }));
      toast.success("লোগো প্রস্তুত — Save চাপুন");
    } catch (err: any) {
      toast.error(err?.message || "লোগো process করা যায়নি");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function save() {
    setSaving(true);
    try {
      const { error } = await supabase.from("site_settings").upsert({ key: "header", value: form } as any, { onConflict: "key" });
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
      <div className="font-display font-bold text-lg text-[oklch(0.36_0.18_268)] mb-1">Header / Brand Settings</div>
      <p className="text-xs text-slate-500 mb-6">এখানে আপডেট করলে হোমপেজ, লগইন পেজ, অ্যাডমিন প্যানেল — সব জায়গায় লোগো/নাম/কনট্যাক্ট পরিবর্তন হবে।</p>

      <label className={labelCls}>লোগো</label>
      <div className="mt-1 mb-5 flex items-center gap-4">
        <div className="w-20 h-20 rounded-2xl bg-slate-100 grid place-items-center overflow-hidden ring-2 ring-slate-200">
          {form.logo_url
            ? <img src={form.logo_url} alt="logo" className="w-full h-full object-cover" />
            : <span className="font-display font-black text-2xl text-[oklch(0.48_0.2_263)]">{(form.brand_name[0] || "M").toUpperCase()}</span>}
        </div>
        <div className="flex flex-col gap-2">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickLogo} />
          <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
            className="h-10 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {form.logo_url ? "লোগো বদলান" : "লোগো আপলোড"}
          </button>
          {form.logo_url && (
            <button type="button" onClick={() => setForm((f) => ({ ...f, logo_url: "" }))}
              className="text-xs text-red-600 hover:underline text-left">লোগো সরান</button>
          )}
          <p className="text-[11px] text-slate-500">Square PNG/JPG, max 5MB — WebP-এ compress হবে</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Brand Name</label>
          <input value={form.brand_name} onChange={(e) => setForm({ ...form, brand_name: e.target.value })} className={inputCls} placeholder="MIU" />
        </div>
        <div>
          <label className={labelCls}>Tagline</label>
          <input value={form.brand_subtitle} onChange={(e) => setForm({ ...form, brand_subtitle: e.target.value })} className={inputCls} placeholder="Learn · Grow · Succeed" />
        </div>
        <div>
          <label className={labelCls}>ফোন নম্বর</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="+8801XXXXXXXXX" />
        </div>
        <div>
          <label className={labelCls}>ইমেইল</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="hello@example.com" />
        </div>
        <div>
          <label className={labelCls}>CTA Button Text</label>
          <input value={form.cta_label} onChange={(e) => setForm({ ...form, cta_label: e.target.value })} className={inputCls} placeholder="শুরু করুন" />
        </div>
        <div>
          <label className={labelCls}>CTA Link</label>
          <input value={form.cta_url} onChange={(e) => setForm({ ...form, cta_url: e.target.value })} className={inputCls} placeholder="/auth" />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <BtnPrimary onClick={save} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          Save
        </BtnPrimary>
      </div>
    </Card>
  );
}
