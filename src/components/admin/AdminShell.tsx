import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { useSiteSettings } from "@/hooks/use-site-settings";
import {
  LayoutDashboard, Image as ImageIcon, Sparkles, BookOpen, GraduationCap,
  Users, Video, FileText, FolderOpen, Bot, ClipboardList, UserSquare2,
  Megaphone, Newspaper, ImagePlus, PanelTop, PanelBottom, Search, Palette,
  ShieldCheck, Settings, Bell, ChevronDown, LogOut, User, ChevronLeft, Menu,
  Plus, Download, Filter, Trash2, Edit3, MoreHorizontal, HardDrive, Cpu,
} from "lucide-react";

export type NavItem = { to: string; label: string; icon: any; gradient: string; glow: string };
export const NAV: { section: string; items: NavItem[] }[] = [
  { section: "মূল", items: [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, gradient: "from-sky-400 to-blue-600", glow: "56,189,248" },
  ]},
  { section: "ইউজার", items: [
    { to: "/admin/students", label: "All Students", icon: UserSquare2, gradient: "from-teal-400 to-cyan-600", glow: "45,212,191" },
    { to: "/admin/teachers", label: "Teachers", icon: Users, gradient: "from-fuchsia-400 to-pink-600", glow: "232,121,249" },
    { to: "/admin/enrollments", label: "Enrollments", icon: FileText, gradient: "from-lime-400 to-emerald-600", glow: "163,230,53" },
    { to: "/admin/users", label: "Admin Users", icon: ShieldCheck, gradient: "from-emerald-400 to-green-600", glow: "16,185,129" },
  ]},
  { section: "একাডেমিক", items: [
    { to: "/admin/live-classes", label: "Live Classes", icon: Video, gradient: "from-red-400 to-rose-600", glow: "248,113,113" },
    { to: "/admin/exams", label: "Exams", icon: ClipboardList, gradient: "from-orange-400 to-red-500", glow: "251,146,60" },
    { to: "/admin/materials", label: "Materials", icon: FolderOpen, gradient: "from-yellow-400 to-amber-600", glow: "250,204,21" },
    { to: "/admin/programs", label: "Academic Program", icon: GraduationCap, gradient: "from-violet-400 to-purple-600", glow: "167,139,250" },
    { to: "/admin/suggestions", label: "Suggestions", icon: BookOpen, gradient: "from-emerald-400 to-teal-600", glow: "52,211,153" },
    { to: "/admin/subjects", label: "Subjects Master", icon: ClipboardList, gradient: "from-sky-400 to-indigo-600", glow: "56,189,248" },
  ]},
  { section: "কনটেন্ট", items: [
    { to: "/admin/features", label: "Feature Cards", icon: Sparkles, gradient: "from-amber-300 to-orange-500", glow: "251,191,36" },
    { to: "/admin/ai", label: "MIU Buddy (AI)", icon: Bot, gradient: "from-cyan-400 to-indigo-600", glow: "34,211,238" },
    { to: "/admin/ai-agent", label: "AI Agent Engine", icon: Cpu, gradient: "from-indigo-500 to-purple-600", glow: "99,102,241" },
  ]},
  { section: "ক্লাউড স্টোরেজ", items: [
    { to: "/admin/drive", label: "Google Drive Status", icon: HardDrive, gradient: "from-blue-400 to-indigo-600", glow: "59,130,246" },
  ]},
  { section: "পাবলিশিং", items: [
    { to: "/admin/notices", label: "Notices", icon: Megaphone, gradient: "from-rose-400 to-pink-600", glow: "251,113,133" },
    { to: "/admin/blog", label: "Blog / News", icon: Newspaper, gradient: "from-indigo-400 to-blue-600", glow: "129,140,248" },
    { to: "/admin/media", label: "Media Library", icon: ImagePlus, gradient: "from-purple-400 to-fuchsia-600", glow: "192,132,252" },
  ]},
  { section: "সেটিংস", items: [
    { to: "/admin/settings", label: "Settings", icon: Settings, gradient: "from-pink-400 via-purple-500 to-indigo-500", glow: "236,72,153" },
  ]},
];

export function AdminShell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const site = useSiteSettings();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Sidebar — desktop */}
      <aside
        className={`hidden md:flex fixed inset-y-0 left-0 z-30 flex-col text-white transition-all duration-300 ${collapsed ? "w-[74px]" : "w-[260px]"}`}
        style={{ background: "linear-gradient(180deg, oklch(0.6 0.22 258) 0%, oklch(0.48 0.2 263) 50%, oklch(0.36 0.18 268) 100%)" }}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          <Link to="/admin" className="flex items-center gap-2 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-white grid place-items-center shrink-0 overflow-hidden">
              {site.logo_url
                ? <img src={site.logo_url} alt={site.brand_name} className="w-full h-full object-cover" />
                : <span className="font-display font-black" style={{ color: "oklch(0.48 0.2 263)" }}>{(site.brand_name[0] || "M").toUpperCase()}</span>}
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="font-display font-bold">{site.brand_name} Admin</div>
                <div className="text-[10px] text-white/60 uppercase tracking-wider">Diploma</div>
              </div>
            )}
          </Link>
          <button onClick={() => setCollapsed(!collapsed)} className="text-white/70 hover:text-white p-1">
            <ChevronLeft className={`w-5 h-5 transition-transform ${collapsed ? "rotate-180" : ""}`} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5 scrollbar-hide">
          {NAV.map((group) => (
            <div key={group.section}>
              {!collapsed && (
                <div className="text-[11px] font-semibold uppercase tracking-widest text-white/70 mb-2 px-2">{group.section}</div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.to || (item.to !== "/admin" && pathname.startsWith(item.to));
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      style={active ? {
                        background: `linear-gradient(135deg, rgba(${item.glow},0.45), rgba(${item.glow},0.18))`,
                        boxShadow: `inset 0 0 0 1px rgba(${item.glow},0.55), 0 10px 28px -8px rgba(${item.glow},0.6)`,
                        backdropFilter: "blur(12px)",
                      } : undefined}
                      className={`group relative flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13.5px] transition-all ${active ? "text-white font-bold" : "text-white/90 hover:bg-white/10 hover:text-white font-semibold"}`}
                    >
                      <span
                        className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 bg-gradient-to-br ${item.gradient} shadow-md transition-transform group-hover:scale-110`}
                        style={{ boxShadow: `0 8px 20px -6px rgba(${item.glow},0.9), inset 0 1px 0 rgba(255,255,255,0.35)` }}
                      >
                        <Icon className="w-[18px] h-[18px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]" strokeWidth={2.5} />
                      </span>
                      {!collapsed && <span className="truncate tracking-wide">{item.label}</span>}
                      {active && !collapsed && (
                        <span
                          className="ml-auto w-2 h-2 rounded-full"
                          style={{ background: `rgb(${item.glow})`, boxShadow: `0 0 12px rgb(${item.glow})` }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={async () => {
              const { supabase } = await import("@/integrations/supabase/client");
              await supabase.auth.signOut();
              window.location.href = "/";
            }}
            className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-white/90 hover:bg-red-500/20 hover:text-white font-semibold text-[13.5px] transition ${collapsed ? "justify-center" : ""}`}
          >
            <span className="w-9 h-9 rounded-lg grid place-items-center shrink-0 bg-gradient-to-br from-red-400 to-rose-600 shadow-md" style={{ boxShadow: "0 8px 20px -6px rgba(248,113,113,0.9)" }}>
              <LogOut className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
            </span>
            {!collapsed && <span className="truncate">Log Out</span>}
          </button>
        </div>
      </aside>

      {/* Sidebar — mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div
            className="w-[260px] h-full text-white p-4 overflow-y-auto"
            style={{ background: "linear-gradient(180deg, oklch(0.6 0.22 258) 0%, oklch(0.36 0.18 268) 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-display font-bold mb-4 flex items-center gap-2">
              {site.logo_url && <img src={site.logo_url} alt={site.brand_name} className="w-8 h-8 rounded-lg object-cover" />}
              {site.brand_name} Admin
            </div>
            {NAV.flatMap((g) => g.items).map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10">
                  <Icon className="w-4 h-4" /> {item.label}
                </Link>
              );
            })}
            <button
              onClick={async () => {
                const { supabase } = await import("@/integrations/supabase/client");
                await supabase.auth.signOut();
                window.location.href = "/";
              }}
              className="mt-4 w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white bg-red-500/30 hover:bg-red-500/50"
            >
              <LogOut className="w-4 h-4" /> Log Out
            </button>
          </div>
        </div>
      )}

      {/* Main area */}
      <div className={`${collapsed ? "md:pl-[74px]" : "md:pl-[260px]"} transition-all duration-300`}>
        {/* Topbar — search centered, actions right */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center gap-3 px-4 md:px-6">
          <button className="md:hidden p-2" onClick={() => setMobileOpen(true)}><Menu className="w-5 h-5" /></button>
          <div className="flex-1 flex justify-center">
            <div className="w-full max-w-lg relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input placeholder="খুঁজুন..." className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-100 border border-transparent focus:bg-white outline-none text-sm" onFocus={(e) => e.currentTarget.style.borderColor = "oklch(0.6 0.22 258)"} onBlur={(e) => e.currentTarget.style.borderColor = "transparent"} />
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="relative w-10 h-10 grid place-items-center rounded-xl hover:bg-slate-100">
              <Bell className="w-5 h-5 text-slate-700" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ background: "oklch(0.6 0.22 258)" }} />
            </button>
            <div className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 cursor-pointer">
              <div className="w-8 h-8 rounded-full grid place-items-center text-white text-sm font-bold" style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>A</div>
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-semibold text-slate-800">Admin</div>
                <div className="text-[10px] text-slate-500">Super Admin</div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </header>


        <main className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* ------------- Reusable Admin UI blocks ------------- */

export function PageHeader({
  title, subtitle, breadcrumb, actions,
}: { title: string; subtitle?: string; breadcrumb?: string[]; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        {breadcrumb && (
          <div className="text-xs text-slate-500 mb-2">
            {breadcrumb.map((b, i) => (
              <span key={i}>{i > 0 && <span className="mx-1.5 text-slate-300">/</span>}{b}</span>
            ))}
          </div>
        )}
        <h1 className="text-2xl md:text-3xl font-display font-bold" style={{ color: "oklch(0.36 0.18 268)" }}>{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function BtnPrimary({ children, icon: Icon = Plus, onClick, type = "button", disabled }: { children: ReactNode; icon?: any; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-white text-sm font-semibold shadow-lg hover:brightness-110 transition disabled:opacity-60" style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))", boxShadow: "0 10px 24px -8px oklch(0.48 0.2 263 / 0.5)" }}>
      <Icon className="w-4 h-4" /> {children}
    </button>
  );
}
export function BtnGhost({ children, icon: Icon = Download, onClick }: { children: ReactNode; icon?: any; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition">
      <Icon className="w-4 h-4" /> {children}
    </button>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`}>{children}</div>;
}

export function TableToolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-200">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input placeholder="Search..." className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 outline-none text-sm focus:border-[#3b6bff]" />
      </div>
      <button className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-slate-700 inline-flex items-center gap-1.5 hover:bg-slate-50"><Filter className="w-4 h-4" /> Filter</button>
      <button className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-slate-700 inline-flex items-center gap-1.5 hover:bg-slate-50">Bulk Action</button>
    </div>
  );
}

export function StatusPill({ active }: { active: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-slate-400"}`} /> {active ? "Active" : "Inactive"}
    </span>
  );
}

export function RowActions() {
  return (
    <div className="flex items-center gap-1 justify-end">
      <button className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600"><Edit3 className="w-4 h-4" /></button>
      <button className="w-8 h-8 grid place-items-center rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
      <button className="w-8 h-8 grid place-items-center rounded-lg hover:bg-slate-100 text-slate-600"><MoreHorizontal className="w-4 h-4" /></button>
    </div>
  );
}

export function DataTable<T extends Record<string, any>>({
  columns, rows,
}: { columns: { key: keyof T | string; label: string; render?: (row: T) => ReactNode; className?: string }[]; rows: T[] }) {
  return (
    <Card>
      <TableToolbar />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
              <th className="px-4 py-3 w-8"><input type="checkbox" /></th>
              {columns.map((c) => (
                <th key={String(c.key)} className={`px-4 py-3 font-medium ${c.className || ""}`}>{c.label}</th>
              ))}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/60">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                {columns.map((c) => (
                  <td key={String(c.key)} className={`px-4 py-3 text-slate-700 ${c.className || ""}`}>
                    {c.render ? c.render(row) : String(row[c.key as keyof T] ?? "")}
                  </td>
                ))}
                <td className="px-4 py-3"><RowActions /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 text-xs text-slate-500">
        <div>Showing 1–{rows.length} of {rows.length}</div>
        <div className="flex gap-1">
          <button className="px-3 h-8 rounded-lg border border-slate-200 hover:bg-slate-50">Prev</button>
          <button className="px-3 h-8 rounded-lg text-white" style={{ background: "oklch(0.36 0.18 268)" }}>1</button>
          <button className="px-3 h-8 rounded-lg border border-slate-200 hover:bg-slate-50">2</button>
          <button className="px-3 h-8 rounded-lg border border-slate-200 hover:bg-slate-50">Next</button>
        </div>
      </div>
    </Card>
  );
}
