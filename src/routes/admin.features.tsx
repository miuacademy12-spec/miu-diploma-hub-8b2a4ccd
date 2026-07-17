import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/features")({ component: Features });

const ICONS = ["Video", "ClipboardList", "FolderOpen", "BookOpen", "Sparkles", "GraduationCap", "Bot", "Users"];
const GRADIENTS = [
  "from-[#ef4444] to-[#b91c1c]", "from-[#f59e0b] to-[#b45309]",
  "from-[#10b981] to-[#047857]", "from-[#8b5cf6] to-[#6d28d9]",
  "from-[#3b82f6] to-[#1e40af]", "from-[#ec4899] to-[#be185d]",
];

function Features() {
  return (
    <CrudManager
      table="feature_cards"
      title="Feature Cards"
      subtitle="Homepage-এর feature card গুলো manage করুন"
      breadcrumb={["Admin", "Content", "Features"]}
      orderBy={{ column: "sort_order", ascending: true }}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, colSpan: 1 },
        { key: "icon_name", label: "Icon", type: "select", colSpan: 1,
          options: ICONS.map((v) => ({ value: v, label: v })) },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "gradient", label: "Gradient", type: "select", colSpan: 2,
          options: GRADIENTS.map((v) => ({ value: v, label: v })) },
        { key: "link_url", label: "Link URL", type: "url", colSpan: 2 },
        { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
        { key: "is_active", label: "Status", type: "boolean", colSpan: 1 },
      ]}
      listColumns={[
        { key: "sort_order", label: "#" },
        { key: "icon_name", label: "Icon" },
        { key: "title", label: "Title" },
        { key: "description", label: "Description" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
