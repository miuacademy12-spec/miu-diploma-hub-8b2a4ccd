import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, PageHeader, StatusPill } from "./AdminShell";
import { StatCards, PillTabs, SectionLabel } from "./AdminUI";
import {
  Loader2, Edit3, Trash2, Plus, X, Save, UploadCloud, FileCheck2,
  Search, Layers, Camera, ImagePlus, RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────

export type FieldDef = {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "url" | "select" | "boolean" | "drive" | "image";
  options?: { value: string; label: string }[];
  required?: boolean;
  defaultValue?: any;
  placeholder?: string;
  colSpan?: 1 | 2;
  /** For drive type: which Drive category folder to use */
  driveCategory?: "short_suggestions" | "materials" | "books" | "live_classes";
  /** For drive type: accepted file MIME types */
  accept?: string;
  /** For image type: Supabase Storage bucket name (default: "teacher-photos") */
  imageBucket?: string;
  /** For image type: target output size in px (default: 400) */
  imageSize?: number;
};

export type StatSpec = {
  label: string;
  compute: (rows: any[]) => string | number;
  icon: any;
  grad: string;
  glow: string;
  sub?: string;
};

export type FilterSpec = {
  key: string;
  label: string;
  options: { value: string | number; label: string }[];
};

export type CrudProps = {
  table: string;
  title: string;
  subtitle?: string;
  breadcrumb?: string[];
  fields: FieldDef[];
  listColumns: { key: string; label: string; render?: (row: any) => ReactNode }[];
  orderBy?: { column: string; ascending?: boolean };
  stats?: StatSpec[];
  filters?: FilterSpec[];
  searchKeys?: string[];
};

// ─── Main Component ───────────────────────────────────────────────────────────

export function CrudManager({
  table, title, subtitle, breadcrumb,
  fields, listColumns, orderBy, stats, filters, searchKeys,
}: CrudProps) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    let q = supabase.from(table as any).select("*");
    if (orderBy) q = q.order(orderBy.column, { ascending: orderBy.ascending ?? true });
    const { data, error } = await q;
    if (error) toast.error(error.message);
    else setRows(data ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [table]);

  function openNew() {
    const empty: any = {};
    fields.forEach((f) => (empty[f.key] = f.defaultValue ?? (f.type === "boolean" ? true : f.type === "number" ? 0 : "")));
    setEditing(empty);
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    try {
      const payload: any = {};
      fields.forEach((f) => {
        let v = editing[f.key];
        if (f.type === "number") v = v === "" || v == null ? null : Number(v);
        if (f.type === "text" || f.type === "textarea" || f.type === "url" || f.type === "drive" || f.type === "image") v = v ?? "";
        payload[f.key] = v;
      });
      // Persist Drive metadata alongside drive field
      if (fields.some((f) => f.type === "drive")) {
        if (editing.original_filename !== undefined) payload.original_filename = editing.original_filename ?? null;
        if (editing.file_size_kb !== undefined) payload.file_size_kb = editing.file_size_kb == null || editing.file_size_kb === "" ? null : Number(editing.file_size_kb);
        if (editing.drive_mime_type !== undefined) payload.drive_mime_type = editing.drive_mime_type ?? null;
      }
      if (editing.id) {
        const { error } = await supabase.from(table as any).update(payload).eq("id", editing.id);
        if (error) throw error;
        toast.success("সফলভাবে আপডেট হয়েছে ✓");
      } else {
        const { error } = await supabase.from(table as any).insert(payload);
        if (error) throw error;
        toast.success("সফলভাবে তৈরি হয়েছে ✓");
      }
      setEditing(null);
      await load();
      window.location.reload();

    } catch (err: any) {
      toast.error(err?.message ?? "Failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("এই আইটেমটি মুছে দিতে চান?")) return;
    const { error } = await supabase.from(table as any).delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("মুছে গেছে"); load(); }
  }

  const [filterState, setFilterState] = useState<Record<string, string>>({});
  const [q, setQ] = useState("");

  const filteredRows = useMemo(() => {
    let out = rows;
    if (filters) {
      filters.forEach((f) => {
        const v = filterState[f.key];
        if (v) out = out.filter((r) => String(r[f.key] ?? "") === String(v));
      });
    }
    if (q && searchKeys?.length) {
      const s = q.toLowerCase();
      out = out.filter((r) => searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(s)));
    }
    return out;
  }, [rows, filterState, q, filters, searchKeys]);

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={subtitle}
        breadcrumb={breadcrumb}
        actions={
          <button
            onClick={openNew}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-gradient-to-r from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)] text-white text-sm font-semibold shadow-lg shadow-[oklch(0.6_0.22_258)]/30 hover:brightness-110"
          >
            <Plus className="w-4 h-4" /> নতুন যুক্ত করুন
          </button>
        }
      />

      {stats && stats.length > 0 && (
        <StatCards items={stats.map((s) => ({ label: s.label, value: s.compute(rows), icon: s.icon, grad: s.grad, glow: s.glow, sub: s.sub }))} />
      )}

      {(filters?.length || searchKeys?.length) && (
        <Card className="p-4 md:p-5 mb-4 space-y-4">
          {searchKeys?.length ? (
            <div className="relative max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="খুঁজুন..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 outline-none text-sm focus:border-purple-400"
              />
            </div>
          ) : null}
          {filters?.map((f) => (
            <div key={f.key}>
              <SectionLabel icon={Layers}>{f.label}</SectionLabel>
              <PillTabs
                value={filterState[f.key] ?? ""}
                onChange={(v) => setFilterState({ ...filterState, [f.key]: String(v) })}
                options={f.options.map((o) => ({ value: String(o.value), label: o.label }))}
              />
            </div>
          ))}
        </Card>
      )}

      <Card>
        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
        ) : filteredRows.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-sm">কোনো ডেটা নেই।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  {listColumns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>)}
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    {listColumns.map((c) => (
                      <td key={c.key} className="px-4 py-3 text-slate-700">
                        {c.render ? c.render(r) : c.key === "is_active" ? <StatusPill active={!!r.is_active} /> : String(r[c.key] ?? "—")}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 justify-end">
                        <button onClick={() => setEditing(r)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(r.id)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => !saving && setEditing(null)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
              <h3 className="font-display font-bold text-[oklch(0.36_0.18_268)] text-lg">
                {editing.id ? "Edit" : "নতুন"} — {title}
              </h3>
              <button onClick={() => setEditing(null)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="px-6 py-5 overflow-y-auto grid grid-cols-2 gap-4">
              {fields.map((f) => (
                <div key={f.key} className={f.colSpan === 1 ? "col-span-1" : "col-span-2"}>
                  <label className="text-xs font-semibold text-slate-700">
                    {f.label}{f.required && <span className="text-red-500"> *</span>}
                  </label>

                  {f.type === "textarea" ? (
                    <textarea
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      placeholder={f.placeholder}
                      rows={3}
                      className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]"
                    />
                  ) : f.type === "select" ? (
                    <select
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] bg-white"
                    >
                      <option value="">— Select —</option>
                      {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  ) : f.type === "boolean" ? (
                    <label className="mt-2 flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!editing[f.key]}
                        onChange={(e) => setEditing({ ...editing, [f.key]: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-slate-600">Active</span>
                    </label>
                  ) : f.type === "drive" ? (
                    <DriveUploadField
                      value={editing[f.key]}
                      filename={editing.original_filename}
                      sizeKb={editing.file_size_kb}
                      category={f.driveCategory ?? "materials"}
                      accept={f.accept ?? "application/pdf"}
                      onUploaded={(meta) => setEditing({
                        ...editing,
                        [f.key]: meta.drive_file_id,
                        original_filename: meta.original_filename,
                        file_size_kb: meta.file_size_kb,
                        drive_mime_type: meta.drive_mime_type,
                      })}
                    />
                  ) : f.type === "image" ? (
                    <ImageUploadField
                      value={editing[f.key]}
                      bucket={f.imageBucket ?? "teacher-photos"}
                      outputSize={f.imageSize ?? 400}
                      onUploaded={(url) => setEditing({ ...editing, [f.key]: url })}
                    />
                  ) : (
                    <input
                      type={f.type === "number" ? "number" : f.type === "url" ? "url" : "text"}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      placeholder={f.placeholder}
                      className="w-full mt-1 h-10 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-2 bg-slate-50 shrink-0">
              <button
                onClick={() => setEditing(null)}
                disabled={saving}
                className="h-10 px-4 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="h-10 px-5 rounded-xl bg-gradient-to-r from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[oklch(0.6_0.22_258)]/30 disabled:opacity-60"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Drive Upload Field ───────────────────────────────────────────────────────

function DriveUploadField({
  value, filename, sizeKb, category, accept, onUploaded,
}: {
  value?: string | null;
  filename?: string | null;
  sizeKb?: number | null;
  category: "short_suggestions" | "materials" | "books" | "live_classes";
  accept: string;
  onUploaded: (meta: { drive_file_id: string; original_filename: string; file_size_kb: number; drive_mime_type: string }) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("category", category);
      fd.append("file", file);

      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (sessionError || !token) throw new Error("Admin session পাওয়া যায়নি। আবার login করুন।");

      const uploadResponse = await fetch("/api/public/admin/upload-drive", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const res: any = await uploadResponse.json().catch(() => ({}));
      if (!uploadResponse.ok) throw new Error(res?.error ?? "Upload failed");

      onUploaded(res);
      toast.success("Google Drive-এ আপলোড সম্পন্ন ✓");
    } catch (err: any) {
      toast.error(err?.message ?? "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="mt-1 space-y-2">
      <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/60 p-4 hover:border-[oklch(0.6_0.22_258)]/50 transition">
        {value ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 grid place-items-center text-white shadow">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-slate-800 truncate">{filename ?? "Uploaded"}</div>
              <div className="text-[11px] text-slate-500">
                {value.startsWith("sp:") ? "✓ Cloud Storage" : "✓ Google Drive"}
                {sizeKb ? ` • ${sizeKb} KB` : ""}
              </div>
            </div>
            <button type="button" onClick={() => inputRef.current?.click()} className="text-xs font-semibold text-[oklch(0.6_0.22_258)] hover:underline">
              Replace
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="w-full flex flex-col items-center gap-2 py-4 text-slate-600 hover:text-[oklch(0.6_0.22_258)] transition disabled:opacity-60"
          >
            {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <UploadCloud className="w-7 h-7" />}
            <div className="text-sm font-semibold">{uploading ? "আপলোড হচ্ছে…" : "Google Drive-এ আপলোড করুন"}</div>
            <div className="text-[11px] text-slate-400">PDF/File select করুন — folder auto তৈরি হবে</div>
          </button>
        )}
        <input ref={inputRef} type="file" accept={accept} className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
      </div>
    </div>
  );
}

// ─── Image Upload Field ───────────────────────────────────────────────────────

/**
 * Crops and resizes an image to a centered square using Canvas API.
 * Returns a Blob in WebP format for optimal compression.
 */
async function cropToSquare(file: File, size: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d")!;

      // Calculate centered square crop
      const srcSize = Math.min(img.width, img.height);
      const sx = (img.width - srcSize) / 2;
      const sy = (img.height - srcSize) / 2;

      // Draw with soft white background (for transparent PNGs)
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, sx, sy, srcSize, srcSize, 0, 0, size, size);

      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Image conversion failed"));
        },
        "image/webp",
        0.88,
      );
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Image load failed")); };
    img.src = url;
  });
}

function ImageUploadField({
  value,
  bucket,
  outputSize,
  onUploaded,
}: {
  value?: string | null;
  bucket: string;
  outputSize: number;
  onUploaded: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(value || null);

  // Keep preview in sync with external value (e.g. when editing existing record)
  useEffect(() => { setPreview(value || null); }, [value]);

  const handleFile = useCallback(async (file: File) => {
    // Validate type
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type)) {
      toast.error("শুধু JPG, PNG, WebP বা GIF ছবি আপলোড করা যাবে");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("ছবির সাইজ ৫MB-এর বেশি হওয়া যাবে না");
      return;
    }

    setUploading(true);
    try {
      // 1. Crop & compress client-side
      const croppedBlob = await cropToSquare(file, outputSize);

      // Show local preview immediately
      const localUrl = URL.createObjectURL(croppedBlob);
      setPreview(localUrl);

      // 2. Get auth token
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (sessionError || !token) throw new Error("Admin session পাওয়া যায়নি। আবার login করুন।");

      // 3. Upload to server API
      const fd = new FormData();
      fd.append("bucket", bucket);
      // Generate a clean filename for the blob
      const safeName = file.name.replace(/\.[^.]+$/, ".webp");
      fd.append("file", new File([croppedBlob], safeName, { type: "image/webp" }));

      const res = await fetch("/api/public/admin/upload-image", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const json: any = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.error || "Upload failed");

      URL.revokeObjectURL(localUrl);
      setPreview(json.url);
      onUploaded(json.url);
      toast.success("ছবি আপলোড সফল হয়েছে ✓");
    } catch (err: any) {
      setPreview(value || null); // revert preview on error
      toast.error(err?.message ?? "ছবি আপলোড ব্যর্থ হয়েছে");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }, [bucket, outputSize, onUploaded, value]);

  return (
    <div className="mt-1">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />

      {preview ? (
        /* ── Has image: show preview with replace/remove buttons ── */
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-slate-100">
              <img src={preview} alt="Teacher photo" className="w-full h-full object-cover" />
            </div>
            {uploading && (
              <div className="absolute inset-0 rounded-2xl bg-black/40 grid place-items-center">
                <Loader2 className="w-6 h-6 text-white animate-spin" />
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2 pt-1">
            <div className="text-xs text-slate-500">
              ✓ ছবি আপলোড হয়েছে • {outputSize}×{outputSize}px · WebP
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Replace
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={() => { setPreview(null); onUploaded(""); }}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition disabled:opacity-50"
              >
                <X className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
            <div className="text-[10px] text-slate-400">
              ছবি auto-crop হয়ে {outputSize}×{outputSize}px square হবে
            </div>
          </div>
        </div>
      ) : (
        /* ── No image: upload drop zone ── */
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="w-full mt-0.5 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:border-[oklch(0.6_0.22_258)]/60 hover:bg-slate-100 transition p-6 flex flex-col items-center gap-2.5 disabled:opacity-60 group"
        >
          {uploading ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin text-[oklch(0.6_0.22_258)]" />
              <div className="text-sm font-semibold text-slate-600">আপলোড হচ্ছে…</div>
            </>
          ) : (
            <>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)] grid place-items-center text-white shadow-lg shadow-[oklch(0.6_0.22_258)]/30 group-hover:scale-105 transition">
                <Camera className="w-7 h-7" />
              </div>
              <div className="text-sm font-bold text-slate-700">ছবি আপলোড করুন</div>
              <div className="text-[11px] text-slate-400 text-center leading-relaxed">
                JPG, PNG, WebP বা GIF • সর্বোচ্চ ৫MB<br />
                <span className="text-[oklch(0.6_0.22_258)] font-semibold">Auto square crop • {outputSize}×{outputSize}px</span>
              </div>
            </>
          )}
        </button>
      )}
    </div>
  );
}
