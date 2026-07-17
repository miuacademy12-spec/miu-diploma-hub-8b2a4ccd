import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, Card, StatusPill } from "@/components/admin/AdminShell";
import { Edit3 } from "lucide-react";

export const Route = createFileRoute("/admin/programs")({ component: Programs });

const grads = [
  "from-[#ef4444] to-[#f97316]", "from-[#f59e0b] to-[#eab308]",
  "from-[#10b981] to-[#14b8a6]", "from-[#06b6d4] to-[#3b82f6]",
  "from-[#3b82f6] to-[#6366f1]", "from-[#8b5cf6] to-[#a855f7]",
  "from-[#ec4899] to-[#f43f5e]", "from-[#0f172a] to-[#334155]",
];
const bn = ["১ম","২য়","৩য়","৪র্থ","৫ম","৬ষ্ঠ","৭ম","৮ম"];

function Programs() {
  return (
    <div>
      <PageHeader title="Academic Program" breadcrumb={["Admin", "Content", "Programs"]}
        subtitle="১ম থেকে ৮ম পর্ব পর্যন্ত সম্পূর্ণ program manage করুন"
        actions={<BtnPrimary>Add Semester</BtnPrimary>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {grads.map((g, i) => (
          <Card key={i} className="overflow-hidden">
            <div className={`h-24 bg-gradient-to-br ${g} p-4 text-white`}>
              <div className="text-2xl font-display font-bold">{bn[i]} পর্ব</div>
              <div className="text-xs opacity-90">Diploma in Engineering</div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500 mb-2">Subjects: {8 + i}</div>
              <div className="flex items-center justify-between">
                <StatusPill active={true} />
                <button className="text-xs text-[#3b6bff] font-semibold inline-flex items-center gap-1"><Edit3 className="w-3 h-3" /> Edit</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
