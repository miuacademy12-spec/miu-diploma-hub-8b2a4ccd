import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader, BtnGhost, Card } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/admin/enrollments")({ component: Enroll });

type Row = {
  id: string; status: string | null; amount_paid: number | null;
  payment_reference: string | null; enrolled_at: string;
  user_id: string; batch_id: string | null;
  profile?: { full_name: string | null; email: string | null; phone: string | null };
  batch?: { name: string | null; semester: string | null };
};

function Enroll() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from("enrollments")
        .select("id,status,amount_paid,payment_reference,enrolled_at,user_id,batch_id, profile:profiles!enrollments_user_id_fkey(full_name,email,phone), batch:batches(name,semester)")
        .order("enrolled_at", { ascending: false })
        .limit(500);
      setRows((data ?? []) as any);
      setLoading(false);
    })();
  }, []);

  function exportCsv() {
    const header = ["Name","Email","Phone","Batch","Semester","Status","Amount","Ref","Date"];
    const lines = [header.join(",")].concat(rows.map((r) => [
      r.profile?.full_name, r.profile?.email, r.profile?.phone,
      r.batch?.name, r.batch?.semester, r.status, r.amount_paid, r.payment_reference, new Date(r.enrolled_at).toISOString(),
    ].map((v) => `"${(v ?? "").toString().replace(/"/g, '""')}"`).join(",")));
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "enrollments.csv"; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <div>
      <PageHeader
        title="Enrollments"
        subtitle={`মোট ${rows.length.toLocaleString("bn-BD")} enrollment`}
        breadcrumb={["Admin", "Users", "Enrollments"]}
        actions={<BtnGhost onClick={exportCsv}>Export CSV</BtnGhost>}
      />
      <Card>
        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
        ) : rows.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-sm">এখনও কোনো enrollment নেই।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Batch</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-medium text-slate-800">{r.profile?.full_name || "—"}</td>
                    <td className="px-4 py-3 text-slate-700">
                      <div>{r.profile?.email}</div>
                      <div className="text-xs text-slate-500">{r.profile?.phone}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <div>{r.batch?.name || "—"}</div>
                      <div className="text-xs text-slate-500">{r.batch?.semester}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">৳ {(r.amount_paid ?? 0).toLocaleString("bn-BD")}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.status === "active" || r.status === "enrolled" ? "bg-emerald-50 text-emerald-700" : r.status === "pending" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-700"}`}>{r.status || "pending"}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{new Date(r.enrolled_at).toLocaleDateString("bn-BD")}</td>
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
