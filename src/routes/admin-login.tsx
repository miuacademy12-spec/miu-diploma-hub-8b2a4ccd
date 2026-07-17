import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Lock, Mail, ArrowRight, Loader2, ShieldCheck, Eye, EyeOff, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin-login")({ component: Login });

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) {
        const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.session.user.id);
        if (roles?.some((r: any) => r.role === "admin")) navigate({ to: "/admin" });
      }
    });
  }, [navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user!.id);
      if (!roles?.some((r: any) => r.role === "admin")) {
        await supabase.auth.signOut();
        throw new Error("এই একাউন্টের admin permission নেই");
      }
      navigate({ to: "/admin" });
    } catch (err: any) {
      const raw = err?.message ?? "লগইন ব্যর্থ";
      let msg = raw;
      if (/invalid.*credentials/i.test(raw)) msg = "ভুল email অথবা password";
      else if (/email.*not.*confirmed/i.test(raw)) msg = "প্রথমে email verify করুন";
      else if (/rate/i.test(raw)) msg = "অনেকবার try করেছেন — কিছুক্ষণ পর আবার চেষ্টা করুন";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 font-sans relative overflow-hidden" style={{ background: "#050b24" }}>
      {/* animated background blobs */}
      <div className="absolute inset-0 pointer-events-none opacity-70">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ background: "radial-gradient(circle,#3b6bff 0%,transparent 70%)" }} />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle,#9333ea 0%,transparent 70%)" }} />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: "radial-gradient(circle,#06b6d4 0%,transparent 70%)" }} />
      </div>

      {/* Left brand panel */}
      <div className="hidden lg:flex relative z-10 flex-col justify-between p-10 text-white">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white grid place-items-center font-display font-black text-[#0f1f4a] shadow-2xl shadow-blue-500/40">M</div>
          <div>
            <div className="font-display font-bold text-lg leading-tight">MIU Admin</div>
            <div className="text-[10px] uppercase tracking-widest text-white/50">Diploma CMS</div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 text-xs text-white/80">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> Secure Control Center
          </div>
          <h1 className="text-5xl font-display font-bold leading-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Learn · Grow<br />Succeed
          </h1>
          <p className="text-white/70 max-w-md leading-relaxed">
            Diploma engineering-এর জন্য বাংলাদেশের সবচেয়ে সমৃদ্ধ অনলাইন একাডেমিক প্ল্যাটফর্ম MIU-এর admin control panel।
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-md pt-4">
            {[
              { n: "৮", l: "পর্ব" }, { n: "৩০+", l: "টেকনোলজি" }, { n: "২৪/৭", l: "সাপোর্ট" },
            ].map((s) => (
              <div key={s.l} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-2xl font-display font-bold text-white">{s.n}</div>
                <div className="text-[11px] text-white/60 mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-white/40 flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5" /> © 2026 MIU Diploma · Encrypted session
        </div>
      </div>

      {/* Right form panel */}
      <div className="relative z-10 flex items-center justify-center p-6 md:p-10">
        <form onSubmit={handleSubmit} className="w-full max-w-md">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
            <div className="text-center mb-7">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#3b6bff] to-[#132a63] grid place-items-center text-white shadow-lg shadow-[#3b6bff]/40 mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-display font-bold text-[#0f1f4a]">Admin Sign In</h2>
              <p className="text-sm text-slate-500 mt-1">MIU Admin credentials দিয়ে login করুন</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-600">Email</label>
                <div className="relative mt-1">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required autoComplete="email"
                    placeholder="miuacademy12@gmail.com"
                    className="w-full h-12 pl-10 pr-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-[#3b6bff] focus:bg-white focus:ring-2 focus:ring-[#3b6bff]/15 transition" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">Password</label>
                <div className="relative mt-1">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPwd ? "text" : "password"} required autoComplete="current-password"
                    placeholder="••••••••"
                    className="w-full h-12 pl-10 pr-10 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-[#3b6bff] focus:bg-white focus:ring-2 focus:ring-[#3b6bff]/15 transition" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-sm rounded-xl px-4 py-3 bg-red-50 text-red-700 border border-red-200 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-[#3b6bff] via-[#5b21b6] to-[#132a63] text-white font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#3b6bff]/40 hover:brightness-110 active:scale-[0.99] transition disabled:opacity-60">
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
              </button>

              <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Admin-only encrypted access. Session-verified.
              </div>
            </div>
          </div>

          <Link to="/" className="mt-6 block text-center text-xs text-white/60 hover:text-white transition">← হোমে ফিরে যান</Link>
        </form>
      </div>
    </div>
  );
}
