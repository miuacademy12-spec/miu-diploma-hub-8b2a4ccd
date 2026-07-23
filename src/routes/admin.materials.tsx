import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHeader, BtnPrimary, Card } from "@/components/admin/AdminShell";
import { PillTabs, SectionLabel, StatCards } from "@/components/admin/AdminUI";
import {
  BookOpen,
  CheckCircle2,
  Edit3,
  FileCheck2,
  FileText,
  FolderOpen,
  FolderTree,
  ImagePlus,
  Layers,
  Loader2,
  Plus,
  Search,
  Trash2,
  Upload,
  UploadCloud,
  X,
} from "lucide-react";
import {
  adminDeleteMaterial,
  adminListMaterials,
  adminSaveMaterial,
  listDepartments,
  listSubjects,
} from "@/lib/suggestions.functions";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/materials")({ component: MaterialsAdmin });

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
const SEM_LABEL: Record<number, string> = {
  1: "১ম পর্ব", 2: "২য় পর্ব", 3: "৩য় পর্ব", 4: "৪র্থ পর্ব",
  5: "৫ম পর্ব", 6: "৬ষ্ঠ পর্ব", 7: "৭ম পর্ব", 8: "৮ম পর্ব",
};
const MATERIAL_TYPES = [
  { value: "notes", label: "ক্লাস নোট" },
  { value: "lecture_sheet", label: "লেকচার শিট" },
  { value: "lab_manual", label: "ল্যাব ম্যানুয়াল" },
  { value: "pyq", label: "বোর্ড প্রশ্ন" },
  { value: "ebook", label: "ই-বুক" },
  { value: "solution", label: "সলিউশন" },
];

type Dept = { id: string; code: string; name_bn: string; name_en: string };
type Subject = { id: string; department_id: string; subject_code: string; name_bn: string; name_en: string; semester: number };

function MaterialsAdmin() {
  const listDept = useServerFn(listDepartments);
  const listMaterials = useServerFn(adminListMaterials);
  const saveMaterial = useServerFn(adminSaveMaterial);
  const deleteMaterial = useServerFn(adminDeleteMaterial);
  const listSubj = useServerFn(listSubjects);

  const [depts, setDepts] = useState<Dept[]>([]);
  const [filterSem, setFilterSem] = useState<number | "">("");
  const [filterDept, setFilterDept] = useState("");
  const [filterType, setFilterType] = useState("");
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const d = (await listDept()) as Dept[];
        setDepts(d ?? []);
      } catch (error: any) {
        toast.error(error?.message ?? "ডিপার্টমেন্ট লোড করা যায়নি");
      }
    })();
  }, []);

  async function refresh() {
    setLoading(true);
    try {
      const data = (await listMaterials({
        data: {
          semester: filterSem || undefined,
          department_id: filterDept || undefined,
          file_type: filterType || undefined,
        } as any,
      })) as any[];
      setRows(data ?? []);
    } catch (error: any) {
      toast.error(error?.message ?? "ম্যাটেরিয়াল লোড করা যায়নি");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, [filterSem, filterDept, filterType]);

  const stats = useMemo(() => {
    const total = rows.length;
    const published = rows.filter((item) => item.is_active && item.is_published).length;
    const withDrive = rows.filter((item) => !!item.drive_file_id).length;
    const loginLocked = rows.filter((item) => item.login_required).length;
    return { total, published, withDrive, loginLocked };
  }, [rows]);

  async function handleDelete(id: string) {
    if (!confirm("এই ম্যাটেরিয়ালটি delete করতে চান?")) return;
    try {
      await deleteMaterial({ data: { id } });
      toast.success("ম্যাটেরিয়াল delete হয়েছে");
      void refresh();
    } catch (error: any) {
      toast.error(error?.message ?? "Delete ব্যর্থ হয়েছে");
    }
  }

  return (
    <div>
      <PageHeader
        title="ম্যাটেরিয়ালস"
        subtitle="ক্লাস নোট, লেকচার শিট, ল্যাব ম্যানুয়াল, বোর্ড প্রশ্ন ও বই PDF আকারে Google Drive-এ সংরক্ষণ করুন।"
        breadcrumb={["Admin", "Academic", "Materials"]}
        actions={<BtnPrimary icon={Plus} onClick={() => setEditing({ file_type: "notes", is_active: true, is_published: true, login_required: true })}>নতুন ম্যাটেরিয়াল</BtnPrimary>}
      />

      <StatCards items={[
        { label: "মোট ম্যাটেরিয়াল", value: stats.total.toLocaleString("bn-BD"), icon: FolderOpen, grad: "from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]", glow: "99,102,241", sub: "বর্তমান ফিল্টার অনুযায়ী" },
        { label: "প্রকাশিত", value: stats.published.toLocaleString("bn-BD"), icon: CheckCircle2, grad: "from-emerald-400 to-teal-600", glow: "16,185,129", sub: "স্টুডেন্ট ড্যাশবোর্ডে দেখা যাবে" },
        { label: "Drive ফাইল", value: stats.withDrive.toLocaleString("bn-BD"), icon: FileText, grad: "from-amber-400 to-orange-500", glow: "245,158,11", sub: "Google Drive-এ save" },
        { label: "লগইন লক", value: stats.loginLocked.toLocaleString("bn-BD"), icon: BookOpen, grad: "from-fuchsia-400 to-pink-600", glow: "217,70,239", sub: "রেজিস্ট্রেশন প্রয়োজন" },
      ]} />

      <Card className="p-4 md:p-5 mb-4 space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-purple-50 border border-purple-100 p-4">
            <div className="text-sm font-bold text-purple-900 mb-1">কী কাজে লাগবে?</div>
            <p className="text-xs leading-5 text-purple-800">প্রতিটি subject-এর full notes, lab manual, previous question, ebook ও solution এখানে রাখবেন। শিক্ষার্থীরা dashboard থেকে সহজে ডাউনলোড করতে পারবে।</p>
          </div>
          <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-4">
            <div className="text-sm font-bold text-indigo-900 mb-1">কিভাবে ব্যবহার করবেন?</div>
            <p className="text-xs leading-5 text-indigo-800">প্রথমে পর্ব ও ডিপার্টমেন্ট বাছাই করুন, subject code দিয়ে subject select করুন, তারপর PDF/Doc drag-drop করে Drive-এ upload করুন।</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
            <div className="text-sm font-bold text-emerald-900 mb-1">স্টোরেজ নিয়ম</div>
            <p className="text-xs leading-5 text-emerald-800">ফাইল Google Drive-এ save হবে; cover image database-এ optimized WebP হিসেবে save হবে যাতে page দ্রুত load হয়।</p>
          </div>
        </div>
        <div>
          <SectionLabel icon={Layers}>পর্ব অনুযায়ী filter</SectionLabel>
          <PillTabs value={filterSem} onChange={(v) => setFilterSem(v as number | "")} options={SEMESTERS.map((s) => ({ value: s, label: SEM_LABEL[s] }))} />
        </div>
        <div>
          <SectionLabel icon={FolderTree}>ডিপার্টমেন্ট অনুযায়ী filter</SectionLabel>
          <PillTabs value={filterDept} onChange={(v) => setFilterDept(v as string)} options={depts.map((d) => ({ value: d.id, label: `${d.name_bn} (${d.code})` }))} />
        </div>
        <div>
          <SectionLabel icon={FileText}>ম্যাটেরিয়াল টাইপ</SectionLabel>
          <PillTabs value={filterType} onChange={(v) => setFilterType(v as string)} options={MATERIAL_TYPES} />
        </div>
      </Card>

      <Card>
        {loading ? (
          <div className="p-14 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-purple-600" /></div>
        ) : rows.length === 0 ? (
          <div className="p-14 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-purple-50 grid place-items-center mb-3"><FolderOpen className="w-8 h-8 text-purple-500" /></div>
            <div className="text-slate-700 font-semibold mb-1">কোনো ম্যাটেরিয়াল পাওয়া যায়নি</div>
            <div className="text-sm text-slate-500 mb-4">উপরে “নতুন ম্যাটেরিয়াল” থেকে PDF/Doc upload করুন।</div>
            <BtnPrimary icon={Plus} onClick={() => setEditing({ file_type: "notes", is_active: true, is_published: true, login_required: true })}>নতুন ম্যাটেরিয়াল</BtnPrimary>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                <tr>
                  <th className="px-4 py-3">কভার</th>
                  <th className="px-4 py-3">ম্যাটেরিয়াল</th>
                  <th className="px-4 py-3">ডিপার্টমেন্ট</th>
                  <th className="px-4 py-3">পর্ব</th>
                  <th className="px-4 py-3">টাইপ</th>
                  <th className="px-4 py-3">ফাইল</th>
                  <th className="px-4 py-3">স্ট্যাটাস</th>
                  <th className="px-4 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      {row.cover_image_url
                        ? <img src={row.cover_image_url} alt="" className="w-12 aspect-[4/3] rounded-md object-cover border" />
                        : <div className="w-12 aspect-[4/3] rounded-md bg-slate-100 grid place-items-center text-slate-300"><ImagePlus className="w-4 h-4" /></div>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{row.title}</div>
                      <div className="text-xs text-slate-500">{row.subjects?.name_bn ?? row.subject ?? "সাবজেক্ট নেই"}{row.subjects?.subject_code ? ` · ${row.subjects.subject_code}` : ""}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.departments?.name_bn ?? "—"}</td>
                    <td className="px-4 py-3">{row.semester_num ? SEM_LABEL[row.semester_num] : row.semester ?? "—"}</td>
                    <td className="px-4 py-3">{MATERIAL_TYPES.find((item) => item.value === row.file_type)?.label ?? row.file_type ?? "—"}</td>
                    <td className="px-4 py-3">
                      {row.drive_file_id
                        ? <span className="text-xs font-semibold text-emerald-600 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {row.drive_file_id.startsWith("sp:") ? "Cloud" : "Drive"}
                          </span>
                        : <span className="text-xs text-red-500">ফাইল নেই</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${row.is_active && row.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{row.is_active && row.is_published ? "লাইভ" : "ড্রাফট"}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setEditing(row)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600 inline-flex"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(row.id)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500 inline-flex"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {editing && (
        <MaterialForm
          value={editing}
          depts={depts}
          saveFn={saveMaterial}
          listSubjects={listSubj}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); void refresh(); }}
        />
      )}
    </div>
  );
}

function MaterialForm({ value, depts, saveFn, listSubjects: listSubjFn, onClose, onSaved }: {
  value: any;
  depts: Dept[];
  saveFn: any;
  listSubjects: any;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [title, setTitle] = useState(value.title ?? "");
  const [description, setDescription] = useState(value.description ?? "");
  const [semester, setSemester] = useState<number>(value.semester_num ?? 1);
  const [deptId, setDeptId] = useState(value.department_id ?? (depts[0]?.id || ""));
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [subjectId, setSubjectId] = useState(value.subject_id ?? "");
  const [subjectSearch, setSubjectSearch] = useState("");
  const [materialType, setMaterialType] = useState(value.file_type ?? "notes");
  const [cover, setCover] = useState(value.cover_image_url ?? "");
  const [fileMeta, setFileMeta] = useState({
    drive_file_id: value.drive_file_id ?? null,
    original_filename: value.original_filename ?? null,
    drive_mime_type: value.drive_mime_type ?? null,
    file_size_kb: value.file_size_kb ?? null,
  });
  const [sortOrder, setSortOrder] = useState<number>(value.sort_order ?? 0);
  const [isActive, setIsActive] = useState(value.is_active ?? true);
  const [isPublished, setIsPublished] = useState(value.is_published ?? true);
  const [loginRequired, setLoginRequired] = useState(value.login_required ?? true);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void (async () => {
      try {
        const result = (await listSubjFn({ data: {} as any })) as Subject[];
        setSubjects(result ?? []);
      } catch (error: any) {
        toast.error(error?.message ?? "সাবজেক্ট লোড করা যায়নি");
      }
    })();
  }, []);

  const selectedSubject = useMemo(() => {
    return subjects.find((s) => s.id === subjectId) ?? null;
  }, [subjects, subjectId]);

  const filteredSubjects = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    return subjects.filter((subject) => {
      const code = (subject.subject_code ?? "").toLowerCase();
      const bn = (subject.name_bn ?? "").toLowerCase();
      const en = (subject.name_en ?? "").toLowerCase();
      const matchesSearch = !q || code.includes(q) || bn.includes(q) || en.includes(q);
      const matchesContext = q ? true : (!deptId || subject.department_id === deptId) && subject.semester === semester;
      return matchesSearch && matchesContext;
    });
  }, [subjects, subjectSearch, deptId, semester]);

  function handleAiAutoGenerate() {
    const typeObj = MATERIAL_TYPES.find((t) => t.value === materialType);
    const typeName = typeObj?.label || "নোট";
    const subjName = selectedSubject?.name_bn || "বিষয়ভিত্তিক";
    const semName = SEM_LABEL[semester] || `${semester}ম পর্ব`;
    
    const generatedTitle = `${subjName} - পূর্ণাঙ্গ ${typeName} (${semName})`;
    const generatedDesc = `বাংলাদেশ কারিগরি শিক্ষা বোর্ডের সিলেবাস অনুযায়ী ${semName}-এর ${subjName} বিষয়ের পূর্ণাঙ্গ ${typeName} ও সমাধান।`;
    
    setTitle(generatedTitle);
    setDescription(generatedDesc);
    toast.success("AI শিরোনাম ও বিবরণ তৈরি হয়েছে!");
  }

  async function handleCoverChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    await new Promise<void>((resolve, reject) => { img.onload = () => resolve(); img.onerror = () => reject(); img.src = url; });
    const targetW = 800, targetH = 600;
    const srcRatio = img.width / img.height;
    const dstRatio = targetW / targetH;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (srcRatio > dstRatio) { sw = img.height * dstRatio; sx = (img.width - sw) / 2; }
    else { sh = img.width / dstRatio; sy = (img.height - sh) / 2; }
    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    canvas.getContext("2d")?.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
    URL.revokeObjectURL(url);
    setCover(canvas.toDataURL("image/webp", 0.85));
  }

  async function uploadFile(file: File) {
    setUploading(true);
    setUploadProgress(0);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) throw new Error("Admin session নেই — আবার login করুন");
      const formData = new FormData();
      formData.append("category", "materials");
      formData.append("file", file);
      const response = await new Promise<any>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/public/admin/upload-drive");
        xhr.setRequestHeader("Authorization", `Bearer ${token}`);
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) setUploadProgress(Math.round((event.loaded / event.total) * 100));
        };
        xhr.onload = () => {
          try {
            const body = JSON.parse(xhr.responseText || "{}");
            if (xhr.status >= 200 && xhr.status < 300) resolve(body);
            else reject(new Error(body.error || `আপলোড ব্যর্থ হয়েছে (${xhr.status})`));
          } catch {
            reject(new Error(`আপলোড ব্যর্থ হয়েছে (${xhr.status})`));
          }
        };
        xhr.onerror = () => reject(new Error("Network error"));
        xhr.send(formData);
      });
      setFileMeta(response);
      toast.success("Google Drive-এ ফাইল আপলোড সফল হয়েছে!");
    } catch (error: any) {
      toast.error(error?.message ?? "Upload ব্যর্থ হয়েছে");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSave() {
    const finalDeptId = deptId || depts[0]?.id;
    if (!title.trim()) { toast.error("ম্যাটেরিয়ালের টাইটেল দিন"); return; }
    if (!finalDeptId) { toast.error("ডিপার্টমেন্ট বাছাই করুন"); return; }
    if (!fileMeta.drive_file_id) { toast.error("প্রথমে PDF/Doc ফাইল আপলোড করুন"); return; }
    setSaving(true);
    try {
      await saveFn({
        data: {
          id: value.id || undefined,
          title: title.trim(),
          description: description ? description.trim() : null,
          semester_num: semester,
          department_id: finalDeptId,
          subject_id: subjectId || null,
          subject: selectedSubject?.name_bn ?? value.subject ?? null,
          cover_image_url: cover || null,
          drive_file_id: fileMeta.drive_file_id,
          original_filename: fileMeta.original_filename,
          drive_mime_type: fileMeta.drive_mime_type,
          file_size_kb: fileMeta.file_size_kb,
          file_type: materialType,
          sort_order: sortOrder,
          is_active: isActive,
          is_published: isPublished,
          login_required: loginRequired,
        },
      });
      toast.success(value.id ? "ম্যাটেরিয়াল আপডেট হয়েছে" : "ম্যাটেরিয়াল সেভ হয়েছে");
      onSaved();
    } catch (error: any) {
      toast.error(error?.message ?? "Save ব্যর্থ হয়েছে");
    } finally {
      setSaving(false);
    }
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
              {value.id ? "Edit Material" : "New Academic Material"}
            </span>
            <h2 className="text-lg md:text-xl font-extrabold mt-0.5 text-white">{value.id ? "ম্যাটেরিয়াল এডিট করুন" : "নতুন ম্যাটেরিয়াল যোগ করুন"}</h2>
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
          {/* Google Drive PDF Upload Card */}
          <div>
            <SectionLabel icon={UploadCloud}>PDF / Doc ফাইল (Google Drive)</SectionLabel>
            <div
              onDragOver={(event) => { event.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(event) => { event.preventDefault(); setDragOver(false); const file = event.dataTransfer.files?.[0]; if (file) void uploadFile(file); }}
              onClick={() => !uploading && !fileMeta.drive_file_id && fileRef.current?.click()}
              className={`rounded-2xl border-2 border-dashed p-5 transition cursor-pointer ${
                dragOver
                  ? "border-indigo-500 bg-indigo-50/70 scale-[0.99]"
                  : fileMeta.drive_file_id
                  ? "border-emerald-400 bg-emerald-50/50 shadow-sm"
                  : "border-slate-300 bg-slate-50/50 hover:border-indigo-400 hover:bg-indigo-50/30"
              }`}
            >
              {uploading ? (
                <div className="text-center py-3">
                  <Loader2 className="w-8 h-8 mx-auto animate-spin text-indigo-600 mb-2" />
                  <div className="text-sm font-bold text-slate-800">Google Drive-এ ফাইল আপলোড হচ্ছে… {uploadProgress}%</div>
                  <div className="mt-2.5 mx-auto max-w-md h-2.5 rounded-full bg-slate-200 overflow-hidden p-0.5 border border-slate-300">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5 font-mono">100% সুরক্ষিত ক্লাউড সিঙ্ক চালু রয়েছে</div>
                </div>
              ) : fileMeta.drive_file_id ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-1">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 grid place-items-center text-white shadow-md shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs md:text-sm font-bold text-slate-900 truncate">{fileMeta.original_filename}</h4>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {fileMeta.drive_file_id?.startsWith("sp:") ? "✓ Cloud Saved" : "✓ Drive Saved"}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap items-center gap-2 font-mono">
                        <span>সাইজ: {fileMeta.file_size_kb ? `${(fileMeta.file_size_kb / 1024).toFixed(2)} MB` : "—"}</span>
                        <span>•</span>
                        <span>ID: {String(fileMeta.drive_file_id).replace("sp:", "").slice(0, 16)}…</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(event) => { event.stopPropagation(); fileRef.current?.click(); }}
                      className="text-xs font-bold text-indigo-700 bg-white border border-indigo-200 px-3 py-1.5 rounded-xl hover:bg-indigo-50 transition shadow-sm"
                    >
                      ফাইল পরিবর্তন
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setFileMeta({ drive_file_id: null, original_filename: null, drive_mime_type: null, file_size_kb: null });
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
                  <div className="text-sm font-extrabold text-slate-800">PDF/Doc ফাইল এখানে Drag & Drop করুন</div>
                  <div className="text-xs text-slate-500 mt-0.5">অথবা ক্লিক করে ফাইল সিলেক্ট করুন — এটি সরাসরি আপনার Google Drive-এ সেভ হবে</div>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadFile(file); }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">ম্যাটেরিয়াল টাইটেল *</label>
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
                onChange={(event) => setTitle(event.target.value)}
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none font-medium shadow-sm"
                placeholder="যেমন: বেসিক ইলেকট্রিসিটি পূর্ণাঙ্গ শর্ট নোট ও হ্যান্ডরাইটিং শিট"
              />
            </div>

            <div className="md:col-span-2">
              <SectionLabel>ম্যাটেরিয়াল টাইপ</SectionLabel>
              <PillTabs value={materialType} onChange={(v) => setMaterialType(String(v))} options={MATERIAL_TYPES} allowAll={false} />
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
                options={depts.map((dept) => ({ value: dept.id, label: `${dept.name_bn} (${dept.code})` }))}
                allowAll={false}
              />
            </div>

            {/* BTEB Subject Code Search & Autocomplete */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                সাবজেক্ট (BTEB বিষয় কোড বা নাম দিয়ে সার্চ করুন)
              </label>

              {/* Selected Subject Card Banner */}
              {selectedSubject && (
                <div className="mb-2 p-3 rounded-2xl bg-indigo-50/80 border border-indigo-200 flex items-center justify-between gap-3 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono font-bold text-xs shadow-xs">
                      কোড: {selectedSubject.subject_code}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{selectedSubject.name_bn}</div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {selectedSubject.name_en ? `${selectedSubject.name_en} • ` : ""}{SEM_LABEL[selectedSubject.semester] ?? `${selectedSubject.semester}ম পর্ব`}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubjectId("")}
                    className="text-xs font-bold text-slate-500 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 px-2.5 py-1 rounded-xl transition"
                  >
                    পরিবর্তন / বাতিল
                  </button>
                </div>
              )}

              <div className="relative mb-2">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={subjectSearch}
                  onChange={(event) => setSubjectSearch(event.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none shadow-sm"
                  placeholder="যেমন: 26611, 66811, বেসিক ইলেকট্রনিক্স..."
                />
              </div>

              <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-2xl divide-y bg-slate-50/40">
                {filteredSubjects.length === 0 ? (
                  <div className="p-3 text-xs text-slate-500 text-center font-medium">
                    এই পর্ব বা ডিপার্টমেন্টে মিল থাকা কোনো সাবজেক্ট পাওয়া যায়নি। (Subjects Master থেকে যোগ করতে পারেন)
                  </div>
                ) : (
                  filteredSubjects.map((subject) => (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => {
                        setSubjectId(subject.id);
                        setDeptId(subject.department_id);
                        setSemester(subject.semester);
                        if (!title) {
                          const typeName = MATERIAL_TYPES.find(t => t.value === materialType)?.label || "নোট";
                          setTitle(`${subject.name_bn} - ${typeName} (${SEM_LABEL[subject.semester] || ""})`);
                        }
                      }}
                      className={`w-full text-left p-2.5 text-xs md:text-sm hover:bg-white flex items-center justify-between gap-2.5 transition ${
                        subjectId === subject.id ? "bg-indigo-100/70 font-semibold" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-indigo-700 shrink-0 shadow-xs">
                          {subject.subject_code}
                        </span>
                        <span className="text-slate-800 truncate font-medium">{subject.name_bn}</span>
                      </div>
                      {subjectId === subject.id && (
                        <span className="text-indigo-600 text-xs font-bold inline-flex items-center gap-1 shrink-0 bg-white px-2 py-0.5 rounded-lg shadow-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" /> নির্বাচিত
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">বিবরণ (Description)</label>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={2}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none shadow-sm"
                placeholder="এই ম্যাটেরিয়ালটিতে কী কী কভার করা হয়েছে তা সংক্ষেপে উল্লেখ করুন..."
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
                onChange={(event) => setSortOrder(Number(event.target.value))}
                className="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-sm shadow-sm"
              />
              <div className="space-y-2 mt-3 text-xs font-semibold text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span>সক্রিয় (Active)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={isPublished} onChange={(event) => setIsPublished(event.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span>প্রকাশিত (Published)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={loginRequired} onChange={(event) => setLoginRequired(event.target.checked)} className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span>ডাউনলোডে লগইন প্রয়োজন (Login Required)</span>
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