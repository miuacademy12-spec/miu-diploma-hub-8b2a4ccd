import { createFileRoute } from "@tanstack/react-router";
import { Card, PageHeader, BtnPrimary, BtnGhost } from "@/components/admin/AdminShell";
import { Users, GraduationCap, BookOpen, Video, TrendingUp, Bell, Plus } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

const stats = [
  { label: "মোট Student", value: "৩,৪২৮", diff: "+১২%", icon: Users, grad: "from-[#3b6bff] to-[#132a63]" },
  { label: "মোট Teacher", value: "৮৬", diff: "+৪", icon: GraduationCap, grad: "from-[#f59e0b] to-[#d97706]" },
  { label: "মোট Course", value: "১২৪", diff: "+৭%", icon: BookOpen, grad: "from-[#10b981] to-[#047857]" },
  { label: "Live Enrollment", value: "১,২৪৭", diff: "+২১%", icon: Video, grad: "from-[#ec4899] to-[#be185d]" },
];

const chart = [30, 45, 40, 60, 55, 75, 68, 82, 78, 92, 88, 105];

function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="MIU Diploma — সম্পূর্ণ overview এক ঝলকে"
        breadcrumb={["Admin", "Dashboard"]}
        actions={<><BtnGhost>Export</BtnGhost><BtnPrimary>New Live Class</BtnPrimary></>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                  <div className="text-2xl md:text-3xl font-display font-bold text-[#0f1f4a] mt-1">{s.value}</div>
                  <div className="text-xs text-emerald-600 mt-1 inline-flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {s.diff}</div>
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.grad} grid place-items-center text-white shadow-lg`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display font-bold text-[#0f1f4a]">Enrollment Growth</div>
              <div className="text-xs text-slate-500">Last 12 months</div>
            </div>
            <select className="h-9 rounded-lg border border-slate-200 text-sm px-3 bg-white">
              <option>2026</option><option>2025</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2">
            {chart.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-lg bg-gradient-to-t from-[#3b6bff] to-[#8ba8ff] transition-all hover:opacity-80"
                     style={{ height: `${v * 2}px` }} />
                <div className="text-[10px] text-slate-400">{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="font-display font-bold text-[#0f1f4a] mb-4">Quick Actions</div>
          <div className="space-y-2">
            {["New Live Class", "New Notice", "New Teacher", "New Banner"].map((q) => (
              <button key={q} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-[#3b6bff] hover:bg-[#3b6bff]/5 transition text-left text-sm">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3b6bff] to-[#132a63] grid place-items-center text-white"><Plus className="w-4 h-4" /></div>
                <span className="font-medium text-slate-700">{q}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="font-display font-bold text-[#0f1f4a]">Recent Activity</div>
          <button className="text-xs text-[#3b6bff] font-semibold">View all</button>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { t: "নতুন enrollment: রাকিব হাসান — ৩য় পর্ব", time: "২ মিনিট আগে" },
            { t: "নোটিশ publish: মিডটার্ম পরীক্ষার রুটিন", time: "১৫ মিনিট আগে" },
            { t: "নতুন Live Class scheduled: Circuit Analysis", time: "১ ঘণ্টা আগে" },
            { t: "Teacher যোগ হয়েছে: ইঞ্জিঃ সাদিয়া আফরিন", time: "৩ ঘণ্টা আগে" },
            { t: "Book uploaded: Electrical Machines Vol.2", time: "গতকাল" },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3 py-3">
              <div className="w-9 h-9 rounded-full bg-[#3b6bff]/10 grid place-items-center text-[#3b6bff]"><Bell className="w-4 h-4" /></div>
              <div className="flex-1 text-sm text-slate-700">{a.t}</div>
              <div className="text-xs text-slate-400">{a.time}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
