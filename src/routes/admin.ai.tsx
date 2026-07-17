import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/ai")({ component: AiSection });

function AiSection() {
  return (
    <CrudManager
      table="ai_section"
      title="MIU Buddy (AI) Section"
      subtitle="Homepage-এর AI section এর কন্টেন্ট edit করুন"
      breadcrumb={["Admin", "Content", "AI Section"]}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
        { key: "subtitle", label: "Subtitle", type: "text", colSpan: 2 },
        { key: "description", label: "Description", type: "textarea", colSpan: 2 },
        { key: "cta_text", label: "Button Text", type: "text", colSpan: 1 },
        { key: "cta_url", label: "Button URL", type: "url", colSpan: 1 },
        { key: "image_url", label: "Image URL", type: "url", colSpan: 2 },
        { key: "is_active", label: "Active", type: "boolean", colSpan: 2 },
      ]}
      listColumns={[
        { key: "title", label: "Title" },
        { key: "subtitle", label: "Subtitle" },
        { key: "cta_text", label: "CTA" },
        { key: "is_active", label: "Status" },
      ]}
    />
  );
}
