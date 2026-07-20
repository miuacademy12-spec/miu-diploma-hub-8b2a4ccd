import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, Card, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/blog")({ component: Blog });

const posts = [
  { t: "ডিপ্লোমা শেষে কী করবেন?", cat: "Career", date: "১৭ জুলাই", active: true },
  { t: "MIU-এর নতুন AI Feature", cat: "News", date: "১৫ জুলাই", active: true },
  { t: "পরীক্ষার প্রস্তুতির ৫টি টিপস", cat: "Guide", date: "১২ জুলাই", active: false },
];

function Blog() {
  return (
    <div>
      <PageHeader title="Blog / News" breadcrumb={["Admin", "Publishing", "Blog"]}
        actions={<BtnPrimary>New Post</BtnPrimary>} />
      <div className="grid md:grid-cols-3 gap-4">
        {posts.map((p, i) => (
          <Card key={i} className="overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]" />
            <div className="p-4">
              <div className="text-xs text-[oklch(0.6_0.22_258)] font-semibold">{p.cat}</div>
              <div className="font-display font-bold text-[oklch(0.36_0.18_268)] mt-1">{p.t}</div>
              <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                <span>{p.date}</span><StatusPill active={p.active} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
