import { createFileRoute } from "@tanstack/react-router";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/settings/header")({ component: HeaderS });

function HeaderS() {
  return (
    <Card className="p-6 max-w-3xl">
      <div className="font-display font-bold text-[oklch(0.36_0.18_268)] mb-4">Header Settings</div>
      <label className="text-xs text-slate-500">Logo</label>
      <div className="mt-1 mb-4 flex items-center gap-3">
        <div className="w-16 h-16 rounded-xl bg-slate-100 grid place-items-center font-display font-black text-[oklch(0.36_0.18_268)]">M</div>
        <button className="h-10 px-4 rounded-xl border border-slate-200 text-sm font-medium">Change Logo</button>
      </div>
      <label className="text-xs text-slate-500">Menu Items (comma separated)</label>
      <input defaultValue="Home, Program, Live Class, Books, Teachers, Contact" className="w-full h-11 mt-1 mb-4 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
      <label className="text-xs text-slate-500">CTA Button Text</label>
      <input defaultValue="ভর্তি হন" className="w-full h-11 mt-1 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
      <div className="mt-6 flex justify-end"><BtnPrimary>Save</BtnPrimary></div>
    </Card>
  );
}
