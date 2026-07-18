import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/materials")({ component: Materials });

const SEMESTERS = ["১ম পর্ব", "২য় পর্ব", "৩য় পর্ব", "৪র্থ পর্ব", "৫ম পর্ব", "৬ষ্ঠ পর্ব", "৭ম পর্ব", "৮ম পর্ব"];

function Materials() {
  return (
    <CrudManager
      table="materials"
      title="Materials"
      subtitle="Class notes, lab manual, solution PDF — Google Drive-এ auto folder-wise আপলোড হবে"
      breadcrumb={["Admin", "Academic", "Materials"]}
      orderBy={{ column: "sort_order", ascending: true }}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
        { key: "semester", label: "পর্ব", type: "select", colSpan: 1,
          options: SEMESTERS.map((v) => ({ value: v, label: v })) },
        { key: "subject", label: "Subject", type: "text", colSpan: 1 },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "cover_image_url", label: "Cover Image URL", type: "url", colSpan: 2 },
        { key: "drive_file_id", label: "File (Google Drive)", type: "drive", colSpan: 2, driveCategory: "materials", accept: "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
        { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
        { key: "login_required", label: "শুধু লগইন করা user", type: "boolean", colSpan: 1, defaultValue: true },
        { key: "is_active", label: "Status", type: "boolean", colSpan: 2 },
      ]}
      listColumns={[
        { key: "sort_order", label: "#" },
        { key: "title", label: "Title" },
        { key: "semester", label: "পর্ব" },
        { key: "subject", label: "Subject" },
        { key: "original_filename", label: "File", render: (r) => r.drive_file_id
          ? <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">✓ Drive</span>
          : <span className="text-xs text-slate-400">—</span> },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
