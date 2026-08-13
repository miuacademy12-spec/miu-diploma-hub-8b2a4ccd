import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { getPolytechnics } from "@/lib/polytechnics";
import { useSiteSettings } from "@/hooks/use-site-settings";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Users,
  ShieldCheck,
  Rocket,
  Mail,
  Lock,
  User,
  Phone,
  Building2,
  Hash,
  Layers,
  ChevronDown,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Camera,
  X,
  UploadCloud,
} from "lucide-react";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  validateSearch: (s: Record<string, unknown>) => ({
    mode: s.mode === "signup" ? "signup" : "signin",
    redirect: typeof s.redirect === "string" ? s.redirect : undefined,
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
  email: z.string().trim().email("সঠিক ইমেইল দিন"),
  password: z.string().min(6, "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর"),
});

const signUpSchema = signInSchema.extend({
  full_name: z.string().trim().min(2, "নাম দিন").max(100),
  phone: z.string().trim().min(6, "ফোন নম্বর দিন").max(20),
  technology: z.string().min(1, "টেকনোলজি সিলেক্ট করুন"),
  polytechnic_type: z.enum(["সরকারি", "বেসরকারি"], { message: "পলিটেকনিকের ধরন সিলেক্ট করুন" }),
  polytechnic_name: z.string().trim().min(2, "পলিটেকনিকের নাম দিন").max(150),
  roll_number: z.string().trim().min(1, "রোল নম্বর দিন").max(30),
  board_roll: z.string().trim().min(1, "বোর্ড রোল নম্বর দিন").max(30),
  current_semester: z.string().min(1, "বর্তমান পর্ব সিলেক্ট করুন"),
  photo_url: z.string().optional(),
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
  board_roll: "",
  current_semester: "",
  photo_url: "",
};

function AuthPage() {
  const navigate = useNavigate();
  const site = useSiteSettings();
  const search = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">(search.mode as any);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [form, setForm] = useState(initialForm);
  const [polyFocus, setPolyFocus] = useState(false);
  const polyBoxRef = useRef<HTMLDivElement>(null);

  async function routeAfterAuth(uid: string, opts?: { justSignedUp?: boolean }) {
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", uid);
    const isAdmin = roles?.some((r: any) => r.role === "admin");
    if (search.redirect) {
      // redirect may be a full path with query string — use full navigation
      const sep = search.redirect.includes("?") ? "&" : "?";
      const url = opts?.justSignedUp ? `${search.redirect}${sep}thanks=1` : search.redirect;
      window.location.href = url;
      return;
    }
    if (isAdmin) {
      await navigate({ to: "/admin", replace: true });
    } else {
      window.location.href = opts?.justSignedUp ? "/dashboard?thanks=1" : "/dashboard";
    }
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
          email: parsed.data.email.trim(),
          password: parsed.data.password,
        });
        if (error) throw error;
        setMsg({ type: "ok", text: "লগইন সফল! রিডাইরেক্ট হচ্ছে..." });
        await routeAfterAuth(data.user!.id);
      } else {
        const parsed = signUpSchema.safeParse(form);
        if (!parsed.success) {
          setMsg({ type: "error", text: parsed.error.issues[0].message });
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email.trim(),
          password: parsed.data.password,
          options: {
            data: {
              full_name: parsed.data.full_name,
              phone: parsed.data.phone,
              technology: parsed.data.technology,
              polytechnic_type: parsed.data.polytechnic_type,
              polytechnic_name: parsed.data.polytechnic_name,
              roll_number: parsed.data.roll_number,
              board_roll: parsed.data.board_roll,
              current_semester: parsed.data.current_semester,
              photo_url: form.photo_url,
            },
          },
        });
        if (error) throw error;
        // Auto sign-in so we can redirect straight back
        const { data: signInData, error: signInErr } = await supabase.auth.signInWithPassword({
          email: parsed.data.email.trim(),
          password: parsed.data.password,
        });
        if (signInErr || !signInData.user) {
          setMsg({ type: "ok", text: "একাউন্ট তৈরি হয়েছে! এখন লগইন করুন।" });
          setMode("signin");
          return;
        }
        setMsg({ type: "ok", text: "রেজিস্ট্রেশন সফল! ধন্যবাদ, রিডাইরেক্ট হচ্ছে..." });
        await routeAfterAuth(signInData.user.id, { justSignedUp: true });
      }
    } catch (err: any) {
      setMsg({ type: "error", text: err?.message || "একটি ত্রুটি হয়েছে" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen lg:h-screen w-full relative overflow-hidden bg-slate-950">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-40 blur-[120px] animate-pulse" style={{ background: "radial-gradient(circle,#3b82f6,transparent 70%)" }} />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full opacity-30 blur-[140px] animate-pulse" style={{ background: "radial-gradient(circle,#8b5cf6,transparent 70%)", animationDelay: '2s' }} />
      <div className="pointer-events-none absolute top-1/4 right-1/3 h-96 w-96 rounded-full opacity-20 blur-[100px]" style={{ background: "radial-gradient(circle,#06b6d4,transparent 70%)" }} />

      <div className="relative z-10 min-h-screen lg:h-screen w-full grid lg:grid-cols-[42%_58%] xl:grid-cols-[40%_60%] overflow-hidden">
          {/* LEFT — Brand / Info panel */}
          <BrandPanel mode={mode} />

          {/* RIGHT — Form panel */}
          <div className="bg-white/95 backdrop-blur-md lg:h-screen lg:overflow-y-auto flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.1)] p-5 sm:p-8 lg:px-12 lg:py-10">
            <div className="max-w-xl w-full mx-auto my-auto">
              {/* Mobile-only back link + logo (centered) */}
              <div className="flex lg:hidden flex-col items-center mb-4">
                <Link to="/" className="self-start inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs font-medium mb-3">
                  <ArrowLeft className="h-3.5 w-3.5" /> হোমে ফিরে যান
                </Link>
                <div className="h-16 w-16 rounded-2xl grid place-items-center shadow-xl mb-2 overflow-hidden bg-white" style={{ background: site.logo_url ? "#fff" : "linear-gradient(135deg,#2563eb,#7c3aed)" }}>
                  {site.logo_url
                    ? <img src={site.logo_url} alt={site.brand_name} className="w-full h-full object-cover" />
                    : <GraduationCap className="h-8 w-8 text-white" />}
                </div>
                <div className="text-2xl font-black tracking-tight text-slate-900">{site.brand_name}</div>
                <div className="text-[11px] text-slate-500 -mt-0.5">{site.brand_subtitle}</div>
              </div>


              <div className="mb-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-3">
                  <Sparkles className="h-3.5 w-3.5" />
                  MIU একাডেমিক প্ল্যাটফর্ম
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                  {mode === "signin" ? (
                    <>
                      আপনাকে স্বাগতম <br />
                      <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">MIU Academy তে</span>
                    </>
                  ) : (
                    <>
                      <span className="text-slate-900">Registration</span>{" "}
                      <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">করুন</span>
                    </>
                  )}
                </h1>
                <p className="text-slate-500 mt-2 text-sm sm:text-base">
                  {mode === "signin" ? "আপনার একাউন্টে লগইন করে শেখা শুরু করুন" : "ডিপ্লোমা ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য professional platform"}
                </p>
              </div>

                {/* Toggle */}
                <div className="relative flex bg-slate-100 rounded-2xl p-1.5 mb-6 border border-slate-200">
                  <button type="button" onClick={() => setMode("signin")}
                    className={`relative flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "signin" ? "text-white" : "text-slate-600 hover:text-slate-900"}`}>
                    {mode === "signin" && <span className="absolute inset-0 rounded-xl shadow-lg" style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }} />}
                    <span className="relative">লগইন</span>
                  </button>
                  <button type="button" onClick={() => setMode("signup")}
                    className={`relative flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === "signup" ? "text-white" : "text-slate-600 hover:text-slate-900"}`}>
                    {mode === "signup" && <span className="absolute inset-0 rounded-xl shadow-lg" style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)" }} />}
                    <span className="relative">রেজিস্ট্রেশন</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === "signup" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field icon={<User className="h-4 w-4" />} label="পূর্ণ নাম" required>
                        <input type="text" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} className={inputCls} placeholder="আপনার নাম" />
                      </Field>
                      <Field icon={<Phone className="h-4 w-4" />} label="ফোন নম্বর" required>
                        <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} placeholder="01XXXXXXXXX" />
                      </Field>
                      <div className="sm:col-span-2">
                        <Field icon={<Layers className="h-4 w-4" />} label="টেকনোলজি" required>
                          <SelectBox value={form.technology} onChange={(v) => update("technology", v)} placeholder="— টেকনোলজি সিলেক্ট করুন —" options={TECHNOLOGIES} />
                        </Field>
                      </div>
                      <Field icon={<Building2 className="h-4 w-4" />} label="পলিটেকনিকের ধরন" required>
                        <SelectBox value={form.polytechnic_type} onChange={(v) => update("polytechnic_type", v)} placeholder="— সিলেক্ট করুন —" options={["সরকারি", "বেসরকারি"]} labels={{ "সরকারি": "সরকারি পলিটেকনিক", "বেসরকারি": "বেসরকারি পলিটেকনিক" }} />
                      </Field>
                      <Field icon={<GraduationCap className="h-4 w-4" />} label="বর্তমান পর্ব" required>
                        <SelectBox value={form.current_semester} onChange={(v) => update("current_semester", v)} placeholder="— পর্ব সিলেক্ট করুন —" options={SEMESTERS} />
                      </Field>
                      <div className="sm:col-span-2 relative" ref={polyBoxRef}>
                        <Field icon={<Building2 className="h-4 w-4" />} label="পলিটেকনিক ইনস্টিটিউটের নাম" required>
                          <input
                            type="text"
                            value={form.polytechnic_name}
                            onChange={(e) => { update("polytechnic_name", e.target.value); setPolyFocus(true); }}
                            onFocus={() => setPolyFocus(true)}
                            className={inputCls}
                            placeholder={form.polytechnic_type ? "নামের প্রথম অক্ষর টাইপ করুন..." : "প্রথমে পলিটেকনিকের ধরন সিলেক্ট করুন"}
                            autoComplete="off"
                          />
                        </Field>
                        {polyFocus && polySuggestions.length > 0 && (
                          <div className="absolute z-30 left-0 right-0 mt-1 max-h-64 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
                            {polySuggestions.map((p) => (
                              <button type="button" key={p}
                                onClick={() => { update("polytechnic_name", p); setPolyFocus(false); }}
                                className="w-full text-left px-4 py-2.5 text-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-violet-50 hover:text-blue-700 border-b border-slate-100 last:border-b-0 transition">
                                {p}
                              </button>
                            ))}
                          </div>
                        )}
                        {form.polytechnic_type && polyFocus && polySuggestions.length === 0 && (
                          <div className="absolute z-30 left-0 right-0 mt-1 rounded-2xl border border-slate-200 bg-white shadow-xl px-4 py-3 text-sm text-slate-500">
                            কোন match পাওয়া যায়নি — আপনি নিজেই নাম টাইপ করতে পারবেন
                          </div>
                        )}
                      </div>
                      <Field icon={<Hash className="h-4 w-4" />} label="রোল নম্বর" required>
                        <input type="text" value={form.roll_number} onChange={(e) => update("roll_number", e.target.value)} className={inputCls} placeholder="আপনার রোল নম্বর" />
                      </Field>
                      <Field icon={<Hash className="h-4 w-4" />} label="বোর্ড রোল নম্বর" required hint="বাধ্যতামূলক">
                        <input type="text" value={form.board_roll} onChange={(e) => update("board_roll", e.target.value)} className={inputCls} placeholder="বোর্ড রোল নম্বর" />
                      </Field>
                      <div className="sm:col-span-2">
                        <Field icon={<Camera className="h-4 w-4" />} label="প্রোফাইল ছবি" hint="ঐচ্ছিক (ব্যানার সাইজ ৪:৩ হলে ভালো)">
                          <div className="mt-2 flex items-center gap-4">
                            <div className="relative w-20 h-20 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 grid place-items-center overflow-hidden shrink-0">
                              {form.photo_url ? (
                                <>
                                  <img src={form.photo_url} alt="Profile" className="w-full h-full object-cover" />
                                  <button
                                    type="button"
                                    onClick={() => update("photo_url", "")}
                                    className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 text-white grid place-items-center shadow-md hover:bg-red-600 transition"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </>
                              ) : (
                                <Camera className="w-8 h-8 text-slate-300" />
                              )}
                            </div>
                            <div className="flex-1">
                              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-200 transition">
                                <UploadCloud className="w-4 h-4" />
                                ছবি আপলোড করুন
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    const reader = new FileReader();
                                    reader.onloadend = () => update("photo_url", reader.result as string);
                                    reader.readAsDataURL(file);
                                  }}
                                />
                              </label>
                              <p className="text-[10px] text-slate-500 mt-2">ছবিটি প্রোফাইলে প্রদর্শিত হবে</p>
                            </div>
                          </div>
                        </Field>
                      </div>
                      <Field icon={<Mail className="h-4 w-4" />} label="ইমেইল" required>
                        <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="you@example.com" required />
                      </Field>
                      <div className="sm:col-span-2">
                        <Field icon={<Lock className="h-4 w-4" />} label="পাসওয়ার্ড" required hint="কমপক্ষে ৬ অক্ষর">
                          <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} className={inputCls} placeholder="••••••••" required />
                        </Field>
                      </div>
                    </div>
                  )}

                  {mode === "signin" && (
                    <>
                      <Field icon={<Mail className="h-4 w-4" />} label="ইমেইল">
                        <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="you@example.com" required />
                      </Field>
                      <Field icon={<Lock className="h-4 w-4" />} label="পাসওয়ার্ড">
                        <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} className={inputCls} placeholder="••••••••" required />
                      </Field>
                    </>
                  )}

                  {msg && (
                    <div className={`text-sm rounded-2xl px-4 py-3 flex items-start gap-2.5 border ${msg.type === "error" ? "bg-red-50 text-red-700 border-red-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`}>
                      {msg.type === "error" ? <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" /> : <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />}
                      <span>{msg.text}</span>
                    </div>
                  )}

                  <button type="submit" disabled={loading}
                    className="group relative w-full py-3.5 rounded-2xl text-white font-bold shadow-xl transition-all disabled:opacity-60 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0"
                    style={{ background: "linear-gradient(135deg,#2563eb 0%,#7c3aed 50%,#db2777 100%)" }}>
                    <span className="relative flex items-center justify-center gap-2">
                      {loading ? "অপেক্ষা করুন..." : mode === "signin" ? "লগইন করুন" : "রেজিস্ট্রেশন সম্পন্ন করুন"}
                      {!loading && <Rocket className="h-4 w-4 group-hover:translate-x-1 transition" />}
                    </span>
                  </button>

                  <p className="text-center text-xs text-slate-500 pt-2">
                    {mode === "signin" ? "একাউন্ট নেই? " : "ইতোমধ্যে একাউন্ট আছে? "}
                    <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="font-bold text-blue-600 hover:text-violet-600 transition">
                      {mode === "signin" ? "রেজিস্ট্রেশন করুন" : "লগইন করুন"}
                    </button>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
  );
}


const inputCls = "w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/60 hover:bg-white focus:bg-white transition text-sm text-slate-900 placeholder:text-slate-400";

function Field({ icon, label, required, hint, children }: { icon: React.ReactNode; label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
        {hint && <span className="text-slate-400 font-normal">({hint})</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">{icon}</span>
        {children}
      </div>
    </div>
  );
}

function SelectBox({ value, onChange, placeholder, options, labels }: { value: string; onChange: (v: string) => void; placeholder: string; options: string[]; labels?: Record<string, string> }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} appearance-none pr-10 cursor-pointer`}>
        <option value="">{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{labels?.[o] ?? o}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
    </div>
  );
}

function BrandPanel({ mode }: { mode: "signin" | "signup" }) {
  const site = useSiteSettings();
  const features = mode === "signin"
    ? [
        { icon: BookOpen, title: "Academic Materials", desc: "বই ও সাজেশনের বিশাল ভাণ্ডার" },
        { icon: Users, title: "এক্সপার্ট মেন্টরশিপ", desc: "প্রতিটি বিষয়ে অভিজ্ঞ শিক্ষক" },
        { icon: Sparkles, title: "AI-Powered Learning", desc: "স্মার্ট লার্নিং এক্সপেরিয়েন্স" },
        { icon: ShieldCheck, title: "নিরাপদ প্ল্যাটফর্ম", desc: "আপনার তথ্য সম্পূর্ণ সুরক্ষিত" },
      ]
    : [
        { icon: GraduationCap, title: "১ম–৮ম সেমিস্টার", desc: "পূর্ণাঙ্গ একাডেমিক কভারেজ" },
        { icon: BookOpen, title: "শর্ট সাজেশন PDF", desc: "পরীক্ষার সেরা প্রস্তুতির জন্য" },
        { icon: Users, title: "লাইভ ক্লাস", desc: "সরাসরি শিক্ষকদের সাথে ক্লাস" },
        { icon: Rocket, title: "ক্যারিয়ার গাইডেন্স", desc: "ভবিষ্যতের জন্য সঠিক নির্দেশনা" },
      ];

  return (
    <div className="relative hidden lg:flex flex-col p-8 xl:p-12 text-white h-screen overflow-hidden select-none" style={{ background: "linear-gradient(160deg,#1e3a8a 0%,#3730a3 50%,#7c2d92 100%)" }}>
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full opacity-30 blur-3xl animate-pulse" style={{ background: "radial-gradient(circle,#ec4899,transparent 70%)" }} />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full opacity-30 blur-3xl animate-pulse" style={{ background: "radial-gradient(circle,#06b6d4,transparent 70%)", animationDelay: '3s' }} />

      {/* Header */}
      <div className="relative z-10 shrink-0">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer w-fit">
          <div className="h-12 w-12 rounded-2xl grid place-items-center shadow-2xl transition group-hover:scale-105 overflow-hidden ring-4 ring-white/10 bg-white">
            {site.logo_url
              ? <img src={site.logo_url} alt={site.brand_name} className="w-full h-full object-cover" />
              : <GraduationCap className="h-6 w-6 text-blue-700" />}
          </div>
          <div>
            <div className="text-2xl font-black tracking-tighter group-hover:text-cyan-300 transition uppercase">{site.brand_name}</div>
            <div className="text-[10px] text-white/60 -mt-0.5 uppercase tracking-widest font-black italic">{site.brand_subtitle}</div>
          </div>
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-sm">
        <div className="animate-in slide-in-from-left duration-700">
          <h2 className="text-4xl xl:text-5xl font-black leading-[1.1] mb-6 drop-shadow-2xl">
            {mode === "signin" ? (
              <>স্বাগতম, <br /><span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-yellow-200 bg-clip-text text-transparent underline decoration-white/10 underline-offset-8">শেখা শুরু করুন</span></>
            ) : (
              <>যোগ দিন <br /><span className="bg-gradient-to-r from-cyan-300 via-pink-300 to-yellow-200 bg-clip-text text-transparent underline decoration-white/10 underline-offset-8">MIU Academy তে</span></>
            )}
          </h2>
          <p className="text-white/80 text-base xl:text-lg leading-relaxed mb-10 font-medium">
            {mode === "signin"
              ? "বাংলাদেশের ডিপ্লোমা ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য সবচেয়ে বিশ্বস্ত অনলাইন একাডেমিক প্ল্যাটফর্মে ফিরে আসার জন্য ধন্যবাদ।"
              : "৩০+ টেকনোলজির শিক্ষার্থীদের জন্য পূর্ণাঙ্গ একাডেমিক সাপোর্ট, লাইভ ক্লাস, ম্যাটেরিয়ালস এবং AI-পাওয়ারড লার্নিং এক্সপেরিয়েন্স।"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {features.map((f, i) => (
            <div key={f.title} 
                 className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all group cursor-default shadow-lg animate-in slide-in-from-left"
                 style={{ animationDelay: `${(i + 1) * 100}ms` }}>
              <div className="h-11 w-11 shrink-0 rounded-xl grid place-items-center shadow-xl transition group-hover:scale-110 group-hover:rotate-3" style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}>
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm xl:text-base text-white tracking-tight">{f.title}</div>
                <div className="text-[11px] xl:text-xs text-white/60 group-hover:text-white/90 transition">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 shrink-0 pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            {["https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=64&h=64&fit=crop&q=80", 
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&q=80",
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&q=80"
            ].map((url, i) => (
              <img key={i} src={url} className="h-10 w-10 rounded-full border-2 border-indigo-900 object-cover shadow-2xl" alt="student" />
            ))}
          </div>
          <div>
            <div className="text-sm font-black text-white leading-none">১০,০০০+ শিক্ষার্থী</div>
            <div className="text-[10px] text-white/50 font-bold uppercase tracking-tighter">আমাদের সাথে যুক্ত</div>
          </div>
        </div>
        <div className="text-[10px] text-white/30 font-medium">© {new Date().getFullYear()} MIU ACADEMY</div>
      </div>
    </div>
  );
}


  );
}
