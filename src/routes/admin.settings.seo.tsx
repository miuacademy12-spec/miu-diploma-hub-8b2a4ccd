import { createFileRoute } from "@tanstack/react-router";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/settings/seo")({ component: SEO });

const pages = ["Home", "Program", "Books", "Teachers", "Live Class", "Contact"];

function SEO() {
  return (
    <div className="space-y-4">
      {pages.map((p) => (
        <Card key={p} className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="font-display font-bold text-[oklch(0.36_0.18_268)]">{p} Page</div>
            <BtnPrimary>Save</BtnPrimary>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500">Meta Title</label>
              <input defaultValue={`${p} — MIU Diploma`} className="w-full h-10 mt-1 px-3 rounded-lg border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />
            </div>
            <div>
              <label className="text-xs text-slate-500">Keywords</label>
              <input defaultValue="diploma, engineering, bd" className="w-full h-10 mt-1 px-3 rounded-lg border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-slate-500">Meta Description</label>
              <textarea rows={2} defaultValue={`${p} page for MIU — diploma engineering online academy.`} className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)] text-sm" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
