import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import {
  Loader2, UploadCloud, Trash2, GripVertical, Plus, Image as ImageIcon,
  Info, Monitor, Smartphone, X, Save, Eye, EyeOff, ArrowUp, ArrowDown,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings/banners")({ component: BannersSettings });

type Banner = {
  id: string;
  title: string | null;
  image_url: string | null;         // Desktop image
  mobile_image_url: string | null;  // Mobile / Tablet image
  sort_order: number | null;
  is_active: boolean | null;
};

type UploadTarget = "desktop" | "mobile";

const BANNER_LIMITS: Record<UploadTarget, { maxWidth: number; maxHeight: number; quality: number }> = {
  desktop: { maxWidth: 1920, maxHeight: 820, quality: 0.86 },
  mobile: { maxWidth: 1280, maxHeight: 720, quality: 0.86 },
};

function readImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Image টি পড়া যাচ্ছে না। অন্য image দিয়ে চেষ্টা করুন।"));
    };
    img.src = objectUrl;
  });
}

async function optimizeBannerImage(file: File, target: UploadTarget) {
  const img = await readImage(file);
  const limit = BANNER_LIMITS[target];
  const canvas = document.createElement("canvas");
  canvas.width = limit.maxWidth;
  canvas.height = limit.maxHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Image optimize করা যায়নি।");

  const targetRatio = limit.maxWidth / limit.maxHeight;
  const sourceRatio = img.naturalWidth / img.naturalHeight;
  let sourceWidth = img.naturalWidth;
  let sourceHeight = img.naturalHeight;
  let sourceX = 0;
  let sourceY = 0;

  if (sourceRatio > targetRatio) {
    sourceWidth = Math.round(img.naturalHeight * targetRatio);
    sourceX = Math.round((img.naturalWidth - sourceWidth) / 2);
  } else if (sourceRatio < targetRatio) {
    sourceHeight = Math.round(img.naturalWidth / targetRatio);
    sourceY = Math.round((img.naturalHeight - sourceHeight) / 2);
  }

  ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, limit.maxWidth, limit.maxHeight);
  return canvas.toDataURL("image/webp", limit.quality);
}

function BannersSettings() {
  const [rows, setRows] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Banner> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<UploadTarget | null>(null);
  const fileRefDesktop = useRef<HTMLInputElement>(null);
  const fileRefMobile = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("hero_banners")
        .select("id,title,image_url,mobile_image_url,sort_order,is_active")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      setRows((data ?? []) as any);
    } catch (err: any) {
      toast.error(err?.message ? `Banner load failed: ${err.message}` : "Banner load failed");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  function openNew() {
    setEditing({ title: "", image_url: "", mobile_image_url: "", sort_order: (rows.length + 1), is_active: true });
  }

  async function handleFile(file: File, target: UploadTarget) {
    if (!file.type.startsWith("image/")) { toast.error("শুধু image file support করে"); return; }
    if (file.size > 12 * 1024 * 1024) { toast.error("Image size 12MB-এর কম রাখুন"); return; }
    setUploading(target);
    try {
      const url = await optimizeBannerImage(file, target);
      setEditing((e) => ({
        ...(e ?? {}),
        ...(target === "desktop" ? { image_url: url } : { mobile_image_url: url }),
      }));
      toast.success(`${target === "desktop" ? "Desktop" : "Mobile"} banner ready — Save চাপুন`);
    } catch (err: any) {
      toast.error(err?.message ?? "Image process failed");
    } finally {
      setUploading(null);
      if (fileRefDesktop.current) fileRefDesktop.current.value = "";
      if (fileRefMobile.current) fileRefMobile.current.value = "";
    }
  }

  async function handleSave() {
    if (!editing) return;
    if (!editing.image_url) { toast.error("Desktop banner image select করুন"); return; }
    setSaving(true);
    try {
      const payload: any = {
        title: editing.title || null,
        image_url: editing.image_url,
        mobile_image_url: editing.mobile_image_url || null,
        sort_order: Number(editing.sort_order ?? rows.length + 1),
        is_active: editing.is_active ?? true,
      };
      const query = editing.id
        ? supabase.from("hero_banners").update(payload).eq("id", editing.id).select("id").single()
        : supabase.from("hero_banners").insert(payload).select("id").single();
      const { error } = await query;
      if (error) throw error;
      toast.success(editing.id ? "Banner updated" : "Banner saved");
      setEditing(null);
      await load();
    } catch (err: any) {
      toast.error(err?.message ? `Save failed: ${err.message}` : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(row: Banner) {
    try {
      const { error } = await supabase.from("hero_banners").update({ is_active: !row.is_active }).eq("id", row.id);
      if (error) throw error;
      await load();
    } catch (err: any) {
      toast.error(err?.message ?? "Status update failed");
    }
  }
  async function remove(row: Banner) {
    if (!confirm("Delete this banner?")) return;
    try {
      const { error } = await supabase.from("hero_banners").delete().eq("id", row.id);
      if (error) throw error;
      toast.success("Deleted");
      await load();
    } catch (err: any) {
      toast.error(err?.message ?? "Delete failed");
    }
  }
  async function move(row: Banner, dir: -1 | 1) {
    const sorted = [...rows].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    const idx = sorted.findIndex((r) => r.id === row.id);
    const swap = sorted[idx + dir];
    if (!swap) return;
    const a = row.sort_order ?? 0, b = swap.sort_order ?? 0;
    try {
      const [{ error: firstError }, { error: secondError }] = await Promise.all([
        supabase.from("hero_banners").update({ sort_order: b }).eq("id", row.id),
        supabase.from("hero_banners").update({ sort_order: a }).eq("id", swap.id),
      ]);
      if (firstError || secondError) throw (firstError ?? secondError);
      await load();
    } catch (err: any) {
      toast.error(err?.message ?? "Reorder failed");
    }
  }

  return (
    <div className="space-y-5">
      {/* Info */}
      <Card className="p-5">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl grid place-items-center shadow-md shrink-0" style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>
            <Info className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-slate-900 mb-1">Hero Banner গাইড</div>
            <p className="text-xs text-slate-600 mb-3">
              দুই ধরনের image select করুন — <b>Desktop</b> (wide) এবং <b>Mobile / Tablet</b> (16:9)।
              Desktop ভিজিটর desktop image দেখবে, mobile ও tablet ভিজিটর একই mobile image দেখবে।
              Banner image optimize হয়ে সরাসরি Supabase database-এ save হবে; Google Drive ব্যবহার হবে না।
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                { i: Monitor, t: "Desktop", s: "1920 × 820 px (≈ 21:9)" },
                { i: Smartphone, t: "Mobile & Tablet", s: "1280 × 720 px (16:9)" },
              ].map((x, k) => (
                <div key={k} className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2">
                  <x.i className="h-4 w-4 text-[oklch(0.48_0.2_263)] shrink-0" />
                  <div>
                    <div className="font-bold text-slate-800">{x.t}</div>
                    <div className="text-slate-500">{x.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* List */}
      <Card>
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <div>
            <div className="font-display font-bold text-[oklch(0.36_0.18_268)]">Hero Banners</div>
            <div className="text-xs text-slate-500">{rows.length} banner • Supabase database • reorder using arrows</div>
          </div>
          <BtnPrimary onClick={openNew} icon={Plus}>নতুন Banner</BtnPrimary>
        </div>

        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
        ) : rows.length === 0 ? (
            <div className="p-16 text-center text-slate-500 text-sm">
            <ImageIcon className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              কোনো banner নেই। উপরের "নতুন Banner" button থেকে select করে Save করুন।
          </div>
        ) : (
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {rows.map((r, idx) => (
              <div key={r.id} className="group rounded-2xl border border-slate-200 overflow-hidden bg-white hover:shadow-lg transition">
                <div className="grid grid-cols-[1fr_auto]">
                      <div className="relative aspect-[21/9] bg-slate-100">
                    {r.image_url ? (
                      <img src={r.image_url} alt={r.title ?? ""} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full grid place-items-center text-slate-400"><ImageIcon className="w-8 h-8" /></div>
                    )}
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-slate-700 inline-flex items-center gap-1">
                      <Monitor className="w-3 h-3" /> Desktop
                    </div>
                  </div>
                  <div className="relative w-32 aspect-video bg-slate-100 border-l border-slate-200">
                    {r.mobile_image_url ? (
                      <img src={r.mobile_image_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full grid place-items-center text-slate-300 text-[10px] text-center p-1">Mobile<br />missing</div>
                    )}
                    <div className="absolute top-1 left-1 bg-white/90 backdrop-blur px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-700 inline-flex items-center gap-1">
                      <Smartphone className="w-2.5 h-2.5" />
                    </div>
                  </div>
                </div>
                {!r.is_active && (
                  <div className="px-3 py-1 bg-slate-900/5 text-[10px] font-semibold text-slate-500 uppercase tracking-wide">Inactive</div>
                )}
                <div className="p-3 flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-800 truncate">{r.title || <span className="text-slate-400 font-normal">Untitled</span>}</div>
                    <div className="text-[11px] text-slate-500">#{r.sort_order ?? idx + 1}</div>
                  </div>
                  <button onClick={() => move(r, -1)} disabled={idx === 0} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-500 disabled:opacity-30" title="Move up"><ArrowUp className="w-4 h-4" /></button>
                  <button onClick={() => move(r, 1)} disabled={idx === rows.length - 1} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-500 disabled:opacity-30" title="Move down"><ArrowDown className="w-4 h-4" /></button>
                  <button onClick={() => toggleActive(r)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600" title={r.is_active ? "Hide" : "Show"}>
                    {r.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button onClick={() => setEditing(r)} className="text-xs font-semibold text-[oklch(0.6_0.22_258)] px-2 py-1 rounded-lg hover:bg-[oklch(0.6_0.22_258)]/10">Edit</button>
                  <button onClick={() => remove(r)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm grid place-items-center p-4" onClick={() => !saving && !uploading && setEditing(null)}>
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-display font-bold text-[oklch(0.36_0.18_268)] text-lg">{editing.id ? "Edit" : "নতুন"} Hero Banner</h3>
              <button onClick={() => setEditing(null)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="px-6 py-5 overflow-y-auto space-y-5">
              {/* Two uploaders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <UploadPanel
                  label="Desktop Banner"
                  hint="1920 × 820 px (≈ 21:9) • Supabase"
                  icon={Monitor}
                  required
                  ratioClass="aspect-[21/9]"
                  url={editing.image_url || ""}
                  uploading={uploading === "desktop"}
                  onPick={() => fileRefDesktop.current?.click()}
                />
                <input ref={fileRefDesktop} type="file" accept="image/*" className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f, "desktop"); }} />

                <UploadPanel
                  label="Mobile / Tablet Banner"
                  hint="1280 × 720 px (16:9) • Supabase"
                  icon={Smartphone}
                  ratioClass="aspect-video"
                  url={editing.mobile_image_url || ""}
                  uploading={uploading === "mobile"}
                  onPick={() => fileRefMobile.current?.click()}
                />
                <input ref={fileRefMobile} type="file" accept="image/*" className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f, "mobile"); }} />
              </div>

              {/* Title */}
              <div>
                <label className="text-xs font-semibold text-slate-700">Title <span className="text-slate-400 font-normal">(internal reference — banner-এ show হবে না)</span></label>
                <input value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="যেমন: Admission Campaign 2026"
                  className="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Sort Order</label>
                  <input type="number" value={editing.sort_order ?? 0}
                    onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                    className="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Status</label>
                  <label className="mt-2 flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={!!editing.is_active}
                      onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="w-4 h-4" />
                    <span className="text-sm text-slate-600">Active (homepage-এ show হবে)</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-2 bg-slate-50">
               <button type="button" onClick={() => setEditing(null)} disabled={saving || !!uploading} className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-white">Cancel</button>
               <button type="button" onClick={handleSave} disabled={saving || !!uploading || !editing.image_url}
                className="h-10 px-5 rounded-xl text-white text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save to Supabase
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function UploadPanel({
  label, hint, icon: Icon, ratioClass, url, uploading, onPick, required,
}: {
  label: string; hint: string; icon: any; ratioClass: string;
  url: string; uploading: boolean; onPick: () => void; required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
        <Icon className="w-3.5 h-3.5 text-[oklch(0.48_0.2_263)]" /> {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <div className="mt-1 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/60 overflow-hidden">
        {url ? (
          <div className="relative">
            <img src={url} alt="" className={`w-full ${ratioClass} object-cover`} />
            <button onClick={onPick} disabled={uploading}
              className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-white/95 text-xs font-semibold text-slate-700 shadow hover:bg-white">
              {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UploadCloud className="w-3.5 h-3.5" />} Replace
            </button>
          </div>
        ) : (
            <button type="button" onClick={onPick} disabled={uploading}
            className={`w-full ${ratioClass} flex flex-col items-center justify-center gap-2 text-slate-600 hover:text-[oklch(0.6_0.22_258)]`}>
            {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <UploadCloud className="w-7 h-7" />}
            <div className="text-xs font-semibold">{uploading ? "Image প্রস্তুত হচ্ছে…" : "Image select করুন"}</div>
            <div className="text-[10px] text-slate-400">{hint}</div>
          </button>
        )}
      </div>
    </div>
  );
}
