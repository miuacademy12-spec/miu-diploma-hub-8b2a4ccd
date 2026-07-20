import { createFileRoute } from "@tanstack/react-router";
import { Card, BtnPrimary } from "@/components/admin/AdminShell";
import { Facebook, Youtube, Instagram } from "lucide-react";

export const Route = createFileRoute("/admin/settings/footer")({ component: FooterS });

function FooterS() {
  return (
    <Card className="p-6 max-w-3xl">
      <div className="font-display font-bold text-[oklch(0.36_0.18_268)] mb-4">Footer Settings</div>
      <label className="text-xs text-slate-500">About Text</label>
      <textarea rows={3} defaultValue="MIU — বাংলাদেশের প্রথম ডিপ্লোমা-ভিত্তিক পূর্ণাঙ্গ অনলাইন একাডেমিক প্ল্যাটফর্ম।"
        className="w-full mt-1 mb-4 px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
      <div className="grid md:grid-cols-3 gap-3">
        {[{ i: Facebook, l: "Facebook", v: "facebook.com/miu" }, { i: Youtube, l: "YouTube", v: "youtube.com/@miu" }, { i: Instagram, l: "Instagram", v: "instagram.com/miu" }].map((s, k) => {
          const I = s.i;
          return (
            <div key={k}>
              <label className="text-xs text-slate-500 inline-flex items-center gap-1.5"><I className="w-3 h-3" /> {s.l}</label>
              <input defaultValue={s.v} className="w-full h-11 mt-1 px-3 rounded-xl border border-slate-200 outline-none focus:border-[oklch(0.6_0.22_258)]" />
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex justify-end"><BtnPrimary>Save</BtnPrimary></div>
    </Card>
  );
}
