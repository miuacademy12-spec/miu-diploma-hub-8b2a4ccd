import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";
import { Info, Monitor, Smartphone, Tablet } from "lucide-react";

export const Route = createFileRoute("/admin/banners")({ component: Banners });

function Banners() {
  return (
    <div className="space-y-4">
      {/* Resolution guide */}
      <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 p-5">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl grid place-items-center shadow-md shrink-0" style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }}>
            <Info className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-slate-900 mb-1">Banner Resolution Guide</div>
            <p className="text-xs text-slate-600 mb-3">
              Homepage slider desktop এ <b>1920 × 820 px</b> এবং mobile এ <b>16:9</b> ratio এ render হয়। Alignment ঠিক রাখতে নিচের সাইজ অনুযায়ী banner design করুন।
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="rounded-xl bg-white/80 border border-blue-100 p-3 flex items-center gap-2">
                <Monitor className="h-4 w-4 text-blue-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">Desktop</div>
                  <div className="text-slate-500">1920 × 820 px (21:9)</div>
                </div>
              </div>
              <div className="rounded-xl bg-white/80 border border-blue-100 p-3 flex items-center gap-2">
                <Tablet className="h-4 w-4 text-indigo-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">Tablet</div>
                  <div className="text-slate-500">1280 × 720 px (16:9)</div>
                </div>
              </div>
              <div className="rounded-xl bg-white/80 border border-blue-100 p-3 flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-violet-600 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">Mobile</div>
                  <div className="text-slate-500">1080 × 608 px (16:9)</div>
                </div>
              </div>
            </div>
            <div className="mt-3 text-[11px] text-slate-500">
              📌 সেরা quality এর জন্য: <b>JPG/WebP</b> format, file size <b>&lt; 500 KB</b>, important content ছবির <b>center 70%</b> এ রাখুন (mobile এ crop হতে পারে)।
            </div>
          </div>
        </div>
      </div>

      <CrudManager
        table="hero_banners"
        title="Hero Banner"
        subtitle="Homepage slider-এর banner-গুলো এখান থেকে manage করুন"
        breadcrumb={["Admin", "Content", "Banner"]}
        orderBy={{ column: "sort_order", ascending: true }}
        fields={[
          { key: "title", label: "Title", type: "text", placeholder: "Banner heading (optional)" },
          { key: "subtitle", label: "Subtitle", type: "text", placeholder: "Optional subtitle" },
          { key: "image_url", label: "Image URL (1920×820 recommended)", type: "url", colSpan: 2, required: true, placeholder: "https://... (Google Drive direct link, CDN, বা storage URL)" },
          { key: "link_url", label: "Link URL", type: "url", placeholder: "যেখানে click করলে যাবে" },
          { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
          { key: "is_active", label: "Status", type: "boolean", colSpan: 1 },
        ]}
        listColumns={[
          { key: "sort_order", label: "#" },
          { key: "image_url", label: "Preview", render: (r) => r.image_url
            ? <img src={r.image_url} alt="" className="w-24 h-12 object-cover rounded-lg" />
            : <div className="w-24 h-12 rounded-lg bg-gradient-to-br from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]" /> },
          { key: "title", label: "Title" },
          { key: "subtitle", label: "Subtitle" },
          { key: "is_active", label: "Status" },
        ]}
      />
    </div>
  );
}
