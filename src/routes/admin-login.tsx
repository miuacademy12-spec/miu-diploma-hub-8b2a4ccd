import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, Mail, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/admin-login")({ component: Login });

function Login() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50 font-sans">
      <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-[#0b1638] via-[#0f1f4a] to-[#3b6bff] text-white">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-white grid place-items-center font-display font-black text-[#0f1f4a]">M</div>
          <div className="font-display font-bold text-lg">MIU Admin</div>
        </div>
        <div>
          <h1 className="text-4xl font-display font-bold leading-tight">Learn · Grow · Succeed</h1>
          <p className="mt-3 text-white/70 max-w-md">Diploma engineering-এর জন্য বাংলাদেশের সবচেয়ে সমৃদ্ধ অনলাইন একাডেমিক প্ল্যাটফর্মের admin panel-এ স্বাগতম।</p>
        </div>
        <div className="text-xs text-white/50">© 2026 MIU Diploma. All rights reserved.</div>
      </div>
      <div className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold text-[#0f1f4a]">Welcome back</h2>
            <p className="text-sm text-slate-500 mt-1">Admin credentials দিয়ে sign in করুন</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-500">Email</label>
              <div className="relative mt-1">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input defaultValue="admin@miu.edu.bd" className="w-full h-12 pl-10 pr-3 rounded-xl border border-slate-200 outline-none focus:border-[#3b6bff]" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-500">Password</label>
              <div className="relative mt-1">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="password" defaultValue="••••••••" className="w-full h-12 pl-10 pr-3 rounded-xl border border-slate-200 outline-none focus:border-[#3b6bff]" />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-slate-600"><input type="checkbox" defaultChecked /> Remember me</label>
              <a className="text-[#3b6bff] font-semibold">Forgot?</a>
            </div>
            <Link to="/admin" className="w-full h-12 rounded-xl bg-gradient-to-r from-[#3b6bff] to-[#132a63] text-white font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#3b6bff]/30 hover:brightness-110">
              Sign In <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="text-center text-xs text-slate-400 pt-2">Demo UI — কোনো credentials verify হবে না</div>
          </div>
        </div>
      </div>
    </div>
  );
}
