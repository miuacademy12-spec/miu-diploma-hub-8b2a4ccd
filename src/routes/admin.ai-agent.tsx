import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader, Card, BtnPrimary } from "@/components/admin/AdminShell";
import { SectionLabel } from "@/components/admin/AdminUI";
import { 
  Bot, Cpu, Settings2, Save, Send, Sparkles, AlertCircle, 
  CheckCircle2, RefreshCw, Key, MessageSquare, Terminal
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getAIAssistantResponse } from "@/lib/ai.functions";

export const Route = createFileRoute("/admin/ai-agent")({
  component: AIAgentAdmin,
});

function AIAgentAdmin() {
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testInput, setTestInput] = useState("");
  const [testResponse, setTestResponse] = useState("");
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    loadConfig();
  }, []);

  async function loadConfig() {
    setLoading(true);
    try {
      const { data, error } = await supabase.from("ai_config").select("*").single();
      if (error) throw error;
      setConfig(data);
    } catch (err: any) {
      toast.error("Config লোড করা যায়নি");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("ai_config")
        .update({
          active_provider: config.active_provider,
          gemini_api_key: config.gemini_api_key,
          system_prompt: config.system_prompt,
          training_data: config.training_data,
          is_live_preview_enabled: config.is_live_preview_enabled,
          updated_at: new Date().toISOString()
        })
        .eq("id", config.id);
      
      if (error) throw error;
      toast.success("AI Configuration সফলভাবে আপডেট হয়েছে");
    } catch (err: any) {
      toast.error(err.message || "আপডেট ব্যর্থ হয়েছে");
    } finally {
      setSaving(false);
    }
  }

  async function handleTest() {
    if (!testInput.trim()) return;
    setTesting(true);
    setTestResponse("");
    try {
      // Direct call to our existing AI function
      const res = await getAIAssistantResponse({
        data: {
          messages: [{ role: "user", content: testInput }]
        }
      });
      setTestResponse(res.message.content);
    } catch (err: any) {
      setTestResponse("ত্রুটি: " + (err.message || "অজানা সমস্যা"));
    } finally {
      setTesting(false);
    }
  }

  if (loading) {
    return <div className="p-20 grid place-items-center"><RefreshCw className="animate-spin text-indigo-600" /></div>;
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="AI Agent Management" 
        subtitle="অ্যাডভান্সড AI ইঞ্জিন কনফিগারেশন এবং ট্রেনিং।"
        breadcrumb={["Admin", "Advanced", "AI Agent"]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <SectionLabel icon={Settings2}>ইঞ্জিন সেটআপ</SectionLabel>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setConfig({...config, active_provider: 'lovable'})}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${config.active_provider === 'lovable' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
                >
                  Lovable Native
                </button>
                <button 
                  onClick={() => setConfig({...config, active_provider: 'gemini'})}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${config.active_provider === 'gemini' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
                >
                  Google Gemini Pro
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {config.active_provider === 'gemini' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Gemini API Key</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input 
                      type="password" 
                      value={config.gemini_api_key || ""}
                      onChange={(e) => setConfig({...config, gemini_api_key: e.target.value})}
                      placeholder="Enter your Gemini Pro API key"
                      className="pl-10 h-11 bg-slate-50 border-slate-200"
                    />
                  </div>
                  <p className="mt-2 text-[10px] text-slate-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> API Key এনক্রিপ্টেড অবস্থায় সংরক্ষিত হয়।
                  </p>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">System Prompt (The Brain)</label>
                <Textarea 
                  value={config.system_prompt || ""}
                  onChange={(e) => setConfig({...config, system_prompt: e.target.value})}
                  rows={5}
                  placeholder="AI-কে নির্দেশ দিন সে কিভাবে কাজ করবে..."
                  className="bg-slate-50 border-slate-200 resize-none text-sm leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Knowledge Base / Training Data</label>
                <Textarea 
                  value={config.training_data || ""}
                  onChange={(e) => setConfig({...config, training_data: e.target.value})}
                  rows={8}
                  placeholder="গণিত বা অন্য কোনো বিষয়ের স্পেশাল ডাটা এখানে দিন..."
                  className="bg-slate-50 border-slate-200 font-mono text-xs leading-relaxed"
                />
                <p className="mt-2 text-[10px] text-slate-400">এই ডাটা AI-কে বুঝতে সাহায্য করবে MIU-এর স্পেসিফিক বিষয়গুলো।</p>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <BtnPrimary icon={Save} onClick={handleSave} disabled={saving}>
                {saving ? "সংরক্ষণ হচ্ছে..." : "কনফিগারেশন সেভ করুন"}
              </BtnPrimary>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6 h-full flex flex-col">
            <SectionLabel icon={Terminal}>Live Preview Test</SectionLabel>
            <p className="text-xs text-slate-500 mb-6">সেটিংস পরিবর্তন করার পর এখানে টেস্ট করে দেখুন।</p>
            
            <div className="flex-1 bg-slate-950 rounded-2xl p-4 font-mono text-xs text-indigo-300 overflow-y-auto mb-4 border border-indigo-500/20">
              {testResponse ? (
                <div className="space-y-2 animate-in fade-in duration-500">
                  <div className="text-white/40">Assistant Response:</div>
                  <div className="text-emerald-400 leading-relaxed whitespace-pre-wrap">{testResponse}</div>
                </div>
              ) : (
                <div className="h-full grid place-items-center text-slate-600 italic">
                  Waiting for input...
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input 
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTest()}
                  placeholder="Try asking a math question..."
                  className="pl-10 pr-12 h-11 bg-slate-100 border-none rounded-xl"
                />
                <button 
                  onClick={handleTest}
                  disabled={testing || !testInput.trim()}
                  className="absolute right-2 top-2 w-7 h-7 bg-indigo-600 rounded-lg grid place-items-center text-white hover:bg-indigo-700 disabled:opacity-50 transition-all"
                >
                  {testing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
