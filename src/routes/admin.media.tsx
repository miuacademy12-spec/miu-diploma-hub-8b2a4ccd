import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, Card } from "@/components/admin/AdminShell";
import { UploadCloud, FileText, Video, Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/admin/media")({ component: Media });

const items = Array.from({ length: 12 }).map((_, i) => ({
  name: `asset-${i + 1}.${["jpg","pdf","mp4","png"][i % 4]}`,
  type: ["image","pdf","video","image"][i % 4],
  size: `${(Math.random() * 5 + 0.4).toFixed(1)} MB`,
}));

function Media() {
  return (
    <div>
      <PageHeader title="Media Library" breadcrumb={["Admin", "Publishing", "Media"]}
        actions={<BtnPrimary icon={UploadCloud}>Upload</BtnPrimary>} />
      <Card className="p-6 mb-6 border-dashed border-2 text-center">
        <UploadCloud className="w-10 h-10 mx-auto text-[oklch(0.6_0.22_258)]" />
        <div className="mt-2 font-semibold text-slate-700">Drag & drop files here</div>
        <div className="text-xs text-slate-500">or click to browse — max 50MB</div>
      </Card>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {items.map((it, i) => {
          const I = it.type === "image" ? ImageIcon : it.type === "pdf" ? FileText : Video;
          return (
            <Card key={i} className="p-3 hover:shadow-md transition">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 grid place-items-center text-slate-400"><I className="w-8 h-8" /></div>
              <div className="text-xs font-medium truncate mt-2 text-slate-700">{it.name}</div>
              <div className="text-[10px] text-slate-400">{it.size}</div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
