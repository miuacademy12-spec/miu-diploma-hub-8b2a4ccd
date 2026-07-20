import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/live-classes")({ component: Live });

function Live() {
  return (
    <CrudManager
      table="live_classes"
      title="Live Classes"
      subtitle="লাইভ ও রেকর্ডেড ক্লাস schedule করুন — Google Drive / YouTube link support"
      breadcrumb={["Admin", "Academic", "Live Classes"]}
      orderBy={{ column: "scheduled_at", ascending: false }}
      fields={[
        { key: "title", label: "Class Title", type: "text", required: true, colSpan: 2 },
        { key: "subject", label: "Subject", type: "text", colSpan: 1 },
        { key: "scheduled_at", label: "Schedule (ISO datetime)", type: "text", colSpan: 1, placeholder: "2026-07-20T20:00:00Z" },
        { key: "duration_minutes", label: "Duration (min)", type: "number", colSpan: 1, defaultValue: 60 },
        { key: "video_url", label: "Video URL (YouTube/Vimeo)", type: "url", colSpan: 1 },
        { key: "thumbnail_url", label: "Thumbnail URL", type: "url", colSpan: 2 },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "is_free", label: "Free Class", type: "boolean", colSpan: 1, defaultValue: true },
        { key: "is_published", label: "Published", type: "boolean", colSpan: 1, defaultValue: true },
      ]}
      listColumns={[
        { key: "title", label: "Class" },
        { key: "subject", label: "Subject" },
        { key: "scheduled_at", label: "Schedule", render: (r) => r.scheduled_at ? new Date(r.scheduled_at).toLocaleString("bn-BD") : "—" },
        { key: "duration_minutes", label: "Min" },
        { key: "is_free", label: "Free", render: (r) => r.is_free ? "✓" : "—" },
        { key: "is_published", label: "Status", render: (r) => (
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
            {r.is_published ? "Published" : "Draft"}
          </span>
        )},
      ]}
    />
  );
}
