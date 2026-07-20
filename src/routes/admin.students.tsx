import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHeader, BtnGhost, Card } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Search, Users, UserPlus, CalendarDays, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/admin/students")({ component: Students });

type Row = {
  id: string; full_name: string | null; email: string | null; phone: string | null;
  technology: string | null; polytechnic_name: string | null; roll_number: string | null;
  current_semester: string | null; created_at: string;
};

function Students() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      // exclude admin users
      const { data: adminRoles } = await supabase.from("user_roles").select("user_id").eq("role", "admin");
      const adminIds = (adminRoles ?? []).map((r: any) => r.user_id);

      let query = supabase
        .from("profiles")
        .select("id, full_name, email, phone, technology, polytechnic_name, roll_number, current_semester, created_at")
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
    const header = ["Name","Email","Phone","Technology","Polytechnic","Roll","Semester","Joined"];
    const lines = [header.join(",")].concat(
      rows.map((r) => [r.full_name, r.email, r.phone, r.technology, r.polytechnic_name, r.roll_number, r.current_semester, new Date(r.created_at).toISOString()]
        .map((v) => `"${(v ?? "").toString().replace(/"/g, '""')}"`).join(","))
    );
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "students.csv"; a.click(); URL.revokeObjectURL(url);
  }

  const filtered = rows.filter((r) => {
    if (!q) return true;
    const s = q.toLowerCase();
    return [r.full_name, r.email, r.phone, r.polytechnic_name, r.roll_number].some((v) => (v ?? "").toLowerCase().includes(s));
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
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম, email, roll খুঁজুন..."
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
                  <th className="px-4 py-3">Roll</th>
                  <th className="px-4 py-3">পর্ব</th>
                  <th className="px-4 py-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">{r.full_name || "—"}</div>
                      <div className="text-xs text-slate-500">{r.technology || ""}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-700">{r.email}</div>
                      <div className="text-xs text-slate-500">{r.phone || ""}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.polytechnic_name || "—"}</td>
                    <td className="px-4 py-3 text-slate-700 font-mono text-xs">{r.roll_number || "—"}</td>
                    <td className="px-4 py-3 text-slate-700">{r.current_semester || "—"}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{new Date(r.created_at).toLocaleDateString("bn-BD")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
