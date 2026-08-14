import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader, Card, BtnPrimary, BtnGhost } from "@/components/admin/AdminShell";
import { StatCards, PillTabs, SectionLabel } from "@/components/admin/AdminUI";
import { Video, Play, Loader2, Plus, X, Save, Search, Edit3, Trash2, ImageIcon, Info } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/live-classes")({ component: LiveClasses });

type Row = {
  id: string; title: string; subject: string | null; description: string | null;
  thumbnail_url: string | null; video_url: string | null;
  is_free: boolean; is_published: boolean; sort_order: number | null;
  scheduled_at: string | null; created_at: string;
  original_filename?: string | null;
  file_size_kb?: number | null;
  drive_mime_type?: string | null;
};

const empty: Partial<Row> = {
  title: "", subject: "", description: "",
  thumbnail_url: "", video_url: "",
  is_free: true, is_published: true, sort_order: 0, scheduled_at: null,
};

function LiveClasses() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Row> | null>(null);
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft" | "free">("all");

  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("live_classes").select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setRows((data ?? []) as any);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return rows.filter(r => {
      if (filter === "published" && !r.is_published) return false;
      if (filter === "draft" && r.is_published) return false;
      if (filter === "free" && !r.is_free) return false;
      if (q) {
        const s = q.toLowerCase();
        return [r.title, r.subject].some(v => (v ?? "").toLowerCase().includes(s));
      }
      return true;
    });
  }, [rows, q, filter]);

  async function save() {
    if (!editing) return;
    if (!editing.title?.trim()) { toast.error("ক্লাসের নাম দিন"); return; }
    setSaving(true);
    try {
      const payload: any = {
        title: editing.title,
        subject: editing.subject || null,
        description: editing.description || null,
        thumbnail_url: editing.thumbnail_url || null,
        video_url: editing.video_url || null,
        is_free: !!editing.is_free,
        is_published: !!editing.is_published,
        sort_order: Number(editing.sort_order ?? 0),
        scheduled_at: editing.scheduled_at || null,
      };
      if (editing.id) {
        const { error } = await supabase.from("live_classes").update(payload).eq("id", editing.id);
        if (error) throw error;
        toast.success("সফলভাবে আপডেট হয়েছে ✓");
      } else {
        const { error } = await supabase.from("live_classes").insert(payload);
        if (error) throw error;
        toast.success("সফলভাবে তৈরি হয়েছে ✓");
      }
      setEditing(null);
      await load();
      window.location.reload();
    } catch (e: any) { 
      console.error("Save error:", e);
      toast.error(e?.message || "সেভ ব্যর্থ"); 
    } finally { 
      setSaving(false); 
    }
  }

  async function remove(id: string) {
    if (!confirm("এই ক্লাসটি মুছে ফেলবেন?")) return;
    const { error } = await supabase.from("live_classes").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("মুছে ফেলা হয়েছে");
    load();
  }

  const stats = [
    { label: "মোট ক্লাস", value: rows.length, icon: Video, grad: "from-red-400 to-rose-600", glow: "248,113,113", sub: "সব লাইভ ক্লাস" },
    { label: "Published", value: rows.filter(r => r.is_published).length, icon: Play, grad: "from-emerald-400 to-teal-600", glow: "52,211,153", sub: "লাইভ দেখা যাচ্ছে" },
    { label: "Draft", value: rows.filter(r => !r.is_published).length, icon: Edit3, grad: "from-amber-400 to-orange-500", glow: "245,158,11", sub: "এখনো publish হয়নি" },
    { label: "Free", value: rows.filter(r => r.is_free).length, icon: Play, grad: "from-sky-400 to-blue-600", glow: "56,189,248", sub: "ফ্রি ক্লাস" },
  ];

  return (
    <div>
      <PageHeader
        title="Live Classes"
        subtitle="হোম পেজের 'আমাদের সকল ফ্রি ক্লাসসমূহ' section এখান থেকে manage হয়"
        breadcrumb={["Admin", "একাডেমিক", "Live Classes"]}
        actions={<BtnPrimary onClick={() => setEditing({ ...empty })} icon={Plus}>নতুন ক্লাস</BtnPrimary>}
      />

      <StatCards items={stats} />

      <Card className="p-4 mb-4 bg-blue-50/60 border-blue-200">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <div className="font-bold mb-1">ব্যবহার নির্দেশিকা</div>
            <ul className="list-disc pl-5 space-y-0.5 text-blue-800/90">
              <li>এখান থেকে যেসব ক্লাস <b>Published + Free</b> হবে সেগুলো home page-এ automatic show করবে।</li>
              <li><b>Thumbnail ratio: 16:9</b> (recommended 1280×720 px, JPG/WebP/PNG) — এই ratio ছাড়া image cropped দেখাবে।</li>
              <li>Video URL না দিলেও চলবে (thumbnail card হিসেবে show হবে)। YouTube/Facebook/Vimeo link কাজ করবে।</li>
              <li>ক্লাসের নাম বাংলা বা ইংরেজি — আপনার ইচ্ছামতো দিতে পারবেন।</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ক্লাসের নাম / subject খুঁজুন..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 outline-none text-sm focus:border-[oklch(0.6_0.22_258)]" />
          </div>
          <PillTabs
            value={filter}
            onChange={(v) => setFilter(v as any)}
            options={[
              { value: "all", label: `সব (${rows.length})` },
              { value: "published", label: "Published" },
              { value: "draft", label: "Draft" },
              { value: "free", label: "Free" },
            ]}
          />
        </div>

        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-sm">কোনো ক্লাস পাওয়া যায়নি। উপরের "নতুন ক্লাস" button থেকে যোগ করুন।</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {filtered.map(r => (
              <div key={r.id} className="rounded-2xl border border-slate-200 overflow-hidden bg-white hover:shadow-lg transition group">
                <div className="relative aspect-video bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  {r.thumbnail_url ? (
                    <img src={r.thumbnail_url} alt={r.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-slate-400"><ImageIcon className="w-10 h-10" /></div>
                  )}
                  <div className="absolute top-2 left-2 flex gap-1.5">
                    {r.is_published
                      ? <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">Published</span>
                      : <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-500 text-white">Draft</span>}
                    {r.is_free && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500 text-white">Free</span>}
                  </div>
                </div>
                <div className="p-3">
                  <div className="font-bold text-slate-800 line-clamp-2">{r.title}</div>
                  {r.subject && <div className="text-xs text-slate-500 mt-1">{r.subject}</div>}
                  <div className="mt-3 flex items-center gap-2">
                    <button onClick={() => setEditing(r)} className="flex-1 h-8 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center gap-1"><Edit3 className="w-3.5 h-3.5" /> Edit</button>
                    <button onClick={() => remove(r.id)} className="h-8 w-8 grid place-items-center rounded-lg bg-red-50 hover:bg-red-100 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {editing && <EditModal editing={editing} setEditing={setEditing} onSave={save} saving={saving} />}
    </div>
  );
}

function EditModal({ editing, setEditing, onSave, saving }: { editing: Partial<Row>; setEditing: (v: any) => void; onSave: () => void; saving: boolean }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = !!(editing as any).id;

  async function pickThumb(f: File) {
    // Compress to JPG (max 1280w) then base64
    const img = new Image();
    const url = URL.createObjectURL(f);
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const maxW = 1280;
    const scale = Math.min(1, maxW / img.width);
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    setEditing({ ...editing, thumbnail_url: dataUrl });
    toast.success("Thumbnail যোগ হয়েছে");
  }

  const input = "w-full h-10 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm";

  return (
    <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-4" onClick={() => !saving && setEditing(null)}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg font-bold text-slate-800">{isEdit ? "ক্লাস edit করুন" : "নতুন ক্লাস যোগ করুন"}</h2>
            <p className="text-xs text-slate-500 mt-0.5">Thumbnail ratio অবশ্যই 16:9 রাখুন (1280×720 recommended)</p>
          </div>
          <button onClick={() => setEditing(null)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1.5 block">ক্লাসের নাম <span className="text-red-500">*</span></label>
            <input value={editing.title || ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className={input} placeholder="যেমন: Physics ১ - সহজ ভাষায় সব সূত্র" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-600 mb-1.5 block">Subject</label>
              <input value={editing.subject || ""} onChange={(e) => setEditing({ ...editing, subject: e.target.value })} className={input} placeholder="যেমন: Civil / Electrical" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 mb-1.5 block">Sort Order</label>
              <input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} className={input} />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1.5 block">Video URL (optional)</label>
            <input value={editing.video_url || ""} onChange={(e) => setEditing({ ...editing, video_url: e.target.value })} className={input} placeholder="YouTube/Facebook/Vimeo link" />
            <p className="text-xs text-slate-400 mt-1">Video না থাকলে খালি রাখুন — thumbnail card হিসেবে show হবে।</p>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1.5 block">Thumbnail (16:9 ratio) <span className="text-red-500">*</span></label>
            <div className="flex items-start gap-3">
              <div className="w-40 aspect-video rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 overflow-hidden grid place-items-center shrink-0">
                {editing.thumbnail_url ? (
                  <img src={editing.thumbnail_url} alt="preview" className="w-full h-full object-cover" />
                ) : <ImageIcon className="w-8 h-8 text-slate-400" />}
              </div>
              <div className="flex-1">
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) pickThumb(f); }} />
                <button onClick={() => fileRef.current?.click()} className="h-10 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold">
                  {editing.thumbnail_url ? "পরিবর্তন করুন" : "Thumbnail Upload করুন"}
                </button>
                <p className="text-xs text-slate-500 mt-2">
                  <b>Recommended:</b> 1280×720 px (16:9)<br/>
                  <b>Format:</b> JPG / PNG / WebP<br/>
                  <b>Max size:</b> 2 MB
                </p>
              </div>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 mb-1.5 block">Description</label>
            <textarea rows={3} value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none text-sm focus:border-[oklch(0.6_0.22_258)]" />
          </div>
          <div className="flex gap-4">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!editing.is_published} onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })} />
              Published (home page-এ show)
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!editing.is_free} onChange={(e) => setEditing({ ...editing, is_free: e.target.checked })} />
              Free Class
            </label>
          </div>
        </div>
        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-end gap-2">
          <BtnGhost onClick={() => setEditing(null)} icon={X}>বাতিল</BtnGhost>
          <BtnPrimary onClick={onSave} disabled={saving} icon={saving ? Loader2 : Save}>{saving ? "সেভ হচ্ছে..." : "সেভ করুন"}</BtnPrimary>
        </div>
      </div>
    </div>
  );
}
