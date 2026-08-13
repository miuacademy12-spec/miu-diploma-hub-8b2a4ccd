import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Video, FileText, GraduationCap, CheckCircle2, Sparkles, ArrowLeft } from "lucide-react";

const SEMESTERS: Record<string, {
  slug: string; n: string; label: string; bn: string; from: string; to: string;
  tagline: string; description: string;
  subjects: string[]; features: { icon: "book" | "video" | "file" | "cap"; title: string; desc: string }[];
}> = {
  "1": { slug: "1", n: "1st", label: "১ম পর্ব", bn: "প্রথম পর্ব", from: "oklch(0.62 0.22 25)", to: "oklch(0.45 0.22 15)",
    tagline: "ডিপ্লোমা যাত্রার শুরু — মজবুত ভিত্তি গড়ে তোলো",
    description: "প্রথম পর্বে তোমাদের একাডেমিক ভিত্তি তৈরি হবে। MIU-এর অভিজ্ঞ শিক্ষকদের সাথে প্রতিটি বিষয় সহজভাবে বুঝে সেমিস্টার পরীক্ষায় সর্বোচ্চ ফলাফল অর্জন করো।",
    subjects: ["বাংলা-১", "ইংরেজি-১", "গণিত-১", "পদার্থবিজ্ঞান-১", "রসায়ন-১", "ইঞ্জিনিয়ারিং ড্রয়িং", "বেসিক ওয়ার্কশপ প্র্যাকটিস", "কমিউনিকেটিভ ইংলিশ"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "2": { slug: "2", n: "2nd", label: "২য় পর্ব", bn: "দ্বিতীয় পর্ব", from: "oklch(0.68 0.18 60)", to: "oklch(0.5 0.2 40)",
    tagline: "ভিত্তির উপর দক্ষতার প্রথম ধাপ",
    description: "২য় পর্বে বিষয়গুলো আরও গভীর হবে। MIU-এর সিলেবাস-ভিত্তিক ক্লাস আর নিয়মিত মডেল টেস্ট তোমাকে সাফল্যের পথে এগিয়ে রাখবে।",
    subjects: ["বাংলা-২", "ইংরেজি-২", "গণিত-২", "পদার্থবিজ্ঞান-২", "রসায়ন-২", "কম্পিউটার অ্যাপ্লিকেশন", "ইঞ্জিনিয়ারিং ম্যাটেরিয়ালস", "ফিজিক্যাল এডুকেশন"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "3": { slug: "3", n: "3rd", label: "৩য় পর্ব", bn: "তৃতীয় পর্ব", from: "oklch(0.72 0.18 100)", to: "oklch(0.5 0.18 120)",
    tagline: "টেকনোলজি-স্পেসিফিক বিষয়ের গুরুত্বপূর্ণ পর্ব",
    description: "৩য় পর্ব থেকে তোমার টেকনোলজি অনুযায়ী কোর সাবজেক্ট শুরু হবে। প্রতিটি বিষয়ের জন্য এক্সপার্ট শিক্ষকদের গাইডলাইনে সহজেই A+ নিশ্চিত করো।",
    subjects: ["গণিত-৩", "সোশ্যাল সায়েন্স", "টেকনোলজি কোর সাবজেক্ট-১", "টেকনোলজি কোর সাবজেক্ট-২", "ইলেকট্রিক্যাল সার্কিটস", "ইঞ্জিনিয়ারিং মেকানিক্স", "কম্পিউটার প্রোগ্রামিং", "ল্যাব প্র্যাকটিস"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "4": { slug: "4", n: "4th", label: "৪র্থ পর্ব", bn: "চতুর্থ পর্ব", from: "oklch(0.65 0.2 150)", to: "oklch(0.42 0.16 165)",
    tagline: "কোর টেকনিক্যাল স্কিলের বিস্তার",
    description: "৪র্থ পর্বে প্র্যাকটিক্যাল স্কিল আর টেকনিক্যাল থিওরি একসাথে চলবে। MIU-এর ল্যাব-ভিত্তিক ব্যাখ্যা আর সমস্যা সমাধানের কৌশল তোমাকে দক্ষ করে তুলবে।",
    subjects: ["গণিত-৪", "টেকনোলজি কোর সাবজেক্ট-৩", "টেকনোলজি কোর সাবজেক্ট-৪", "ইলেকট্রনিক্স ডিভাইসেস", "থার্মোডাইনামিক্স", "ডেটা স্ট্রাকচার", "সার্ভেয়িং", "প্র্যাকটিক্যাল ল্যাব"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "5": { slug: "5", n: "5th", label: "৫ম পর্ব", bn: "পঞ্চম পর্ব", from: "oklch(0.65 0.2 195)", to: "oklch(0.42 0.18 220)",
    tagline: "অ্যাডভান্সড টেকনিক্যাল লেভেল",
    description: "৫ম পর্বে অ্যাডভান্সড সাবজেক্টে গভীর জ্ঞান অর্জনের সময়। MIU-এর সিনিয়র শিক্ষকদের সাথে জটিল টপিকগুলোও হবে সহজ।",
    subjects: ["ম্যানেজমেন্ট", "টেকনোলজি কোর সাবজেক্ট-৫", "টেকনোলজি কোর সাবজেক্ট-৬", "মাইক্রোপ্রসেসর", "স্ট্রাকচারাল ডিজাইন", "ডাটাবেস ম্যানেজমেন্ট", "কন্ট্রোল সিস্টেম", "ইন্ডাস্ট্রিয়াল ভিজিট"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "6": { slug: "6", n: "6th", label: "৬ষ্ঠ পর্ব", bn: "ষষ্ঠ পর্ব", from: "oklch(0.6 0.22 258)", to: "oklch(0.36 0.18 268)",
    tagline: "স্পেশালাইজেশন ও প্রজেক্ট-বেইজড লার্নিং",
    description: "৬ষ্ঠ পর্বে তোমার টেকনোলজির বিশেষায়িত বিষয়ে গভীরতা বাড়াও। বাস্তব প্রজেক্ট ও কেস স্টাডির মাধ্যমে ইন্ডাস্ট্রির জন্য প্রস্তুত হও।",
    subjects: ["এন্টারপ্রেনিয়রশিপ", "টেকনোলজি স্পেসিয়ালাইজেশন-১", "টেকনোলজি স্পেসিয়ালাইজেশন-২", "পাওয়ার সিস্টেম", "সফটওয়্যার ইঞ্জিনিয়ারিং", "ট্রান্সপোর্টেশন ইঞ্জিনিয়ারিং", "প্রজেক্ট ওয়ার্ক", "ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "7": { slug: "7", n: "7th", label: "৭ম পর্ব", bn: "সপ্তম পর্ব", from: "oklch(0.6 0.22 300)", to: "oklch(0.38 0.2 290)",
    tagline: "ক্যারিয়ার ফোকাসড অ্যাডভান্সড টপিকস",
    description: "৭ম পর্বে ইন্ডাস্ট্রি-স্ট্যান্ডার্ড কনসেপ্ট ও অ্যাডভান্সড টুল শিখো। MIU তোমাকে চাকরি ও উচ্চ শিক্ষার জন্য প্রস্তুত করে তুলবে।",
    subjects: ["প্রফেশনাল এথিক্স", "অ্যাডভান্সড টেকনোলজি সাবজেক্ট-১", "অ্যাডভান্সড টেকনোলজি সাবজেক্ট-২", "নেটওয়ার্কিং", "রিনিউয়েবল এনার্জি", "কনস্ট্রাকশন ম্যানেজমেন্ট", "ক্যাপস্টোন প্রজেক্ট-১", "সেমিনার"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "গুরুত্বপূর্ণ প্রশ্ন-উত্তর সেমিস্টার প্রস্তুতির জন্য" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "মডেল টেস্ট", desc: "প্রতি সপ্তাহে অনলাইন মডেল টেস্ট ও পরীক্ষা" },
    ]},
  "8": { slug: "8", n: "8th", label: "৮ম পর্ব", bn: "অষ্টম পর্ব", from: "oklch(0.62 0.22 340)", to: "oklch(0.42 0.22 355)",
    tagline: "ডিপ্লোমার চূড়ান্ত ধাপ — সফল ক্যারিয়ারের শুরু",
    description: "৮ম পর্ব ডিপ্লোমার সর্বশেষ ও সবচেয়ে গুরুত্বপূর্ণ ধাপ। MIU-এর সাথে চূড়ান্ত প্রজেক্ট, ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট আর চাকরি-প্রস্তুতির সম্পূর্ণ গাইডলাইন পাও।",
    subjects: ["ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট", "অ্যাডভান্সড টেকনোলজি সাবজেক্ট-৩", "অ্যাডভান্সড টেকনোলজি সাবজেক্ট-৪", "ক্যাপস্টোন প্রজেক্ট-২", "ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট", "জব প্লেসমেন্ট প্রিপারেশন", "ভাইভা প্রস্তুতি", "ফাইনাল থিসিস"],
    features: [
      { icon: "video", title: "লাইভ ও রেকর্ডেড ক্লাস", desc: "প্রতিটি টপিকের বিস্তারিত ভিডিও ক্লাস" },
      { icon: "file", title: "শর্ট সাজেশন PDF", desc: "চূড়ান্ত সেমিস্টার প্রস্তুতির জন্য বিশেষ সাজেশন" },
      { icon: "book", title: "সম্পূর্ণ লেকচার শীট", desc: "প্রতিটি চ্যাপ্টারের নোট ও practice sheet" },
      { icon: "cap", title: "জব প্লেসমেন্ট গাইড", desc: "চাকরি ও উচ্চশিক্ষার জন্য প্রস্তুতি" },
    ]},
};

export const Route = createFileRoute("/semester/$semester")({
  loader: ({ params }) => {
    const data = SEMESTERS[params.semester];
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.label} — MIU Academy` },
      { name: "description", content: loaderData.tagline },
    ] : [{ title: "Semester — MIU Academy" }, { name: "robots", content: "noindex" }],
  }),
  component: SemesterPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center bg-background px-4">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-brand">পর্ব পাওয়া যায়নি</h1>
        <Link to="/" className="mt-4 inline-flex items-center gap-2 text-brand-accent font-semibold"><ArrowLeft className="w-4 h-4" /> হোমে ফিরে যাও</Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-screen grid place-items-center bg-background px-4">
      <p className="text-muted-foreground">কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।</p>
    </div>
  ),
});

const ICONS = { book: BookOpen, video: Video, file: FileText, cap: GraduationCap };

function SemesterPage() {
  const s = Route.useLoaderData() as (typeof SEMESTERS)[keyof typeof SEMESTERS];
  const gradient = `linear-gradient(135deg, ${s.from}, ${s.to})`;

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-brand">
            <ArrowLeft className="w-4 h-4" /> হোমে ফিরে যাও
          </Link>
          <div className="text-sm font-semibold text-muted-foreground hidden sm:block">MIU Academy</div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundImage: gradient }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.25),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-white">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/25 rounded-full px-3 py-1 text-xs font-bold tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> ACADEMIC PROGRAM 2026
          </div>
          <div className="mt-4 grid sm:grid-cols-[auto_1fr] items-center gap-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-white/15 backdrop-blur border border-white/30 grid place-items-center font-display font-extrabold text-3xl sm:text-5xl shadow-elegant">
              {s.n}
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{s.bn} <span className="opacity-80">({s.label})</span></h1>
              <p className="mt-3 text-white/90 text-base sm:text-lg max-w-2xl">{s.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-white/90 text-sm sm:text-base leading-relaxed">{s.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#enroll" className="inline-flex items-center gap-2 rounded-full bg-white text-brand px-6 py-3 font-bold shadow-elegant hover:opacity-95 transition">
              এখনই ভর্তি হও <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#subjects" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur px-6 py-3 font-semibold hover:bg-white/20 transition">
              সাবজেক্ট দেখো
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-br from-brand-soft/40 via-background to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand">{s.label}-এ <span className="text-brand-accent">যা যা পাবে</span></h2>
            <p className="mt-3 text-muted-foreground">প্রতিটি পর্বের জন্য সাজানো সম্পূর্ণ প্যাকেজ</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {s.features.map((f, i) => {
              const Icon = ICONS[f.icon];
              return (
                <div key={i} className="group bg-white rounded-2xl p-6 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
                  <div className="w-14 h-14 rounded-2xl grid place-items-center text-white shadow-elegant group-hover:scale-110 transition-transform" style={{ backgroundImage: gradient }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="mt-4 font-bold text-brand text-lg">{f.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand">{s.label}-এর <span className="text-brand-accent">সাবজেক্ট সমূহ</span></h2>
            <p className="mt-3 text-muted-foreground">প্রতিটি বিষয়ের জন্য সম্পূর্ণ কোর্স ও শিটের সুবিধা</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            {s.subjects.map((sub, i) => (
              <div key={i} className="flex items-center gap-3 bg-white rounded-xl border border-border p-4 hover:border-brand-accent/50 hover:shadow-soft transition-all">
                <div className="w-9 h-9 rounded-lg grid place-items-center text-white shrink-0" style={{ backgroundImage: gradient }}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="font-semibold text-foreground">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other semesters */}
      <section className="py-16 bg-brand-soft/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h3 className="text-xl sm:text-2xl font-extrabold text-brand text-center">অন্যান্য পর্ব ঘুরে দেখো</h3>
          <div className="mt-8 grid grid-cols-4 sm:grid-cols-8 gap-3">
            {Object.values(SEMESTERS).map((other) => {
              const active = other.slug === s.slug;
              return (
                <Link
                  key={other.slug}
                  to="/semester/$semester"
                  params={{ semester: other.slug }}
                  className={`group rounded-xl p-3 text-center border transition-all ${active ? "border-transparent text-white shadow-elegant" : "bg-white border-border hover:shadow-soft hover:-translate-y-0.5"}`}
                  style={active ? { backgroundImage: `linear-gradient(135deg, ${other.from}, ${other.to})` } : undefined}
                >
                  <div className="font-display font-extrabold text-lg">{other.n}</div>
                  <div className={`text-xs mt-0.5 ${active ? "text-white/90" : "text-muted-foreground"}`}>{other.label}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="enroll" className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 text-white shadow-elegant" style={{ backgroundImage: gradient }}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(255,255,255,.25),transparent_60%)]" />
            <div className="relative text-center">
              <h3 className="text-2xl sm:text-3xl font-extrabold">এখনই {s.label}-এ ভর্তি হও</h3>
              <p className="mt-2 text-white/90">সম্পূর্ণ প্যাকেজে থাকছে লাইভ ক্লাস, রেকর্ডিং, শিট, মডেল টেস্ট আর ২৪/৭ সাপোর্ট।</p>
              <Link to="/auth" search={{ mode: "signup", redirect: undefined } as any} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-brand px-7 py-3 font-bold shadow-elegant hover:opacity-95 transition">
                রেজিস্ট্রেশন করো <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
