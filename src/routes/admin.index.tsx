import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card, PageHeader } from "@/components/admin/AdminShell";
import {
  Users, GraduationCap, BookOpen, Video, TrendingUp, Bell,
  Megaphone, UserPlus, ImageIcon, ArrowUpRight, Activity, Clock, ClipboardList,
  FileText, FolderOpen, Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

type Stat = { label: string; value: number; icon: any; grad: string; glow: string; to: string };
type Activity = { t: string; time: string; grad: string };

const PRIMARY = "oklch(0.6 0.22 258)";
const DEEP = "oklch(0.36 0.18 268)";

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "এইমাত্র";
  if (m < 60) return `${m} মিনিট আগে`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} ঘণ্টা আগে`;
  const d = Math.floor(h / 24);
  return `${d} দিন আগে`;
}

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<Stat[]>([]);
  const [monthly, setMonthly] = useState<{ label: string; v: number }[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [students, teachers, materials, live, enrollments, notices, exams] =
        await Promise.all([
          supabase.from("profiles").select("*", { count: "exact", head: true }),
          supabase.from("teachers").select("*", { count: "exact", head: true }),
          supabase.from("materials").select("*", { count: "exact", head: true }),
          supabase.from("live_classes").select("*", { count: "exact", head: true }),
          supabase.from("enrollments").select("*", { count: "exact", head: true }),
          supabase.from("notices").select("*", { count: "exact", head: true }),
          supabase.from("exams").select("*", { count: "exact", head: true }),
        ]);

      setStats([
        { label: "মোট Student", value: students.count ?? 0, icon: Users, grad: "from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]", glow: "99,102,241", to: "/admin/students" },
        { label: "মোট Teacher", value: teachers.count ?? 0, icon: GraduationCap, grad: "from-amber-400 to-orange-500", glow: "245,158,11", to: "/admin/teachers" },
        { label: "মোট Materials", value: materials.count ?? 0, icon: BookOpen, grad: "from-emerald-400 to-teal-600", glow: "16,185,129", to: "/admin/materials" },
        { label: "Live Class", value: live.count ?? 0, icon: Video, grad: "from-rose-400 to-pink-600", glow: "236,72,153", to: "/admin/live-classes" },
        { label: "Enrollment", value: enrollments.count ?? 0, icon: FileText, grad: "from-lime-400 to-emerald-600", glow: "132,204,22", to: "/admin/enrollments" },
        { label: "Notices", value: notices.count ?? 0, icon: Megaphone, grad: "from-fuchsia-400 to-pink-600", glow: "217,70,239", to: "/admin/notices" },
        { label: "Exams", value: exams.count ?? 0, icon: ClipboardList, grad: "from-orange-400 to-red-500", glow: "251,146,60", to: "/admin/exams" },
        { label: "Total Content", value: (materials.count ?? 0) + (live.count ?? 0), icon: FolderOpen, grad: "from-cyan-400 to-indigo-600", glow: "6,182,212", to: "/admin/materials" },
      ]);

      // monthly signups (last 12 months, from profiles.created_at)
      const now = new Date();
      const buckets: { key: string; label: string; v: number }[] = [];
      for (let i = 11; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        buckets.push({ key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleString("en", { month: "short" }), v: 0 });
      }
      const since = new Date(now.getFullYear(), now.getMonth() - 11, 1).toISOString();
      const { data: recentProfiles } = await supabase
        .from("profiles").select("created_at").gte("created_at", since).limit(5000);
      (recentProfiles ?? []).forEach((p: any) => {
        const d = new Date(p.created_at);
        const k = `${d.getFullYear()}-${d.getMonth()}`;
        const b = buckets.find((x) => x.key === k);
        if (b) b.v += 1;
      });
      setMonthly(buckets);

      // recent activity — combine 3 latest from key tables
      const [pn, ll, nn, tt] = await Promise.all([
        supabase.from("profiles").select("full_name, created_at").order("created_at", { ascending: false }).limit(3),
        supabase.from("live_classes").select("title, created_at").order("created_at", { ascending: false }).limit(3),
        supabase.from("notices").select("title, created_at").order("created_at", { ascending: false }).limit(3),
        supabase.from("teachers").select("name, created_at").order("created_at", { ascending: false }).limit(3),
      ]);
      const acts: Array<Activity & { rawTime: number }> = [];
      (pn.data ?? []).forEach((r: any) => acts.push({ t: `নতুন enrollment: ${r.full_name || "একজন শিক্ষার্থী"}`, time: timeAgo(r.created_at), rawTime: new Date(r.created_at).getTime(), grad: "from-emerald-400 to-teal-600" }));
      (ll.data ?? []).forEach((r: any) => acts.push({ t: `Live Class: ${r.title}`, time: timeAgo(r.created_at), rawTime: new Date(r.created_at).getTime(), grad: "from-rose-400 to-pink-600" }));
      (nn.data ?? []).forEach((r: any) => acts.push({ t: `নোটিশ publish: ${r.title}`, time: timeAgo(r.created_at), rawTime: new Date(r.created_at).getTime(), grad: "from-amber-400 to-orange-500" }));
      (tt.data ?? []).forEach((r: any) => acts.push({ t: `Teacher যোগ: ${r.name}`, time: timeAgo(r.created_at), rawTime: new Date(r.created_at).getTime(), grad: "from-violet-400 to-fuchsia-600" }));
      acts.sort((a, b) => b.rawTime - a.rawTime);
      setActivity(acts.slice(0, 8));

      setLoading(false);
    })();
  }, []);

  const quickActions = [
    { label: "New Live Class", sub: "Schedule a class", icon: Video, grad: "from-rose-500 via-pink-500 to-red-500", glow: "244,63,94", to: "/admin/live-classes" },
    { label: "New Notice", sub: "Publish announcement", icon: Megaphone, grad: "from-amber-400 via-orange-500 to-red-500", glow: "251,146,60", to: "/admin/notices" },
    { label: "New Teacher", sub: "Add a mentor", icon: UserPlus, grad: "from-emerald-400 via-teal-500 to-cyan-600", glow: "20,184,166", to: "/admin/teachers" },
    { label: "New Banner", sub: "Upload hero slide", icon: ImageIcon, grad: "from-violet-500 via-fuchsia-500 to-indigo-600", glow: "168,85,247", to: "/admin/banners" },
  ];

  const maxV = Math.max(1, ...monthly.map((m) => m.v));

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="MIU Diploma — real-time overview"
        breadcrumb={["Admin", "Dashboard"]}
      />

      {loading ? (
        <div className="p-20 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin" style={{ color: PRIMARY }} /></div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <Link to={s.to} key={s.label}>
                  <Card className="p-5 relative overflow-hidden group hover:-translate-y-0.5 transition cursor-pointer">
                    <div
                      className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition"
                      style={{ background: `rgb(${s.glow})` }}
                    />
                    <div className="relative flex items-start justify-between">
                      <div>
                        <div className="text-xs text-slate-500">{s.label}</div>
                        <div className="text-2xl md:text-3xl font-display font-bold mt-1" style={{ color: DEEP }}>{s.value.toLocaleString("bn-BD")}</div>
                        <div className="text-xs text-emerald-600 mt-1 inline-flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> Live
                        </div>
                      </div>
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.grad} grid place-items-center text-white shadow-lg`}
                        style={{ boxShadow: `0 10px 24px -8px rgba(${s.glow},0.6)` }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart */}
            <Card className="lg:col-span-2 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-display font-bold flex items-center gap-2" style={{ color: DEEP }}>
                    <Activity className="w-4 h-4" style={{ color: PRIMARY }} /> নতুন Signup (গত ১২ মাস)
                  </div>
                  <div className="text-xs text-slate-500">Real data — profiles.created_at</div>
                </div>
              </div>
              <div className="h-64 flex items-end gap-2">
                {monthly.map((m, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition">{m.v}</div>
                    <div
                      className="w-full rounded-t-lg transition-all"
                      style={{
                        height: `${(m.v / maxV) * 200 + 4}px`,
                        background: `linear-gradient(to top, ${DEEP}, ${PRIMARY})`,
                      }}
                    />
                    <div className="text-[10px] text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="font-display font-bold" style={{ color: DEEP }}>Quick Actions</div>
                <span className="text-[10px] uppercase tracking-widest text-slate-400">Shortcuts</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((q) => {
                  const Icon = q.icon;
                  return (
                    <Link
                      to={q.to}
                      key={q.label}
                      className={`group relative overflow-hidden rounded-2xl p-4 text-left text-white bg-gradient-to-br ${q.grad} transition-all hover:-translate-y-1 hover:scale-[1.02]`}
                      style={{ boxShadow: `0 14px 28px -12px rgba(${q.glow},0.55)` }}
                    >
                      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20 blur-2xl group-hover:bg-white/30 transition" />
                      <div className="relative flex flex-col gap-3 min-h-[110px] justify-between">
                        <div className="w-10 h-10 rounded-xl bg-white/25 backdrop-blur grid place-items-center border border-white/30 shadow-inner">
                          <Icon className="w-5 h-5 text-white drop-shadow" />
                        </div>
                        <div>
                          <div className="text-sm font-bold leading-tight">{q.label}</div>
                          <div className="text-[10px] text-white/80 mt-0.5">{q.sub}</div>
                        </div>
                        <ArrowUpRight className="absolute top-0 right-0 w-4 h-4 text-white/70 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="p-5 mt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-display font-bold flex items-center gap-2" style={{ color: DEEP }}>
                <Clock className="w-4 h-4" style={{ color: PRIMARY }} /> Recent Activity
              </div>
            </div>
            {activity.length === 0 ? (
              <div className="text-sm text-slate-500 py-6 text-center">কোনো recent activity নেই।</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {activity.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 py-3 hover:bg-slate-50/60 -mx-2 px-2 rounded-lg transition">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${a.grad} grid place-items-center text-white shadow`}>
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="flex-1 text-sm text-slate-700">{a.t}</div>
                    <div className="text-xs text-slate-400">{a.time}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
