import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, BtnGhost, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/teachers")({ component: Teachers });

const t = [
  { id: 1, name: "ইঞ্জিঃ রাকিবুল হাসান", subject: "Electrical", designation: "সিনিয়র শিক্ষক", qual: "BUET", active: true },
  { id: 2, name: "ইঞ্জিঃ সাদিয়া আফরিন", subject: "Electronics", designation: "শিক্ষক", qual: "RUET", active: true },
  { id: 3, name: "ইঞ্জিঃ তারেক আজিজ", subject: "Mathematics", designation: "সিনিয়র শিক্ষক", qual: "CUET", active: true },
  { id: 4, name: "ইঞ্জিঃ নাফিসা তাবাসসুম", subject: "Computer", designation: "শিক্ষক", qual: "KUET", active: false },
];

function Teachers() {
  return (
    <div>
      <PageHeader title="Teachers" breadcrumb={["Admin", "Content", "Teachers"]}
        subtitle="শিক্ষক profile add / edit করুন"
        actions={<><BtnGhost>Export</BtnGhost><BtnPrimary>Add Teacher</BtnPrimary></>} />
      <DataTable rows={t} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "name", label: "Teacher", render: (r) => (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b6bff] to-[#132a63] grid place-items-center text-white text-sm font-bold">{r.name[4]}</div>
            <div><div className="font-medium text-slate-800">{r.name}</div><div className="text-xs text-slate-500">{r.designation}</div></div>
          </div>
        )},
        { key: "subject", label: "Subject" },
        { key: "qual", label: "Qualification" },
        { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
      ]} />
    </div>
  );
}
