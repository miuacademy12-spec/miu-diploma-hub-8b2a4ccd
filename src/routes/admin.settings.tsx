import { createFileRoute, Outlet, Link, useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/settings")({ component: SettingsLayout });

const tabs = [
  { to: "/admin/settings", label: "General" },
  { to: "/admin/settings/banners", label: "Hero Banner" },
  { to: "/admin/settings/header", label: "Header" },
  { to: "/admin/settings/footer", label: "Footer" },
  { to: "/admin/settings/seo", label: "SEO" },
  { to: "/admin/settings/theme", label: "Theme" },
];

function SettingsLayout() {
  const p = useRouterState({ select: (r) => r.location.pathname });
  return (
    <div>
      <PageHeader title="Settings" breadcrumb={["Admin", "Settings"]} />
      <div className="flex gap-1 border-b border-slate-200 mb-6 overflow-x-auto">
        {tabs.map((t) => {
          const active = p === t.to;
          return (
            <Link key={t.to} to={t.to} className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px whitespace-nowrap ${active ? "border-[oklch(0.6_0.22_258)] text-[oklch(0.6_0.22_258)]" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
              {t.label}
            </Link>
          );
        })}
      </div>
      <Outlet />
    </div>
  );
}
