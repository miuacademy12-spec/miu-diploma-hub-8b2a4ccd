import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { PageHeader, BtnGhost, Card } from "@/components/admin/AdminShell";
import { adminGetDriveStats } from "@/lib/drive.functions";
import {
  HardDrive,
  CheckCircle2,
  AlertCircle,
  FileText,
  Folder,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Zap,
  Database,
  Loader2,
  Cloud,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/drive")({ component: DriveAdminPage });

function DriveAdminPage() {
  const getStats = useServerFn(adminGetDriveStats);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  async function loadData() {
    setLoading(true);
    try {
      const res = await getStats();
      setData(res);
    } catch (err: any) {
      toast.error(err?.message || "Google Drive তথ্য লোড করা যায়নি");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  const account = data?.account;
  const isConnected = account?.connected ?? false;
  const quota = account?.storageQuota;
  const user = account?.user;
  const files = data?.files ?? [];

  const limitGB = quota?.limit ? (quota.limit / (1024 * 1024 * 1024)).toFixed(1) : "15.0";
  const usageGB = quota?.usage ? (quota.usage / (1024 * 1024 * 1024)).toFixed(2) : "0.00";
  const usagePercent = quota?.limit ? Math.min(100, Math.round((quota.usage / quota.limit) * 100)) : 0;

  const folderCategories = [
    { title: "MIU - Short Suggestions", desc: "শর্ট সাজেশন ও PDF ফাইলসমূহ", color: "from-blue-500 to-indigo-600", icon: FileText },
    { title: "MIU - Materials", desc: "ক্লাস নোট, সলিউশন ও লেকচার শিট", color: "from-emerald-500 to-teal-600", icon: Folder },
    { title: "MIU - Books", desc: "ডিপ্লোমা ই-বুক ও টেক্সটবুক", color: "from-amber-500 to-orange-600", icon: HardDrive },
    { title: "MIU - Live Classes", desc: "লাইভ ক্লাস ফাইল ও ভিডিও", color: "from-purple-500 to-pink-600", icon: Cloud },
  ];

  return (
    <div>
      <PageHeader
        title="Google Drive Status & Cloud Storage"
        subtitle="MIU Academy-এর সমস্ত ক্লাস ফাইল, PDF ও ম্যাটেরিয়ালসের গুগল ড্রাইভ লাইভ মেট্রিক্স"
        breadcrumb={["Admin", "Cloud Storage", "Drive Status"]}
        actions={
          <BtnGhost onClick={loadData}>
            <RefreshCw className={`w-4 h-4 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            <span>রিফ্রেশ ডাটা</span>
          </BtnGhost>
        }
      />

      {/* Main Connection Status Banner */}
      <div
        className="relative mb-6 rounded-3xl p-6 text-white overflow-hidden shadow-xl"
        style={{ background: isConnected ? "linear-gradient(135deg, oklch(0.28 0.13 265) 0%, oklch(0.42 0.2 262) 100%)" : "linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)" }}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur border border-white/20 grid place-items-center shrink-0 shadow-lg">
              {isConnected ? <CheckCircle2 className="w-8 h-8 text-emerald-400" /> : <AlertCircle className="w-8 h-8 text-yellow-300" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black">{isConnected ? "Google Drive কানেক্টেড ও সক্রিয়" : "Google Drive কানেক্ট করা নেই"}</h2>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${isConnected ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : "bg-yellow-500/20 text-yellow-200 border border-yellow-400/40"}`}>
                  {isConnected ? "Active OAuth Token" : "Missing Token"}
                </span>
              </div>
              <p className="text-xs md:text-sm text-white/80 mt-1">
                {isConnected
                  ? `কানেক্টেড অ্যাকাউন্ট: ${user?.displayName || "Google Account"} (${user?.emailAddress || "Authorized"})`
                  : account?.error || ".env ফাইলে GOOGLE_DRIVE_ACCESS_TOKEN যুক্ত করুন।"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="px-3 py-2 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Supabase Free Tier Protected
            </div>
          </div>
        </div>
      </div>

      {/* Quota & Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Drive Storage Progress */}
        <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-sm">গুগল ড্রাইভ মোট স্টোরেজ ব্যবহার</h3>
            </div>
            <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
              {usageGB} GB / {limitGB} GB ({usagePercent}%)
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden my-3 p-0.5 border border-slate-200">
            <div
              className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600"
              style={{ width: `${Math.max(3, usagePercent)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>ব্যবহৃত স্থান: {usageGB} GB</span>
            <span>অবশিষ্ট স্থান: {(Number(limitGB) - Number(usageGB)).toFixed(2)} GB</span>
          </div>
        </div>

        {/* Supabase Protection Card */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border border-emerald-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm mb-1">
              <Database className="w-4 h-4 text-emerald-600" /> Supabase Storage Saver
            </div>
            <div className="text-2xl font-black text-emerald-950 mt-1">0 MB Used</div>
            <p className="text-xs text-emerald-700 mt-1">
              সুপাবেসের ফ্রি ৫০০ এমবি লিমিট নিরাপদ রাখতে সমস্ত ফাইল ড্রাইভে সেভ হচ্ছে।
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-200/60 text-[11px] font-bold text-emerald-700 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" /> High Performance Cloud Drive Active
          </div>
        </div>
      </div>

      {/* Category Folders Grid */}
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
        <Folder className="w-4 h-4 text-blue-600" /> গুগল ড্রাইভ ডিরেক্টরি ফোল্ডারের তালিকা
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {folderCategories.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.color} grid place-items-center text-white shrink-0 shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-xs truncate">{f.title}</h4>
                  <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">Drive Sync</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-1">{f.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Uploaded Files Table */}
      <Card>
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-violet-600" /> গুগল ড্রাইভে আপলোডকৃত সাম্প্রতিক ফাইলসমূহ
          </div>
          <div className="text-xs text-slate-500">{files.length} files listed</div>
        </div>

        {loading ? (
          <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-blue-600" /></div>
        ) : files.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            {isConnected ? "এখনো কোনো ফাইল ড্রাইভে আপলোড করা হয়নি।" : "গুগল ড্রাইভ টোকেন যুক্ত করার পর ফাইল তালিকা এখানে দেখা যাবে।"}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 bg-slate-50">
                  <th className="px-4 py-3">ফাইলের নাম</th>
                  <th className="px-4 py-3">ধরন (MIME)</th>
                  <th className="px-4 py-3">আকার</th>
                  <th className="px-4 py-3">আপলোড তারিখ</th>
                  <th className="px-4 py-3 text-right">ড্রাইভ লিংক</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {files.map((f: any) => (
                  <tr key={f.id} className="hover:bg-slate-50/60 transition">
                    <td className="px-4 py-3 font-medium text-slate-800 max-w-xs truncate">{f.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{f.mimeType || "—"}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {f.size ? `${(f.size / 1024).toFixed(1)} KB` : "—"}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {f.createdTime ? new Date(f.createdTime).toLocaleDateString("bn-BD") : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {f.webViewLink ? (
                        <a
                          href={f.webViewLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg transition"
                        >
                          <span>ড্রাইভে দেখুন</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
