import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHeader, BtnPrimary, Card } from "@/components/admin/AdminShell";
import { StatCards, PillTabs, SectionLabel } from "@/components/admin/AdminUI";
import {
  Loader2, Plus, Trash2, Edit3, X, Upload, Search, FileText, CheckCircle2,
  BookOpen, FolderTree, Layers, UploadCloud, FileCheck2, ImagePlus,
} from "lucide-react";
import {
  listDepartments, listSubjects, adminListSuggestions,
  adminSaveSuggestion, adminDeleteSuggestion,
} from "@/lib/suggestions.functions";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/suggestions")({ component: SuggestionsAdmin });

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
const SEM_LABEL: Record<number, string> = {
  1: "১ম পর্ব", 2: "২য় পর্ব", 3: "৩য় পর্ব", 4: "৪র্থ পর্ব",
  5: "৫ম পর্ব", 6: "৬ষ্ঠ পর্ব", 7: "৭ম পর্ব", 8: "৮ম পর্ব",
};

type Dept = { id: string; code: string; name_bn: string; name_en: string };
type Subject = { id: string; department_id: string; subject_code: string; name_bn: string; name_en: string; semester: number };

function SuggestionsAdmin() {
  const listDept = useServerFn(listDepartments);
  const listSubj = useServerFn(listSubjects);
  const listSugg = useServerFn(adminListSuggestions);
  const saveSugg = useServerFn(adminSaveSuggestion);
  const delSugg = useServerFn(adminDeleteSuggestion);

  const [depts, setDepts] = useState<Dept[]>([]);
  const [deptLoadErr, setDeptLoadErr] = useState<string | null>(null);
  const [filterSem, setFilterSem] = useState<number | "">("");
  const [filterDept, setFilterDept] = useState<string>("");
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const d = (await listDept()) as any;
        setDepts(d ?? []);
        if (!d?.length) setDeptLoadErr("কোনো ডিপার্টমেন্ট পাওয়া যায়নি — Subjects Master থেকে যোগ করুন।");
      } catch (e: any) {
        setDeptLoadErr(e?.message ?? "ডিপার্টমেন্ট লোড করা যায়নি");
      }
    })();
  }, []);

  async function refresh() {
    setLoading(true);
    try {
      const r = (await listSugg({ data: { semester: filterSem || undefined, department_id: filterDept || undefined } as any })) as any;
      setRows(r ?? []);
    } catch (e: any) {
      toast.error(e?.message ?? "সাজেশন লোড করা যায়নি");
    } finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, [filterSem, filterDept]);

  async function handleDelete(id: string) {
    if (!confirm("এই সাজেশনটি delete করতে চান?")) return;
    try {
      await delSugg({ data: { id } });
      toast.success("সাজেশন ডিলিট হয়েছে");
      void refresh();
    } catch (e: any) { toast.error(e?.message ?? "ডিলিট ব্যর্থ হয়েছে"); }
  }

  const stats = useMemo(() => {
    const total = rows.length;
    const live = rows.filter((r) => r.is_active && r.is_published).length;
    const withPdf = rows.filter((r) => !!r.drive_file_id).length;
    return { total, live, draft: total - live, withPdf };
  }, [rows]);

  return (
    <div>
      <PageHeader
        title="সাজেশন"
        subtitle="সাবজেক্টভিত্তিক PDF সাজেশন। পর্ব ও ডিপার্টমেন্ট বেছে নিয়ে drag-drop এ Drive-এ সরাসরি আপলোড করুন।"
        breadcrumb={["Admin", "Content", "Suggestions"]}
        actions={<BtnPrimary icon={Plus} onClick={() => setEditing({})}>নতুন সাজেশন</BtnPrimary>}
      />

      <StatCards items={[
        { label: "মোট সাজেশন", value: stats.total.toLocaleString("bn-BD"), icon: BookOpen, grad: "from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]", glow: "99,102,241", sub: "বর্তমান ফিল্টার অনুযায়ী" },
        { label: "লাইভ সাজেশন", value: stats.live.toLocaleString("bn-BD"), icon: CheckCircle2, grad: "from-emerald-400 to-teal-600", glow: "16,185,129", sub: "প্রকাশিত" },
        { label: "PDF যুক্ত", value: stats.withPdf.toLocaleString("bn-BD"), icon: FileText, grad: "from-amber-400 to-orange-500", glow: "245,158,11", sub: "Drive-এ সংরক্ষিত" },
        { label: "ডিপার্টমেন্ট", value: depts.length, icon: FolderTree, grad: "from-fuchsia-400 to-pink-600", glow: "217,70,239", sub: "সিস্টেমে যুক্ত" },
      ]} />

      <Card className="p-4 md:p-5 mb-4 space-y-4">
        <div>
          <SectionLabel icon={Layers}>পর্ব বেছে নিন</SectionLabel>
          <PillTabs
            value={filterSem}
            onChange={(v) => setFilterSem(v as number | "")}
            options={SEMESTERS.map((s) => ({ value: s, label: SEM_LABEL[s] }))}
          />
        </div>
        <div>
          <SectionLabel icon={FolderTree}>ডিপার্টমেন্ট বেছে নিন</SectionLabel>
          {deptLoadErr && <div className="text-xs text-amber-600 mb-2">{deptLoadErr}</div>}
          <PillTabs
            value={filterDept}
            onChange={(v) => setFilterDept(v as string)}
            options={depts.map((d) => ({ value: d.id, label: `${d.name_bn} (${d.code})` }))}
          />
        </div>
      </Card>

      <Card>
        {loading ? (
          <div className="p-14 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-purple-600" /></div>
        ) : rows.length === 0 ? (
          <div className="p-14 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-50 grid place-items-center mb-3">
              <BookOpen className="w-8 h-8 text-purple-500" />
            </div>
            <div className="text-slate-700 font-semibold mb-1">কোনো সাজেশন পাওয়া যায়নি</div>
            <div className="text-sm text-slate-500 mb-4">উপরে "নতুন সাজেশন" বাটন থেকে যোগ করো।</div>
            <BtnPrimary icon={Plus} onClick={() => setEditing({})}>নতুন সাজেশন</BtnPrimary>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                <tr>
                  <th className="px-4 py-3">কভার</th>
                  <th className="px-4 py-3">সাবজেক্ট</th>
                  <th className="px-4 py-3">ডিপার্টমেন্ট</th>
                  <th className="px-4 py-3">পর্ব</th>
                  <th className="px-4 py-3">PDF</th>
                  <th className="px-4 py-3">স্ট্যাটাস</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      {r.cover_image_url
                        ? <img src={r.cover_image_url} alt="" className="w-12 h-12 rounded-md object-cover border" />
                        : <div className="w-12 h-12 rounded-md bg-slate-100 grid place-items-center text-slate-300"><ImagePlus className="w-4 h-4" /></div>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{r.title}</div>
                      {r.subjects && <div className="text-xs text-slate-500">{r.subjects.name_bn} · <span className="font-mono">{r.subjects.subject_code}</span></div>}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{r.departments?.name_bn ?? "—"}</td>
                    <td className="px-4 py-3">{r.semester_num ? SEM_LABEL[r.semester_num] : "—"}</td>
                    <td className="px-4 py-3">
                      {r.drive_file_id
                        ? <span className="text-xs font-semibold text-emerald-600 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {r.drive_file_id.startsWith("sp:") ? "Cloud" : "Drive"}
                          </span>
                        : <span className="text-xs text-slate-400">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.is_active && r.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {r.is_active && r.is_published ? "লাইভ" : "ড্রাফট"}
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
  const [deptId, setDeptId] = useState<string>(value.department_id ?? (depts[0]?.id || ""));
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
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [isActive, setIsActive] = useState<boolean>(value.is_active ?? true);
  const [isPublished, setIsPublished] = useState<boolean>(value.is_published ?? true);
  const [sortOrder, setSortOrder] = useState<number>(value.sort_order ?? 0);

  useEffect(() => {
    void (async () => {
      try {
        const r = (await listSubjFn({ data: {} as any })) as any;
        setSubjects(r ?? []);
      } catch (e: any) {
        toast.error(e?.message ?? "সাবজেক্ট লোড করা যায়নি");
      }
    })();
  }, []);

  const selectedSubject = useMemo(() => {
    return subjects.find((s) => s.id === subjectId) ?? null;
  }, [subjects, subjectId]);

  const filteredSubjects = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    return subjects.filter((s) => {
      const code = (s.subject_code ?? "").toLowerCase();
      const bn = (s.name_bn ?? "").toLowerCase();
      const en = (s.name_en ?? "").toLowerCase();
      const matchesSearch = !q || code.includes(q) || bn.includes(q) || en.includes(q);
      const matchesContext = q ? true : (!deptId || s.department_id === deptId) && s.semester === semester;
      return matchesSearch && matchesContext;
    });
  }, [subjects, subjectSearch, deptId, semester]);

  function handleAiAutoGenerate() {
    const subjName = selectedSubject?.name_bn || "বিষয়ভিত্তিক";
    const semName = SEM_LABEL[semester] || `${semester}ম পর্ব`;
    
    const generatedTitle = `${subjName} - ১০০% কমন শর্ট সাজেশন (${semName})`;
    const generatedDesc = `বাংলাদেশ কারিগরি শিক্ষা বোর্ডের সিলেবাস অনুযায়ী ${semName}-এর ${subjName} বিষয়ের ১০০% কমন উপযোগী শর্ট সাজেশন ও উত্তর।`;
    
    setTitle(generatedTitle);
    setDesc(generatedDesc);
    toast.success("AI সাজেশন শিরোনাম ও বিবরণ তৈরি হয়েছে!");
  }

  async function handleCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    const img = new Image(); const url = URL.createObjectURL(file);
    await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => rej(); img.src = url; });
    const targetW = 800, targetH = 600;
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

  async function uploadPdfFile(file: File) {
    if (file.type && !file.type.includes("pdf") && !file.name.toLowerCase().endsWith(".pdf")) {
      toast.error("শুধু PDF ফাইল আপলোড করা যাবে");
      return;
    }
    setUploadingPdf(true);
    setUploadProgress(0);
    try {
      const { data: sess } = await supabase.auth.getSession();
      const token = sess.session?.access_token;
      if (!token) throw new Error("Admin session নেই — আবার login করুন");

      const fd = new FormData();
      fd.append("category", "short_suggestions");
      fd.append("file", file);

      const res = await new Promise<any>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/public/admin/upload-drive");
        xhr.setRequestHeader("Authorization", `Bearer ${token}`);
        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable) setUploadProgress(Math.round((ev.loaded / ev.total) * 100));
        };
        xhr.onload = () => {
          try {
            const json = JSON.parse(xhr.responseText || "{}");
            if (xhr.status >= 200 && xhr.status < 300) resolve(json);
            else reject(new Error(json.error || `আপলোড ব্যর্থ হয়েছে (${xhr.status})`));
          } catch { reject(new Error(`আপলোড ব্যর্থ হয়েছে (${xhr.status})`)); }
        };
        xhr.onerror = () => reject(new Error("Network error"));
        xhr.send(fd);
      });

      setPdfMeta(res);
      toast.success("Google Drive-এ PDF আপলোড সফল হয়েছে!");
    } catch (err: any) {
      toast.error(err?.message ?? "আপলোড ব্যর্থ হয়েছে");
    } finally {
      setUploadingPdf(false);
      setUploadProgress(0);
      if (pdfInputRef.current) pdfInputRef.current.value = "";
    }
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault(); setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadPdfFile(file);
  }

  async function handleSave() {
    const finalDeptId = deptId || depts[0]?.id;
    if (!title.trim()) { toast.error("টাইটেল দিন"); return; }
    if (!finalDeptId) { toast.error("ডিপার্টমেন্ট বাছাই করুন"); return; }
    if (!pdfMeta.drive_file_id) { toast.error("প্রথমে PDF আপলোড করুন"); return; }
    setSaving(true);
    try {
      await saveFn({
        data: {
          id: value.id || undefined, title: title.trim(), description: desc ? desc.trim() : null,
          semester_num: semester, department_id: finalDeptId, subject_id: subjectId || null,
          cover_image_url: cover || null,
          drive_file_id: pdfMeta.drive_file_id, original_filename: pdfMeta.original_filename,
          drive_mime_type: pdfMeta.drive_mime_type, file_size_kb: pdfMeta.file_size_kb,
          sort_order: sortOrder, is_active: isActive, is_published: isPublished,
        },
      });
      toast.success(value.id ? "সাজেশন আপডেট হয়েছে" : "সাজেশন সেভ হয়েছে");
      onSaved();
    } catch (e: any) {
      toast.error(e?.message ?? "সেভ ব্যর্থ হয়েছে");
    } finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-3 md:p-6 overflow-hidden">
      <div className="bg-white rounded-3xl max-w-4xl w-full my-auto shadow-2xl border border-slate-100 flex flex-col max-h-[88vh] overflow-hidden">
        {/* Sticky Header Banner */}
        <div
          className="p-4 md:p-5 text-white flex items-center justify-between shrink-0 shadow-md"
          style={{ background: "linear-gradient(135deg, oklch(0.28 0.13 265) 0%, oklch(0.42 0.2 262) 100%)" }}
        >
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-indigo-100 backdrop-blur border border-white/20">
              {value.id ? "Edit Short Suggestion" : "New Short Suggestion"}
            </span>
            <h2 className="text-lg md:text-xl font-extrabold mt-0.5 text-white">{value.id ? "সাজেশন এডিট করুন" : "নতুন সাজেশন যোগ করুন"}</h2>
            <p className="text-[11px] md:text-xs text-indigo-100/90">ফাইল সরাসরি Google Drive-এ আপলোড ও সিঙ্ক হবে</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 grid place-items-center rounded-2xl bg-white/10 hover:bg-white/20 text-white transition backdrop-blur border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 md:p-6 space-y-5 overflow-y-auto flex-1">
          {/* PDF Upload — top priority */}
          <div>
            <SectionLabel icon={UploadCloud}>PDF ফাইল (Google Drive)</SectionLabel>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              onClick={() => !uploadingPdf && !pdfMeta.drive_file_id && pdfInputRef.current?.click()}
              className={`rounded-2xl border-2 border-dashed p-5 transition cursor-pointer ${
                dragOver
                  ? "border-indigo-500 bg-indigo-50/70 scale-[0.99]"
                  : pdfMeta.drive_file_id
                  ? "border-emerald-400 bg-emerald-50/50 shadow-sm"
                  : "border-slate-300 bg-slate-50/50 hover:border-indigo-400 hover:bg-indigo-50/30"
              }`}
            >
              {uploadingPdf ? (
                <div className="text-center py-3">
                  <Loader2 className="w-8 h-8 mx-auto animate-spin text-indigo-600 mb-2" />
                  <div className="text-sm font-bold text-slate-800">Google Drive-এ PDF আপলোড হচ্ছে… {uploadProgress}%</div>
                  <div className="mt-2.5 mx-auto max-w-md h-2.5 rounded-full bg-slate-200 overflow-hidden p-0.5 border border-slate-300">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5 font-mono">100% সুরক্ষিত ক্লাউড সিঙ্ক চালু রয়েছে</div>
                </div>
              ) : pdfMeta.drive_file_id ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-1">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 grid place-items-center text-white shadow-md shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs md:text-sm font-bold text-slate-900 truncate">{pdfMeta.original_filename}</h4>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {pdfMeta.drive_file_id?.startsWith("sp:") ? "✓ Cloud Saved" : "✓ Drive Saved"}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap items-center gap-2 font-mono">
                        <span>সাইজ: {pdfMeta.file_size_kb ? `${(pdfMeta.file_size_kb / 1024).toFixed(2)} MB` : "—"}</span>
                        <span>•</span>
                        <span>ID: {String(pdfMeta.drive_file_id).replace("sp:", "").slice(0, 16)}…</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); pdfInputRef.current?.click(); }}
                      className="text-xs font-bold text-indigo-700 bg-white border border-indigo-200 px-3 py-1.5 rounded-xl hover:bg-indigo-50 transition shadow-sm"
                    >
                      ফাইল পরিবর্তন
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPdfMeta({ drive_file_id: null, original_filename: null, drive_mime_type: null, file_size_kb: null });
                      }}
                      className="text-xs font-bold text-rose-600 bg-white border border-rose-200 px-3 py-1.5 rounded-xl hover:bg-rose-50 transition"
                    >
                      মুছে ফেলুন
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-5">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 grid place-items-center shadow-md mb-2">
                    <UploadCloud className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-sm font-extrabold text-slate-800">PDF ফাইল এখানে Drag & Drop করুন</div>
                  <div className="text-xs text-slate-500 mt-0.5">অথবা ক্লিক করে ফাইল সিলেক্ট করুন — এটি সরাসরি আপনার Google Drive-এ সেভ হবে</div>
                </div>
              )}
              <input
                ref={pdfInputRef} type="file" accept="application/pdf" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) void uploadPdfFile(f); }}
              />
            </div>
          </div>

          {/* Basic */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">সাজেশনের টাইটেল *</label>
                <button
                  type="button"
                  onClick={handleAiAutoGenerate}
                  className="text-[11px] font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2.5 py-1 rounded-lg flex items-center gap-1 transition"
                >
                  <span>✨ AI টাইটেল অটো-জেনারেট</span>
                </button>
              </div>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none font-medium shadow-sm"
                placeholder="যেমন: ইলেকট্রিক্যাল সার্কিটস-১ ফাইনাল সাজেশন"
              />
            </div>

            <div className="md:col-span-2">
              <SectionLabel>পর্ব (Semester)</SectionLabel>
              <PillTabs
                value={semester}
                onChange={(v) => { setSemester(Number(v)); setSubjectId(""); }}
                options={SEMESTERS.map((s) => ({ value: s, label: SEM_LABEL[s] }))}
                allowAll={false}
              />
            </div>

            <div className="md:col-span-2">
              <SectionLabel>ডিপার্টমেন্ট (Department) *</SectionLabel>
              <PillTabs
                value={deptId}
                onChange={(v) => { setDeptId(String(v)); setSubjectId(""); }}
                options={depts.map((d) => ({ value: d.id, label: `${d.name_bn} (${d.code})` }))}
                allowAll={false}
              />
            </div>

            {/* BTEB Subject Code Search & Autocomplete */}
            <div className="md:col-span-2">
              <SectionLabel icon={BookOpen}>সাবজেক্ট সিলেকশন (Subject Selection)</SectionLabel>
              
              <div className="bg-slate-50/80 rounded-2xl border border-slate-200 p-4 space-y-4">
                {/* Search Box */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
                    বিষয় কোড বা নাম দিয়ে খুঁজুন
                  </label>
                  <div className="relative group">
                    <Search className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      value={subjectSearch}
                      onChange={(e) => setSubjectSearch(e.target.value)}
                      className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-white text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none shadow-sm transition-all"
                      placeholder="যেমন: 26611, 66811, বেসিক ইলেকট্রনিক্স..."
                    />
                  </div>
                </div>

                {/* Selected Subject Preview */}
                {selectedSubject && (
                  <div className="p-3.5 rounded-xl bg-white border border-indigo-100 flex items-center justify-between gap-4 shadow-sm animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-indigo-600 flex flex-col items-center justify-center text-white shrink-0 shadow-indigo-200 shadow-lg">
                        <span className="text-[10px] font-bold opacity-80 leading-none mb-1">CODE</span>
                        <span className="text-sm font-mono font-bold leading-none">{selectedSubject.subject_code}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">{selectedSubject.name_bn}</div>
                        <div className="text-[11px] text-slate-500 font-medium flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{SEM_LABEL[selectedSubject.semester]}</span>
                          {selectedSubject.name_en && <span className="truncate max-w-[150px]">{selectedSubject.name_en}</span>}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubjectId("")}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                      title="বাতিল করুন"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {/* Results List */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      সার্চ রেজাল্ট ({filteredSubjects.length})
                    </label>
                    {subjectSearch && (
                      <button onClick={() => setSubjectSearch("")} className="text-[10px] font-bold text-indigo-600 hover:underline">ক্লিয়ার সার্চ</button>
                    )}
                  </div>
                  
                  <div className="max-h-52 overflow-y-auto pr-1 custom-scrollbar space-y-1">
                    {filteredSubjects.length === 0 ? (
                      <div className="p-8 text-center bg-white rounded-xl border border-dashed border-slate-200">
                        <div className="w-10 h-10 mx-auto rounded-full bg-slate-50 grid place-items-center mb-2">
                          <Search className="w-5 h-5 text-slate-300" />
                        </div>
                        <div className="text-xs text-slate-500 font-medium">কোনো সাবজেক্ট পাওয়া যায়নি</div>
                      </div>
                    ) : (
                      filteredSubjects.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setSubjectId(s.id);
                            setDeptId(s.department_id);
                            setSemester(s.semester);
                            if (!title) {
                              setTitle(`${s.name_bn} - ১০০% কমন শর্ট সাজেশন (${SEM_LABEL[s.semester] || ""})`);
                            }
                          }}
                          className={`w-full group text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                            subjectId === s.id 
                              ? "bg-indigo-600 border-indigo-600 text-white shadow-md ring-2 ring-indigo-100" 
                              : "bg-white border-slate-200 hover:border-indigo-300 hover:shadow-sm"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`text-[11px] font-mono font-bold px-2 py-1 rounded-md shrink-0 transition-colors ${
                              subjectId === s.id ? "bg-white/20 text-white" : "bg-slate-100 text-indigo-700"
                            }`}>
                              {s.subject_code}
                            </span>
                            <div className="min-w-0">
                              <div className={`text-xs font-bold truncate ${subjectId === s.id ? "text-white" : "text-slate-800"}`}>
                                {s.name_bn}
                              </div>
                              <div className={`text-[10px] font-medium ${subjectId === s.id ? "text-indigo-100" : "text-slate-400"}`}>
                                {SEM_LABEL[s.semester]} • {depts.find(d => d.id === s.department_id)?.code}
                              </div>
                            </div>
                          </div>
                          {subjectId === s.id ? (
                            <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-slate-200 group-hover:border-indigo-300 group-hover:bg-indigo-50 shrink-0" />
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">বিবরণ (Description)</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={2}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none shadow-sm"
                placeholder="এই সাজেশনে কী কী প্রশ্ন কভার করা হয়েছে তা লিখুন..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">কভার ইমেজ (4:3 ratio, 800×600 recommended)</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition"
                >
                  <ImagePlus className="w-4 h-4 text-purple-600" />
                  <span>{cover ? "কভার ইমেজ পরিবর্তন" : "কভার ইমেজ সিলেক্ট করুন"}</span>
                </button>
                <input ref={coverInputRef} type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
                {cover && (
                  <button
                    type="button"
                    onClick={() => setCover("")}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    মুছে ফেলুন
                  </button>
                )}
              </div>
              {cover && <img src={cover} alt="" className="mt-2.5 w-36 aspect-[4/3] object-cover rounded-2xl border border-slate-200 shadow-sm" />}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">সাজানোর ক্রম (Sort Order)</label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm shadow-sm"
              />
              <div className="flex items-center gap-5 mt-3 text-xs font-semibold text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span>সক্রিয় (Active)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span>প্রকাশিত (Published)</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 md:p-5 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0 bg-white">
          <button
            onClick={onClose}
            className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition"
          >
            বাতিল
          </button>
          <BtnPrimary icon={Upload} onClick={handleSave} disabled={saving}>
            {saving ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
          </BtnPrimary>
        </div>
      </div>
    </div>
  );
}
