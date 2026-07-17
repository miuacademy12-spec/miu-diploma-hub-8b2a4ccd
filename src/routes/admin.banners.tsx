import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, BtnGhost, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/banners")({ component: Banners });

const rows = [
  { id: 1, title: "Diploma Admission 2026", image: "banner-1.jpg", order: 1, active: true },
  { id: 2, title: "নতুন Live Class Series", image: "banner-2.jpg", order: 2, active: true },
  { id: 3, title: "MIU Buddy AI Assistant", image: "banner-3.jpg", order: 3, active: true },
  { id: 4, title: "Free Demo Class", image: "banner-4.jpg", order: 4, active: false },
];

function Banners() {
  return (
    <div>
      <PageHeader title="Hero Banner" breadcrumb={["Admin", "Content", "Banner"]}
        subtitle="Homepage slider-এর banner-গুলো এখান থেকে manage করুন"
        actions={<><BtnGhost>Export</BtnGhost><BtnPrimary>Add Banner</BtnPrimary></>} />
      <DataTable
        rows={rows}
        columns={[
          { key: "id", label: "#", className: "w-12" },
          { key: "image", label: "Preview", render: (r) => (
            <div className="w-24 h-12 rounded-lg bg-gradient-to-br from-[#3b6bff] to-[#132a63]" />
          )},
          { key: "title", label: "Title", render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
          { key: "order", label: "Order" },
          { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
        ]}
      />
    </div>
  );
}
