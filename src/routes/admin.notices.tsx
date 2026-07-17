import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/notices")({ component: Notices });

const rows = [
  { id: 1, title: "মিডটার্ম পরীক্ষার রুটিন প্রকাশিত", date: "১৭ জুলাই", popup: true, active: true },
  { id: 2, title: "নতুন Batch ভর্তি চলছে", date: "১৫ জুলাই", popup: true, active: true },
  { id: 3, title: "Free Demo Class শুক্রবার", date: "১২ জুলাই", popup: false, active: false },
];

function Notices() {
  return (
    <div>
      <PageHeader title="Notice / Announcement" breadcrumb={["Admin", "Publishing", "Notices"]}
        actions={<BtnPrimary>Add Notice</BtnPrimary>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "title", label: "Title", render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
        { key: "date", label: "Date" },
        { key: "popup", label: "Popup", render: (r) => <StatusPill active={r.popup} /> },
        { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
      ]} />
    </div>
  );
}
