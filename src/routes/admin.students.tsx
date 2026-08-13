import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHeader, BtnGhost, Card } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import {
  Loader2,
  Search,
  Users,
  UserPlus,
  CalendarDays,
  TrendingUp,
  Eye,
  X,
  Phone,
  Mail,
  Building2,
  GraduationCap,
  Hash,
  Calendar,
  MapPin,
  User,
  Copy,
  Check,
  BookOpen,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/admin/students")({ component: Students });

type Row = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  technology: string | null;
  polytechnic_type: string | null;
  polytechnic_name: string | null;
  roll_number: string | null;
  board_roll: string | null;
  current_semester: string | null;
  address: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
};

type EnrollmentDetail = {
  id: string;
  status: string;
  amount_paid: number;
  enrolled_at: string;
  batch?: {
    name: string;
    semester: string | null;
    price: number;
  };
};

function Students() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Row | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      // exclude admin users
      const { data: adminRoles } = await supabase.from("user_roles").select("user_id").eq("role", "admin");
      const adminIds = (adminRoles ?? []).map((r: any) => r.user_id);

      let query = supabase
        .from("profiles")
        .select("id, full_name, email, phone, technology, polytechnic_type, polytechnic_name, roll_number, board_roll, current_semester, address, bio, avatar_url, created_at")
        .order("created_at", { ascending: false })
        .limit(1000);
      if (adminIds.length > 0) {
        query = query.not("id", "in", `(${adminIds.join(",")})`);
      }
      const { data } = await query;
      setRows((data ?? []) as any);
      setLoading(false);
    })();
  }, []);

  const stats = useMemo(() => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime();

    let today = 0, thisMonth = 0, prevMonth = 0;
    rows.forEach((r) => {
      const t = new Date(r.created_at).getTime();
      if (t >= startOfToday) today += 1;
      if (t >= startOfMonth) thisMonth += 1;
      else if (t >= startOfPrevMonth) prevMonth += 1;
    });
    const growth = prevMonth === 0
      ? (thisMonth > 0 ? 100 : 0)
      : ((thisMonth - prevMonth) / prevMonth) * 100;
    return { total: rows.length, today, thisMonth, growth };
  }, [rows]);

  function exportCsv() {
    const header = ["Name", "Email", "Phone", "Technology", "Polytechnic Type", "Polytechnic Name", "Roll Number", "Board Roll", "Semester", "Address", "Joined"];
    const lines = [header.join(",")].concat(
      rows.map((r) =>
        [r.full_name, r.email, r.phone, r.technology, r.polytechnic_type, r.polytechnic_name, r.roll_number, r.board_roll, r.current_semester, r.address, new Date(r.created_at).toISOString()]
          .map((v) => `"${(v ?? "").toString().replace(/"/g, '""')}"`)
          .join(",")
      )
    );
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtered = rows.filter((r) => {
    if (!q) return true;
    const s = q.toLowerCase();
    return [r.full_name, r.email, r.phone, r.polytechnic_name, r.roll_number, r.board_roll, r.technology].some((v) => (v ?? "").toLowerCase().includes(s));
  });

  const statCards = [
    { label: "মোট Student", value: stats.total.toLocaleString("bn-BD"), icon: Users, grad: "from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]", glow: "99,102,241", sub: "সব registered students" },
    { label: "আজকের রেজিস্ট্রেশন", value: stats.today.toLocaleString("bn-BD"), icon: UserPlus, grad: "from-emerald-400 to-teal-600", glow: "16,185,129", sub: "গত ২৪ ঘণ্টায়" },
    { label: "এ মাসে যোগ", value: stats.thisMonth.toLocaleString("bn-BD"), icon: CalendarDays, grad: "from-amber-400 to-orange-500", glow: "245,158,11", sub: `${new Date().toLocaleString("bn-BD", { month: "long" })} মাসে` },
    { label: "মাসিক Growth", value: `${stats.growth >= 0 ? "+" : ""}${stats.growth.toFixed(1)}%`, icon: TrendingUp, grad: stats.growth >= 0 ? "from-fuchsia-400 to-pink-600" : "from-rose-400 to-red-600", glow: stats.growth >= 0 ? "217,70,239" : "244,63,94", sub: "গত মাসের তুলনায়" },
  ];

  return (
    <div>
      <PageHeader
        title="Students"
        subtitle={`মোট ${rows.length.toLocaleString("bn-BD")} জন registered student (admins বাদে)`}
        breadcrumb={["Admin", "Users", "Students"]}
        actions={<BtnGhost onClick={exportCsv}>Export CSV</BtnGhost>}
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="relative bg-white rounded-2xl border border-slate-200 shadow-sm p-4 overflow-hidden hover:shadow-lg transition"
              style={{ boxShadow: `0 8px 24px -12px rgba(${s.glow},0.35)` }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-500">{s.label}</div>
                  <div className="text-2xl md:text-3xl font-black mt-1" style={{ color: "oklch(0.36 0.18 268)" }}>{s.value}</div>
                  <div className="text-[11px] text-slate-500 mt-1">{s.sub}</div>
                </div>
                <span className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 bg-gradient-to-br ${s.grad} shadow-md`}
                  style={{ boxShadow: `0 8px 20px -6px rgba(${s.glow},0.7)` }}>
                  <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                </span>
              </div>
              <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-10" style={{ background: `rgb(${s.glow})` }} />
            </div>
          );
        })}
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200 flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম, ইমেইল, বোর্ড রোল, ইনস্টিটিউট রোল খুঁজুন..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 outline-none text-sm focus:border-[oklch(0.6_0.22_258)]" />
          </div>
          <div className="ml-auto text-xs text-slate-500">{filtered.length} showing</div>
        </div>
        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-sm">কোনো student পাওয়া যায়নি।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Polytechnic</th>
                  <th className="px-4 py-3">রোল (Inst. / Board)</th>
                  <th className="px-4 py-3">পর্ব</th>
                  <th className="px-4 py-3">Joined</th>
                  <th className="px-4 py-3 text-right">একশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60 transition">
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">{r.full_name || "—"}</div>
                      <div className="text-xs text-slate-500">{r.technology || ""}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-700">{r.email}</div>
                      <div className="text-xs text-slate-500">{r.phone || ""}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <div>{r.polytechnic_name || "—"}</div>
                      {r.polytechnic_type && (
                        <span className="inline-block mt-0.5 text-[10px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-medium">
                          {r.polytechnic_type}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <div className="font-mono text-xs text-slate-800">রোল: {r.roll_number || "—"}</div>
                      <div className="font-mono text-xs font-semibold text-violet-700 bg-violet-50 px-1.5 py-0.5 rounded w-fit mt-0.5 border border-violet-100">
                        বোর্ড রোল: {r.board_roll || "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.current_semester || "—"}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{new Date(r.created_at).toLocaleDateString("bn-BD")}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          to="/admin/student-detail/$id"
                          params={{ id: r.id }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition border border-blue-200/80 shadow-sm"
                          title="বিস্তারিত আলাদা পেজে দেখুন"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>বিস্তারিত</span>
                        </Link>
                        <button
                          onClick={() => setSelectedStudent(r)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 font-semibold text-xs transition border border-violet-200/80 shadow-sm"
                          title="কুইক ভিউ"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>ভিউ</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Student Details Modal */}
      {selectedStudent && (
        <StudentDetailsModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />
      )}
    </div>
  );
}

function StudentDetailsModal({ student, onClose }: { student: Row; onClose: () => void }) {
  const [enrollments, setEnrollments] = useState<EnrollmentDetail[]>([]);
  const [loadingEnrollments, setLoadingEnrollments] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    (async () => {
      setLoadingEnrollments(true);
      const { data } = await supabase
        .from("enrollments")
        .select("id, status, amount_paid, enrolled_at, batch:batches(name, semester, price)")
        .eq("user_id", student.id)
        .order("enrolled_at", { ascending: false });
      setEnrollments((data ?? []) as any);
      setLoadingEnrollments(false);
    })();
  }, [student.id]);

  function copyStudentInfo() {
    const text = `নাম: ${student.full_name || "—"}\nবোর্ড রোল: ${student.board_roll || "—"}\nইনস্টিটিউট রোল: ${student.roll_number || "—"}\nইমেইল: ${student.email || "—"}\nফোন: ${student.phone || "—"}\nপলিটেকনিক: ${student.polytechnic_name || "—"}\nটেকনোলজি: ${student.technology || "—"}\nপর্ব: ${student.current_semester || "—"}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-pop-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header gradient banner */}
        <div
          className="relative p-6 text-white"
          style={{ background: "linear-gradient(135deg, oklch(0.22 0.11 265) 0%, oklch(0.36 0.18 268) 50%, oklch(0.62 0.22 260) 100%)" }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur border border-white/20 grid place-items-center text-white text-2xl font-black shrink-0 shadow-lg">
              {student.avatar_url ? (
                <img src={student.avatar_url} alt={student.full_name || ""} className="w-full h-full object-cover rounded-2xl" />
              ) : (
                (student.full_name?.[0] || "S").toUpperCase()
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-white">{student.full_name || "অজ্ঞাত শিক্ষার্থী"}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 backdrop-blur border border-emerald-400/40 text-emerald-200 text-xs font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Verified Student
                </span>
              </div>
              <p className="text-sm text-white/80 mt-1 flex items-center gap-2 flex-wrap">
                <span>{student.email}</span>
                {student.phone && <span>• {student.phone}</span>}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Board Roll Highlight Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-50 via-purple-50 to-indigo-50 border border-violet-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-600 text-white grid place-items-center shrink-0 shadow-md">
                <Hash className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-violet-600 uppercase tracking-wider">পলিটেকনিক বোর্ড রোল নম্বর</div>
                <div className="text-xl font-black text-slate-900 font-mono tracking-tight">{student.board_roll || "— (বোর্ড রোল দেওয়া হয়নি)"}</div>
              </div>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-violet-600 text-white shadow-sm">
              বাধ্যতামূলক ফিল্ড
            </span>
          </div>

          {/* Academic Details Grid */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-violet-600" /> একাডেমি ও প্রাতিষ্ঠানিক তথ্য
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <DetailBox icon={Building2} label="পলিটেকনিক নাম" value={student.polytechnic_name} />
              <DetailBox icon={Building2} label="পলিটেকনিকের ধরন" value={student.polytechnic_type} />
              <DetailBox icon={BookOpen} label="টেকনোলজি / ডিপার্টমেন্ট" value={student.technology} />
              <DetailBox icon={GraduationCap} label="বর্তমান পর্ব" value={student.current_semester} />
              <DetailBox icon={Hash} label="ইনস্টিটিউট রোল" value={student.roll_number} />
              <DetailBox icon={Hash} label="বোর্ড রোল" value={student.board_roll} highlight />
              <DetailBox icon={MapPin} label="ঠিকানা" value={student.address} />
              <DetailBox icon={Calendar} label="রেজিস্ট্রেশনের তারিখ" value={new Date(student.created_at).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" })} />
            </div>
          </div>

          {/* Student Bio if present */}
          {student.bio && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">বায়ো / পরিচিতি</div>
              <p className="text-sm text-slate-700 whitespace-pre-wrap">{student.bio}</p>
            </div>
          )}

          {/* Batch Enrollments */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> কোর্স ও ব্যাচ এনরোলমেন্টস
            </h3>
            {loadingEnrollments ? (
              <div className="p-6 text-center text-slate-400"><Loader2 className="w-5 h-5 animate-spin mx-auto" /></div>
            ) : enrollments.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                এই শিক্ষার্থী এখনো কোনো নির্দিষ্ট প্রিমিয়াম ব্যাচে এনরোল করেননি।
              </div>
            ) : (
              <div className="space-y-2">
                {enrollments.map((e) => (
                  <div key={e.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{e.batch?.name || "ব্যাচ"}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {e.batch?.semester || ""} • এনরোলমেন্ট তারিখ: {new Date(e.enrolled_at).toLocaleDateString("bn-BD")}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${e.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                        {e.status === "active" ? "সক্রিয়" : e.status}
                      </span>
                      <div className="text-xs font-mono text-slate-600 mt-1">৳{e.amount_paid} পরিশোধিত</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={copyStudentInfo}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-100 transition shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span>{copied ? "কপি হয়েছে!" : "তথ্য কপি করুন"}</span>
            </button>
            {student.phone && (
              <a
                href={`tel:${student.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition"
              >
                <Phone className="w-3.5 h-3.5" /> Call
              </a>
            )}
            {student.email && (
              <a
                href={`mailto:${student.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold hover:bg-blue-100 transition"
              >
                <Mail className="w-3.5 h-3.5" /> Email
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition shadow-md ml-auto"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailBox({ icon: Icon, label, value, highlight }: { icon: any; label: string; value: string | null; highlight?: boolean }) {
  return (
    <div className={`p-3 rounded-xl border ${highlight ? "bg-violet-50/70 border-violet-200" : "bg-slate-50/70 border-slate-200/70"}`}>
      <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mb-0.5">
        <Icon className={`w-3.5 h-3.5 ${highlight ? "text-violet-600" : "text-slate-400"}`} /> {label}
      </div>
      <div className={`font-semibold ${highlight ? "text-violet-900 font-mono" : "text-slate-800"}`}>
        {value || "—"}
      </div>
    </div>
  );
}

