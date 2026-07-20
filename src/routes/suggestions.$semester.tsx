import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, ArrowLeft, Download, Lock, GraduationCap, FileText } from "lucide-react";
import { listDepartments, listSuggestions, setProfileDepartment, getMyProfile } from "@/lib/suggestions.functions";
import { getDownloadUrl } from "@/lib/drive.functions";

export const Route = createFileRoute("/suggestions/$semester")({
  component: SuggestionsPage,
  validateSearch: (s: Record<string, unknown>) => ({
    download: typeof s.download === "string" ? s.download : undefined,
    thanks: s.thanks === "1" || s.thanks === 1 || s.thanks === true ? true : undefined,
  }),
  head: ({ params }) => ({
    meta: [
      { title: `${params.semester} পর্ব সাজেশন — MIU Academy` },
      { name: "description", content: `Diploma ${params.semester}st semester subject-wise short suggestions PDF ডাউনলোড করো MIU Academy থেকে।` },
      { property: "og:title", content: `${params.semester} পর্ব সাজেশন — MIU Academy` },
      { property: "og:description", content: `Diploma ${params.semester}st semester subject-wise suggestions.` },
    ],
  }),
});

const SEM_LABEL: Record<string, string> = { "1": "১ম পর্ব", "2": "২য় পর্ব", "3": "৩য় পর্ব", "4": "৪র্থ পর্ব", "5": "৫ম পর্ব", "6": "৬ষ্ঠ পর্ব", "7": "৭ম পর্ব", "8": "৮ম পর্ব" };

function SuggestionsPage() {
  const { semester } = Route.useParams();
  const search = Route.useSearch();
  const semNum = Number(semester);
  const navigate = useNavigate();
  const listDept = useServerFn(listDepartments);
  const listSugg = useServerFn(listSuggestions);
  const setDept = useServerFn(setProfileDepartment);
  const fetchProfile = useServerFn(getMyProfile);

  const [depts, setDepts] = useState<any[]>([]);
  const [isAuthed, setIsAuthed] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [chosenDept, setChosenDept] = useState<string>("");
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [thanksOpen, setThanksOpen] = useState<boolean>(!!search.thanks);
  const pendingDownload = search.download;

  useEffect(() => { void (async () => setDepts(await listDept() as any))(); }, []);

  useEffect(() => {
    void (async () => {
      const { data } = await supabase.auth.getSession();
      const authed = !!data.session;
      setIsAuthed(authed);
      if (authed) {
        try {
          const p = (await fetchProfile()) as any;
          setProfile(p);
          if (p?.department_id) setChosenDept(p.department_id);
        } catch {}
      }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!chosenDept || Number.isNaN(semNum)) return;
    void (async () => {
      setLoading(true);
      try {
        const r = (await listSugg({ data: { semester: semNum, department_id: chosenDept } })) as any;
        setRows(r);
      } finally { setLoading(false); }
    })();
  }, [chosenDept, semNum]);

  // Auto-trigger download after successful registration/login
  useEffect(() => {
    if (!pendingDownload || !isAuthed || rows.length === 0) return;
    const item = rows.find((r) => r.id === pendingDownload);
    if (item) {
      void handleDownload(item);
      // clear the query params so refresh doesn't retrigger
      window.history.replaceState({}, "", `/suggestions/${semester}`);
    }
  }, [pendingDownload, isAuthed, rows]);

  const deptById = useMemo(() => new Map(depts.map((d) => [d.id, d])), [depts]);

  async function handleSaveDept(id: string) {
    setChosenDept(id);
    if (isAuthed) {
      try { await setDept({ data: { department_id: id } }); } catch {}
    }
  }

  async function handleDownload(item: any) {
    if (!isAuthed) {
      const redirectUrl = `/suggestions/${semester}?download=${item.id}`;
      navigate({ to: "/auth", search: { mode: "signup", redirect: redirectUrl } as any });
      return;
    }
    if (!item.drive_file_id) { alert("PDF এখনো upload হয়নি"); return; }
    setBusy(item.id);
    try {
      const res = (await getDownloadUrl({ data: { table: "short_suggestions", id: item.id } })) as any;
      window.location.href = res.url;
    } catch (e: any) { alert(e.message ?? "Download failed"); }
    finally { setBusy(null); }
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(180deg, oklch(0.98 0.01 258) 0%, oklch(0.95 0.03 268) 100%)" }}>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="text-slate-600 hover:text-slate-900 flex items-center gap-1 text-sm"><ArrowLeft className="w-4 h-4" /> হোম</Link>
          <div className="ml-auto text-xs text-slate-500">সাজেশন</div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 md:py-14">
        {thanksOpen && (
          <div className="mb-6 max-w-2xl mx-auto bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl shadow-lg p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
            <div className="w-10 h-10 rounded-full bg-white/20 grid place-items-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="font-bold">ধন্যবাদ! রেজিস্ট্রেশন সফল হয়েছে 🎉</div>
              <div className="text-sm text-white/90">আপনার PDF ডাউনলোড শুরু হচ্ছে...</div>
            </div>
            <button onClick={() => setThanksOpen(false)} className="text-white/80 hover:text-white text-xl leading-none">×</button>
          </div>
        )}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white shadow-sm text-xs font-semibold text-purple-700 mb-3">
            <GraduationCap className="w-3.5 h-3.5" /> Diploma Engineering
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold" style={{ color: "oklch(0.36 0.18 268)" }}>
            {SEM_LABEL[semester] || `${semester} পর্ব`} সাজেশন
          </h1>
          <p className="text-slate-600 mt-2">তোমার ডিপার্টমেন্ট বাছাই করো — সাবজেক্ট wise PDF সাজেশন ডাউনলোড করো</p>
        </div>

        {loading && isAuthed === null && (
          <div className="grid place-items-center py-20"><Loader2 className="w-8 h-8 animate-spin text-purple-600" /></div>
        )}

        {isAuthed === false && !chosenDept && (
          <div className="max-w-md mx-auto bg-white rounded-2xl border p-6 text-center shadow-sm">
            <Lock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h2 className="font-bold text-lg">রেজিস্ট্রেশন প্রয়োজন</h2>
            <p className="text-sm text-slate-600 mt-1">সাজেশন ডাউনলোড করার জন্য প্রথমে registration/login করো।</p>
            <button onClick={() => navigate({ to: "/auth", search: { redirect: `/suggestions/${semester}` } as any })}
              className="mt-4 h-11 px-6 rounded-xl text-white font-semibold" style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>
              রেজিস্ট্রেশন করুন
            </button>
          </div>
        )}

        {isAuthed && !chosenDept && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-3 text-center">তোমার ডিপার্টমেন্ট বাছাই করো</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {depts.map((d) => (
                <button key={d.id} onClick={() => handleSaveDept(d.id)}
                  className="p-3 rounded-xl border-2 border-slate-200 hover:border-purple-500 hover:bg-purple-50 text-sm font-semibold text-left transition">
                  <div className="text-purple-700 text-xs">{d.code}</div>
                  <div>{d.name_bn}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {chosenDept && (
          <div>
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="text-sm text-slate-600">
                ডিপার্টমেন্ট: <span className="font-bold text-purple-700">{deptById.get(chosenDept)?.name_bn}</span>
              </div>
              <button onClick={() => setChosenDept("")} className="text-xs text-purple-600 hover:underline">অন্য ডিপার্টমেন্ট বাছাই করো</button>
            </div>

            {loading ? (
              <div className="grid place-items-center py-20"><Loader2 className="w-8 h-8 animate-spin text-purple-600" /></div>
            ) : rows.length === 0 ? (
              <div className="bg-white rounded-2xl border p-10 text-center text-slate-500 text-sm">
                এই ডিপার্টমেন্ট ও পর্বের জন্য এখনো কোনো সাজেশন upload হয়নি।
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {rows.map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl border shadow-sm hover:shadow-lg hover:-translate-y-1 transition overflow-hidden group">
                    <div className="aspect-[3/4] bg-gradient-to-br from-purple-100 to-indigo-100 overflow-hidden">
                      {r.cover_image_url ? (
                        <img src={r.cover_image_url} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full grid place-items-center text-purple-400"><FileText className="w-12 h-12" /></div>
                      )}
                    </div>
                    <div className="p-3">
                      {r.subjects && <div className="text-[10px] font-mono text-slate-500">{r.subjects.subject_code}</div>}
                      <div className="font-bold text-sm leading-tight line-clamp-2 mb-2">{r.title}</div>
                      <button onClick={() => handleDownload(r)} disabled={busy === r.id}
                        className="w-full h-9 rounded-lg text-white text-xs font-bold inline-flex items-center justify-center gap-1 disabled:opacity-70"
                        style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>
                        {busy === r.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <><Download className="w-3.5 h-3.5" /> ডাউনলোড</>}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
