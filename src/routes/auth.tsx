import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { getPolytechnics } from "@/lib/polytechnics";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  validateSearch: (s: Record<string, unknown>) => ({
    mode: s.mode === "signup" ? "signup" : "signin",
  }),
});

const TECHNOLOGIES = [
  "Computer Science and Technology (CST)",
  "Civil Technology",
  "Electrical Technology",
  "Electronics Technology",
  "Mechanical Technology",
  "Power Technology",
  "Automobile Technology",
  "Refrigeration & Air Conditioning (RAC) Technology",
  "Architecture Technology",
  "Civil (Wood) Technology",
  "Environmental Technology",
  "Food Technology",
  "Textile Technology",
  "Garments Design & Pattern Making Technology",
  "Chemical Technology",
  "Ceramic Technology",
  "Glass Technology",
  "Instrumentation & Process Control Technology",
  "Mechatronics Technology",
  "Marine Technology",
  "Ship Building Technology",
  "Aeronautical Technology",
  "Telecommunication Technology",
  "Data Telecommunication & Networking Technology",
  "Graphics Design Technology",
  "Printing Technology",
  "Surveying Technology",
  "Mining & Mine Survey Technology",
  "Agriculture Technology",
  "Fisheries Technology",
  "Livestock Technology",
];

const SEMESTERS = ["১ম পর্ব", "২য় পর্ব", "৩য় পর্ব", "৪র্থ পর্ব", "৫ম পর্ব", "৬ষ্ঠ পর্ব", "৭ম পর্ব", "৮ম পর্ব"];

const signInSchema = z.object({
  email: z.string().email("সঠিক ইমেইল দিন"),
  password: z.string().min(6, "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর"),
});

const signUpSchema = signInSchema.extend({
  full_name: z.string().trim().min(2, "নাম দিন").max(100),
  phone: z.string().trim().min(6, "ফোন নম্বর দিন").max(20),
  technology: z.string().min(1, "টেকনোলজি সিলেক্ট করুন"),
  polytechnic_type: z.enum(["সরকারি", "বেসরকারি"], { message: "পলিটেকনিকের ধরন সিলেক্ট করুন" }),
  polytechnic_name: z.string().trim().min(2, "পলিটেকনিকের নাম দিন").max(150),
  roll_number: z.string().trim().min(1, "রোল নম্বর দিন").max(30),
  current_semester: z.string().min(1, "বর্তমান পর্ব সিলেক্ট করুন"),
});

const initialForm = {
  email: "",
  password: "",
  full_name: "",
  phone: "",
  technology: "",
  polytechnic_type: "",
  polytechnic_name: "",
  roll_number: "",
  current_semester: "",
};

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">(search.mode as any);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [form, setForm] = useState(initialForm);
  const [polyFocus, setPolyFocus] = useState(false);
  const polyBoxRef = useRef<HTMLDivElement>(null);

  async function routeAfterAuth(uid: string) {
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", uid);
    const isAdmin = roles?.some((r: any) => r.role === "admin");
    navigate({ to: isAdmin ? "/admin" : "/" });
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) routeAfterAuth(data.session.user.id);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (polyBoxRef.current && !polyBoxRef.current.contains(e.target as Node)) setPolyFocus(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const update = (k: keyof typeof initialForm, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const polySuggestions = useMemo(() => {
    const list = getPolytechnics(form.polytechnic_type);
    const q = form.polytechnic_name.trim().toLowerCase();
    if (!q) return list.slice(0, 8);
    return list.filter((p) => p.toLowerCase().includes(q)).slice(0, 10);
  }, [form.polytechnic_type, form.polytechnic_name]);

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
        const { data, error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) throw error;
        setMsg({ type: "ok", text: "লগইন সফল! রিডাইরেক্ট হচ্ছে..." });
        setTimeout(() => routeAfterAuth(data.user!.id), 300);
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
            data: {
              full_name: parsed.data.full_name,
              phone: parsed.data.phone,
              technology: parsed.data.technology,
              polytechnic_type: parsed.data.polytechnic_type,
              polytechnic_name: parsed.data.polytechnic_name,
              roll_number: parsed.data.roll_number,
              current_semester: parsed.data.current_semester,
            },
          },
        });
        if (error) throw error;
        setMsg({ type: "ok", text: "একাউন্ট তৈরি হয়েছে! এখন লগইন করুন।" });
        setMode("signin");
      }
    } catch (err: any) {
      setMsg({ type: "error", text: err?.message || "একটি ত্রুটি হয়েছে" });
    } finally {
      setLoading(false);
    }
  }

  const inputCls = "w-full mt-1 px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white";
  const labelCls = "text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e40af 100%)" }}>
      <div className={`w-full ${mode === "signup" ? "max-w-2xl" : "max-w-md"}`}>
        <Link to="/" className="block text-center text-white/90 mb-6 hover:text-white">← হোমে ফিরে যান</Link>
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-900">
              {mode === "signin" ? "লগইন করুন" : "রেজিস্ট্রেশন"}
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              {mode === "signin" ? "MIU একাডেমিক প্ল্যাটফর্মে স্বাগতম" : "ডিপ্লোমা ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য"}
            </p>
          </div>

          <div className="flex bg-slate-100 rounded-full p-1 mb-6">
            <button type="button" onClick={() => setMode("signin")}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${mode === "signin" ? "bg-blue-600 text-white shadow" : "text-slate-600"}`}>
              লগইন
            </button>
            <button type="button" onClick={() => setMode("signup")}
              className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${mode === "signup" ? "bg-blue-600 text-white shadow" : "text-slate-600"}`}>
              রেজিস্ট্রেশন
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>পূর্ণ নাম *</label>
                  <input type="text" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} className={inputCls} placeholder="আপনার নাম" />
                </div>
                <div>
                  <label className={labelCls}>ফোন নম্বর *</label>
                  <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} placeholder="01XXXXXXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>টেকনোলজি *</label>
                  <select value={form.technology} onChange={(e) => update("technology", e.target.value)} className={inputCls}>
                    <option value="">— টেকনোলজি সিলেক্ট করুন —</option>
                    {TECHNOLOGIES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>পলিটেকনিকের ধরন *</label>
                  <select value={form.polytechnic_type} onChange={(e) => update("polytechnic_type", e.target.value)} className={inputCls}>
                    <option value="">— সিলেক্ট করুন —</option>
                    <option value="সরকারি">সরকারি পলিটেকনিক</option>
                    <option value="বেসরকারি">বেসরকারি পলিটেকনিক</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>বর্তমান পর্ব *</label>
                  <select value={form.current_semester} onChange={(e) => update("current_semester", e.target.value)} className={inputCls}>
                    <option value="">— পর্ব সিলেক্ট করুন —</option>
                    {SEMESTERS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2 relative" ref={polyBoxRef}>
                  <label className={labelCls}>পলিটেকনিক ইনস্টিটিউটের নাম *</label>
                  <input
                    type="text"
                    value={form.polytechnic_name}
                    onChange={(e) => { update("polytechnic_name", e.target.value); setPolyFocus(true); }}
                    onFocus={() => setPolyFocus(true)}
                    className={inputCls}
                    placeholder={form.polytechnic_type ? "নামের প্রথম অক্ষর টাইপ করুন..." : "প্রথমে পলিটেকনিকের ধরন সিলেক্ট করুন"}
                    autoComplete="off"
                  />
                  {polyFocus && polySuggestions.length > 0 && (
                    <div className="absolute z-30 left-0 right-0 mt-1 max-h-64 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
                      {polySuggestions.map((p) => (
                        <button
                          type="button"
                          key={p}
                          onClick={() => { update("polytechnic_name", p); setPolyFocus(false); }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 hover:text-blue-700 border-b border-slate-100 last:border-b-0"
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  )}
                  {form.polytechnic_type && polyFocus && polySuggestions.length === 0 && (
                    <div className="absolute z-30 left-0 right-0 mt-1 rounded-xl border border-slate-200 bg-white shadow-xl px-4 py-3 text-sm text-slate-500">
                      কোন match পাওয়া যায়নি — আপনি নিজেই নাম টাইপ করতে পারবেন
                    </div>
                  )}
                </div>
                <div>
                  <label className={labelCls}>রোল নম্বর *</label>
                  <input type="text" value={form.roll_number} onChange={(e) => update("roll_number", e.target.value)} className={inputCls} placeholder="আপনার রোল নম্বর" />
                </div>
                <div>
                  <label className={labelCls}>ইমেইল *</label>
                  <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="you@example.com" required />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>পাসওয়ার্ড * <span className="text-slate-400 font-normal">(কমপক্ষে ৬ অক্ষর)</span></label>
                  <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} className={inputCls} placeholder="••••••••" required />
                </div>
              </div>
            )}

            {mode === "signin" && (
              <>
                <div>
                  <label className={labelCls}>ইমেইল</label>
                  <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="you@example.com" required />
                </div>
                <div>
                  <label className={labelCls}>পাসওয়ার্ড</label>
                  <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} className={inputCls} placeholder="••••••••" required />
                </div>
              </>
            )}

            {msg && (
              <div className={`text-sm rounded-xl px-4 py-2.5 ${msg.type === "error" ? "bg-red-50 text-red-700 border border-red-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
                {msg.text}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl text-white font-bold shadow-lg transition disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#1e40af,#0ea5e9)" }}>
              {loading ? "অপেক্ষা করুন..." : mode === "signin" ? "লগইন করুন" : "রেজিস্ট্রেশন সম্পন্ন করুন"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
