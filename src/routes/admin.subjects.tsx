import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHeader, BtnPrimary, Card } from "@/components/admin/AdminShell";
import { Loader2, Plus, Trash2, Edit3, X, Search } from "lucide-react";
import {
  listDepartments, adminListAllSubjects,
  adminSaveDepartment, adminDeleteDepartment,
  adminSaveSubject, adminDeleteSubject,
} from "@/lib/suggestions.functions";

export const Route = createFileRoute("/admin/subjects")({ component: SubjectsAdmin });

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
type Dept = { id: string; code: string; name_bn: string; name_en: string; sort_order?: number; is_active?: boolean };
type Subject = any;

function SubjectsAdmin() {
  const listDept = useServerFn(listDepartments);
  const listSubj = useServerFn(adminListAllSubjects);
  const saveDept = useServerFn(adminSaveDepartment);
  const delDept = useServerFn(adminDeleteDepartment);
  const saveSubj = useServerFn(adminSaveSubject);
  const delSubj = useServerFn(adminDeleteSubject);

  const [tab, setTab] = useState<"dept" | "subj">("dept");
  const [depts, setDepts] = useState<Dept[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingDept, setEditingDept] = useState<any | null>(null);
  const [editingSubj, setEditingSubj] = useState<any | null>(null);
  const [subjFilterDept, setSubjFilterDept] = useState("");
  const [subjFilterSem, setSubjFilterSem] = useState<number | "">("");
  const [subjSearch, setSubjSearch] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      const d = (await listDept()) as any; setDepts(d);
      if (tab === "subj") { const s = (await listSubj()) as any; setSubjects(s); }
    } finally { setLoading(false); }
  }
  useEffect(() => { void refresh(); }, [tab]);

  const filteredSubjects = useMemo(() => {
    let r = subjects;
    if (subjFilterDept) r = r.filter((s) => s.department_id === subjFilterDept);
    if (subjFilterSem) r = r.filter((s) => s.semester === subjFilterSem);
    const q = subjSearch.trim().toLowerCase();
    if (q) r = r.filter((s) => s.name_bn.toLowerCase().includes(q) || s.name_en.toLowerCase().includes(q) || s.subject_code.toLowerCase().includes(q));
    return r;
  }, [subjects, subjFilterDept, subjFilterSem, subjSearch]);

  return (
    <div>
      <PageHeader
        title="ডিপার্টমেন্ট ও সাবজেক্ট"
        subtitle="BTEB syllabus master data — এখানে ডিপার্টমেন্ট ও সাবজেক্ট যোগ করলে সাজেশন upload-এর সময় সিলেক্ট করা যাবে।"
        breadcrumb={["Admin", "Content", "Subjects Master"]}
        actions={
          tab === "dept"
            ? <BtnPrimary icon={Plus} onClick={() => setEditingDept({})}>নতুন ডিপার্টমেন্ট</BtnPrimary>
            : <BtnPrimary icon={Plus} onClick={() => setEditingSubj({})}>নতুন সাবজেক্ট</BtnPrimary>
        }
      />

      <div className="flex gap-1 border-b border-slate-200 mb-4">
        <button onClick={() => setTab("dept")} className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px ${tab === "dept" ? "border-purple-600 text-purple-700" : "border-transparent text-slate-500"}`}>ডিপার্টমেন্ট ({depts.length})</button>
        <button onClick={() => setTab("subj")} className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px ${tab === "subj" ? "border-purple-600 text-purple-700" : "border-transparent text-slate-500"}`}>সাবজেক্ট ({subjects.length})</button>
      </div>

      {loading && <div className="p-10 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-purple-600" /></div>}

      {!loading && tab === "dept" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-slate-500 bg-slate-50">
                <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">নাম</th><th className="px-4 py-3">English</th><th className="px-4 py-3">Sort</th><th className="px-4 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {depts.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-mono text-xs">{d.code}</td>
                    <td className="px-4 py-3 font-semibold">{d.name_bn}</td>
                    <td className="px-4 py-3 text-slate-600">{d.name_en}</td>
                    <td className="px-4 py-3">{d.sort_order}</td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => setEditingDept(d)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600 inline-flex"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={async () => { if (confirm("Delete department? সব related subjects/suggestions detach হবে।")) { await delDept({ data: { id: d.id } }); void refresh(); } }} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500 inline-flex"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {!loading && tab === "subj" && (
        <>
          <Card className="p-4 mb-4">
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ডিপার্টমেন্ট</label>
                <select value={subjFilterDept} onChange={(e) => setSubjFilterDept(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 text-sm min-w-[200px]">
                  <option value="">সব</option>
                  {depts.map((d) => <option key={d.id} value={d.id}>{d.name_bn}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">পর্ব</label>
                <select value={subjFilterSem} onChange={(e) => setSubjFilterSem(e.target.value ? Number(e.target.value) : "")} className="h-9 px-3 rounded-lg border border-slate-200 text-sm">
                  <option value="">সব</option>
                  {SEMESTERS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={subjSearch} onChange={(e) => setSubjSearch(e.target.value)} placeholder="নাম বা code..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-sm" />
              </div>
            </div>
          </Card>
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase text-slate-500 bg-slate-50">
                  <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">নাম</th><th className="px-4 py-3">Dept</th><th className="px-4 py-3">পর্ব</th><th className="px-4 py-3 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSubjects.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3 font-mono text-xs">{s.subject_code}</td>
                      <td className="px-4 py-3 font-semibold">{s.name_bn}<div className="text-xs text-slate-500">{s.name_en}</div></td>
                      <td className="px-4 py-3">{s.departments?.name_bn}</td>
                      <td className="px-4 py-3">{s.semester}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => setEditingSubj(s)} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600 inline-flex"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={async () => { if (confirm("Delete subject?")) { await delSubj({ data: { id: s.id } }); void refresh(); } }} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500 inline-flex"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {editingDept && (
        <DeptForm value={editingDept} onClose={() => setEditingDept(null)} onSaved={() => { setEditingDept(null); void refresh(); }} save={saveDept} />
      )}
      {editingSubj && (
        <SubjForm value={editingSubj} depts={depts} onClose={() => setEditingSubj(null)} onSaved={() => { setEditingSubj(null); void refresh(); }} save={saveSubj} />
      )}
    </div>
  );
}

function DeptForm({ value, onClose, onSaved, save }: any) {
  const [code, setCode] = useState(value.code ?? "");
  const [nameBn, setNameBn] = useState(value.name_bn ?? "");
  const [nameEn, setNameEn] = useState(value.name_en ?? "");
  const [sortOrder, setSortOrder] = useState<number>(value.sort_order ?? 0);
  const [saving, setSaving] = useState(false);
  async function submit() {
    if (!code.trim() || !nameBn.trim() || !nameEn.trim()) { alert("সব ফিল্ড পূরণ করুন"); return; }
    setSaving(true);
    try { await save({ data: { id: value.id, code: code.trim(), name_bn: nameBn.trim(), name_en: nameEn.trim(), sort_order: sortOrder } }); onSaved(); }
    catch (e: any) { alert(e.message); } finally { setSaving(false); }
  }
  return (
    <Modal title={value.id ? "ডিপার্টমেন্ট এডিট" : "নতুন ডিপার্টমেন্ট"} onClose={onClose}>
      <Field label="Code (e.g. EE)"><input value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <Field label="বাংলা নাম"><input value={nameBn} onChange={(e) => setNameBn(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <Field label="English Name"><input value={nameEn} onChange={(e) => setNameEn(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <Field label="Sort Order"><input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <div className="col-span-2 flex justify-end gap-2 pt-2">
        <button onClick={onClose} className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-sm font-semibold">বাতিল</button>
        <BtnPrimary onClick={submit} disabled={saving}>{saving ? "..." : "সংরক্ষণ"}</BtnPrimary>
      </div>
    </Modal>
  );
}

function SubjForm({ value, depts, onClose, onSaved, save }: any) {
  const [deptId, setDeptId] = useState(value.department_id ?? "");
  const [semester, setSemester] = useState<number>(value.semester ?? 1);
  const [code, setCode] = useState(value.subject_code ?? "");
  const [nameBn, setNameBn] = useState(value.name_bn ?? "");
  const [nameEn, setNameEn] = useState(value.name_en ?? "");
  const [sortOrder, setSortOrder] = useState<number>(value.sort_order ?? 0);
  const [saving, setSaving] = useState(false);
  async function submit() {
    if (!deptId || !code.trim() || !nameBn.trim() || !nameEn.trim()) { alert("সব ফিল্ড পূরণ করুন"); return; }
    setSaving(true);
    try { await save({ data: { id: value.id, department_id: deptId, semester, subject_code: code.trim(), name_bn: nameBn.trim(), name_en: nameEn.trim(), sort_order: sortOrder } }); onSaved(); }
    catch (e: any) { alert(e.message); } finally { setSaving(false); }
  }
  return (
    <Modal title={value.id ? "সাবজেক্ট এডিট" : "নতুন সাবজেক্ট"} onClose={onClose}>
      <Field label="ডিপার্টমেন্ট">
        <select value={deptId} onChange={(e) => setDeptId(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm">
          <option value="">--</option>
          {depts.map((d: any) => <option key={d.id} value={d.id}>{d.name_bn}</option>)}
        </select>
      </Field>
      <Field label="পর্ব">
        <select value={semester} onChange={(e) => setSemester(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm">
          {SEMESTERS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Subject Code (e.g. 66811)"><input value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <Field label="Sort Order"><input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <Field label="বাংলা নাম" span={2}><input value={nameBn} onChange={(e) => setNameBn(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <Field label="English Name" span={2}><input value={nameEn} onChange={(e) => setNameEn(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm" /></Field>
      <div className="col-span-2 flex justify-end gap-2 pt-2">
        <button onClick={onClose} className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-sm font-semibold">বাতিল</button>
        <BtnPrimary onClick={submit} disabled={saving}>{saving ? "..." : "সংরক্ষণ"}</BtnPrimary>
      </div>
    </Modal>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-bold" style={{ color: "oklch(0.36 0.18 268)" }}>{title}</h2>
          <button onClick={onClose} className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5 grid grid-cols-2 gap-4">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children, span = 1 }: { label: string; children: React.ReactNode; span?: 1 | 2 }) {
  return (
    <div className={span === 2 ? "col-span-2" : ""}>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      {children}
    </div>
  );
}
