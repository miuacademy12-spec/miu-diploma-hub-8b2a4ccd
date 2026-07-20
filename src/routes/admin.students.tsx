import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader, BtnGhost, Card, StatusPill } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Search } from "lucide-react";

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
      const { data } = await supabase
        .from("profiles")
        .select("id, full_name, email, phone, technology, polytechnic_name, roll_number, current_semester, created_at")
        .order("created_at", { ascending: false })
        .limit(500);
      setRows((data ?? []) as any);
      setLoading(false);
    })();
  }, []);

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

  return (
    <div>
      <PageHeader
        title="Students"
        subtitle={`মোট ${rows.length.toLocaleString("bn-BD")} জন registered student`}
        breadcrumb={["Admin", "Users", "Students"]}
        actions={<BtnGhost onClick={exportCsv}>Export CSV</BtnGhost>}
      />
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
