import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/books")({ component: Suggestions });

const SEMESTERS = ["১ম পর্ব", "২য় পর্ব", "৩য় পর্ব", "৪র্থ পর্ব", "৫ম পর্ব", "৬ষ্ঠ পর্ব", "৭ম পর্ব", "৮ম পর্ব"];

function Suggestions() {
  return (
    <CrudManager
      table="short_suggestions"
      title="Academic Short Suggestions"
      subtitle="প্রতি পর্বের শর্ট সাজেশন PDF যুক্ত করুন"
      breadcrumb={["Admin", "Content", "Short Suggestions"]}
      orderBy={{ column: "sort_order", ascending: true }}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, colSpan: 1 },
        { key: "semester", label: "পর্ব", type: "select", colSpan: 1,
          options: SEMESTERS.map((v) => ({ value: v, label: v })) },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "cover_image_url", label: "Cover Image URL", type: "url", colSpan: 2 },
        { key: "pdf_url", label: "PDF URL", type: "url", colSpan: 2, placeholder: "https://... .pdf" },
        { key: "file_size_kb", label: "File size (KB)", type: "number", colSpan: 1 },
        { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
        { key: "is_active", label: "Status", type: "boolean", colSpan: 2 },
      ]}
      listColumns={[
        { key: "sort_order", label: "#" },
        { key: "title", label: "Title" },
        { key: "semester", label: "পর্ব" },
        { key: "pdf_url", label: "PDF", render: (r) => r.pdf_url
          ? <a href={r.pdf_url} target="_blank" rel="noreferrer" className="text-[#3b6bff] hover:underline">Open</a>
          : "—" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
