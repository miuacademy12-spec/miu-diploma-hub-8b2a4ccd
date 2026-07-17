import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Card, BtnPrimary } from "@/components/admin/AdminShell";
import { Bot, Sparkles, Zap, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/admin/ai")({ component: AI });

function AI() {
  return (
    <div>
      <PageHeader title="MIU Buddy (AI)" breadcrumb={["Admin", "Content", "AI Section"]}
        subtitle="Homepage AI section-এর content edit করুন"
        actions={<BtnPrimary icon={Sparkles}>Save Changes</BtnPrimary>} />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="font-display font-bold text-[#0f1f4a] mb-4">Content</div>
          <label className="text-xs text-slate-500">Section Title</label>
          <input defaultValue="MIU Buddy — তোমার AI Study Assistant" className="w-full h-11 mt-1 mb-4 px-3 rounded-xl border border-slate-200 outline-none focus:border-[#3b6bff]" />
          <label className="text-xs text-slate-500">Description</label>
          <textarea rows={4} defaultValue="২৪/৭ সহায়তা, তাৎক্ষণিক সমাধান এবং সম্পূর্ণ syllabus-ভিত্তিক প্রশিক্ষণ।"
            className="w-full mt-1 mb-4 px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#3b6bff]" />
          <label className="text-xs text-slate-500">CTA Button Text</label>
          <input defaultValue="এখনই শুরু করুন" className="w-full h-11 mt-1 px-3 rounded-xl border border-slate-200 outline-none focus:border-[#3b6bff]" />
        </Card>
        <Card className="p-6">
          <div className="font-display font-bold text-[#0f1f4a] mb-4">Features</div>
          <div className="space-y-3">
            {[
              { i: Zap, t: "তাৎক্ষণিক সমাধান" },
              { i: MessageSquare, t: "২৪/৭ chat support" },
              { i: Bot, t: "Personalized learning path" },
            ].map((f, k) => {
              const I = f.i;
              return (
                <div key={k} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3b6bff] to-[#132a63] grid place-items-center text-white"><I className="w-4 h-4" /></div>
                  <input defaultValue={f.t} className="flex-1 bg-transparent outline-none text-sm" />
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
