import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnGhost, DataTable } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/enrollments")({ component: Enroll });

const rows = [
  { id: 1, name: "রাকিব হাসান", phone: "০১৭xxxxxxxx", program: "৩য় পর্ব", date: "১৭ জুলাই", status: "New" },
  { id: 2, name: "সাদিয়া আফরিন", phone: "০১৮xxxxxxxx", program: "১ম পর্ব", date: "১৬ জুলাই", status: "Contacted" },
  { id: 3, name: "তারেক আজিজ", phone: "০১৯xxxxxxxx", program: "৫ম পর্ব", date: "১৫ জুলাই", status: "Enrolled" },
];

function Enroll() {
  return (
    <div>
      <PageHeader title="Free Class / Enrollments" breadcrumb={["Admin", "Users", "Enrollments"]}
        actions={<BtnGhost>Export CSV</BtnGhost>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "name", label: "Name", render: (r) => <span className="font-medium text-slate-800">{r.name}</span> },
        { key: "phone", label: "Phone" },
        { key: "program", label: "Program" },
        { key: "date", label: "Date" },
        { key: "status", label: "Status", render: (r) => (
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.status === "New" ? "bg-blue-50 text-blue-700" : r.status === "Contacted" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{r.status}</span>
        )},
      ]} />
    </div>
  );
}
