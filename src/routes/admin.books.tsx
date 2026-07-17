import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, BtnGhost, Card, StatusPill, RowActions } from "@/components/admin/AdminShell";
import { FileText, Upload, Download } from "lucide-react";

export const Route = createFileRoute("/admin/books")({ component: Suggestions });

const suggestions = [
  { id: 1, title: "১ম পর্ব", subs: "Short Suggestion", file: "1st-semester-suggestion.pdf", size: "২.৪ MB", order: 1, active: true },
  { id: 2, title: "২য় পর্ব", subs: "Short Suggestion", file: "2nd-semester-suggestion.pdf", size: "৩.১ MB", order: 2, active: true },
  { id: 3, title: "৩য় পর্ব", subs: "Short Suggestion", file: "3rd-semester-suggestion.pdf", size: "২.৮ MB", order: 3, active: true },
  { id: 4, title: "৪র্থ পর্ব", subs: "Short Suggestion", file: "4th-semester-suggestion.pdf", size: "৩.৬ MB", order: 4, active: false },
];

function Suggestions() {
  return (
    <div>
      <PageHeader
        title="Academic Short Suggestions"
        breadcrumb={["Admin", "Content", "Short Suggestions"]}
        subtitle="প্রতিটি পর্বের শর্ট সাজেশন PDF আকারে এখান থেকে upload ও manage করুন"
        actions={
          <>
            <BtnGhost>Export</BtnGhost>
            <BtnPrimary>
              <Upload className="w-4 h-4 mr-1 inline" /> Upload New PDF
            </BtnPrimary>
          </>
        }
      />

      <Card className="p-6 mb-6 border-dashed border-2 border-slate-300 bg-slate-50/50">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b6bff] to-[#132a63] grid place-items-center text-white shrink-0">
            <Upload className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="font-display font-bold text-slate-900">নতুন Suggestion PDF Upload করুন</div>
            <div className="text-sm text-slate-500">PDF file (max 20MB) — Drag & drop অথবা browse করে select করুন</div>
          </div>
          <BtnPrimary>Browse Files</BtnPrimary>
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {suggestions.map((s) => (
          <Card key={s.id} className="overflow-hidden group hover:-translate-y-1 transition">
            <div className="aspect-[3/4] bg-gradient-to-br from-[#ef4444] via-[#f97316] to-[#b91c1c] grid place-items-center text-white text-center p-4 relative">
              <div className="absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded-full bg-white/20 backdrop-blur">PDF</div>
              <div>
                <FileText className="w-10 h-10 mx-auto opacity-90" />
                <div className="text-xs opacity-80 mt-3">MIU Suggestion</div>
                <div className="font-display font-bold mt-1 text-lg">{s.title}</div>
                <div className="text-[11px] opacity-80 mt-1">{s.size}</div>
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500 truncate" title={s.file}>{s.file}</div>
              <div className="flex items-center justify-between mt-3">
                <StatusPill active={s.active} />
                <div className="flex items-center gap-2">
                  <button className="text-slate-500 hover:text-[#3b6bff]" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                  <RowActions />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
