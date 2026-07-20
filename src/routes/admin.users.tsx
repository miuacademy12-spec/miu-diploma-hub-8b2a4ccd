import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader, Card } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, ShieldCheck, User } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/users")({ component: AdminUsers });

type Role = "admin" | "student" | "moderator";
type Row = {
  id: string; user_id: string; role: Role;
  profile?: { full_name: string | null; email: string | null };
};

function AdminUsers() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from("user_roles")
      .select("id, user_id, role, profile:profiles!user_roles_user_id_fkey(full_name,email)")
      .order("role", { ascending: true });
    setRows((data ?? []) as any);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function updateRole(id: string, role: Role) {
    const { error } = await supabase.from("user_roles").update({ role }).eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Role updated"); load(); }
  }

  const admins = rows.filter((r) => r.role === "admin");
  const mods = rows.filter((r) => r.role === "moderator");

  return (
    <div>
      <PageHeader
        title="Admin Users & Roles"
        subtitle={`${admins.length} admin • ${mods.length} moderator • ${rows.length} total`}
        breadcrumb={["Admin", "Settings", "Users"]}
      />
      <Card>
        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Current Role</th>
                  <th className="px-4 py-3 text-right">Change Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full grid place-items-center text-white text-xs font-bold"
                          style={{ background: r.role === "admin" ? "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" : "#94a3b8" }}>
                          {r.role === "admin" ? <ShieldCheck className="w-4 h-4" /> : <User className="w-4 h-4" />}
                        </div>
                        <div className="font-medium text-slate-800">{r.profile?.full_name || "—"}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.profile?.email || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.role === "admin" ? "bg-red-50 text-red-700" : r.role === "moderator" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>{r.role}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <select value={r.role} onChange={(e) => updateRole(r.id, e.target.value as Role)}
                        className="h-8 px-2 rounded-lg border border-slate-200 text-xs bg-white">
                        <option value="student">student</option>
                        <option value="moderator">moderator</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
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
