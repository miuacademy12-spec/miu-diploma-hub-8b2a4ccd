import { createFileRoute } from "@tanstack/react-router";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/settings/")({ component: General });

function General() {
  return (
    <Card className="p-6 max-w-3xl">
      <div className="font-display font-bold text-[oklch(0.36_0.18_268)] mb-4">General Settings</div>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Site Name" value="MIU — Diploma" />
        <Field label="Tagline" value="Learn · Grow · Succeed" />
        <Field label="Contact Email" value="info@miu.edu.bd" />
        <Field label="Contact Phone" value="০১৭xxxxxxxx" />
        <Field label="Address" value="ঢাকা, বাংলাদেশ" full />
      </div>
      <div className="mt-6 flex justify-end"><BtnPrimary>Save</BtnPrimary></div>
    </Card>
  );
}
function Field({ label, value, full }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="text-xs text-slate-500">{label}</label>
      <input defaultValue={value} className="w-full h-11 mt-1 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
    </div>
  );
}
