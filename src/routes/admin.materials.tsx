import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, DataTable } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/materials")({ component: Materials });

const rows = [
  { id: 1, title: "Chapter 1 - Solution PDF", type: "PDF", size: "2.4 MB", cat: "১ম পর্ব", downloads: 342 },
  { id: 2, title: "Formula Sheet - Math", type: "PDF", size: "1.1 MB", cat: "২য় পর্ব", downloads: 812 },
  { id: 3, title: "Lab Manual - Electronics", type: "PDF", size: "5.7 MB", cat: "৩য় পর্ব", downloads: 234 },
];

function Materials() {
  return (
    <div>
      <PageHeader title="Materials" breadcrumb={["Admin", "Academic", "Materials"]}
        actions={<BtnPrimary>Upload Material</BtnPrimary>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "title", label: "Title", render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
        { key: "type", label: "Type" },
        { key: "size", label: "Size" },
        { key: "cat", label: "Category" },
        { key: "downloads", label: "Downloads" },
      ]} />
    </div>
  );
}
