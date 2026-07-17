import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, Card } from "@/components/admin/AdminShell";
import { Video, ClipboardList, FolderOpen, BookOpen } from "lucide-react";

export const Route = createFileRoute("/admin/features")({ component: Features });

const items = [
  { icon: Video, title: "Live Class", desc: "প্রতিদিনের সরাসরি ক্লাস", grad: "from-[#ef4444] to-[#b91c1c]" },
  { icon: ClipboardList, title: "পরীক্ষা", desc: "সাপ্তাহিক ও মাসিক পরীক্ষা", grad: "from-[#f59e0b] to-[#b45309]" },
  { icon: FolderOpen, title: "Materials", desc: "PDF, নোট, সমাধান", grad: "from-[#10b981] to-[#047857]" },
  { icon: BookOpen, title: "বই", desc: "একাডেমিক সিরিজ", grad: "from-[#8b5cf6] to-[#6d28d9]" },
];

function Features() {
  return (
    <div>
      <PageHeader title="Feature Cards" breadcrumb={["Admin", "Content", "Features"]}
        subtitle="Homepage-এর ৪টি feature card edit করুন"
        actions={<BtnPrimary>Add Card</BtnPrimary>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it) => {
          const I = it.icon;
          return (
            <Card key={it.title} className="p-5">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${it.grad} grid place-items-center text-white mb-3 shadow-lg`}><I className="w-6 h-6" /></div>
              <div className="font-display font-bold text-[#0f1f4a]">{it.title}</div>
              <div className="text-xs text-slate-500 mt-1">{it.desc}</div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 h-9 rounded-lg border border-slate-200 text-xs font-medium hover:bg-slate-50">Edit</button>
                <button className="flex-1 h-9 rounded-lg bg-[#0f1f4a] text-white text-xs font-medium">Preview</button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
