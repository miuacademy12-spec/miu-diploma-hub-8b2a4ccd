import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/banners")({ component: Banners });

function Banners() {
  return (
    <CrudManager
      table="hero_banners"
      title="Hero Banner"
      subtitle="Homepage slider-এর banner-গুলো এখান থেকে manage করুন"
      breadcrumb={["Admin", "Content", "Banner"]}
      orderBy={{ column: "sort_order", ascending: true }}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, placeholder: "Banner heading" },
        { key: "subtitle", label: "Subtitle", type: "text", placeholder: "Optional subtitle" },
        { key: "image_url", label: "Image URL", type: "url", colSpan: 2, placeholder: "https://..." },
        { key: "link_url", label: "Link URL", type: "url", placeholder: "যেখানে click করলে যাবে" },
        { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
        { key: "is_active", label: "Status", type: "boolean", colSpan: 1 },
      ]}
      listColumns={[
        { key: "sort_order", label: "#" },
        { key: "image_url", label: "Preview", render: (r) => r.image_url
          ? <img src={r.image_url} alt="" className="w-24 h-12 object-cover rounded-lg" />
          : <div className="w-24 h-12 rounded-lg bg-gradient-to-br from-[#3b6bff] to-[#132a63]" /> },
        { key: "title", label: "Title" },
        { key: "subtitle", label: "Subtitle" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
