import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/notices")({ component: Notices });

function Notices() {
  return (
    <CrudManager
      table="notices"
      title="Notices"
      subtitle="শিক্ষার্থীদের জন্য নোটিশ প্রকাশ করুন"
      breadcrumb={["Admin", "Publishing", "Notices"]}
      orderBy={{ column: "created_at", ascending: false }}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
        { key: "category", label: "Category", type: "text", colSpan: 1, placeholder: "General / Exam / Class" },
        { key: "priority", label: "Priority", type: "select", colSpan: 1,
          options: [
            { value: "low", label: "Low" }, { value: "normal", label: "Normal" },
            { value: "high", label: "High" }, { value: "urgent", label: "Urgent" },
          ] },
        { key: "body", label: "Notice Body", type: "textarea", colSpan: 2 },
        { key: "attachment_url", label: "Attachment URL", type: "url", colSpan: 2 },
        { key: "is_pinned", label: "Pinned", type: "boolean", colSpan: 1 },
        { key: "is_active", label: "Active", type: "boolean", colSpan: 1 },
      ]}
      listColumns={[
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "priority", label: "Priority" },
        { key: "is_pinned", label: "Pinned", render: (r) => r.is_pinned ? "📌" : "" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
