import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Phone, ChevronLeft, ChevronRight, Video, FileText, BookOpen, GraduationCap,
  Facebook, Youtube, Instagram, Send, Sparkles, Play, Star, ArrowRight, Menu, X
} from "lucide-react";
import logo from "@/assets/miu-logo.jpg";
const LOGO_SRC = "/assets/miu-logo-DnXq2mei.jpg";
import { useSiteSettings } from "@/hooks/use-site-settings";
import banner1 from "@/assets/hero-banner-1.jpg";
import banner2 from "@/assets/hero-banner-2.jpg";
import banner3 from "@/assets/hero-banner-3.jpg";
import book1 from "@/assets/book-1.jpg";
import book2 from "@/assets/book-2.jpg";
import book3 from "@/assets/book-3.jpg";
import book4 from "@/assets/book-4.jpg";

export const Route = createFileRoute("/")({ component: Home });

const banners = [banner1, banner2, banner3, banner1, banner2];

const semesters = [
  { n: "1st", label: "১ম পর্ব", slug: "1", from: "oklch(0.65 0.25 350)", to: "oklch(0.5 0.25 340)" },
  { n: "2nd", label: "২য় পর্ব", slug: "2", from: "oklch(0.7 0.2 45)", to: "oklch(0.55 0.25 35)" },
  { n: "3rd", label: "৩য় পর্ব", slug: "3", from: "oklch(0.85 0.2 90)", to: "oklch(0.7 0.25 75)" },
  { n: "4th", label: "৪র্থ পর্ব", slug: "4", from: "oklch(0.7 0.25 145)", to: "oklch(0.55 0.25 155)" },
  { n: "5th", label: "৫ম পর্ব", slug: "5", from: "oklch(0.75 0.2 185)", to: "oklch(0.6 0.25 195)" },
  { n: "6th", label: "৬ষ্ঠ পর্ব", slug: "6", from: "oklch(0.65 0.2 245)", to: "oklch(0.5 0.25 255)" },
  { n: "7th", label: "৭ম পর্ব", slug: "7", from: "oklch(0.6 0.2 275)", to: "oklch(0.45 0.25 285)" },
  { n: "8th", label: "৮ম পর্ব", slug: "8", from: "oklch(0.65 0.25 320)", to: "oklch(0.5 0.25 330)" },
];

const suggestions = [
  { title: "১ম পর্ব", subs: "Short Suggestion", cover: book1, pdf: "#" },
  { title: "২য় পর্ব", subs: "Short Suggestion", cover: book2, pdf: "#" },
  { title: "৩য় পর্ব", subs: "Short Suggestion", cover: book3, pdf: "#" },
  { title: "৪র্থ পর্ব", subs: "Short Suggestion", cover: book4, pdf: "#" },
];


type Teacher = { id: string; name: string; subject: string | null; designation: string | null; bio: string | null; photo_url: string | null; facebook_url: string | null; youtube_url: string | null; sort_order: number; };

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
  const uid = `${c1.slice(1)}-${c2.slice(1)}-${gender}`;
  const bgId = `bg-${uid}`;
  const faceId = `face-${uid}`;
  const hairId = `hair-${uid}`;
  const shirtId = `shirt-${uid}`;
  const shadowId = `sh-${uid}`;

  const skinLight = "#F6D2B3";
  const skinBase = "#E8B892";
  const skinShade = "#C99270";
  const hairDark = gender === "f" ? "#2A1B4A" : "#1B1B2E";
  const hairHi = gender === "f" ? "#4B2F7A" : "#3A3A55";

  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={bgId} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.95" />
          <stop offset="100%" stopColor={c2} />
        </radialGradient>
        <linearGradient id={faceId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={skinLight} />
          <stop offset="60%" stopColor={skinBase} />
          <stop offset="100%" stopColor={skinShade} />
        </linearGradient>
        <linearGradient id={hairId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hairHi} />
          <stop offset="100%" stopColor={hairDark} />
        </linearGradient>
        <linearGradient id={shirtId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E5E7EB" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* background */}
      <circle cx="40" cy="40" r="40" fill={`url(#${bgId})`} />
      <circle cx="40" cy="40" r="40" fill={`url(#${shadowId})`} />

      {gender === "f" ? (
        <g>
          {/* long hair back */}
          <path d="M14 44 Q12 22 26 16 Q40 10 54 18 Q68 26 66 46 L64 62 Q60 54 56 54 L24 54 Q20 54 16 62 Z" fill={`url(#${hairId})`} />
          {/* neck */}
          <path d="M34 46 L34 54 Q40 58 46 54 L46 46 Z" fill={skinShade} />
          {/* shirt */}
          <path d="M14 78 Q18 58 32 56 Q40 60 48 56 Q62 58 66 78 Z" fill={`url(#${shirtId})`} />
          <path d="M14 78 Q18 58 32 56 Q40 60 48 56 Q62 58 66 78 Z" fill={c1} opacity="0.35" />
          {/* face */}
          <ellipse cx="40" cy="36" rx="14" ry="16" fill={`url(#${faceId})`} />
          {/* cheek blush */}
          <ellipse cx="30" cy="41" rx="2.4" ry="1.6" fill="#F08A9B" opacity="0.55" />
          <ellipse cx="50" cy="41" rx="2.4" ry="1.6" fill="#F08A9B" opacity="0.55" />
          {/* front bangs */}
          <path d="M26 30 Q28 20 40 22 Q52 20 54 30 Q48 26 40 28 Q32 26 26 30 Z" fill={`url(#${hairId})`} />
          <path d="M25 32 Q30 40 27 46 Q23 42 25 32 Z" fill={hairDark} />
          <path d="M55 32 Q50 40 53 46 Q57 42 55 32 Z" fill={hairDark} />
          {/* eyebrows */}
          <path d="M32 32 Q35 30.5 38 32" stroke={hairDark} strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <path d="M42 32 Q45 30.5 48 32" stroke={hairDark} strokeWidth="1.1" fill="none" strokeLinecap="round" />
          {/* eyes */}
          <ellipse cx="35" cy="36" rx="1.6" ry="2" fill="#FFF" />
          <ellipse cx="45" cy="36" rx="1.6" ry="2" fill="#FFF" />
          <circle cx="35" cy="36.4" r="1.2" fill="#3B2A5A" />
          <circle cx="45" cy="36.4" r="1.2" fill="#3B2A5A" />
          <circle cx="35.4" cy="35.8" r="0.35" fill="#FFF" />
          <circle cx="45.4" cy="35.8" r="0.35" fill="#FFF" />
          {/* nose */}
          <path d="M40 38 Q39.4 41 40.6 42.4" stroke={skinShade} strokeWidth="0.7" fill="none" strokeLinecap="round" />
          {/* lips */}
          <path d="M36 45 Q40 47.5 44 45 Q40 46.4 36 45 Z" fill="#C94A6A" />
          <path d="M36 45 Q40 44 44 45" stroke="#8E2D48" strokeWidth="0.5" fill="none" />
          {/* earrings */}
          <circle cx="26" cy="40" r="1.1" fill="#FFD54A" />
          <circle cx="54" cy="40" r="1.1" fill="#FFD54A" />
        </g>
      ) : (
        <g>
          {/* neck */}
          <path d="M34 46 L34 54 Q40 58 46 54 L46 46 Z" fill={skinShade} />
          {/* shirt */}
          <path d="M14 78 Q18 58 32 56 Q40 60 48 56 Q62 58 66 78 Z" fill={`url(#${shirtId})`} />
          <path d="M28 56 L40 66 L52 56 L50 78 L30 78 Z" fill={c1} opacity="0.75" />
          <path d="M28 56 L40 62 L52 56" stroke="#FFF" strokeWidth="0.8" fill="none" />
          {/* face */}
          <ellipse cx="40" cy="36" rx="13.5" ry="15.5" fill={`url(#${faceId})`} />
          {/* hair - short side-swept */}
          <path d="M26 30 Q26 16 40 14 Q54 14 54 30 Q52 22 44 22 Q36 20 32 24 Q28 26 26 30 Z" fill={`url(#${hairId})`} />
          <path d="M26 30 Q30 24 40 24 Q50 24 54 30 Q48 26 40 27 Q32 26 26 30 Z" fill={hairDark} opacity="0.55" />
          {/* eyebrows */}
          <path d="M32 32 Q35 30.5 38 32" stroke={hairDark} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M42 32 Q45 30.5 48 32" stroke={hairDark} strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* eyes */}
          <ellipse cx="35" cy="36" rx="1.6" ry="1.9" fill="#FFF" />
          <ellipse cx="45" cy="36" rx="1.6" ry="1.9" fill="#FFF" />
          <circle cx="35" cy="36.3" r="1.15" fill="#2C1F1A" />
          <circle cx="45" cy="36.3" r="1.15" fill="#2C1F1A" />
          <circle cx="35.4" cy="35.8" r="0.32" fill="#FFF" />
          <circle cx="45.4" cy="35.8" r="0.32" fill="#FFF" />
          {/* nose */}
          <path d="M40 38 Q39.2 41.2 40.8 42.4" stroke={skinShade} strokeWidth="0.7" fill="none" strokeLinecap="round" />
          {/* mouth */}
          <path d="M36 45.5 Q40 47.5 44 45.5" stroke="#7A3220" strokeWidth="1" fill="none" strokeLinecap="round" />
          {/* cheek */}
          <ellipse cx="30" cy="41" rx="2" ry="1.3" fill="#E88B72" opacity="0.4" />
          <ellipse cx="50" cy="41" rx="2" ry="1.3" fill="#E88B72" opacity="0.4" />
        </g>
      )}
    </svg>
  );
}



function Header() {
  const [open, setOpen] = useState(false);
  const site = useSiteSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const nav = [
    { label: "একাডেমিক প্রোগ্রাম", href: "#program" },
    { label: "ফ্রি ক্লাস", href: "#free" },
    { label: "বুক স্টোর", href: "#books" },
    { label: "শিক্ষক", href: "#teachers" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          {mounted
            ? <img src={site.logo_url || LOGO_SRC} alt={`${site.brand_name} logo`} className="h-10 w-10 rounded-full object-cover ring-2 ring-brand/10" />
            : <img src={LOGO_SRC} alt="MIU logo" className="h-10 w-10 rounded-full object-cover ring-2 ring-brand/10" />}
          <span className="font-display font-extrabold text-brand text-xl tracking-tight">{mounted ? site.brand_name : "MIU"}</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          {nav.map(n => <a key={n.href} href={n.href} className="hover:text-brand-accent transition-colors">{n.label}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          {mounted && site.phone && (
            <a href={`tel:${site.phone}`} className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-brand-accent">
              <Phone className="w-4 h-4" /> কল করো
            </a>
          )}
          <Link to="/auth" search={{ mode: "signup", redirect: undefined } as any} className="inline-flex items-center rounded-full bg-gradient-brand text-brand-foreground px-4 sm:px-5 py-2 text-sm font-semibold shadow-soft hover:opacity-95 transition">
            {(mounted && site.cta_label) || "রেজিস্ট্রেশন করুন"}
          </Link>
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


const BANNER_CACHE_KEY = "hero_banners_cache_v1";

function readBannerCache(): any[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(BANNER_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : null;
  } catch { return null; }
}

function writeBannerCache(slides: any[]) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(BANNER_CACHE_KEY, JSON.stringify(slides)); } catch {}
}

function HeroSlider() {
  const [i, setI] = useState(0);
  const [slides, setSlides] = useState<{ id?: string; image_url: string; mobile_image_url?: string | null; title?: string | null; link_url?: string | null }[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const cached = readBannerCache();
    if (cached) setSlides(cached);

    import("@/integrations/supabase/client").then(({ supabase }) => {
      supabase
        .from("hero_banners")
        .select("id,title,link_url,sort_order,is_active,updated_at,image_url,mobile_image_url" as any)
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .then(({ data }) => {
          const rows = (data ?? []) as any[];
          if (rows.length) {
            const mapped = rows.map((r) => ({
              id: r.id,
              title: r.title,
              link_url: r.link_url,
              image_url: r.image_url || "",
              mobile_image_url: r.mobile_image_url || null,
            })).filter(s => s.image_url || s.mobile_image_url);
            setSlides(mapped);
            writeBannerCache(mapped);
          } else {
            // If no active banners in DB, use default ones
            setSlides([{ image_url: banner1 }, { image_url: banner2 }, { image_url: banner3 }]);
          }
        });
    });
  }, []);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI(v => (v + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, [slides.length]);

  const ratioClass = isDesktop ? "aspect-[21/9]" : "aspect-[16/9]";

  if (!slides.length) {
    return <section className={`relative w-full bg-brand ${ratioClass}`} />;
  }

  const go = (n: number) => setI((n + slides.length) % slides.length);

  return (
    <section className="relative w-full bg-brand block leading-none overflow-hidden touch-manipulation custom-scrollbar">
      <div className={`relative w-full overflow-hidden ${ratioClass}`}>
        <div className="flex h-full transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((s, idx) => {
            const src = !isDesktop && s.mobile_image_url ? s.mobile_image_url : s.image_url;
            const img = (
              <img 
                src={src} 
                alt={s.title ?? `banner ${idx + 1}`} 
                loading={idx === 0 ? "eager" : "lazy"} 
                decoding="async" 
                fetchPriority={idx === 0 ? "high" : "auto"} 
                className="w-full h-full flex-shrink-0 object-cover block" 
                width={isDesktop ? 1920 : 1080}
                height={isDesktop ? 822 : 607}
              />
            );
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
    { 
      icon: Video, 
      label: "লাইভ ক্লাস", 
      from: "oklch(0.6 0.25 25)", 
      to: "oklch(0.5 0.2 20)",
      accent: "#FF4D4D" 
    },
    { 
      icon: FileText, 
      label: "পরীক্ষা", 
      from: "oklch(0.65 0.25 150)", 
      to: "oklch(0.5 0.2 165)",
      accent: "#00D28A" 
    },
    { 
      icon: BookOpen, 
      label: "ম্যাটেরিয়ালস", 
      from: "oklch(0.85 0.2 90)", 
      to: "oklch(0.7 0.25 75)",
      accent: "#FFD700"
    },
    { 
      icon: GraduationCap, 
      label: "বই", 
      from: "oklch(0.6 0.25 300)", 
      to: "oklch(0.4 0.25 280)",
      accent: "#A855F7"
    },
  ];

  return (
    <section id="intro" className="relative bg-[#FAFAFA] py-12 sm:py-20 overflow-hidden custom-scrollbar">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-soft/30 rounded-full blur-[100px] -ml-40 -mb-40 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-2xl sm:text-5xl md:text-6xl font-extrabold text-brand leading-[1.2] sm:leading-[1.15]">
          MIU, ডিপ্লোমা শিক্ষার্থীদের <br className="hidden sm:block" />
          পড়াশোনার সবচেয়ে <span className="text-brand-accent relative inline-block">জনপ্রিয় প্ল্যাটফর্ম</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
          শুরু করো তোমার ডিপ্লোমা ইঞ্জিনিয়ারিং একাডেমিক পড়াশোনা এবং প্র্যাকটিক্যাল স্কিল ডেভেলপমেন্ট — MIU-এর সাথে!
        </p>
        
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
          <Link 
            to="/auth" 
            search={{ mode: "signup" } as any} 
            className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand text-brand-foreground px-8 py-4 sm:py-3.5 font-bold shadow-elegant hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto min-h-[54px]"
          >
            রেজিস্ট্রেশন করুন 
            <div className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
          <a 
            href="#free" 
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand/10 bg-white text-brand px-8 py-4 sm:py-3.5 font-bold hover:border-brand-accent hover:text-brand-accent hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto min-h-[54px]"
          >
            ফ্রি ক্লাস দেখো
          </a>
        </div>

        {/* Feature Grid - The requested "Four Buttons" update */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 max-w-5xl mx-auto px-4 sm:px-2">
          {feats.map(f => (
            <Link 
              key={f.label} 
              to="/auth"
              search={{ mode: "signup" } as any}
              className="group relative flex flex-col items-center p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] transition-all duration-500 hover:-translate-y-2 active:scale-95 overflow-hidden border border-white min-h-[160px] sm:min-h-0"
            >


              {/* Animated Glow on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-all duration-700 blur-[30px] z-0"
                style={{ backgroundColor: f.from }}
              />

              {/* Liquid Glass Base */}
              <div className="absolute inset-0 bg-white/70 backdrop-blur-xl rounded-[2rem] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 z-0" />
              
              {/* Symmetrical Colorful Borders */}
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-b-full transition-all duration-500 group-hover:w-24 group-hover:h-1.5 opacity-60"
                style={{ backgroundColor: f.accent }}
              />
              <div 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-t-full transition-all duration-500 group-hover:w-24 group-hover:h-1.5 opacity-60"
                style={{ backgroundColor: f.accent }}
              />

              <div className="relative z-10 flex flex-col items-center w-full">
                {/* Icon Container with Gradient Squircle */}
                <div 
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-[1rem] sm:rounded-[1.25rem] grid place-items-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 relative"
                  style={{ backgroundImage: `linear-gradient(135deg, ${f.from}, ${f.to})` }}
                >
                  <f.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  {/* Glossy overlay */}
                  <div className="absolute top-1 left-2 right-2 h-1/3 bg-white/20 rounded-t-2xl blur-[1px]" />
                </div>

                <div className="mt-5 flex flex-col items-center gap-2">
                  <div className="font-extrabold text-[#1a1a2e] text-lg sm:text-xl tracking-tight group-hover:text-brand-accent transition-colors">
                    {f.label}
                  </div>
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                    <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">Explore</span>
                    <ArrowRight className="w-3 h-3 text-brand-accent" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


function BooksSection() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    import("@/integrations/supabase/client").then(async ({ supabase }) => {
      // Show one cover per semester (1-4) — pick most recent published suggestion per semester
      const { data } = await (supabase as any).from("short_suggestions")
        .select("id,title,semester_num,cover_image_url,is_active,is_published,sort_order,department_id")
        .eq("is_active", true).eq("is_published", true)
        .order("sort_order", { ascending: true })
        .limit(100);
      setItems(data ?? []);
    });
  }, []);

  const fallbackCovers = [book1, book2, book3, book4];
  const semesterCards = [1, 2, 3, 4].map((n, i) => {
    // Look for any published suggestion for this semester
    const found = (items || []).find((it: any) => it.semester_num === n && it.cover_image_url);
    return {
      semester: n,
      label: ["১ম পর্ব", "২য় পর্ব", "৩য় পর্ব", "৪র্থ পর্ব"][i],
      cover: found?.cover_image_url || fallbackCovers[i],
    };
  });

  return (
    <section id="books" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand">আমাদের একাডেমিক <span className="text-brand-accent">Short Suggestion সমূহ</span></h2>
          <p className="mt-3 text-muted-foreground">প্রতিটি পর্বের subject-wise শর্ট সাজেশন PDF — <span className="font-semibold text-brand">রেজিস্ট্রেশন করে</span> নিজের ডিপার্টমেন্ট অনুযায়ী দেখো</p>
        </div>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {semesterCards.map((c) => (
            <Link
              key={c.semester}
              to="/suggestions/$semester"
              params={{ semester: String(c.semester) }}
              search={{ download: undefined, thanks: undefined } as any}
              className="text-left group bg-white rounded-3xl border border-border shadow-soft hover:shadow-elegant hover:-translate-y-2 transition-all duration-500 overflow-hidden block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={c.cover}
                  alt={`${c.label} সাজেশন`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-brand-accent text-white shadow">PDF</div>
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <div className="text-white/80 text-[11px] font-semibold">Short Suggestion</div>
                  <div className="text-white font-display font-extrabold text-base sm:text-lg">{c.label}</div>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="text-xs text-muted-foreground">বিস্তারিত দেখো</div>
                <span className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent group-hover:gap-2 transition-all">
                  ডাউনলোড <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/auth" search={{ mode: "signup", redirect: undefined } as any} className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-brand-foreground px-7 py-3 font-semibold shadow-elegant hover:opacity-95 transition">
            রেজিস্ট্রেশন করে সব সাজেশন পাও <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProgramSection() {
  return (
    <section id="program" className="relative py-24 sm:py-32 overflow-hidden bg-[#fafafa]">
      {/* Ambient Lighting & Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/p6.png')] opacity-[0.03] pointer-events-none" />
      
      {/* Perspective Grid Simulation */}
      <div 
        className="absolute bottom-0 inset-x-0 h-64 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent, white), 
            linear-gradient(90deg, #6366f1 1px, transparent 1px), 
            linear-gradient(#6366f1 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 40px 40px, 40px 40px',
          transform: 'perspective(500px) rotateX(60deg) scale(2)',
          transformOrigin: 'bottom'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center px-4 py-1 rounded-full bg-white/80 backdrop-blur-md border border-purple-200/50 shadow-sm mb-8">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-[#6366f1] uppercase whitespace-nowrap">
              • ACADEMIC PROGRAM 2026 •
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1a1a2e] leading-tight mb-6">
            ডিপ্লোমা ১ম-৮ম পর্বের <span className="text-[#6366f1]">পূর্ণাঙ্গ একাডেমিক প্রোগ্রাম</span>
          </h2>
          
          <div className="relative inline-block">
            <p className="text-[#6b7280] font-medium text-lg">ভর্তি হতে তোমার পরচি সিলেক্ট করো</p>
            <div className="mt-2 flex justify-center">
              <div className="w-10 h-1 bg-[#6366f1]/60 rounded-full" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-row sm:justify-center gap-3 sm:gap-4 px-4 sm:px-2">
          {semesters.map((s, i) => (
            <Link
              key={s.n}
              to="/semester/$semester"
              params={{ semester: s.slug }}
              className="group relative flex flex-col items-center p-4 sm:p-5 pt-6 sm:pt-8 rounded-[1.25rem] sm:rounded-[1.5rem] transition-all duration-500 ease-out hover:-translate-y-2 active:scale-95 border border-white/50"
            >
              {/* Animated Background Glow on Hover */}
              <div 
                className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-20 transition-all duration-700 blur-[30px] z-0"
                style={{ backgroundColor: s.from }}
              />

              {/* Premium Liquid Glass Base */}
              <div className="absolute inset-0 bg-white/80 backdrop-blur-xl rounded-[1.5rem] border border-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] group-hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 z-0" />


              <div className="relative z-10 flex flex-col items-center w-full">
                {/* Semester Badge matching image reference */}
                <div className="relative mb-6">
                  <div 
                    className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center font-display font-bold text-lg sm:text-xl text-white shadow-lg transition-transform duration-500 group-hover:scale-110 rounded-xl sm:rounded-2xl"
                    style={{ 
                      backgroundImage: `linear-gradient(135deg, ${s.from}, ${s.to})`,
                      boxShadow: `0 8px 20px -5px ${s.from}88`
                    }}
                  >
                    {s.n}
                    {/* Inner glossy highlight */}
                    <div className="absolute top-1 left-2 right-2 h-1/3 bg-white/20 rounded-t-full blur-[1px]" />
                  </div>
                </div>

                <div className="flex flex-col items-center text-center">
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#4b5563] mb-0.5 sm:mb-1">
                    Semester
                  </span>
                  <span className="text-[13px] sm:text-[15px] font-extrabold text-[#1f2937]">
                    {s.label}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link 
            to="/auth" 
            search={{ mode: "signup", redirect: undefined } as any}
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2e1065] to-[#7c3aed] px-8 py-3.5 font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
          >
            <span className="relative z-10 text-lg">এখনই ভর্তি হও</span>
            <div className="relative z-10 bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

function TeachersSection() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    supabase
      .from("teachers")
      .select("id, name, subject, designation, bio, photo_url, facebook_url, youtube_url, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .then(({ data }) => { if (data?.length) setTeachers(data); });
  }, []);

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

  // Duplicate list for seamless infinite marquee
  const loop = teachers.length > 0 ? [...teachers, ...teachers] : [];

  return (
    <section id="teachers" className="py-12 sm:py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand">প্রতিটি বিষয়ের <span className="text-brand-accent">একাধিক অভিজ্ঞ শিক্ষক</span></h2>
            <p className="mt-2 text-muted-foreground">BUET, RUET, CUET, KUET, DUET থেকে গ্রাজুয়েট অভিজ্ঞ ইঞ্জিনিয়াররা</p>
          </div>
          <a href="#teachers" className="text-brand-accent font-semibold hover:underline">সবাইকে দেখো →</a>
        </div>
      </div>
      {loop.length === 0 ? null : (
        <div className="mt-10 relative group">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex gap-3 sm:gap-5 w-max animate-marquee group-hover:[animation-play-state:paused]">
            {loop.map((t, i) => {
              const [from, to] = palette[i % palette.length];
              return (
                <div key={`${t.id}-${i}`} className="w-36 sm:w-64 shrink-0 bg-white rounded-xl sm:rounded-2xl border border-border overflow-hidden text-center shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
                  {t.photo_url ? (
                    <img src={t.photo_url} alt={t.name} className="w-full aspect-square object-cover" />
                  ) : (
                    <div
                      className="w-full aspect-square grid place-items-center text-white font-display font-extrabold text-7xl"
                      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
                    >
                      {(t.name || "?").trim().split(/\s+/).pop()?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <div className="p-4">
                    <div className="font-bold text-brand">{t.name}</div>
                    {t.designation && (
                      <div className="text-xs mt-1 inline-block bg-brand-soft text-brand-accent font-semibold px-2 py-0.5 rounded-full">{t.designation}</div>
                    )}
                    {t.subject && (
                      <div className="mt-2 text-sm text-muted-foreground">{t.subject}</div>
                    )}
                    {(t.facebook_url || t.youtube_url) && (
                      <div className="mt-2 flex justify-center gap-2">
                        {t.facebook_url && (
                          <a href={t.facebook_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 text-xs font-semibold hover:underline">FB</a>
                        )}
                        {t.youtube_url && (
                          <a href={t.youtube_url} target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-700 text-xs font-semibold hover:underline">YT</a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

function AISection() {
  const [activeTab, setActiveTab] = useState("Physics");
  
  return (
    <section className="py-12 sm:py-16 bg-[#050A2A] relative overflow-hidden group">
      {/* Premium Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#050A2A] via-[#07164A] to-[#050A2A]" />
        {/* Ambient Glows */}
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[150px] rounded-full" />
        
        {/* Decorative Patterns */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-[45%_55%] gap-16 items-center">
          
          {/* LEFT SIDE: Content */}
          <div className="text-left space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full animate-pop-in">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-cyan-100/90 text-[10px] sm:text-xs font-bold uppercase tracking-wider">AI Study Buddy</span>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-6xl font-extrabold text-white leading-[1.15] tracking-tight">
                AI ভিত্তিক লার্নিং <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 drop-shadow-sm">
                  MIU Buddy
                </span>
              </h2>
              <p className="text-lg text-blue-100/70 max-w-xl leading-relaxed font-medium">
                ইলেকট্রিক্যাল, সিভিল, কম্পিউটার — যেকোনো ডিপ্লোমা সাবজেক্টের যেকোনো প্রশ্ন করো MIU AI-কে এবং পেয়ে যাও নিজের কাঙ্ক্ষিত উত্তর সেকেন্ডেই।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: <Sparkles className="w-4 h-4" />, title: "দ্রুত ও নির্ভুল", desc: "সেকেন্ডের মধ্যে উত্তর" },
                { icon: <BookOpen className="w-4 h-4" />, title: "স্মার্ট ও প্রাসঙ্গিক", desc: "সহজ ব্যাখ্যা" },
                { icon: <Video className="w-4 h-4" />, title: "২৪/৭ সহায়তা", desc: "যেকোনো সময়" }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-row sm:flex-col items-center sm:items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 grid place-items-center text-cyan-400 shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-white leading-tight">{feature.title}</div>
                    <div className="text-[9px] text-blue-100/50 mt-0.5">{feature.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
              <a 
                href="/auth?mode=signup" 
                className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-white font-bold shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:-translate-y-1 transition-all duration-300 overflow-hidden text-sm sm:text-base"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                এখনই জিজ্ঞেস করো 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1,2,3].map(n => (
                    <div key={n} className="w-8 h-8 rounded-full border-2 border-[#050A2A] bg-indigo-500 grid place-items-center text-[10px] font-bold text-white">
                      {n === 1 ? 'M' : n === 2 ? 'I' : 'U'}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-blue-100/60">
                  <span className="font-bold text-white">৬০০০+</span> শিক্ষার্থী ইতিমধ্যে উপকৃত
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Visual Demonstration */}
          <div className="relative">
            {/* Main Glass Interface */}
            <div className="relative z-10 bg-white/5 backdrop-blur-3xl border border-white/15 rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] ring-1 ring-white/10 overflow-hidden">
              {/* Inner Glow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              
              {/* Tabs */}
              <div className="flex gap-2 mb-8 relative z-10 overflow-x-auto scrollbar-hide">
                {["Physics", "Math", "Programming"].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs px-5 py-2.5 rounded-full font-bold transition-all whitespace-nowrap ${
                      activeTab === tab 
                      ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-blue-400/30" 
                      : "bg-white/5 text-white/50 border border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Chat Content */}
              <div className="space-y-6 relative z-10">
                {/* User Message */}
                <div className="flex flex-col items-end animate-pop-in">
                  <div className="max-w-[85%] bg-white/95 backdrop-blur-sm text-brand p-3.5 sm:p-4 rounded-2xl rounded-tr-none shadow-soft border border-white/20">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[8px] font-bold text-blue-600">তুমি</div>
                      <div className="text-[9px] font-bold uppercase opacity-40">User</div>
                    </div>
                    <div className="text-xs sm:text-base font-medium leading-relaxed">Ohm's Law এর সংজ্ঞা আর একটা উদাহরণ দাও তো?</div>
                  </div>
                  <div className="text-[9px] text-white/30 mt-1 mr-1">10:30 AM</div>
                </div>

                {/* AI Response */}
                <div className="flex flex-col items-start animate-pop-in" style={{ animationDelay: '200ms' }}>
                  <div className="max-w-[90%] bg-indigo-950/40 backdrop-blur-xl p-5 rounded-3xl rounded-tl-none border border-blue-500/20 shadow-elegant relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
                    <div className="relative flex items-center gap-2 mb-3 text-cyan-400">
                      <div className="w-8 h-8 rounded-lg bg-cyan-400/20 border border-cyan-400/30 grid place-items-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider">MIU Buddy</span>
                    </div>
                    
                    <div className="relative space-y-4">
                      <p className="text-xs sm:text-base text-blue-50/90 leading-relaxed font-medium">
                        নিদিষ্ট তাপমাত্রায় কোনো পরিবাহীর দুই প্রান্তের বিভব পার্থক্য (V) এর মধ্য দিয়ে প্রবাহিত তড়িৎ প্রবাহের (I) সমানুপাতিক।
                        <br /><span className="text-[10px] sm:text-xs text-cyan-400/80 mt-1 block">গাণিতিকভবে, V = IR</span>
                      </p>
                      
                      <div className="bg-white/5 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10 backdrop-blur-sm">
                        <div className="grid grid-cols-2 gap-2 text-[9px] sm:text-[11px] text-blue-100/70 font-medium">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1 h-1 rounded-full bg-cyan-400" /> V = বিভব পার্থক্য (ভোল্ট)
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-1 h-1 rounded-full bg-cyan-400" /> I = তড়িৎ প্রবাহ (অ্যাম্পিয়ার)
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-1 h-1 rounded-full bg-cyan-400" /> R = প্রতিরোধ (ওহম)
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-[10px] font-medium text-cyan-400/60">
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '200ms' }} />
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '400ms' }} />
                        </div>
                        অন্য কিছু জানতে চাও?
                      </div>
                    </div>
                  </div>
                  <div className="text-[9px] text-white/30 mt-1 ml-1">10:31 AM</div>
                </div>
              </div>
            </div>

            {/* AI Mascot Floating foreground */}
            <div className="absolute -right-4 -bottom-4 w-28 h-28 sm:w-48 sm:h-48 z-20 animate-bounce pointer-events-none" style={{ animationDuration: '4s' }}>
              <div className="w-full h-full relative">
                {/* 3D-ish Glow effect */}
                <div className="absolute inset-0 bg-cyan-400/20 blur-2xl rounded-full scale-75" />
                
                {/* Stylized AI Mascot SVG */}
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl filter brightness-110">
                  <defs>
                    <linearGradient id="mascot-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                  </defs>
                  {/* Body */}
                  <circle cx="100" cy="100" r="70" fill="url(#mascot-grad)" opacity="0.9" />
                  <circle cx="100" cy="100" r="60" fill="white" opacity="0.1" />
                  {/* Eyes / Visor */}
                  <rect x="60" y="80" width="80" height="30" rx="15" fill="#050A2A" />
                  <circle cx="85" cy="95" r="6" fill="#22d3ee" className="animate-pulse" />
                  <circle cx="115" cy="95" r="6" fill="#22d3ee" className="animate-pulse" />
                  {/* Ears/Antennas */}
                  <path d="M60 60 L40 30" stroke="url(#mascot-grad)" strokeWidth="8" strokeLinecap="round" />
                  <path d="M140 60 L160 30" stroke="url(#mascot-grad)" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="40" cy="30" r="8" fill="#22d3ee" />
                  <circle cx="160" cy="30" r="8" fill="#22d3ee" />
                </svg>
              </div>
            </div>

            {/* Decorative Orbs & Particles */}
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-cyan-400/20 blur-2xl rounded-full animate-pulse" />
            <div className="absolute top-1/2 -right-10 w-16 h-16 bg-blue-500/20 blur-xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}


function FreeClassSection() {
  type FC = { id: string; title: string; subject: string | null; thumbnail_url: string | null; video_url: string | null };
  const [rows, setRows] = useState<FC[]>([]);
  useEffect(() => {
    import("@/integrations/supabase/client").then(({ supabase }) => {
      supabase
        .from("live_classes")
        .select("id,title,subject,thumbnail_url,video_url" as any)
        .eq("is_published", true)
        .eq("is_free", true)
        .limit(12)
        .then(({ data, error }) => {
          if (error) {
            console.error("Supabase live_classes fetch error:", error);
            return;
          }
          if (data && data.length > 0) {
            setRows(((data ?? []) as any[]).map(r => ({ 
              id: r.id, 
              title: r.title, 
              subject: r.subject, 
              thumbnail_url: r.thumbnail_url, 
              video_url: r.video_url 
            })));
          }
        });
    });
  }, []);

  return (
    <section id="free" className="py-20 bg-brand-soft/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-block bg-white border border-brand-accent/30 text-brand-accent text-xs font-bold px-3 py-1 rounded-full">ফ্রি ক্লাস</div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand">আমাদের সকল <span className="text-brand-accent">ফ্রি ক্লাসসমূহ</span></h2>
          <p className="mt-3 text-muted-foreground">ক্লাসের কোয়ালিটি সম্পর্কে ধারণা পেতে সম্পূর্ণ ফ্রিতে দেখে নিতে পারো কিছু ক্লাস</p>
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {(rows.length ? rows : freeClasses.map((f, i) => ({ id: String(i), title: f.title, subject: f.sub, thumbnail_url: null, video_url: null }))).map((f) => (
            <a key={f.id} href={f.video_url || "#"} target={f.video_url ? "_blank" : undefined} rel="noreferrer" className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant hover:-translate-y-1 transition border border-border">
              <div className="relative aspect-video bg-gradient-brand grid place-items-center overflow-hidden">
                {f.thumbnail_url ? (
                  <img src={f.thumbnail_url} alt={f.title} loading="lazy" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-white/95 grid place-items-center group-hover:scale-110 transition">
                    <Play className="w-6 h-6 text-brand-accent fill-brand-accent ml-0.5" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="font-semibold text-brand leading-snug line-clamp-2">{f.title}</div>
                {f.subject && <div className="mt-2 text-xs text-muted-foreground"><span className="text-brand-accent font-semibold">{f.subject}</span></div>}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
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

  const itemBasisPct = 100 / perView; // % of viewport (single copy)
  // Duplicate the list once so we can translate from 0 → -50% seamlessly.
  const loop = [...testimonials, ...testimonials];
  const duration = testimonials.length * 4; // seconds

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand">শিক্ষার্থীরা <span className="text-brand-accent">যা বলছে</span></h2>
          <p className="mt-3 text-muted-foreground">স্টুডেন্টদের ভালোবাসায় ডিপ্লোমা শিক্ষার্থীদের প্রিয় MIU</p>
        </div>

        <div className="mt-12 relative overflow-hidden group [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div
            className="flex w-max animate-testimonial-marquee group-hover:[animation-play-state:paused]"
            style={{ animationDuration: `${duration}s` }}
          >
            {loop.map((t, i) => (
              <div
                key={i}
                className="shrink-0 px-2 sm:px-3"
                style={{ width: `${itemBasisPct}vw`, maxWidth: `${itemBasisPct}%` }}
              >
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-border shadow-soft h-full">
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, k) => <Star key={k} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-500" />)}
                  </div>
                  <p className="mt-3 sm:mt-4 text-foreground/80 leading-relaxed text-xs sm:text-sm">"{t.quote}"</p>
                  <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-border flex items-center gap-2 sm:gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 ring-2 ring-white shadow-soft">
                      <AvatarSketch gender={t.gender} palette={t.palette} />
                    </div>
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
      </div>
    </section>
  );
}

function BrandIcon({ type }: { type: "yt" | "fb" | "ig" | "fbg" }) {
  if (type === "yt") {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" rx="12" fill="#FF0000" />
        <path d="M20 17 L34 24 L20 31 Z" fill="#fff" />
      </svg>
    );
  }
  if (type === "fb") {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" rx="12" fill="#1877F2" />
        <path d="M27 16h4v-5h-4c-3.3 0-6 2.7-6 6v3h-4v5h4v13h5V25h4l1-5h-5v-3c0-.6.4-1 1-1z" fill="#fff" />
      </svg>
    );
  }
  if (type === "fbg") {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect width="48" height="48" rx="12" fill="#1877F2" />
        <circle cx="18" cy="20" r="4" fill="#fff" />
        <circle cx="32" cy="20" r="4" fill="#fff" />
        <circle cx="24" cy="27" r="5" fill="#fff" />
        <path d="M11 36c1-4 4-6 7-6s6 2 7 6z" fill="#fff" />
        <path d="M23 36c1-4 4-6 7-6s6 2 7 6z" fill="#fff" />
        <path d="M15 38c1.5-5 5-7 9-7s7.5 2 9 7z" fill="#fff" />
      </svg>
    );
  }
  // Instagram
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full">
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="50%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#ig-grad)" />
      <rect x="12" y="12" width="24" height="24" rx="7" fill="none" stroke="#fff" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="5.5" fill="none" stroke="#fff" strokeWidth="2.5" />
      <circle cx="32" cy="16" r="1.7" fill="#fff" />
    </svg>
  );
}

function JoinUsSection() {
  const site = useSiteSettings();
  const fallback = { yt: "/icons/yt.png", fb: "/icons/fb.png", ig: "/icons/igm.png", fbg: "/icons/fb-group.svg" };
  const [icons, setIcons] = useState<{ yt: string; fb: string; ig: string; fbg: string }>(fallback);

  useEffect(() => {
    import("@/integrations/supabase/client").then(({ supabase }) => {
      supabase
        .from("site_settings")
        .select("value")
        .eq("key", "social_icons")
        .maybeSingle()
        .then(({ data }) => {
          if (data?.value && typeof data.value === "object") {
            setIcons({ ...fallback, ...(data.value as any) });
          }
        });
    });
  }, []);

  const items = [
    { label: "ইউটিউব চ্যানেল", cta: "ভিডিও দেখো", href: site.youtube || "#", icon: icons.yt },
    { label: "ফেসবুক গ্রুপ", cta: "যুক্ত হও", href: (site as any).facebook_group || site.facebook || "#", icon: icons.fbg },
    { label: "ইনস্টাগ্রাম", cta: "ফলো করো", href: site.instagram || "#", icon: icons.ig },
    { label: "ফেসবুক পেজ", cta: "যুক্ত হও", href: site.facebook || "#", icon: icons.fb },
  ];
  return (
    <section className="py-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm sm:text-base text-muted-foreground">আমাদের লাইভ ক্লাসগুলোতে অংশ নিতে এবং সবসময় আপডেটেড থাকতে,</p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-foreground">যুক্ত হও <span className="text-brand-accent">আমাদের সাথে</span></h2>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-5">
          {items.map((it, i) => (
            <a
              key={i}
              href={it.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-white border border-border p-3 sm:p-4 shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-all text-center sm:text-left"
            >
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 min-w-0">
                <img
                  src={it.icon}
                  alt={it.label}
                  loading="lazy"
                  className="w-10 h-10 sm:w-14 sm:h-14 object-contain shrink-0 transition-transform group-hover:scale-105"
                />
                <div className="font-bold text-xs sm:text-lg text-foreground truncate">{it.label}</div>
              </div>
              <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-border px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-sm text-foreground/80 whitespace-nowrap group-hover:border-brand-accent group-hover:text-brand-accent transition-colors">
                {it.cta} <ArrowRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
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
          <Link to="/auth" search={{ mode: "signup", redirect: undefined } as any} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-brand px-8 py-3 font-semibold shadow-elegant hover:opacity-95 transition-all active:scale-95">ভর্তি হও <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const site = useSiteSettings();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const socials = [
    { icon: Facebook, href: site.facebook, label: "Facebook" },
    { icon: Youtube, href: site.youtube, label: "YouTube" },
    { icon: Instagram, href: site.instagram, label: "Instagram" },
  ].filter((s) => s.href);
  return (
    <footer className="bg-brand text-brand-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            {mounted && site.logo_url
              ? <img src={site.logo_url} alt={site.brand_name} className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20" />
              : <img src={LOGO_SRC} alt={site.brand_name} className="h-10 w-10 rounded-full object-cover ring-2 ring-white/20" />}
            <div>
              <div className="font-display font-extrabold text-xl">{site.brand_name}</div>
              <div className="text-xs text-brand-foreground/70">{site.brand_subtitle}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-brand-foreground/75 leading-relaxed">{site.about}</p>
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
          {mounted && site.phone && <p className="text-sm text-brand-foreground/75 mt-1">সাপোর্ট: <a href={`tel:${site.phone}`} className="hover:text-white">{site.phone}</a></p>}
          {mounted && site.email && <p className="text-sm text-brand-foreground/75 mt-1"><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></p>}
          {mounted && site.address && <p className="text-sm text-brand-foreground/75 mt-1">{site.address}</p>}
          {socials.length > 0 && (
            <div className="mt-4 flex gap-2">
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center transition">
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-white/10 text-center text-xs text-brand-foreground/60">
        © {mounted ? new Date().getFullYear() : "2026"} {site.brand_name} — {site.brand_subtitle}. All rights reserved.
      </div>
    </footer>
  );
}


function Home() {
  return (
    <div className="min-h-screen bg-background scroll-smooth overflow-x-hidden">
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
