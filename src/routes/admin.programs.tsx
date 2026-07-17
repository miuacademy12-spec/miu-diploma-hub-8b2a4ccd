import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/programs")({ component: Programs });

const GRADIENTS = [
  "from-[#ef4444] to-[#f97316]", "from-[#f97316] to-[#eab308]",
  "from-[#eab308] to-[#84cc16]", "from-[#84cc16] to-[#10b981]",
  "from-[#10b981] to-[#06b6d4]", "from-[#06b6d4] to-[#3b82f6]",
  "from-[#3b82f6] to-[#8b5cf6]", "from-[#8b5cf6] to-[#ec4899]",
];

function Programs() {
  return (
    <CrudManager
      table="academic_programs"
      title="Academic Program"
      subtitle="ডিপ্লোমা প্রতিটি পর্বের program manage করুন"
      breadcrumb={["Admin", "Content", "Programs"]}
      orderBy={{ column: "semester_number", ascending: true }}
      fields={[
        { key: "semester_number", label: "পর্ব নম্বর", type: "number", required: true, colSpan: 1 },
        { key: "title", label: "Title", type: "text", required: true, colSpan: 1 },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "gradient", label: "Gradient", type: "select", colSpan: 2,
          options: GRADIENTS.map((v) => ({ value: v, label: v })) },
        { key: "icon_name", label: "Icon", type: "text", colSpan: 1 },
        { key: "link_url", label: "Link URL", type: "url", colSpan: 1 },
        { key: "sort_order", label: "Order", type: "number", colSpan: 1 },
        { key: "is_active", label: "Status", type: "boolean", colSpan: 1 },
      ]}
      listColumns={[
        { key: "semester_number", label: "পর্ব" },
        { key: "title", label: "Title" },
        { key: "description", label: "Description" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
