import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone, ChevronLeft, ChevronRight, Video, FileText, BookOpen, GraduationCap,
  Facebook, Youtube, Instagram, Send, Sparkles, Play, Star, ArrowRight, Menu, X
} from "lucide-react";
import logo from "@/assets/miu-logo.jpg";
import banner1 from "@/assets/hero-banner-1.jpg";
import banner2 from "@/assets/hero-banner-2.jpg";
import banner3 from "@/assets/hero-banner-3.jpg";
import book1 from "@/assets/book-1.jpg";
import book2 from "@/assets/book-2.jpg";
import book3 from "@/assets/book-3.jpg";
import book4 from "@/assets/book-4.jpg";
import ytIcon from "@/assets/yt.png.asset.json";
import fbIcon from "@/assets/fb.png.asset.json";
import igmIcon from "@/assets/igm.png.asset.json";
import fbGroupIcon from "@/assets/fb-group.svg.asset.json";

export const Route = createFileRoute("/")({ component: Home });

const banners = [banner1, banner2, banner3, banner1, banner2];

const semesters = [
  { n: "১ম", label: "১ম পর্ব", from: "oklch(0.62 0.22 25)", to: "oklch(0.45 0.22 15)" },
  { n: "২য়", label: "২য় পর্ব", from: "oklch(0.68 0.18 60)", to: "oklch(0.5 0.2 40)" },
  { n: "৩য়", label: "৩য় পর্ব", from: "oklch(0.72 0.18 100)", to: "oklch(0.5 0.18 120)" },
  { n: "৪র্থ", label: "৪র্থ পর্ব", from: "oklch(0.65 0.2 150)", to: "oklch(0.42 0.16 165)" },
  { n: "৫ম", label: "৫ম পর্ব", from: "oklch(0.65 0.2 195)", to: "oklch(0.42 0.18 220)" },
  { n: "৬ষ্ঠ", label: "৬ষ্ঠ পর্ব", from: "oklch(0.6 0.22 258)", to: "oklch(0.36 0.18 268)" },
  { n: "৭ম", label: "৭ম পর্ব", from: "oklch(0.6 0.22 300)", to: "oklch(0.38 0.2 290)" },
  { n: "৮ম", label: "৮ম পর্ব", from: "oklch(0.62 0.22 340)", to: "oklch(0.42 0.22 355)" },
];

const suggestions = [
  { title: "১ম পর্ব", subs: "Short Suggestion", cover: book1, pdf: "#" },
  { title: "২য় পর্ব", subs: "Short Suggestion", cover: book2, pdf: "#" },
  { title: "৩য় পর্ব", subs: "Short Suggestion", cover: book3, pdf: "#" },
  { title: "৪র্থ পর্ব", subs: "Short Suggestion", cover: book4, pdf: "#" },
];


const teachers = [
  { name: "ইঞ্জিঃ রাকিবুল হাসান", inst: "BUET", exp: "১০+ বছরের অভিজ্ঞতা", sub: "Mechanical" },
  { name: "মোঃ শাদমান আবরার", inst: "RUET", exp: "৭ বছরের অভিজ্ঞতা", sub: "Electrical" },
  { name: "ফারিহা নাজনিন", inst: "CUET", exp: "৫ বছরের অভিজ্ঞতা", sub: "Civil" },
  { name: "অভিক চক্রবর্তী", inst: "BUET", exp: "৬ বছরের অভিজ্ঞতা", sub: "Computer" },
  { name: "তানভীর আহমেদ", inst: "KUET", exp: "৪ বছরের অভিজ্ঞতা", sub: "Electronics" },
  { name: "সাবিহা নাহার", inst: "DUET", exp: "৮ বছরের অভিজ্ঞতা", sub: "Physics" },
  { name: "আজিজ ইবনে ফাহাদ", inst: "BUET", exp: "৯ বছরের অভিজ্ঞতা", sub: "Mathematics" },
  { name: "তাসমিয়া হাসান", inst: "DU", exp: "৫ বছরের অভিজ্ঞতা", sub: "English" },
];

const freeClasses = [
  { title: "Engineering Drawing - ১ম পর্ব ওয়ানশট", sub: "Civil", teacher: "ফারিহা নাজনিন" },
  { title: "Basic Electricity - পূর্ণাঙ্গ ক্লাস", sub: "Electrical", teacher: "মোঃ শাদমান" },
  { title: "Programming Fundamentals in C", sub: "Computer", teacher: "অভিক চক্রবর্তী" },
  { title: "Physics ১ - সহজ ভাষায় সব সূত্র", sub: "Physics", teacher: "সাবিহা নাহার" },
  { title: "Mathematics ১ - Vector একদম সহজে", sub: "Math", teacher: "আজিজ ইবনে ফাহাদ" },
  { title: "Communicative English পূর্ণাঙ্গ", sub: "English", teacher: "তাসমিয়া হাসান" },
];

const testimonials = [
  { name: "ফারহান ইসলাম", role: "Diploma in Computer, ৫ম পর্ব", quote: "MIU-এর ক্লাস আর শিটে সেমিস্টার প্রিপারেশন সম্পূর্ণ বদলে গেছে।", gender: "m", palette: ["#6366F1", "#8B5CF6"] },
  { name: "আরাফাত আল লিওন", role: "Diploma in Electrical, ৪র্থ পর্ব", quote: "স্যারদের পড়ানোর ধরন এতো সুন্দর যে কঠিন টপিকও সহজ লাগে।", gender: "m", palette: ["#0EA5E9", "#22D3EE"] },
  { name: "মোঃ তায়েম ইসলাম", role: "Diploma in Civil, ৩য় পর্ব", quote: "মডেল টেস্ট আর প্র্যাকটিস শিট আমার CGPA বাড়াতে সাহায্য করেছে।", gender: "m", palette: ["#F97316", "#F59E0B"] },
  { name: "সাদিয়া আক্তার", role: "Diploma in Electronics, ২য় পর্ব", quote: "লাইভ ক্লাসে সরাসরি প্রশ্ন করা যায়, তাই কোন কনফিউশন থাকে না।", gender: "f", palette: ["#EC4899", "#F472B6"] },
  { name: "রিফাত মাহমুদ", role: "Diploma in Mechanical, ৬ষ্ঠ পর্ব", quote: "শর্ট সাজেশনগুলো সেমিস্টারের আগে জীবন বাঁচিয়ে দেয়।", gender: "m", palette: ["#10B981", "#14B8A6"] },
  { name: "নুসরাত জাহান", role: "Diploma in Computer, ৩য় পর্ব", quote: "MIU-তে ভর্তি হওয়ার পর প্রথমবার বোর্ডে A+ পেয়েছি।", gender: "f", palette: ["#D946EF", "#A855F7"] },
  { name: "তৌফিক হাসান", role: "Diploma in Power, ৭ম পর্ব", quote: "প্রতিটি সাবজেক্টের জন্য এক্সপার্ট শিক্ষক, দারুন এক্সপেরিয়েন্স।", gender: "m", palette: ["#EF4444", "#F97316"] },
  { name: "মেহেদী হাসান", role: "Diploma in Civil, ১ম পর্ব", quote: "নতুন ছাত্র হিসেবে MIU আমাকে সঠিক দিশা দেখিয়েছে।", gender: "m", palette: ["#3B82F6", "#06B6D4"] },
];

function AvatarSketch({ gender, palette }: { gender: string; palette: string[] }) {
  const [c1, c2] = palette;
  const id = `g-${c1.slice(1)}-${c2.slice(1)}`;
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${id})`} />
      {gender === "f" ? (
        <g>
          {/* hair back */}
          <path d="M14 34 Q14 16 32 16 Q50 16 50 34 L50 46 Q50 40 46 40 L18 40 Q14 40 14 46 Z" fill="#1F1147" opacity="0.95" />
          {/* face */}
          <circle cx="32" cy="30" r="12" fill="#FBCFA8" />
          {/* hair front bangs */}
          <path d="M20 26 Q26 18 32 20 Q40 18 44 26 Q40 22 32 24 Q24 22 20 26 Z" fill="#1F1147" />
          {/* eyes */}
          <circle cx="28" cy="31" r="1.4" fill="#1F1147" />
          <circle cx="36" cy="31" r="1.4" fill="#1F1147" />
          {/* smile */}
          <path d="M28 36 Q32 39 36 36" stroke="#B23A6B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* earrings */}
          <circle cx="20.5" cy="33" r="1.2" fill="#FFD54A" />
          <circle cx="43.5" cy="33" r="1.2" fill="#FFD54A" />
          {/* shoulders/top */}
          <path d="M12 60 Q20 46 32 46 Q44 46 52 60 Z" fill="#FFFFFF" opacity="0.9" />
        </g>
      ) : (
        <g>
          {/* hair */}
          <path d="M18 26 Q20 14 32 14 Q44 14 46 26 Q42 22 32 22 Q22 22 18 26 Z" fill="#22223B" />
          {/* face */}
          <circle cx="32" cy="30" r="12" fill="#F2C29B" />
          {/* eyes */}
          <circle cx="28" cy="30" r="1.4" fill="#22223B" />
          <circle cx="36" cy="30" r="1.4" fill="#22223B" />
          {/* smile */}
          <path d="M28 35 Q32 38 36 35" stroke="#8B3A2B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* shirt collar */}
          <path d="M12 60 Q20 46 32 46 Q44 46 52 60 Z" fill="#FFFFFF" opacity="0.9" />
          <path d="M28 46 L32 52 L36 46 Z" fill={c1} />
        </g>
      )}
    </svg>
  );
}



function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    { label: "একাডেমিক প্রোগ্রাম", href: "#program" },
    { label: "ফ্রি ক্লাস", href: "#free" },
    { label: "বুক স্টোর", href: "#books" },
    { label: "শিক্ষক", href: "#teachers" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="MIU logo" className="h-10 w-10 rounded-full object-cover ring-2 ring-brand/10" />
          <span className="font-display font-extrabold text-brand text-xl tracking-tight">MIU</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          {nav.map(n => <a key={n.href} href={n.href} className="hover:text-brand-accent transition-colors">{n.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="tel:+8801700000000" className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-brand-accent">
            <Phone className="w-4 h-4" /> কল করো
          </a>
          <a href="/auth" className="inline-flex items-center rounded-full bg-gradient-brand text-brand-foreground px-4 sm:px-5 py-2 text-sm font-semibold shadow-soft hover:opacity-95 transition">লগ ইন</a>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-white px-4 py-3 space-y-2">
          {nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium">{n.label}</a>)}
        </div>
      )}
    </header>
  );
}

function HeroSlider() {
  const [i, setI] = useState(0);
  const [slides, setSlides] = useState<{ image_url: string; title?: string | null; link_url?: string | null }[]>([]);

  useEffect(() => {
    import("@/integrations/supabase/client").then(({ supabase }) => {
      supabase
        .from("hero_banners")
        .select("image_url,title,link_url,sort_order,is_active")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .then(({ data }) => {
          const rows = (data ?? []).filter((r: any) => r.image_url);
          if (rows.length) setSlides(rows);
          else setSlides([{ image_url: banner1 }, { image_url: banner2 }, { image_url: banner3 }]);
        });
    });
  }, []);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI(v => (v + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  if (!slides.length) {
    return <section className="relative w-full bg-brand aspect-[21/9]" />;
  }

  const go = (n: number) => setI((n + slides.length) % slides.length);

  return (
    <section className="relative w-full bg-brand block leading-none">
      <div className="relative w-full overflow-hidden aspect-[21/9]">
        <div className="flex h-full transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((s, idx) => {
            const img = <img src={s.image_url} alt={s.title ?? `banner ${idx + 1}`} className="w-full h-full flex-shrink-0 object-cover block" />;
            return s.link_url
              ? <a key={idx} href={s.link_url} className="w-full h-full flex-shrink-0 block">{img}</a>
              : <div key={idx} className="w-full h-full flex-shrink-0">{img}</div>;
          })}
        </div>
        {slides.length > 1 && (
          <>
            <button onClick={() => go(i - 1)} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full w-10 h-10 sm:w-12 sm:h-12 grid place-items-center shadow-soft">
              <ChevronLeft className="w-5 h-5 text-brand" />
            </button>
            <button onClick={() => go(i + 1)} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full w-10 h-10 sm:w-12 sm:h-12 grid place-items-center shadow-soft">
              <ChevronRight className="w-5 h-5 text-brand" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {slides.map((_, idx) => (
                <button key={idx} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-white" : "w-2 bg-white/60"}`} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}


function IntroSection() {
  const feats = [
    { icon: Video, label: "লাইভ ক্লাস", from: "oklch(0.62 0.22 25)", to: "oklch(0.5 0.24 15)" },
    { icon: FileText, label: "পরীক্ষা", from: "oklch(0.65 0.2 145)", to: "oklch(0.42 0.16 160)" },
    { icon: BookOpen, label: "ম্যাটেরিয়ালস", from: "oklch(0.68 0.18 65)", to: "oklch(0.5 0.2 40)" },
    { icon: GraduationCap, label: "বই", from: "oklch(0.6 0.22 300)", to: "oklch(0.4 0.2 285)" },
  ];
  return (
    <section className="relative bg-gradient-to-b from-brand-soft/40 to-background py-20">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand leading-tight">
          MIU, বাংলাদেশের ডিপ্লোমা শিক্ষার্থীদের <br className="hidden sm:block" />
          পড়াশোনার সবচেয়ে <span className="text-brand-accent">জনপ্রিয় প্ল্যাটফর্ম</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
          শুরু করো তোমার ডিপ্লোমা ইঞ্জিনিয়ারিং একাডেমিক পড়াশোনা এবং প্র্যাকটিক্যাল স্কিল ডেভেলপমেন্ট — MIU-এর সাথে!
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/auth" search={{ mode: "signup" } as any} className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-brand-foreground px-7 py-3 font-semibold shadow-elegant hover:opacity-95 transition">
            শুরু করো <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#free" className="inline-flex items-center gap-2 rounded-full border-2 border-brand/20 bg-white text-brand px-7 py-3 font-semibold hover:border-brand-accent transition">
            ফ্রি ক্লাস দেখো
          </a>
        </div>
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {feats.map(f => (
            <div key={f.label} className="group bg-white rounded-2xl p-5 shadow-soft border border-border hover:-translate-y-1 hover:shadow-elegant transition">
              <div
                className="w-14 h-14 rounded-2xl grid place-items-center mx-auto shadow-soft group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                style={{ backgroundImage: `linear-gradient(135deg, ${f.from}, ${f.to})` }}
              >
                <f.icon className="w-6 h-6 text-white" strokeWidth={2.2} />
              </div>
              <div className="mt-3 font-semibold text-brand">{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BooksSection() {
  const [items, setItems] = useState<any[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const navigate = (window as any); // just to keep TS quiet; we'll use Link imperatively via location
  useEffect(() => {
    import("@/integrations/supabase/client").then(async ({ supabase }) => {
      const { data } = await supabase.from("short_suggestions")
        .select("id,title,semester,description,cover_image_url,drive_file_id,login_required,is_active,sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .limit(8);
      setItems(data ?? []);
    });
  }, []);

  const fallbackCovers = [book1, book2, book3, book4];
  const display = items.length > 0 ? items : [
    { id: "d1", title: "১ম পর্ব", semester: "Short Suggestion", cover_image_url: book1, drive_file_id: null, login_required: true },
    { id: "d2", title: "২য় পর্ব", semester: "Short Suggestion", cover_image_url: book2, drive_file_id: null, login_required: true },
    { id: "d3", title: "৩য় পর্ব", semester: "Short Suggestion", cover_image_url: book3, drive_file_id: null, login_required: true },
    { id: "d4", title: "৪র্থ পর্ব", semester: "Short Suggestion", cover_image_url: book4, drive_file_id: null, login_required: true },
  ];

  async function handleDownload(item: any) {
    if (!item.drive_file_id) { window.location.href = "/auth"; return; }
    setBusyId(item.id);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        window.location.href = `/auth?redirect=${encodeURIComponent("/#books")}`;
        return;
      }
      const { getDownloadUrl } = await import("@/lib/drive.functions");
      const res: any = await getDownloadUrl({ data: { table: "short_suggestions", id: item.id } });
      window.location.href = res.url;
    } catch (e: any) {
      alert(e?.message ?? "Download failed");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section id="books" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand">আমাদের একাডেমিক <span className="text-brand-accent">Short Suggestion সমূহ</span></h2>
          <p className="mt-3 text-muted-foreground">প্রতিটি পর্বের গুরুত্বপূর্ণ প্রশ্ন-উত্তর ও শর্ট সাজেশন PDF আকারে ডাউনলোড করো — <span className="font-semibold text-brand">রেজিস্ট্রেশন বাধ্যতামূলক</span></p>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {display.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleDownload(b)}
              disabled={busyId === b.id}
              className="text-left group bg-white rounded-3xl border border-border shadow-soft hover:shadow-elegant hover:-translate-y-2 transition-all duration-500 overflow-hidden block disabled:opacity-70"
            >
              <div className="relative aspect-[4/3] bg-brand-soft/40 overflow-hidden">
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "repeating-linear-gradient(115deg, transparent 0 22px, rgba(255,255,255,0.6) 22px 24px)" }} />
                <img
                  src={b.cover_image_url || fallbackCovers[i % 4]}
                  alt={b.title}
                  loading="lazy"
                  width={800}
                  height={640}
                  className="relative w-full h-full object-contain p-4 group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-brand-accent text-white shadow">PDF</div>
                {b.login_required && <div className="absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-white/90 text-brand shadow">🔒 Login</div>}
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-muted-foreground">{b.semester ?? "Short Suggestion"}</div>
                  <div className="font-display font-bold text-brand text-base sm:text-lg leading-tight">{b.title}</div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent group-hover:gap-2 transition-all">
                  {busyId === b.id ? "..." : "ডাউনলোড"} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/auth" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-brand-foreground px-7 py-3 font-semibold shadow-elegant hover:opacity-95 transition">
            রেজিস্ট্রেশন করে সব সাজেশন পাও <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProgramSection() {
  return (
    <section id="program" className="py-20 bg-gradient-to-br from-brand-soft/50 via-background to-brand-soft/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block bg-white border border-brand-accent/30 text-brand-accent text-xs font-bold px-3 py-1 rounded-full">ACADEMIC PROGRAM 2026</div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand">
            ডিপ্লোমা ১ম-৮ম পর্বের <span className="text-brand-accent">পূর্ণাঙ্গ একাডেমিক প্রোগ্রাম</span>
          </h2>
          <p className="mt-3 text-muted-foreground">ভর্তি হতে তোমার পর্বটি সিলেক্ট করো</p>
        </div>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {semesters.map((s, i) => (
            <a
              key={s.n}
              href="#"
              className="group relative bg-white rounded-2xl p-5 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-2 transition-all duration-300 text-center overflow-hidden"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundImage: `linear-gradient(135deg, ${s.from}, ${s.to})` }}
              />
              <div className="relative">
                <div
                  className="w-16 h-16 mx-auto rounded-2xl grid place-items-center font-display font-extrabold text-2xl text-white shadow-elegant group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500"
                  style={{ backgroundImage: `linear-gradient(135deg, ${s.from}, ${s.to})` }}
                >
                  {s.n}
                </div>
                <div className="mt-3 font-semibold text-brand text-sm group-hover:text-white transition-colors duration-300">{s.label}</div>
                <div className="mt-1 text-[10px] font-semibold tracking-widest uppercase text-muted-foreground group-hover:text-white/85 transition-colors">Semester</div>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-brand-foreground px-7 py-3 font-semibold shadow-elegant hover:opacity-95 transition">
            এখনই ভর্তি হও <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function TeachersSection() {
  const loop = [...teachers, ...teachers];
  const palette = [
    ["oklch(0.62 0.22 25)", "oklch(0.45 0.22 15)"],
    ["oklch(0.68 0.18 60)", "oklch(0.5 0.2 40)"],
    ["oklch(0.65 0.2 150)", "oklch(0.42 0.16 165)"],
    ["oklch(0.65 0.2 195)", "oklch(0.42 0.18 220)"],
    ["oklch(0.6 0.22 258)", "oklch(0.36 0.18 268)"],
    ["oklch(0.6 0.22 300)", "oklch(0.38 0.2 290)"],
    ["oklch(0.62 0.22 340)", "oklch(0.42 0.22 355)"],
    ["oklch(0.72 0.18 100)", "oklch(0.5 0.18 120)"],
  ];
  return (
    <section id="teachers" className="py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand">প্রতিটি বিষয়ের <span className="text-brand-accent">একাধিক অভিজ্ঞ শিক্ষক</span></h2>
            <p className="mt-2 text-muted-foreground">BUET, RUET, CUET, KUET, DUET থেকে গ্রাজুয়েট অভিজ্ঞ ইঞ্জিনিয়াররা</p>
          </div>
          <a href="#" className="text-brand-accent font-semibold hover:underline">সবাইকে দেখো →</a>
        </div>
      </div>
      <div className="mt-10 relative group">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-5 w-max animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => {
            const [from, to] = palette[i % palette.length];
            return (
              <div key={i} className="w-64 shrink-0 bg-white rounded-2xl border border-border overflow-hidden text-center shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
                <div
                  className="w-full aspect-square grid place-items-center text-white font-display font-extrabold text-7xl"
                  style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
                >
                  {t.name.split(" ").pop()?.[0]}
                </div>
                <div className="p-4">
                  <div className="font-bold text-brand">{t.name}</div>
                  <div className="text-xs mt-1 inline-block bg-brand-soft text-brand-accent font-semibold px-2 py-0.5 rounded-full">{t.inst}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{t.exp}</div>
                  <div className="text-xs mt-1 text-brand/70">{t.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AISection() {
  return (
    <section className="py-20 bg-gradient-hero text-brand-foreground overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center relative">

        <div>
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur text-xs font-semibold px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> ডিপ্লোমা শিক্ষার্থীদের জন্য প্রথম AI Study Buddy
          </div>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
            AI ভিত্তিক লার্নিং <br /><span className="text-yellow-300">MIU Buddy</span>
          </h2>
          <p className="mt-4 text-brand-foreground/85 max-w-lg">
            ইলেকট্রিক্যাল, সিভিল, কম্পিউটার — যেকোনো ডিপ্লোমা সাবজেক্টের যেকোনো প্রশ্ন করো MIU AI-কে এবং পেয়ে যাও নিজের কাঙ্ক্ষিত উত্তর সেকেন্ডেই।
          </p>
          <a href="#" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-brand px-7 py-3 font-semibold shadow-elegant hover:opacity-95 transition">
            এখনই জিজ্ঞেস করো <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="relative">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-elegant">
            <div className="flex gap-2 mb-4">
              {["Physics", "Math", "Programming"].map(x => <span key={x} className="text-xs bg-white/20 px-3 py-1 rounded-full font-medium">{x}</span>)}
            </div>
            <div className="bg-white/95 text-foreground rounded-2xl p-4 text-sm shadow-soft">
              <div className="font-semibold text-brand">তুমি:</div>
              <div className="mt-1">Ohm's Law এর সংজ্ঞা আর একটা উদাহরণ দাও তো?</div>
            </div>
            <div className="mt-3 bg-gradient-brand text-brand-foreground rounded-2xl p-4 text-sm shadow-soft">
              <div className="font-semibold flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> MIU Buddy:</div>
              <div className="mt-1 leading-relaxed">নির্দিষ্ট তাপমাত্রায় কোনো পরিবাহীর দুই প্রান্তের বিভব পার্থক্য (V) এর মধ্য দিয়ে প্রবাহিত তড়িৎ প্রবাহের (I) সমানুপাতিক। V = IR ...</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FreeClassSection() {
  const classes = ["ডিপ্লোমা ১ম", "ডিপ্লোমা ৩য়", "ডিপ্লোমা ৫ম", "ডিপ্লোমা ৭ম"];
  const [active, setActive] = useState(0);
  return (
    <section id="free" className="py-20 bg-brand-soft/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-block bg-white border border-brand-accent/30 text-brand-accent text-xs font-bold px-3 py-1 rounded-full">ফ্রি ক্লাস</div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand">আমাদের সকল <span className="text-brand-accent">ফ্রি ক্লাসসমূহ</span></h2>
          <p className="mt-3 text-muted-foreground">ক্লাসের কোয়ালিটি সম্পর্কে ধারণা পেতে সম্পূর্ণ ফ্রিতে দেখে নিতে পারো কিছু ক্লাস</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {classes.map((c, i) => (
            <button key={c} onClick={() => setActive(i)} className={`px-5 py-2 rounded-full text-sm font-semibold transition ${active === i ? "bg-gradient-brand text-brand-foreground shadow-soft" : "bg-white text-brand border border-border hover:border-brand-accent"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {freeClasses.map((f, i) => (
            <a key={i} href="#" className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant hover:-translate-y-1 transition border border-border">
              <div className="relative aspect-video bg-gradient-brand grid place-items-center">
                <div className="w-14 h-14 rounded-full bg-white/95 grid place-items-center group-hover:scale-110 transition">
                  <Play className="w-6 h-6 text-brand-accent fill-brand-accent ml-0.5" />
                </div>
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">LIVE</div>
              </div>
              <div className="p-4">
                <div className="font-semibold text-brand leading-snug line-clamp-2">{f.title}</div>
                <div className="mt-2 text-xs text-muted-foreground"><span className="text-brand-accent font-semibold">{f.sub}</span> · {f.teacher}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const [perView, setPerView] = useState(4);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerView(4);
      else if (w >= 640) setPerView(3);
      else setPerView(2);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const maxIdx = Math.max(0, testimonials.length - perView);

  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i >= maxIdx ? 0 : i + 1)), 3500);
    return () => clearInterval(id);
  }, [maxIdx]);

  useEffect(() => { if (idx > maxIdx) setIdx(0); }, [maxIdx, idx]);

  const itemBasis = 100 / perView;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand">শিক্ষার্থীরা <span className="text-brand-accent">যা বলছে</span></h2>
          <p className="mt-3 text-muted-foreground">স্টুডেন্টদের ভালোবাসায় ডিপ্লোমা শিক্ষার্থীদের প্রিয় MIU</p>
        </div>

        <div className="mt-12 relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${idx * itemBasis}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="shrink-0 px-2 sm:px-3" style={{ flexBasis: `${itemBasis}%` }}>
                  <div className="bg-white rounded-2xl p-4 sm:p-6 border border-border shadow-soft h-full">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, k) => <Star key={k} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-500" />)}
                    </div>
                    <p className="mt-3 sm:mt-4 text-foreground/80 leading-relaxed text-xs sm:text-sm">"{t.quote}"</p>
                    <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-border flex items-center gap-2 sm:gap-3">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-brand grid place-items-center text-brand-foreground font-bold text-sm sm:text-base shrink-0">{t.name[0]}</div>
                      <div className="min-w-0">
                        <div className="font-bold text-brand text-xs sm:text-sm truncate">{t.name}</div>
                        <div className="text-[10px] sm:text-xs text-muted-foreground truncate">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: maxIdx + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === idx ? "w-6 bg-brand-accent" : "w-2 bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function JoinUsSection() {
  const items = [
    { label: "ইউটিউব চ্যানেল", cta: "ভিডিও দেখো", href: "#", icon: ytIcon.url },
    { label: "ফেসবুক গ্রুপ", cta: "যুক্ত হও", href: "#", icon: fbGroupIcon.url },
    { label: "ইনস্টাগ্রাম", cta: "ফলো করো", href: "#", icon: igmIcon.url },
    { label: "ফেসবুক পেজ", cta: "যুক্ত হও", href: "#", icon: fbIcon.url },
  ];
  return (
    <section className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm sm:text-base text-muted-foreground">আমাদের লাইভ ক্লাসগুলোতে অংশ নিতে এবং সবসময় আপডেটেড থাকতে,</p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-foreground">যুক্ত হও <span className="text-brand-accent">আমাদের সাথে</span></h2>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 gap-4 sm:gap-5">
          {items.map((it, i) => (
            <a
              key={i}
              href={it.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl bg-white border border-border p-3 sm:p-4 shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={it.icon}
                  alt={it.label}
                  className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0 transition-transform group-hover:scale-105"
                />
                <div className="font-bold text-sm sm:text-lg text-foreground truncate">{it.label}</div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs sm:text-sm text-foreground/80 whitespace-nowrap group-hover:border-brand-accent group-hover:text-brand-accent transition-colors">
                {it.cta} <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


function CTASection() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-hero rounded-3xl p-10 sm:p-14 text-center text-brand-foreground shadow-elegant relative overflow-hidden">
          <h3 className="text-2xl sm:text-4xl font-extrabold">এখনই যুক্ত হও MIU পরিবারে</h3>
          <p className="mt-3 text-brand-foreground/85 max-w-xl mx-auto">ডিপ্লোমা ইঞ্জিনিয়ারিং-এর সেরা প্রস্তুতির জন্য আজই ভর্তি হও আমাদের ২০২৬ একাডেমিক প্রোগ্রামে।</p>
          <a href="#" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-brand px-8 py-3 font-semibold shadow-elegant hover:opacity-95">ভর্তি হও <ArrowRight className="w-4 h-4" /></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socials = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Send, href: "#", label: "Telegram" },
  ];
  return (
    <footer className="bg-brand text-brand-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt="MIU" className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20" />
            <div>
              <div className="font-display font-extrabold text-xl">MIU</div>
              <div className="text-xs text-brand-foreground/70">Learn · Grow · Succeed</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-brand-foreground/75 leading-relaxed">
            বাংলাদেশের ডিপ্লোমা ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য পূর্ণাঙ্গ অনলাইন একাডেমিক প্ল্যাটফর্ম।
          </p>
        </div>
        <div>
          <div className="font-semibold mb-4">প্রোগ্রাম</div>
          <ul className="space-y-2 text-sm text-brand-foreground/75">
            <li><a href="#program" className="hover:text-white">একাডেমিক প্রোগ্রাম ২০২৬</a></li>
            <li><a href="#free" className="hover:text-white">ফ্রি ক্লাস</a></li>
            <li><a href="#books" className="hover:text-white">বুক স্টোর</a></li>
            <li><a href="#" className="hover:text-white">মডেল টেস্ট</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4">কোম্পানি</div>
          <ul className="space-y-2 text-sm text-brand-foreground/75">
            <li><a href="#" className="hover:text-white">আমাদের সম্পর্কে</a></li>
            <li><a href="#teachers" className="hover:text-white">শিক্ষকমণ্ডলী</a></li>
            <li><a href="#" className="hover:text-white">যোগাযোগ</a></li>
            <li><a href="#" className="hover:text-white">প্রাইভেসি পলিসি</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4">যোগাযোগ</div>
          <p className="text-sm text-brand-foreground/75">সাপোর্ট: +৮৮০ ১৭০০-০০০০০০</p>
          <p className="text-sm text-brand-foreground/75 mt-1">support@miu.edu.bd</p>
          <div className="mt-4 flex gap-2">
            {socials.map(s => (
              <a key={s.label} href={s.href} aria-label={s.label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition">
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-white/10 text-center text-xs text-brand-foreground/60">
        © {new Date().getFullYear()} MIU — Learn Grow Succeed. All rights reserved.
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSlider />
        <IntroSection />
        <BooksSection />
        <ProgramSection />
        <TeachersSection />
        <AISection />
        <FreeClassSection />
        <TestimonialsSection />
        <JoinUsSection />
        <CTASection />

      </main>
      <Footer />
    </div>
  );
}
