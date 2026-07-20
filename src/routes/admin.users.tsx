import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/users")({ component: Users });

const rows = [
  { id: 1, name: "MIU Super Admin", email: "super@miu.edu.bd", role: "Super Admin", active: true },
  { id: 2, name: "Content Editor", email: "editor@miu.edu.bd", role: "Editor", active: true },
  { id: 3, name: "Moderator One", email: "mod1@miu.edu.bd", role: "Moderator", active: false },
];

function Users() {
  return (
    <div>
      <PageHeader title="Admin Users & Roles" breadcrumb={["Admin", "Settings", "Users"]}
        actions={<BtnPrimary>Add Admin</BtnPrimary>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "name", label: "Admin", render: (r) => (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)] grid place-items-center text-white text-xs font-bold">{r.name[0]}</div>
            <div><div className="font-medium text-slate-800">{r.name}</div><div className="text-xs text-slate-500">{r.email}</div></div>
          </div>
        )},
        { key: "role", label: "Role", render: (r) => (
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.role === "Super Admin" ? "bg-red-50 text-red-700" : r.role === "Editor" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>{r.role}</span>
        )},
        { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
      ]} />
    </div>
  );
}
