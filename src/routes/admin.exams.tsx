import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/exams")({ component: Exams });

const SEMESTERS = ["১ম পর্ব","২য় পর্ব","৩য় পর্ব","৪র্থ পর্ব","৫ম পর্ব","৬ষ্ঠ পর্ব","৭ম পর্ব","৮ম পর্ব"];

function Exams() {
  return (
    <CrudManager
      table="exams"
      title="Exams"
      subtitle="Weekly / Model / Midterm exam publish করুন"
      breadcrumb={["Admin", "Academic", "Exams"]}
      orderBy={{ column: "starts_at", ascending: false }}
      fields={[
        { key: "title", label: "Exam Title", type: "text", required: true, colSpan: 2 },
        { key: "subject", label: "Subject", type: "text", colSpan: 1 },
        { key: "semester", label: "পর্ব", type: "select", colSpan: 1, options: SEMESTERS.map(v => ({ value: v, label: v })) },
        { key: "starts_at", label: "Start (ISO)", type: "text", colSpan: 1, placeholder: "2026-07-25T18:00:00Z" },
        { key: "ends_at", label: "End (ISO)", type: "text", colSpan: 1 },
        { key: "duration_minutes", label: "Duration (min)", type: "number", colSpan: 1, defaultValue: 60 },
        { key: "total_marks", label: "Total Marks", type: "number", colSpan: 1, defaultValue: 100 },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "is_published", label: "Published", type: "boolean", colSpan: 2, defaultValue: true },
      ]}
      listColumns={[
        { key: "title", label: "Exam" },
        { key: "subject", label: "Subject" },
        { key: "semester", label: "পর্ব" },
        { key: "starts_at", label: "Start", render: (r) => r.starts_at ? new Date(r.starts_at).toLocaleString("bn-BD") : "—" },
        { key: "total_marks", label: "Marks" },
        { key: "is_published", label: "Status", render: (r) => (
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
            {r.is_published ? "Published" : "Draft"}
          </span>
        )},
      ]}
    />
  );
}
