import { createFileRoute } from "@tanstack/react-router";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/admin/settings/theme")({ component: ThemeS });

const colors = ["#0f1f4a","#3b6bff","#6d28d9","#ec4899","#10b981","#f59e0b","#ef4444","#06b6d4"];
const fonts = ["Hind Siliguri","Noto Sans Bengali","Poppins","Inter"];

function ThemeS() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <div className="font-display font-bold text-[oklch(0.36_0.18_268)] mb-4">Primary Color</div>
        <div className="grid grid-cols-8 gap-2">
          {colors.map((c) => (
            <button key={c} style={{ background: c }} className="aspect-square rounded-xl border-2 border-white shadow ring-2 ring-transparent hover:ring-[#3b6bff]" />
          ))}
        </div>
        <div className="mt-6 font-display font-bold text-[oklch(0.36_0.18_268)] mb-3">Gradient Preset</div>
        <div className="grid grid-cols-3 gap-3">
          {["from-[oklch(0.6_0.22_258)] to-[oklch(0.36_0.18_268)]","from-[#8b5cf6] to-[#ec4899]","from-[#10b981] to-[#06b6d4]"].map((g) => (
            <button key={g} className={`h-16 rounded-xl bg-gradient-to-br ${g} border-2 border-white shadow`} />
          ))}
        </div>
      </Card>
      <Card className="p-6">
        <div className="font-display font-bold text-[oklch(0.36_0.18_268)] mb-4">Font Family</div>
        <div className="space-y-2">
          {fonts.map((f) => (
            <label key={f} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input type="radio" name="font" defaultChecked={f === "Hind Siliguri"} />
              <span className="font-medium text-slate-800" style={{ fontFamily: f }}>{f}</span>
              <span className="ml-auto text-xs text-slate-500" style={{ fontFamily: f }}>শিক্ষা</span>
            </label>
          ))}
        </div>
        <div className="mt-6 flex justify-end"><BtnPrimary>Apply Theme</BtnPrimary></div>
      </Card>
    </div>
  );
}
