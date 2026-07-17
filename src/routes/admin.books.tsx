import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, BtnGhost, Card, StatusPill, RowActions } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/books")({ component: Books });

const books = [
  { id: 1, title: "Basic Electrical Engineering", author: "ইঞ্জিঃ রাকিব হাসান", order: 1, active: true },
  { id: 2, title: "Digital Electronics", author: "ইঞ্জিঃ সাদিয়া আফরিন", order: 2, active: true },
  { id: 3, title: "Engineering Mathematics", author: "ইঞ্জিঃ তারেক আজিজ", order: 3, active: true },
  { id: 4, title: "Computer Fundamentals", author: "ইঞ্জিঃ নাফিসা তাবাসসুম", order: 4, active: false },
];

function Books() {
  return (
    <div>
      <PageHeader title="Academic Series (বইসমূহ)" breadcrumb={["Admin", "Content", "Books"]}
        subtitle="একাডেমিক সিরিজের বইগুলো এখান থেকে manage করুন"
        actions={<><BtnGhost>Export</BtnGhost><BtnPrimary>Add Book</BtnPrimary></>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {books.map((b) => (
          <Card key={b.id} className="overflow-hidden group hover:-translate-y-1 transition">
            <div className="aspect-[3/4] bg-gradient-to-br from-[#3b6bff] via-[#4f46e5] to-[#132a63] grid place-items-center text-white text-center p-4">
              <div>
                <div className="text-xs opacity-80">MIU Series</div>
                <div className="font-display font-bold mt-2">{b.title}</div>
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs text-slate-500">{b.author}</div>
              <div className="flex items-center justify-between mt-2">
                <StatusPill active={b.active} />
                <RowActions />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
