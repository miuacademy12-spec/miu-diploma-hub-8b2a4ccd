import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { setupAdminAccount } from "@/lib/admin-setup.functions";

export const Route = createFileRoute("/admin-setup")({ component: Setup });

function Setup() {
  const run = useServerFn(setupAdminAccount);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);

  async function handleRun() {
    setLoading(true);
    setResult(null);
    try {
      const r = await run();
      setResult({ ok: true, msg: `সফল! Admin account ${r.action === "created" ? "তৈরি" : "update"} হয়েছে (${r.email})। এখন /admin-login এ password দিয়ে login করুন।` });
    } catch (e: any) {
      setResult({ ok: false, msg: e?.message ?? "Setup failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-6" style={{ background: "#050b24" }}>
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#3b6bff] to-[#132a63] grid place-items-center text-white mb-4">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-bold text-center text-[#0f1f4a]">Admin Account Setup</h1>
        <p className="text-sm text-slate-500 text-center mt-2">
          এই button ক্লিক করলে <b>miuacademy12@gmail.com</b> এর জন্য আপনার সংরক্ষিত password দিয়ে admin account তৈরি/update হবে (email auto-confirmed)।
        </p>
        <button
          onClick={handleRun}
          disabled={loading}
          className="mt-6 w-full h-12 rounded-xl bg-gradient-to-r from-[#3b6bff] to-[#132a63] text-white font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Setting up...</> : "Admin Setup চালান"}
        </button>
        {result && (
          <div className={`mt-4 rounded-xl px-4 py-3 text-sm flex items-start gap-2 border ${result.ok ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-700"}`}>
            {result.ok ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />}
            <span>{result.msg}</span>
          </div>
        )}
        <p className="text-[11px] text-slate-400 text-center mt-6">
          Security note: এই page একবার ব্যবহার করার পর delete করে দিন।
        </p>
      </div>
    </div>
  );
}
