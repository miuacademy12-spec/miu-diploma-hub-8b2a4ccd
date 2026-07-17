import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, BtnPrimary, DataTable, StatusPill } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/exams")({ component: Exams });

const rows = [
  { id: 1, title: "Weekly Test #12", subject: "Electrical", questions: 30, date: "১৭ জুলাই", active: true },
  { id: 2, title: "Midterm — Digital Electronics", subject: "Electronics", questions: 50, date: "২০ জুলাই", active: true },
  { id: 3, title: "Model Test — Math", subject: "Mathematics", questions: 40, date: "২৫ জুলাই", active: false },
];

function Exams() {
  return (
    <div>
      <PageHeader title="Exams" breadcrumb={["Admin", "Academic", "Exams"]}
        actions={<BtnPrimary>Create Exam</BtnPrimary>} />
      <DataTable rows={rows} columns={[
        { key: "id", label: "#", className: "w-12" },
        { key: "title", label: "Exam", render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
        { key: "subject", label: "Subject" },
        { key: "questions", label: "Questions" },
        { key: "date", label: "Date" },
        { key: "active", label: "Status", render: (r) => <StatusPill active={r.active} /> },
      ]} />
    </div>
  );
}
