import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/students")({ component: Students });

const rows = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  name: ["রাকিব","সাদিয়া","তারেক","নাফিসা","ইমরান","মিতু","আরিফ","জান্নাত"][i] + " " + ["হাসান","আফরিন","আজিজ","তাবাসসুম","হোসেন","আক্তার","রহমান","ফেরদৌস"][i],
  roll: `MIU-${1000 + i}`,
  program: `${["১ম","২য়","৩য়","৪র্থ","৫ম","৬ষ্ঠ","৭ম","৮ম"][i]} পর্ব`,
  active: i % 3 !== 0,
}));

function Students() {
  return (
    <div>
      <PageHeader title="Students" breadcrumb={["Admin", "Users", "Students"]}
        actions={<BtnPrimary>Add Student</BtnPrimary>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "name", label: "Name", render: (r) => <span className="font-medium text-slate-800">{r.name}</span> },
        { key: "roll", label: "Roll" },
        { key: "program", label: "Program" },
        { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
      ]} />
    </div>
  );
}
