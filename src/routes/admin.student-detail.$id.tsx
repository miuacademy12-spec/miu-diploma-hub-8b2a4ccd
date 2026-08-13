import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader, Card, BtnGhost } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { 
  User, Mail, Phone, Building2, Hash, Layers, CalendarDays, 
  ArrowLeft, Loader2, ShieldCheck, GraduationCap, MapPin, 
  CheckCircle2, Clock, BookOpen, FileText, Smartphone, Camera, X
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/student-detail/$id")({
  component: StudentDetail,
});

function StudentDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<any>(null);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      // Fetch profile
      const { data: profile, error: pError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", id)
        .single();

      if (pError) throw pError;
      setStudent(profile);

      // Fetch enrollments
      const { data: enr, error: eError } = await supabase
        .from("enrollments")
        .select("*, batch:batches(name, semester)")
        .eq("user_id", id);
      
      if (!eError) setEnrollments(enr || []);
    } catch (err: any) {
      toast.error(err.message || "তথ্য লোড করা যায়নি");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[400px] grid place-items-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">শিক্ষার্থীর তথ্য লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="p-8 text-center">
        <div className="max-w-md mx-auto p-12 bg-white rounded-3xl border border-slate-200 shadow-soft">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">শিক্ষার্থী পাওয়া যায়নি</h2>
          <p className="text-slate-500 mb-6">এই ID দিয়ে কোনো প্রোফাইল ডাটাবেসে নেই।</p>
          <BtnGhost icon={ArrowLeft} onClick={() => navigate({ to: "/admin/students" })}>তালিকায় ফিরে যান</BtnGhost>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate({ to: "/admin/students" })}
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 grid place-items-center text-slate-500 hover:text-slate-800 hover:border-slate-300 transition shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-800">{student.full_name}</h1>
          <div className="flex items-center gap-3 text-sm text-slate-500 mt-0.5">
            <span className="inline-flex items-center gap-1"><Smartphone className="w-3.5 h-3.5" /> {student.phone}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="inline-flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> {student.polytechnic_name}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-elegant">
          <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md grid place-items-center text-3xl font-black border border-white/30 overflow-hidden">
                {student.photo_url ? (
                  <img src={student.photo_url} alt={student.full_name} className="w-full h-full object-cover" />
                ) : (
                  student.full_name?.[0]?.toUpperCase() || "S"
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold">{student.full_name}</h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold backdrop-blur-sm">
                    Roll: {student.roll_number}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold backdrop-blur-sm">
                    Board: {student.board_roll}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 border border-emerald-400/30 text-emerald-100 text-xs font-semibold backdrop-blur-sm">
                    {student.current_semester}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <DetailItem icon={User} label="পুরো নাম" value={student.full_name} />
            <DetailItem icon={Mail} label="ইমেইল এড্রেস" value={student.email} />
            <DetailItem icon={Phone} label="ফোন নম্বর" value={student.phone} />
            <DetailItem icon={Building2} label="পলিটেকনিক" value={student.polytechnic_name} />
            <DetailItem icon={MapPin} label="পলিটেকনিক টাইপ" value={student.polytechnic_type === "government" ? "সরকারি" : "বেসরকারি"} />
            <DetailItem icon={Layers} label="ডিপার্টমেন্ট/টেকনোলজি" value={student.technology} />
            <DetailItem icon={Hash} label="ক্লাস রোল" value={student.roll_number} />
            <DetailItem icon={GraduationCap} label="বোর্ড রোল" value={student.board_roll} />
            <DetailItem icon={CalendarDays} label="রেজিস্ট্রেশন তারিখ" value={student.created_at ? new Date(student.created_at).toLocaleString("bn-BD") : "—"} />
            <DetailItem icon={ShieldCheck} label="Account ID" value={student.id} className="font-mono text-[10px]" />
            {student.photo_url && (
              <div className="md:col-span-2 mt-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                  <Camera className="w-3 h-3" /> প্রোফাইল ছবি (Full View)
                </div>
                <div className="max-w-xs rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                  <img src={student.photo_url} alt="Profile Full" className="w-full h-auto" />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="p-6 shadow-soft">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-500" />
              ভর্তি তথ্য (Enrollments)
            </h3>
            {enrollments.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="w-10 h-10 text-slate-200 mx-auto mb-2" />
                <p className="text-sm text-slate-400">এখনো কোনো কোর্সে ভর্তি হয়নি।</p>
              </div>
            ) : (
              <div className="space-y-3">
                {enrollments.map((e) => (
                  <div key={e.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="font-bold text-slate-800 text-sm">{e.batch?.name || "Premium Batch"}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{e.batch?.semester || "N/A"} • {new Date(e.enrolled_at).toLocaleDateString("bn-BD")}</div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${e.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                        {e.status?.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-slate-700">৳{e.amount_paid}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6 bg-indigo-50 border-indigo-100">
            <h3 className="text-sm font-bold text-indigo-900 mb-2">কুইক একশন</h3>
            <div className="grid grid-cols-1 gap-2">
              <button className="w-full h-10 rounded-xl bg-white border border-indigo-200 text-indigo-700 text-xs font-bold hover:bg-indigo-100 transition shadow-sm flex items-center justify-center gap-2">
                <Mail className="w-3.5 h-3.5" /> ইমেইল পাঠান
              </button>
              <button className="w-full h-10 rounded-xl bg-white border border-indigo-200 text-indigo-700 text-xs font-bold hover:bg-indigo-100 transition shadow-sm flex items-center justify-center gap-2">
                <Smartphone className="w-3.5 h-3.5" /> SMS পাঠান
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon: Icon, label, value, className = "" }: { icon: any; label: string; value: any; className?: string }) {
  return (
    <div className="space-y-1.5">
      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
        <Icon className="w-3 h-3" /> {label}
      </div>
      <div className={`text-slate-800 font-semibold ${className}`}>{value || "—"}</div>
    </div>
  );
}

function AlertCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}
