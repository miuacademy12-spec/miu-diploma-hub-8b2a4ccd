import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHeader, BtnPrimary, Card } from "@/components/admin/AdminShell";
import { Loader2, Plus, Trash2, Edit3, X, Upload, Search } from "lucide-react";
import {
  listDepartments, listSubjects, adminListSuggestions,
  adminSaveSuggestion, adminDeleteSuggestion,
} from "@/lib/suggestions.functions";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/suggestions")({ component: SuggestionsAdmin });

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
const SEM_LABEL: Record<number, string> = { 1: "১ম পর্ব", 2: "২য় পর্ব", 3: "৩য় পর্ব", 4: "৪র্থ পর্ব", 5: "৫ম পর্ব", 6: "৬ষ্ঠ পর্ব", 7: "৭ম পর্ব", 8: "৮ম পর্ব" };

type Dept = { id: string; code: string; name_bn: string; name_en: string };
type Subject = { id: string; subject_code: string; name_bn: string; name_en: string; semester: number };
type Suggestion = any;

function SuggestionsAdmin() {
  const listDept = useServerFn(listDepartments);
  const listSubj = useServerFn(listSubjects);
  const listSugg = useServerFn(adminListSuggestions);
  const saveSugg = useServerFn(adminSaveSuggestion);
  const delSugg = useServerFn(adminDeleteSuggestion);

  const [depts, setDepts] = useState<Dept[]>([]);
  const [filterSem, setFilterSem] = useState<number | "">("");
  const [filterDept, setFilterDept] = useState<string>("");
  const [rows, setRows] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Suggestion | null>(null);

  useEffect(() => { void (async () => { setDepts((await listDept()) as any); })(); }, []);

  async function refresh() {
    setLoading(true);
    try {
      const r = (await listSugg({ data: { semester: filterSem || undefined, department_id: filterDept || undefined } as any })) as any;
      setRows(r);
    } finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, [filterSem, filterDept]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this suggestion?")) return;
    await delSugg({ data: { id } });
    void refresh();
  }

  return (
    <div>
      <PageHeader
        title="সাজেশন"
        subtitle="Subject-wise PDF সাজেশন। প্রথমে পর্ব ও ডিপার্টমেন্ট বাছাই করে সাবজেক্ট ধরে upload করুন।"
        breadcrumb={["Admin", "Content", "Suggestions"]}
        actions={<BtnPrimary icon={Plus} onClick={() => setEditing({})}>নতুন সাজেশন</BtnPrimary>}
      />

      <Card className="p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">পর্ব</label>
            <select value={filterSem} onChange={(e) => setFilterSem(e.target.value ? Number(e.target.value) : "")}
              className="h-9 px-3 rounded-lg border border-slate-200 text-sm">
              <option value="">সব পর্ব</option>
              {SEMESTERS.map((s) => <option key={s} value={s}>{SEM_LABEL[s]}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ডিপার্টমেন্ট</label>
            <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}
              className="h-9 px-3 rounded-lg border border-slate-200 text-sm min-w-[220px]">
              <option value="">সব ডিপার্টমেন্ট</option>
              {depts.map((d) => <option key={d.id} value={d.id}>{d.name_bn} ({d.code})</option>)}
            </select>
          </div>
          <div className="text-xs text-slate-500 ml-auto">মোট: {rows.length}</div>
        </div>
      </Card>

      <Card>
        {loading ? (
          <div className="p-10 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-purple-600" /></div>
        ) : rows.length === 0 ? (
          <div className="p-10 text-center text-slate-500 text-sm">কোনো সাজেশন পাওয়া যায়নি। উপরে "নতুন সাজেশন" বাটন থেকে যোগ করো।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                <tr>
                  <th className="px-4 py-3">Cover</th>
                  <th className="px-4 py-3">Subject</th>
                  <th className="px-4 py-3">Dept</th>
                  <th className="px-4 py-3">পর্ব</th>
                  <th className="px-4 py-3">PDF</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      {r.cover_image_url ? (
                        <img src={r.cover_image_url} alt="" className="w-12 h-12 rounded-md object-cover border" />
                      ) : <div className="w-12 h-12 rounded-md bg-slate-100" />}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{r.title}</div>
                      {r.subjects && <div className="text-xs text-slate-500">{r.subjects.name_bn} · {r.subjects.subject_code}</div>}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{r.departments?.name_bn ?? "—"}</td>
                    <td className="px-4 py-3">{r.semester_num ? SEM_LABEL[r.semester_num] : "—"}</td>
                    <td className="px-4 py-3">
                      {r.drive_file_id
                        ? <span className="text-xs font-semibold text-emerald-600">✓ Drive</span>
                        : <span className="text-xs text-slate-400">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${r.is_active && r.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {r.is_active && r.is_published ? "Live" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setEditing(r)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600 inline-flex"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(r.id)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500 inline-flex"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {editing && (
        <SuggestionForm
          value={editing}
          depts={depts}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); void refresh(); }}
          saveFn={saveSugg}
          listSubjects={listSubj}
        />
      )}
    </div>
  );
}

function SuggestionForm({
  value, depts, onClose, onSaved, saveFn, listSubjects: listSubjFn,
}: {
  value: any; depts: Dept[]; onClose: () => void; onSaved: () => void;
  saveFn: any; listSubjects: any;
}) {
  const [title, setTitle] = useState(value.title ?? "");
  const [desc, setDesc] = useState(value.description ?? "");
  const [semester, setSemester] = useState<number>(value.semester_num ?? 1);
  const [deptId, setDeptId] = useState<string>(value.department_id ?? "");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectId, setSubjectId] = useState<string>(value.subject_id ?? "");
  const [subjectSearch, setSubjectSearch] = useState("");
  const [cover, setCover] = useState<string>(value.cover_image_url ?? "");
  const [pdfMeta, setPdfMeta] = useState<any>({
    drive_file_id: value.drive_file_id ?? null,
    original_filename: value.original_filename ?? null,
    drive_mime_type: value.drive_mime_type ?? null,
    file_size_kb: value.file_size_kb ?? null,
  });
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isActive, setIsActive] = useState<boolean>(value.is_active ?? true);
  const [isPublished, setIsPublished] = useState<boolean>(value.is_published ?? true);
  const [sortOrder, setSortOrder] = useState<number>(value.sort_order ?? 0);

  useEffect(() => {
    if (!deptId) { setSubjects([]); return; }
    void (async () => {
      const r = (await listSubjFn({ data: { department_id: deptId, semester } })) as any;
      setSubjects(r);
    })();
  }, [deptId, semester]);

  const filteredSubjects = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    if (!q) return subjects;
    return subjects.filter((s) => s.name_bn.toLowerCase().includes(q) || s.name_en.toLowerCase().includes(q) || s.subject_code.toLowerCase().includes(q));
  }, [subjects, subjectSearch]);

  async function handleCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    // Crop-center to 4:3 (800x600) and encode as WebP
    const img = new Image(); const url = URL.createObjectURL(file);
    await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(); img.src = url; });
    const targetW = 800, targetH = 600; // 4:3
    const srcRatio = img.width / img.height;
    const dstRatio = targetW / targetH;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (srcRatio > dstRatio) { sw = img.height * dstRatio; sx = (img.width - sw) / 2; }
    else { sh = img.width / dstRatio; sy = (img.height - sh) / 2; }
    const canvas = document.createElement("canvas"); canvas.width = targetW; canvas.height = targetH;
    const ctx = canvas.getContext("2d")!; ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
    const dataUrl = canvas.toDataURL("image/webp", 0.85);
    URL.revokeObjectURL(url);
    setCover(dataUrl);
  }


  async function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setUploadingPdf(true);
    try {
      const { data: sess } = await supabase.auth.getSession();
      const token = sess.session?.access_token;
      if (!token) throw new Error("Not authenticated");
      const fd = new FormData();
      fd.append("category", "suggestions");
      fd.append("file", file);
      const res = await fetch("/api/public/admin/upload-drive", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Upload failed");
      setPdfMeta(json);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setUploadingPdf(false);
    }
  }

  async function handleSave() {
    if (!title.trim()) { alert("Title দিন"); return; }
    if (!deptId) { alert("ডিপার্টমেন্ট বাছাই করুন"); return; }
    setSaving(true);
    try {
      await saveFn({
        data: {
          id: value.id, title: title.trim(), description: desc || null,
          semester_num: semester, department_id: deptId, subject_id: subjectId || null,
          cover_image_url: cover || null,
          drive_file_id: pdfMeta.drive_file_id, original_filename: pdfMeta.original_filename,
          drive_mime_type: pdfMeta.drive_mime_type, file_size_kb: pdfMeta.file_size_kb,
          sort_order: sortOrder, is_active: isActive, is_published: isPublished,
        },
      });
      onSaved();
    } catch (e: any) {
      alert(e.message || "Save failed");
    } finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-bold" style={{ color: "oklch(0.36 0.18 268)" }}>
            {value.id ? "সাজেশন এডিট করুন" : "নতুন সাজেশন যোগ করুন"}
          </h2>
          <button onClick={onClose} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" placeholder="e.g. Electrical Circuits-1 Final Suggestion" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">পর্ব</label>
            <select value={semester} onChange={(e) => setSemester(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm">
              {SEMESTERS.map((s) => <option key={s} value={s}>{SEM_LABEL[s]}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ডিপার্টমেন্ট</label>
            <select value={deptId} onChange={(e) => { setDeptId(e.target.value); setSubjectId(""); }}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm">
              <option value="">-- বাছাই করুন --</option>
              {depts.map((d) => <option key={d.id} value={d.id}>{d.name_bn} ({d.code})</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subject (নাম বা code দিয়ে সার্চ)</label>
            <div className="relative mb-2">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={subjectSearch} onChange={(e) => setSubjectSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-sm"
                placeholder="e.g. 66811 or Basic Electronics" />
            </div>
            <div className="max-h-40 overflow-y-auto border rounded-lg divide-y">
              {filteredSubjects.length === 0 ? (
                <div className="p-3 text-xs text-slate-500 text-center">এই পর্ব ও ডিপার্টমেন্টে সাবজেক্ট নেই — Master Data থেকে যোগ করো।</div>
              ) : filteredSubjects.map((s) => (
                <button key={s.id} type="button" onClick={() => setSubjectId(s.id)}
                  className={`w-full text-left p-2.5 text-sm hover:bg-slate-50 flex items-center gap-2 ${subjectId === s.id ? "bg-purple-50" : ""}`}>
                  <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{s.subject_code}</span>
                  <span className="font-medium">{s.name_bn}</span>
                  {subjectId === s.id && <span className="ml-auto text-purple-600 text-xs">✓ selected</span>}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Cover Image (4:3 ratio — 800×600 recommended)</label>
            <input type="file" accept="image/*" onChange={handleCoverChange} className="text-xs" />
            {cover && <img src={cover} alt="" className="mt-2 w-32 aspect-[4/3] object-cover rounded border" />}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">PDF File</label>
            <input type="file" accept="application/pdf" onChange={handlePdfUpload} className="text-xs" disabled={uploadingPdf} />

            {uploadingPdf && <div className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> Uploading to Drive...</div>}
            {pdfMeta.drive_file_id && (
              <div className="text-xs text-emerald-600 mt-1">✓ {pdfMeta.original_filename} ({pdfMeta.file_size_kb} KB)</div>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Sort Order</label>
            <input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" />
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Active</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} /> Published</label>
          </div>
        </div>
        <div className="p-5 border-t flex justify-end gap-2">
          <button onClick={onClose} className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-sm font-semibold hover:bg-slate-50">বাতিল</button>
          <BtnPrimary icon={Upload} onClick={handleSave} disabled={saving}>{saving ? "Saving..." : "সংরক্ষণ করুন"}</BtnPrimary>
        </div>
      </div>
    </div>
  );
}
