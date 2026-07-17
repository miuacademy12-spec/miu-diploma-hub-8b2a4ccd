import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

const signInSchema = z.object({
  email: z.string().email("সঠিক ইমেইল দিন"),
  password: z.string().min(6, "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর"),
});

const signUpSchema = signInSchema.extend({
  full_name: z.string().trim().min(2, "নাম দিন").max(100),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [form, setForm] = useState({ email: "", password: "", full_name: "", phone: "" });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/" });
    });
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    try {
      if (mode === "signin") {
        const parsed = signInSchema.safeParse(form);
        if (!parsed.success) {
          setMsg({ type: "error", text: parsed.error.issues[0].message });
          return;
        }
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) throw error;
        setMsg({ type: "ok", text: "লগইন সফল! রিডাইরেক্ট হচ্ছে..." });
        setTimeout(() => navigate({ to: "/" }), 400);
      } else {
        const parsed = signUpSchema.safeParse(form);
        if (!parsed.success) {
          setMsg({ type: "error", text: parsed.error.issues[0].message });
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: parsed.data.full_name, phone: parsed.data.phone ?? "" },
          },
        });
        if (error) throw error;
        setMsg({ type: "ok", text: "একাউন্ট তৈরি হয়েছে! ইমেইল যাচাই করে লগইন করুন।" });
        setMode("signin");
      }
    } catch (err: any) {
      setMsg({ type: "error", text: err?.message || "একটি ত্রুটি হয়েছে" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e40af 100%)" }}>
      <div className="w-full max-w-md">
        <Link to="/" className="block text-center text-white/90 mb-6 hover:text-white">← হোমে ফিরে যান</Link>
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-900">
              {mode === "signin" ? "লগইন করুন" : "রেজিস্ট্রেশন"}
            </h1>
            <p className="text-slate-500 mt-1 text-sm">MIU একাডেমিক প্ল্যাটফর্মে স্বাগতম</p>
          </div>

          <div className="flex bg-slate-100 rounded-full p-1 mb-6">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${mode === "signin" ? "bg-blue-600 text-white shadow" : "text-slate-600"}`}
            >
              লগইন
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${mode === "signup" ? "bg-blue-600 text-white shadow" : "text-slate-600"}`}
            >
              রেজিস্ট্রেশন
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <div>
                  <label className="text-sm font-semibold text-slate-700">পূর্ণ নাম</label>
                  <input
                    type="text"
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="আপনার নাম"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">ফোন (ঐচ্ছিক)</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="01XXXXXXXXX"
                  />
                </div>
              </>
            )}
            <div>
              <label className="text-sm font-semibold text-slate-700">ইমেইল</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full mt-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">পাসওয়ার্ড</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full mt-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                required
              />
            </div>

            {msg && (
              <div className={`text-sm rounded-xl px-4 py-2.5 ${msg.type === "error" ? "bg-red-50 text-red-700 border border-red-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
                {msg.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-bold shadow-lg transition disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#1e40af,#0ea5e9)" }}
            >
              {loading ? "অপেক্ষা করুন..." : mode === "signin" ? "লগইন" : "একাউন্ট তৈরি করুন"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
