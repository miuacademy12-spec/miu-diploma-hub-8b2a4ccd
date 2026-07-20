import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/blog")({ component: Blog });

function Blog() {
  return (
    <CrudManager
      table="blog_posts"
      title="Blog / News"
      subtitle="নতুন blog post publish করুন"
      breadcrumb={["Admin", "Publishing", "Blog"]}
      orderBy={{ column: "created_at", ascending: false }}
      fields={[
        { key: "title", label: "Title", type: "text", required: true, colSpan: 2 },
        { key: "slug", label: "Slug (URL)", type: "text", colSpan: 1, placeholder: "diploma-tips" },
        { key: "cover_image_url", label: "Cover Image URL", type: "url", colSpan: 1 },
        { key: "excerpt", label: "Excerpt", type: "textarea", colSpan: 2 },
        { key: "content", label: "Content (Markdown)", type: "textarea", colSpan: 2 },
        { key: "is_published", label: "Published", type: "boolean", colSpan: 2, defaultValue: true },
      ]}
      listColumns={[
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "created_at", label: "Date", render: (r) => r.created_at ? new Date(r.created_at).toLocaleDateString("bn-BD") : "—" },
        { key: "is_published", label: "Status", render: (r) => (
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
            {r.is_published ? "Published" : "Draft"}
          </span>
        )},
      ]}
    />
  );
}
