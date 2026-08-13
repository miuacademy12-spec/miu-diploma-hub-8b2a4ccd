import { createFileRoute, Link, useNavigate, Outlet } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { AIAssistant } from "@/components/dashboard/AIAssistant";
import {
  LayoutDashboard, BookOpen, Video, FolderOpen, Megaphone, User, LogOut, Menu,
  GraduationCap, Loader2, Bell, ChevronDown, FileText, Download, Calendar, Sparkles,
  ArrowRight, ShieldCheck, Clock, Settings, Search, Filter, Mail, Phone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  component: StudentGate,
  validateSearch: (s: Record<string, unknown>) => ({
    thanks: s.thanks === "1" || s.thanks === 1 || s.thanks === true ? true : undefined,
  }),
});

const NAV = [
  { key: "home", label: "Dashboard", icon: LayoutDashboard, grad: "from-sky-400 to-blue-600" },
  { key: "suggestions", label: "সাজেশন", icon: BookOpen, grad: "from-emerald-400 to-teal-600" },
  { key: "materials", label: "Materials", icon: FolderOpen, grad: "from-amber-400 to-orange-500" },
  { key: "classes", label: "Live Classes", icon: Video, grad: "from-rose-400 to-pink-600" },
  { key: "notices", label: "Notices", icon: Megaphone, grad: "from-fuchsia-400 to-pink-600" },
  { key: "profile", label: "Profile", icon: User, grad: "from-violet-400 to-purple-600" },
] as const;

type NavKey = typeof NAV[number]["key"];

function StudentGate() {
  const { loading, isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) navigate({ to: "/auth", search: { mode: "signin", redirect: undefined } as any });
    if (!loading && isAuthenticated && isAdmin) navigate({ to: "/admin" });
  }, [loading, isAuthenticated, isAdmin, navigate]);

  if (loading || !isAuthenticated || isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }
  return <StudentPanel userId={user!.id} />;
}

function StudentPanel({ userId }: { userId: string }) {
  const search = Route.useSearch();
  const site = useSiteSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [tab, setTab] = useState<NavKey>("home");
  const [profile, setProfile] = useState<any>(null);
  const [thanks, setThanks] = useState<boolean>(!!search.thanks);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("profiles")
        .select("full_name, email, phone, technology, polytechnic_name, roll_number, current_semester, department_id, avatar_url")
        .eq("id", userId).maybeSingle();
      setProfile(data);
    })();
  }, [userId]);

  const initial = (profile?.full_name || "S").slice(0, 1).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <aside
        className={`hidden md:flex fixed inset-y-0 left-0 z-30 flex-col text-white transition-all duration-300 ${collapsed ? "w-[74px]" : "w-[260px]"}`}
        style={{ background: "linear-gradient(180deg, oklch(0.6 0.22 258) 0%, oklch(0.48 0.2 263) 50%, oklch(0.36 0.18 268) 100%)" }}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-white grid place-items-center shrink-0 overflow-hidden">
              {site.logo_url
                ? <img src={site.logo_url} alt={site.brand_name} className="w-full h-full object-cover" />
                : <span className="font-display font-black" style={{ color: "oklch(0.48 0.2 263)" }}>{(site.brand_name[0] || "M").toUpperCase()}</span>}
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="font-display font-bold">{site.brand_name} Student</div>
                <div className="text-[10px] text-white/60 uppercase tracking-wider">My Panel</div>
              </div>
            )}
          </Link>
          <button onClick={() => setCollapsed(!collapsed)} className="text-white/70 hover:text-white p-1">
            <ChevronDown className={`w-5 h-5 transition-transform ${collapsed ? "rotate-90" : "-rotate-90"}`} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button key={item.key} onClick={() => setTab(item.key)}
                className={`group w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13.5px] transition-all ${active ? "bg-white/15 text-white font-bold shadow-lg" : "text-white/90 hover:bg-white/10 font-semibold"}`}
              >
                <span className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 bg-gradient-to-br ${item.grad} shadow-md transition-transform group-hover:scale-110`}>
                  <Icon className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
                </span>
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button onClick={async () => { await supabase.auth.signOut(); window.location.href = "/"; }}
            className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-white/90 hover:bg-red-500/20 hover:text-white font-semibold text-[13.5px] transition ${collapsed ? "justify-center" : ""}`}>
            <span className="w-9 h-9 rounded-lg grid place-items-center shrink-0 bg-gradient-to-br from-red-400 to-rose-600 shadow-md">
              <LogOut className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
            </span>
            {!collapsed && <span className="truncate">Log Out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div className="w-[260px] h-full text-white p-4 overflow-y-auto"
            style={{ background: "linear-gradient(180deg, oklch(0.6 0.22 258) 0%, oklch(0.36 0.18 268) 100%)" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="font-bold mb-4 flex items-center gap-2">
              {site.logo_url && <img src={site.logo_url} alt={site.brand_name} className="w-8 h-8 rounded-lg object-cover" />}
              {site.brand_name} Student
            </div>
            {NAV.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.key} onClick={() => { setTab(item.key); setMobileOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/90 hover:bg-white/10">
                  <Icon className="w-4 h-4" /> {item.label}
                </button>
              );
            })}
            <button onClick={async () => { await supabase.auth.signOut(); window.location.href = "/"; }}
              className="mt-4 w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white bg-red-500/30 hover:bg-red-500/50">
              <LogOut className="w-4 h-4" /> Log Out
            </button>
          </div>
        </div>
      )}

      <div className={cn(
        "flex-1 flex flex-col min-h-screen transition-all duration-300",
        collapsed ? "md:pl-[74px]" : "md:pl-[260px]"
      )}>
        <header className="sticky top-0 z-20 h-20 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 rounded-xl bg-slate-100" onClick={() => setMobileOpen(true)}>
              <Menu className="w-5 h-5 text-slate-700" />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-lg font-black text-slate-800 leading-tight">
                {NAV.find(n => n.key === tab)?.label || "Dashboard"}
              </h2>
              <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">
                MIU Academy • Student Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl border border-slate-200/50">
              <Search className="w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search anything..." className="bg-transparent border-none text-xs focus:ring-0 w-32" />
            </div>
            
            <button className="relative w-10 h-10 grid place-items-center rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors">
              <Bell className="w-5 h-5 text-slate-700" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="h-8 w-px bg-slate-200 mx-1"></div>

            <div className="flex items-center gap-3 pl-1 pr-1 py-1 rounded-2xl hover:bg-slate-50 transition cursor-pointer group">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {profile?.full_name?.split(" ")[0] || "Student"}
                </div>
                <div className="text-[10px] font-bold text-indigo-500/80 uppercase tracking-tighter">
                  {profile?.current_semester || "Active"}
                </div>
              </div>
              <Avatar className="w-10 h-10 border-2 border-white shadow-sm ring-1 ring-slate-200">
                <AvatarImage src={profile?.avatar_url} />
                <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-black">
                  {initial}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-6 lg:p-8">
          {thanks && (
            <div className="mb-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl shadow-lg p-4 flex items-start gap-3">
              <Sparkles className="w-6 h-6 shrink-0" />
              <div className="flex-1">
                <div className="font-bold">ধন্যবাদ! MIU Academy তে স্বাগতম 🎉</div>
                <div className="text-sm text-white/90">আপনার একাউন্ট সফলভাবে তৈরি হয়েছে। এখান থেকে সব কিছু access করতে পারবেন।</div>
              </div>
              <button onClick={() => setThanks(false)} className="text-white/80 hover:text-white text-xl leading-none">×</button>
            </div>
          )}

          {tab === "home" && <HomeTab profile={profile} setTab={setTab} />}
          {tab === "suggestions" && <SuggestionsTab />}
          {tab === "materials" && <MaterialsTab />}
          {tab === "classes" && <ClassesTab />}
          {tab === "notices" && <NoticesTab />}
          {tab === "profile" && <ProfileTab profile={profile} onSaved={(p: any) => setProfile(p)} userId={userId} />}
        </main>
      </div>
      <AIAssistant />
      <Outlet />
    </div>
  );
}

function StatCard({ label, value, sub, icon: Icon, grad, glow }: any) {
  return (
    <div className="relative bg-white rounded-2xl border border-slate-200 shadow-sm p-4 overflow-hidden hover:shadow-lg transition"
      style={{ boxShadow: `0 8px 24px -12px rgba(${glow},0.35)` }}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-slate-500">{label}</div>
          <div className="text-2xl md:text-3xl font-black mt-1" style={{ color: "oklch(0.36 0.18 268)" }}>{value}</div>
          {sub && <div className="text-[11px] text-slate-500 mt-1">{sub}</div>}
        </div>
        <span className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 bg-gradient-to-br ${grad} shadow-md`}>
          <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
        </span>
      </div>
    </div>
  );
}

function HomeTab({ profile, setTab }: any) {
  const [counts, setCounts] = useState({ materials: 0, classes: 0, notices: 0, suggestions: 0 });
  useEffect(() => {
    (async () => {
      const [m, c, n, s] = await Promise.all([
        supabase.from("materials").select("*", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("live_classes").select("*", { count: "exact", head: true }).eq("is_published", true),
        supabase.from("notices").select("*", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("short_suggestions").select("*", { count: "exact", head: true }).eq("is_active", true).eq("is_published", true),
      ]);
      setCounts({ materials: m.count ?? 0, classes: c.count ?? 0, notices: n.count ?? 0, suggestions: s.count ?? 0 });
    })();
  }, []);
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-black" style={{ color: "oklch(0.36 0.18 268)" }}>
          স্বাগতম, {profile?.full_name || "শিক্ষার্থী"} 👋
        </h1>
        <p className="text-sm text-slate-500 mt-1">আপনার MIU Student Panel — সব কিছু এখানেই</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        <StatCard label="Materials" value={counts.materials} sub="উপলব্ধ Materials" icon={FolderOpen} grad="from-amber-400 to-orange-500" glow="245,158,11" />
        <StatCard label="Live Classes" value={counts.classes} sub="Published classes" icon={Video} grad="from-rose-400 to-pink-600" glow="236,72,153" />
        <StatCard label="সাজেশন" value={counts.suggestions} sub="PDF suggestions" icon={BookOpen} grad="from-emerald-400 to-teal-600" glow="16,185,129" />
        <StatCard label="Notices" value={counts.notices} sub="Active notices" icon={Megaphone} grad="from-fuchsia-400 to-pink-600" glow="217,70,239" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border p-5">
          <div className="text-sm font-bold text-slate-800 mb-3">দ্রুত access</div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setTab("suggestions")} className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold text-sm text-left"><BookOpen className="w-5 h-5 mb-2" />সাজেশন</button>
            <button onClick={() => setTab("materials")} className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold text-sm text-left"><FolderOpen className="w-5 h-5 mb-2" />Materials</button>
            <button onClick={() => setTab("classes")} className="p-3 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white font-bold text-sm text-left"><Video className="w-5 h-5 mb-2" />Live Classes</button>
            <button onClick={() => setTab("notices")} className="p-3 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white font-bold text-sm text-left"><Megaphone className="w-5 h-5 mb-2" />Notices</button>
          </div>
        </div>
        <div className="bg-white rounded-2xl border p-5">
          <div className="text-sm font-bold text-slate-800 mb-3">আপনার তথ্য</div>
          <div className="space-y-2 text-sm">
            <Row label="Polytechnic" value={profile?.polytechnic_name} />
            <Row label="Technology" value={profile?.technology} />
            <Row label="Roll" value={profile?.roll_number} />
            <Row label="বর্তমান পর্ব" value={profile?.current_semester} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex justify-between border-b border-slate-100 pb-1.5">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800">{value || "—"}</span>
    </div>
  );
}

function SuggestionsTab() {
  return (
    <div>
      <h2 className="text-xl font-black mb-4" style={{ color: "oklch(0.36 0.18 268)" }}>সাজেশন</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[1,2,3,4,5,6,7,8].map((n) => (
          <Link key={n} to="/suggestions/$semester" params={{ semester: String(n) }} search={{ download: undefined, thanks: undefined } as any}
            className="p-4 rounded-2xl bg-white border shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition text-center">
            <div className="w-12 h-12 mx-auto rounded-xl grid place-items-center text-white font-black bg-gradient-to-br from-indigo-500 to-purple-600 mb-2">{n}</div>
            <div className="font-bold text-sm">{["১ম","২য়","৩য়","৪র্থ","৫ম","৬ষ্ঠ","৭ম","৮ম"][n-1]} পর্ব</div>
            <div className="text-xs text-slate-500">সাজেশন দেখুন</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function MaterialsTab() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    const { data } = await supabase.from("materials").select("id, title, subject, semester, file_type, cover_image_url, created_at")
      .eq("is_active", true).order("created_at", { ascending: false }).limit(60);
    setRows(data ?? []); setLoading(false);
  })(); }, []);
  if (loading) return <div className="grid place-items-center py-16"><Loader2 className="w-6 h-6 animate-spin text-indigo-600" /></div>;
  if (rows.length === 0) return <Empty icon={FolderOpen} text="এখনো কোনো materials নেই।" />;
  return (
    <div>
      <h2 className="text-xl font-black mb-4" style={{ color: "oklch(0.36 0.18 268)" }}>Materials</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {rows.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl border shadow-sm hover:shadow-lg transition overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-amber-100 to-orange-100 grid place-items-center">
              {r.cover_image_url ? <img src={r.cover_image_url} className="w-full h-full object-cover" alt="" /> : <FileText className="w-8 h-8 text-orange-400" />}
            </div>
            <div className="p-3">
              <div className="font-bold text-sm line-clamp-2">{r.title}</div>
              <div className="text-xs text-slate-500 mt-1">{r.subject} · {r.semester}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClassesTab() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    const { data } = await supabase.from("live_classes").select("id, title, subject, scheduled_at, thumbnail_url, is_free")
      .eq("is_published", true).order("scheduled_at", { ascending: false }).limit(60);
    setRows(data ?? []); setLoading(false);
  })(); }, []);
  if (loading) return <div className="grid place-items-center py-16"><Loader2 className="w-6 h-6 animate-spin text-indigo-600" /></div>;
  if (rows.length === 0) return <Empty icon={Video} text="এখনো কোনো live class scheduled নেই।" />;
  return (
    <div>
      <h2 className="text-xl font-black mb-4" style={{ color: "oklch(0.36 0.18 268)" }}>Live Classes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rows.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl border shadow-sm hover:shadow-lg transition overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-rose-100 to-pink-100 grid place-items-center">
              {r.thumbnail_url ? <img src={r.thumbnail_url} className="w-full h-full object-cover" alt="" /> : <Video className="w-10 h-10 text-rose-400" />}
            </div>
            <div className="p-3">
              <div className="font-bold text-sm line-clamp-2">{r.title}</div>
              <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                {r.scheduled_at ? new Date(r.scheduled_at).toLocaleString("bn-BD") : "TBA"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NoticesTab() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => {
    const { data } = await supabase.from("notices").select("id, title, body, category, is_pinned, publish_at, created_at")
      .eq("is_active", true).order("is_pinned", { ascending: false }).order("created_at", { ascending: false }).limit(60);
    setRows(data ?? []); setLoading(false);
  })(); }, []);
  if (loading) return <div className="grid place-items-center py-16"><Loader2 className="w-6 h-6 animate-spin text-indigo-600" /></div>;
  if (rows.length === 0) return <Empty icon={Megaphone} text="এখনো কোনো নোটিশ নেই।" />;
  return (
    <div>
      <h2 className="text-xl font-black mb-4" style={{ color: "oklch(0.36 0.18 268)" }}>Notices</h2>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl border p-4 shadow-sm hover:shadow-md transition">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-600 grid place-items-center shrink-0">
                <Megaphone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="font-bold text-slate-800">{r.title}</div>
                  {r.is_pinned && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">Pinned</span>}
                  {r.category && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">{r.category}</span>}
                </div>
                {r.body && <div className="text-sm text-slate-600 mt-1 line-clamp-3">{r.body}</div>}
                <div className="text-xs text-slate-400 mt-1">{new Date(r.publish_at || r.created_at).toLocaleDateString("bn-BD")}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileTab({ profile, onSaved, userId }: any) {
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { if (profile) setForm(profile); }, [profile]);

  async function save() {
    setSaving(true); setMsg(null);
    const { error, data } = await supabase.from("profiles").update({
      full_name: form.full_name, phone: form.phone, technology: form.technology,
      polytechnic_name: form.polytechnic_name, roll_number: form.roll_number, current_semester: form.current_semester,
    }).eq("id", userId).select().maybeSingle();
    setSaving(false);
    if (error) { setMsg("সেভ হয়নি: " + error.message); return; }
    setMsg("সেভ হয়েছে ✓"); onSaved(data);
  }

  const inp = "w-full h-10 px-3 rounded-lg border border-slate-200 outline-none text-sm focus:border-indigo-500";
  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-black mb-4" style={{ color: "oklch(0.36 0.18 268)" }}>My Profile</h2>
      <div className="bg-white rounded-2xl border p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Field label="নাম"><input className={inp} value={form.full_name ?? ""} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></Field>
          <Field label="ফোন"><input className={inp} value={form.phone ?? ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label="Technology"><input className={inp} value={form.technology ?? ""} onChange={(e) => setForm({ ...form, technology: e.target.value })} /></Field>
          <Field label="Polytechnic"><input className={inp} value={form.polytechnic_name ?? ""} onChange={(e) => setForm({ ...form, polytechnic_name: e.target.value })} /></Field>
          <Field label="Roll"><input className={inp} value={form.roll_number ?? ""} onChange={(e) => setForm({ ...form, roll_number: e.target.value })} /></Field>
          <Field label="বর্তমান পর্ব"><input className={inp} value={form.current_semester ?? ""} onChange={(e) => setForm({ ...form, current_semester: e.target.value })} /></Field>
        </div>
        {msg && <div className="text-sm text-emerald-600">{msg}</div>}
        <button onClick={save} disabled={saving}
          className="h-10 px-5 rounded-xl text-white font-bold text-sm disabled:opacity-60"
          style={{ background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" }}>
          {saving ? "সেভ হচ্ছে..." : "সেভ করুন"}
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }: any) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-600 mb-1 block">{label}</label>
      {children}
    </div>
  );
}

function Empty({ icon: Icon, text }: any) {
  return (
    <div className="bg-white rounded-2xl border p-16 text-center">
      <Icon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
      <div className="text-sm text-slate-500">{text}</div>
    </div>
  );
}
