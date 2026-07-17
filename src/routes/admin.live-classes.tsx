import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/live-classes")({ component: Live });

const rows = [
  { id: 1, title: "Circuit Analysis - Chapter 3", teacher: "ইঞ্জিঃ রাকিব", date: "১৭ জুলাই, ৮:০০ PM", platform: "YouTube", active: true },
  { id: 2, title: "Digital Logic Design", teacher: "ইঞ্জিঃ সাদিয়া", date: "১৮ জুলাই, ৯:০০ PM", platform: "Zoom", active: true },
  { id: 3, title: "Calculus for Engineers", teacher: "ইঞ্জিঃ তারেক", date: "১৯ জুলাই, ৭:৩০ PM", platform: "YouTube", active: false },
];

function Live() {
  return (
    <div>
      <PageHeader title="Live Classes" breadcrumb={["Admin", "Academic", "Live Classes"]}
        actions={<BtnPrimary>Schedule Class</BtnPrimary>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "title", label: "Class", render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
        { key: "teacher", label: "Teacher" },
        { key: "date", label: "Schedule" },
        { key: "platform", label: "Platform", render: (r) => <span className="px-2 py-0.5 rounded-md bg-slate-100 text-xs">{r.platform}</span> },
        { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
      ]} />
    </div>
  );
}
