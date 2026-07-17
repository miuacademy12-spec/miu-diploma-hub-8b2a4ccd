import { createFileRoute } from "@tanstack/react-router";
import { Card, PageHeader, BtnPrimary, BtnGhost } from "@/components/admin/AdminShell";
import {
  Users, GraduationCap, BookOpen, Video, TrendingUp, Bell,
  Megaphone, UserPlus, ImageIcon, ArrowUpRight, Activity, Clock, Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

const stats = [
  { label: "মোট Student", value: "৩,৪২৮", diff: "+১২%", icon: Users, grad: "from-[#3b6bff] to-[#132a63]", glow: "59,107,255" },
  { label: "মোট Teacher", value: "৮৬", diff: "+৪", icon: GraduationCap, grad: "from-[#f59e0b] to-[#d97706]", glow: "245,158,11" },
  { label: "মোট Course", value: "১২৪", diff: "+৭%", icon: BookOpen, grad: "from-[#10b981] to-[#047857]", glow: "16,185,129" },
  { label: "Live Enrollment", value: "১,২৪৭", diff: "+২১%", icon: Video, grad: "from-[#ec4899] to-[#be185d]", glow: "236,72,153" },
];

const chart = [30, 45, 40, 60, 55, 75, 68, 82, 78, 92, 88, 105];

const quickActions = [
  { label: "New Live Class", sub: "Schedule a class", icon: Video, grad: "from-rose-500 via-pink-500 to-red-500", glow: "244,63,94" },
  { label: "New Notice", sub: "Publish announcement", icon: Megaphone, grad: "from-amber-400 via-orange-500 to-red-500", glow: "251,146,60" },
  { label: "New Teacher", sub: "Add a mentor", icon: UserPlus, grad: "from-emerald-400 via-teal-500 to-cyan-600", glow: "20,184,166" },
  { label: "New Banner", sub: "Upload hero slide", icon: ImageIcon, grad: "from-violet-500 via-fuchsia-500 to-indigo-600", glow: "168,85,247" },
];

function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="MIU Diploma — সম্পূর্ণ overview এক ঝলকে"
        breadcrumb={["Admin", "Dashboard"]}
        actions={<><BtnGhost>Export</BtnGhost><BtnPrimary>New Live Class</BtnPrimary></>}
      />

      {/* Hero greeting */}
      <div className="relative overflow-hidden rounded-3xl mb-6 p-6 md:p-7 bg-gradient-to-br from-[#0b1638] via-[#132a63] to-[#3b6bff] text-white shadow-xl shadow-[#3b6bff]/20">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full bg-[#8ba8ff]/20 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/70 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Welcome back
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold">সুস্বাগতম, Admin</h2>
            <p className="text-sm text-white/70 mt-1">আজ ৫টি নতুন enrollment ও ২টি pending notice রয়েছে।</p>
          </div>
          <div className="flex gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/15">
              <div className="text-[10px] uppercase tracking-wider text-white/60">Today</div>
              <div className="text-xl font-bold">৪২</div>
              <div className="text-[11px] text-emerald-300">New signups</div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/15">
              <div className="text-[10px] uppercase tracking-wider text-white/60">Live now</div>
              <div className="text-xl font-bold">৭</div>
              <div className="text-[11px] text-amber-300">Classes running</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5 relative overflow-hidden group hover:-translate-y-0.5 transition">
              <div
                className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition"
                style={{ background: `rgb(${s.glow})` }}
              />
              <div className="relative flex items-start justify-between">
                <div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                  <div className="text-2xl md:text-3xl font-display font-bold text-[#0f1f4a] mt-1">{s.value}</div>
                  <div className="text-xs text-emerald-600 mt-1 inline-flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {s.diff}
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
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display font-bold text-[#0f1f4a] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#3b6bff]" /> Enrollment Growth
              </div>
              <div className="text-xs text-slate-500">Last 12 months</div>
            </div>
            <select className="h-9 rounded-lg border border-slate-200 text-sm px-3 bg-white">
              <option>2026</option><option>2025</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2">
            {chart.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-[#3b6bff] to-[#8ba8ff] transition-all group-hover:from-[#132a63] group-hover:to-[#3b6bff]"
                  style={{ height: `${v * 2}px` }}
                />
                <div className="text-[10px] text-slate-400">
                  {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions — 2×2 gradient grid */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display font-bold text-[#0f1f4a]">Quick Actions</div>
            <span className="text-[10px] uppercase tracking-widest text-slate-400">Shortcuts</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((q) => {
              const Icon = q.icon;
              return (
                <button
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
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-5 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="font-display font-bold text-[#0f1f4a] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#3b6bff]" /> Recent Activity
          </div>
          <button className="text-xs text-[#3b6bff] font-semibold hover:underline">View all</button>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { t: "নতুন enrollment: রাকিব হাসান — ৩য় পর্ব", time: "২ মিনিট আগে", grad: "from-emerald-400 to-teal-600" },
            { t: "নোটিশ publish: মিডটার্ম পরীক্ষার রুটিন", time: "১৫ মিনিট আগে", grad: "from-amber-400 to-orange-500" },
            { t: "নতুন Live Class scheduled: Circuit Analysis", time: "১ ঘণ্টা আগে", grad: "from-rose-400 to-pink-600" },
            { t: "Teacher যোগ হয়েছে: ইঞ্জিঃ সাদিয়া আফরিন", time: "৩ ঘণ্টা আগে", grad: "from-violet-400 to-fuchsia-600" },
            { t: "Book uploaded: Electrical Machines Vol.2", time: "গতকাল", grad: "from-sky-400 to-indigo-600" },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3 py-3 hover:bg-slate-50/60 -mx-2 px-2 rounded-lg transition">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${a.grad} grid place-items-center text-white shadow`}>
                <Bell className="w-4 h-4" />
              </div>
              <div className="flex-1 text-sm text-slate-700">{a.t}</div>
              <div className="text-xs text-slate-400">{a.time}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
