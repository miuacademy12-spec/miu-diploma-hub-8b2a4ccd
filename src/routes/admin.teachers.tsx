import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";
import { Users, UserCheck, Star, Facebook } from "lucide-react";

export const Route = createFileRoute("/admin/teachers")({ component: Teachers });

function Teachers() {
  return (
    <CrudManager
      table="teachers"
      title="Teachers"
      subtitle="শিক্ষক-শিক্ষিকা add / edit করুন"
      breadcrumb={["Admin", "Content", "Teachers"]}
      orderBy={{ column: "sort_order", ascending: true }}
      searchKeys={["name", "subject", "designation"]}
      stats={[
        { label: "মোট Teacher", value: 0, compute: (r) => r.length.toLocaleString("bn-BD"), icon: Users, grad: "from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]", glow: "99,102,241", sub: "system-wide" },
        { label: "Active", value: 0, compute: (r) => r.filter((x) => x.is_active).length.toLocaleString("bn-BD"), icon: UserCheck, grad: "from-emerald-400 to-teal-600", glow: "16,185,129", sub: "publish করা" },
        { label: "Facebook যুক্ত", value: 0, compute: (r) => r.filter((x) => x.facebook_url).length.toLocaleString("bn-BD"), icon: Facebook, grad: "from-blue-400 to-indigo-600", glow: "59,130,246" },
        { label: "Featured", value: 0, compute: (r) => r.filter((x) => x.photo_url).length.toLocaleString("bn-BD"), icon: Star, grad: "from-amber-400 to-orange-500", glow: "245,158,11", sub: "photo সহ" },
      ]}
      fields={[
        { key: "name", label: "নাম", type: "text", required: true, colSpan: 1 },
        { key: "designation", label: "Designation", type: "text", colSpan: 1, placeholder: "Sr. Instructor" },
        { key: "subject", label: "বিষয়", type: "text", colSpan: 2, placeholder: "যে বিষয় পড়ান" },
        { key: "photo_url", label: "Photo URL", type: "url", colSpan: 2 },
        { key: "bio", label: "Bio", type: "textarea", colSpan: 2 },
        { key: "facebook_url", label: "Facebook URL", type: "url", colSpan: 1 },
        { key: "youtube_url", label: "YouTube URL", type: "url", colSpan: 1 },
        { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
        { key: "is_active", label: "Status", type: "boolean", colSpan: 1 },
      ]}
      listColumns={[
        { key: "photo_url", label: "Photo", render: (r) => r.photo_url
          ? <img src={r.photo_url} alt="" className="w-10 h-10 object-cover rounded-lg" />
          : <div className="w-10 h-10 rounded-lg bg-slate-200" /> },
        { key: "name", label: "নাম" },
        { key: "subject", label: "বিষয়" },
        { key: "designation", label: "Designation" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
