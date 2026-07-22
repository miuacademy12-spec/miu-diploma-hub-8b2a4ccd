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
                        ? <span className="text-xs font-semibold text-emerald-600 inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Drive</span>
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
  const [deptId, setDeptId] = useState(value.department_id ?? "");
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

  const filteredSubjects = useMemo(() => {
    const q = subjectSearch.trim().toLowerCase();
    return subjects.filter((subject) => {
      const matchesSearch = !q ||
        subject.subject_code.toLowerCase().includes(q) ||
        subject.name_bn.toLowerCase().includes(q) ||
        subject.name_en.toLowerCase().includes(q);
      const matchesContext = q ? true : (!deptId || subject.department_id === deptId) && subject.semester === semester;
      return matchesSearch && matchesContext;
    });
  }, [subjects, subjectSearch, deptId, semester]);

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
          const body = JSON.parse(xhr.responseText || "{}");
          if (xhr.status >= 200 && xhr.status < 300) resolve(body);
          else reject(new Error(body.error || `আপলোড ব্যর্থ হয়েছে (${xhr.status})`));
        };
        xhr.onerror = () => reject(new Error("Network error"));
        xhr.send(formData);
      });
      setFileMeta(response);
      toast.success("Google Drive-এ ফাইল upload হয়েছে");
    } catch (error: any) {
      toast.error(error?.message ?? "Upload ব্যর্থ হয়েছে");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleSave() {
    if (!title.trim()) { toast.error("ম্যাটেরিয়ালের title দিন"); return; }
    if (!deptId) { toast.error("ডিপার্টমেন্ট বাছাই করুন"); return; }
    if (!fileMeta.drive_file_id) { toast.error("প্রথমে PDF/Doc ফাইল upload করুন"); return; }
    setSaving(true);
    try {
      const selectedSubject = subjects.find((subject) => subject.id === subjectId);
      await saveFn({
        data: {
          id: value.id,
          title: title.trim(),
          description: description || null,
          semester_num: semester,
          department_id: deptId,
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
      toast.success(value.id ? "ম্যাটেরিয়াল আপডেট হয়েছে" : "ম্যাটেরিয়াল তৈরি হয়েছে");
      onSaved();
    } catch (error: any) {
      toast.error(error?.message ?? "Save ব্যর্থ হয়েছে");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-start md:place-items-center p-3 md:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full my-4 md:my-8 shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white rounded-t-2xl z-10">
          <div>
            <h2 className="text-lg font-bold" style={{ color: "oklch(0.36 0.18 268)" }}>{value.id ? "ম্যাটেরিয়াল এডিট করুন" : "নতুন ম্যাটেরিয়াল যোগ করুন"}</h2>
            <div className="text-xs text-slate-500 mt-0.5">ফাইল Google Drive-এ, cover image database-এ save হবে</div>
          </div>
          <button onClick={onClose} className="w-9 h-9 grid place-items-center rounded-lg hover:bg-slate-100"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <SectionLabel icon={UploadCloud}>PDF / Doc ফাইল (Google Drive)</SectionLabel>
            <div
              onDragOver={(event) => { event.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(event) => { event.preventDefault(); setDragOver(false); const file = event.dataTransfer.files?.[0]; if (file) void uploadFile(file); }}
              onClick={() => !uploading && !fileMeta.drive_file_id && fileRef.current?.click()}
              className={`rounded-2xl border-2 border-dashed p-5 transition cursor-pointer ${dragOver ? "border-purple-500 bg-purple-50" : fileMeta.drive_file_id ? "border-emerald-300 bg-emerald-50/40" : "border-slate-300 bg-slate-50 hover:border-purple-400 hover:bg-purple-50/40"}`}
            >
              {uploading ? (
                <div className="text-center py-4">
                  <Loader2 className="w-8 h-8 mx-auto animate-spin text-purple-600 mb-2" />
                  <div className="text-sm font-semibold text-slate-700">Drive-এ upload হচ্ছে… {uploadProgress}%</div>
                  <div className="mt-3 mx-auto max-w-md h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-gradient-to-r from-purple-500 to-indigo-600" style={{ width: `${uploadProgress}%` }} /></div>
                </div>
              ) : fileMeta.drive_file_id ? (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 grid place-items-center text-white shadow"><FileCheck2 className="w-6 h-6" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-800 truncate">{fileMeta.original_filename}</div>
                    <div className="text-xs text-slate-500">Drive ID: <span className="font-mono">{String(fileMeta.drive_file_id).slice(0, 14)}…</span>{fileMeta.file_size_kb ? ` • ${(fileMeta.file_size_kb / 1024).toFixed(2)} MB` : ""}</div>
                  </div>
                  <button type="button" onClick={(event) => { event.stopPropagation(); fileRef.current?.click(); }} className="text-xs font-semibold text-purple-700 bg-white border border-purple-200 px-3 py-1.5 rounded-lg hover:bg-purple-50">পরিবর্তন করুন</button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 grid place-items-center shadow-lg mb-3"><UploadCloud className="w-7 h-7 text-white" /></div>
                  <div className="text-sm font-bold text-slate-800">PDF/Doc এখানে drag & drop করুন</div>
                  <div className="text-xs text-slate-500 mt-1">অথবা click করে file বাছাই করুন — সরাসরি Google Drive-এ save হবে</div>
                </div>
              )}
              <input ref={fileRef} type="file" accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadFile(file); }} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ম্যাটেরিয়াল টাইটেল *</label>
              <input value={title} onChange={(event) => setTitle(event.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-purple-400 outline-none" placeholder="যেমন: বেসিক ইলেকট্রিসিটি পূর্ণাঙ্গ নোট" />
            </div>
            <div className="md:col-span-2">
              <SectionLabel>ম্যাটেরিয়াল টাইপ</SectionLabel>
              <PillTabs value={materialType} onChange={(v) => setMaterialType(String(v))} options={MATERIAL_TYPES} allowAll={false} />
            </div>
            <div className="md:col-span-2">
              <SectionLabel>পর্ব</SectionLabel>
              <PillTabs value={semester} onChange={(v) => { setSemester(Number(v)); setSubjectId(""); }} options={SEMESTERS.map((s) => ({ value: s, label: SEM_LABEL[s] }))} allowAll={false} />
            </div>
            <div className="md:col-span-2">
              <SectionLabel>ডিপার্টমেন্ট *</SectionLabel>
              <PillTabs value={deptId} onChange={(v) => { setDeptId(String(v)); setSubjectId(""); }} options={depts.map((dept) => ({ value: dept.id, label: `${dept.name_bn} (${dept.code})` }))} allowAll={false} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">সাবজেক্ট কোড / সাবজেক্ট সার্চ</label>
              <div className="relative mb-2">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={subjectSearch} onChange={(event) => setSubjectSearch(event.target.value)} className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-sm focus:border-purple-400 outline-none" placeholder="যেমন: 66811 / Basic Electronics" />
              </div>
              <div className="max-h-48 overflow-y-auto border rounded-xl divide-y bg-slate-50/30">
                {filteredSubjects.length === 0 ? (
                  <div className="p-3 text-xs text-slate-500 text-center">এই পর্বে matching subject নেই — Subjects Master থেকে যোগ করুন।</div>
                ) : filteredSubjects.map((subject) => (
                  <button key={subject.id} type="button" onClick={() => { setSubjectId(subject.id); setDeptId(subject.department_id); setSemester(subject.semester); }} className={`w-full text-left p-2.5 text-sm hover:bg-white flex items-center gap-2 transition ${subjectId === subject.id ? "bg-purple-100/70" : ""}`}>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-white border text-slate-600 shrink-0">{subject.subject_code}</span>
                    <span className="font-medium">{subject.name_bn}</span>
                    {subjectId === subject.id && <span className="ml-auto text-purple-600 text-xs font-semibold inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> নির্বাচিত</span>}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">বিবরণ</label>
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={2} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-purple-400 outline-none" placeholder="এই ম্যাটেরিয়ালটি কী কাজে লাগবে তা লিখুন" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">কভার ইমেজ — ৪:৩ ratio, 800×600 recommended</label>
              <input type="file" accept="image/*" onChange={handleCoverChange} className="text-xs" />
              {cover && <img src={cover} alt="" className="mt-2 w-40 aspect-[4/3] object-cover rounded border" />}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">সাজানোর ক্রম</label>
              <input type="number" value={sortOrder} onChange={(event) => setSortOrder(Number(event.target.value))} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" />
              <div className="space-y-2 mt-3 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} /> সক্রিয়</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={isPublished} onChange={(event) => setIsPublished(event.target.checked)} /> প্রকাশিত</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={loginRequired} onChange={(event) => setLoginRequired(event.target.checked)} /> ডাউনলোডে লগইন প্রয়োজন</label>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 border-t flex justify-end gap-2 sticky bottom-0 bg-white rounded-b-2xl">
          <button onClick={onClose} className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-sm font-semibold hover:bg-slate-50">বাতিল</button>
          <BtnPrimary icon={Upload} onClick={handleSave} disabled={saving}>{saving ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}</BtnPrimary>
        </div>
      </div>
    </div>
  );
}