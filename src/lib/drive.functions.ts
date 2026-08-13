import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

const CATEGORIES = ["short_suggestions", "materials", "books", "live_classes"] as const;
type Category = typeof CATEGORIES[number];

const CATEGORY_FOLDER_NAMES: Record<Category, string> = {
  short_suggestions: "MIU - Short Suggestions",
  materials: "MIU - Materials",
  books: "MIU - Books",
  live_classes: "MIU - Live Classes",
};

async function ensureAdmin(supabase: any, userId: string) {
  const { data } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (!data) throw new Error("Forbidden: admin only");
}

const heroBannerInput = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().nullable().optional(),
  image_url: z.string().trim().min(1),
  mobile_image_url: z.string().trim().nullable().optional(),
  sort_order: z.number().int().min(0).optional(),
  is_active: z.boolean().optional(),
});

async function getCategoryFolderId(category: Category): Promise<string> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: existing } = await supabaseAdmin.from("drive_folders").select("folder_id").eq("category", category).maybeSingle();
  if (existing?.folder_id) return existing.folder_id;
  const { findOrCreateFolder } = await import("./drive.server");
  const rootId = await findOrCreateFolder("MIU Academy");
  const folderId = await findOrCreateFolder(CATEGORY_FOLDER_NAMES[category], rootId);
  await supabaseAdmin.from("drive_folders").upsert({
    category,
    folder_id: folderId,
    folder_name: CATEGORY_FOLDER_NAMES[category],
    updated_at: new Date().toISOString(),
  }, { onConflict: "category" });
  return folderId;
}

// Upload PDF/doc — admin only
export const adminUploadDriveFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => {
    if (!(data instanceof FormData)) throw new Error("FormData required");
    const category = String(data.get("category") ?? "");
    const file = data.get("file");
    if (!CATEGORIES.includes(category as Category)) throw new Error("Invalid category");
    if (!(file instanceof File)) throw new Error("File required");
    return { category: category as Category, file };
  })
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { uploadToDrive, uploadToSupabaseFallback } = await import("./drive.server");
    const bytes = new Uint8Array(await data.file.arrayBuffer());
    let uploaded;
    try {
      const folderId = await getCategoryFolderId(data.category);
      uploaded = await uploadToDrive({
        folderId,
        name: data.file.name,
        mimeType: data.file.type || "application/octet-stream",
        data: bytes,
      });
    } catch (driveError: any) {
      console.warn(`[Drive upload failed, falling back to Supabase] ${driveError.message}`);
      uploaded = await uploadToSupabaseFallback({
        bucket: data.category,
        name: data.file.name,
        mimeType: data.file.type || "application/octet-stream",
        data: bytes,
      });
    }
    return {
      drive_file_id: uploaded.id,
      original_filename: uploaded.name,
      file_size_kb: Math.round(uploaded.size / 1024),
      drive_mime_type: data.file.type || "application/octet-stream",
    };
  });

export const adminListHeroBanners = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("hero_banners")
      .select("id,title,image_url,mobile_image_url,sort_order,is_active" as any)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const adminSaveHeroBanner = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => heroBannerInput.parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = {
      title: data.title || null,
      image_url: data.image_url,
      mobile_image_url: data.mobile_image_url || null,
      sort_order: data.sort_order ?? 0,
      is_active: data.is_active ?? true,
    };

    const query = data.id
      ? supabaseAdmin.from("hero_banners").update(payload).eq("id", data.id).select("id").single()
      : supabaseAdmin.from("hero_banners").insert(payload).select("id").single();

    const { data: saved, error } = await query;
    if (error) throw new Error(error.message);
    return saved;
  });

export const adminToggleHeroBanner = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    id: z.string().uuid(),
    is_active: z.boolean(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("hero_banners")
      .update({ is_active: data.is_active })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminDeleteHeroBanner = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("hero_banners").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminReorderHeroBanners = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    first: z.object({ id: z.string().uuid(), sort_order: z.number().int() }),
    second: z.object({ id: z.string().uuid(), sort_order: z.number().int() }),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [{ error: firstError }, { error: secondError }] = await Promise.all([
      supabaseAdmin.from("hero_banners").update({ sort_order: data.first.sort_order }).eq("id", data.first.id),
      supabaseAdmin.from("hero_banners").update({ sort_order: data.second.sort_order }).eq("id", data.second.id),
    ]);
    if (firstError || secondError) throw new Error(firstError?.message ?? secondError?.message ?? "Reorder failed");
    return { ok: true };
  });

// Student-facing: mint a short-lived signed download URL (requires login)
export const getDownloadUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    table: z.enum(["short_suggestions", "materials"]),
    id: z.string().uuid(),
  }).parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from(data.table)
      .select("drive_file_id, original_filename, title, is_active")
      .eq("id", data.id)
      .maybeSingle();
    if (error || !row || !row.is_active || !row.drive_file_id) throw new Error("File unavailable");

    const { createHmac } = await import("node:crypto");
    const secret = (import.meta as any).env.SSR ? process.env['DOWNLOAD_URL_SIGNING_SECRET']! : '';
    const exp = Math.floor(Date.now() / 1000) + 300; // 5 minutes
    const filename = (row.original_filename || row.title || "download") as string;
    const payload = `${row.drive_file_id}.${exp}.${filename}`;
    const sig = createHmac("sha256", secret).update(payload).digest("hex");
    const url = `/api/public/download?f=${encodeURIComponent(row.drive_file_id as string)}&e=${exp}&n=${encodeURIComponent(filename)}&s=${sig}`;
    return { url };
  });

export const adminGetDriveStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { getDriveAccountInfo, getDriveFilesList } = await import("./drive.server");
    const [account, filesRes] = await Promise.all([
      getDriveAccountInfo(),
      getDriveFilesList(),
    ]);
    return {
      account,
      files: filesRes.files,
    };
  });

