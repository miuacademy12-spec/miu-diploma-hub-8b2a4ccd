import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHeader, Card } from "@/components/admin/AdminShell";
import { supabase } from "@/integrations/supabase/client";
import { FileText, Video, Image as ImageIcon, Loader2, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/admin/media")({ component: Media });

type Row = {
  id: string; file_name: string; file_url: string; file_type: string | null;
  file_size_kb: number | null; folder: string | null; created_at: string;
};

function iconFor(t: string | null) {
  if (!t) return FileText;
  if (t.startsWith("image")) return ImageIcon;
  if (t.startsWith("video")) return Video;
  return FileText;
}

function Media() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from("media_library").select("*").order("created_at", { ascending: false }).limit(200);
      setRows((data ?? []) as any);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <PageHeader
        title="Media Library"
        subtitle={`${rows.length} uploaded file`}
        breadcrumb={["Admin", "Publishing", "Media"]}
      />
      {loading ? (
        <div className="p-16 grid place-items-center"><Loader2 className="w-6 h-6 animate-spin text-[oklch(0.6_0.22_258)]" /></div>
      ) : rows.length === 0 ? (
        <Card className="p-16 text-center text-slate-500 text-sm">
          এখনও কোনো media file নেই। Materials / Books upload করলে এখানে auto index হবে।
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {rows.map((r) => {
            const I = iconFor(r.file_type);
            const isImage = r.file_type?.startsWith("image");
            return (
              <Card key={r.id} className="p-3 hover:shadow-md transition group">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 grid place-items-center overflow-hidden">
                  {isImage ? <img src={r.file_url} alt={r.file_name} className="w-full h-full object-cover" /> : <I className="w-8 h-8 text-slate-400" />}
                </div>
                <div className="text-xs font-medium truncate mt-2 text-slate-700">{r.file_name}</div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-[10px] text-slate-400">{r.file_size_kb ? `${r.file_size_kb} KB` : ""}</div>
                  <a href={r.file_url} target="_blank" rel="noreferrer" className="text-[oklch(0.6_0.22_258)] opacity-0 group-hover:opacity-100 transition"><ExternalLink className="w-3 h-3" /></a>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
