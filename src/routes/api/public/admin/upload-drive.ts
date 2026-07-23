import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const CATEGORIES = ["short_suggestions", "suggestions", "materials", "books", "live_classes"] as const;
type Category = typeof CATEGORIES[number];

const CATEGORY_FOLDER_NAMES: Record<Category, string> = {
  short_suggestions: "MIU - Short Suggestions",
  suggestions: "MIU - Suggestions",
  materials: "MIU - Materials",
  books: "MIU - Books",
  live_classes: "MIU - Live Classes",
};

function json(data: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
}

function createSupabaseFetch(supabaseKey: string): typeof fetch {
  return (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined,
    );
    if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    if (
      (supabaseKey.startsWith("sb_publishable_") || supabaseKey.startsWith("sb_secret_")) &&
      headers.get("Authorization") === `Bearer ${supabaseKey}`
    ) {
      headers.delete("Authorization");
    }
    headers.set("apikey", supabaseKey);
    return fetch(input, { ...init, headers });
  };
}

function getAuthedSupabase(request: Request) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase server configuration missing");

  const authHeader = request.headers.get("authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) throw new Error("Unauthorized");
  const token = authHeader.replace("Bearer ", "").trim();
  if (!token || token.split(".").length !== 3) throw new Error("Unauthorized");

  return createClient<Database>(url, key, {
    global: {
      fetch: createSupabaseFetch(key),
      headers: { Authorization: `Bearer ${token}` },
    },
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  });
}

async function ensureAdmin(request: Request) {
  const supabase = getAuthedSupabase(request);
  const authHeader = request.headers.get("authorization") ?? "";
  const token = authHeader.replace("Bearer ", "").trim();
  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData?.user?.id) throw new Error("Unauthorized");

  const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });
  if (roleError) throw new Error(roleError.message);
  if (!isAdmin) throw new Error("Forbidden");
}

async function getCategoryFolderId(category: Category): Promise<string> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: existing, error } = await supabaseAdmin
    .from("drive_folders")
    .select("folder_id")
    .eq("category", category)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (existing?.folder_id) return existing.folder_id;

  const { findOrCreateFolder } = await import("@/lib/drive.server");
  const rootId = await findOrCreateFolder("MIU Academy");
  const folderId = await findOrCreateFolder(CATEGORY_FOLDER_NAMES[category], rootId);
  const { error: upsertError } = await supabaseAdmin.from("drive_folders").upsert(
    {
      category,
      folder_id: folderId,
      folder_name: CATEGORY_FOLDER_NAMES[category],
      updated_at: new Date().toISOString(),
    },
    { onConflict: "category" },
  );
  if (upsertError) throw new Error(upsertError.message);
  return folderId;
}

export const Route = createFileRoute("/api/public/admin/upload-drive")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          await ensureAdmin(request);

          const formData = await request.formData();
          const category = String(formData.get("category") ?? "");
          const file = formData.get("file");

          if (!CATEGORIES.includes(category as Category)) {
            return json({ error: "Invalid upload category" }, { status: 400 });
          }
          if (!(file instanceof File)) {
            return json({ error: "File is required" }, { status: 400 });
          }
          if (file.size > 20 * 1024 * 1024) {
            return json({ error: "File must be less than 20MB" }, { status: 400 });
          }

          const { uploadToDrive, uploadToSupabaseFallback } = await import("@/lib/drive.server");
          const bytes = new Uint8Array(await file.arrayBuffer());
          
          let uploaded;
          try {
            const folderId = await getCategoryFolderId(category as Category);
            uploaded = await uploadToDrive({
              folderId,
              name: file.name,
              mimeType: file.type || "application/octet-stream",
              data: bytes,
            });
          } catch (driveError: any) {
            console.warn(`[Drive upload failed, falling back to Supabase] ${driveError.message}`);
            // Fallback to Supabase Storage
            uploaded = await uploadToSupabaseFallback({
              bucket: category,
              name: file.name,
              mimeType: file.type || "application/octet-stream",
              data: bytes,
            });
          }

          return json({
            drive_file_id: uploaded.id,
            original_filename: uploaded.name,
            file_size_kb: Math.round(uploaded.size / 1024),
            drive_mime_type: file.type || "application/octet-stream",
          });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Upload failed";
          const status = message === "Unauthorized" ? 401 : message === "Forbidden" ? 403 : 500;
          console.error(`[Drive upload] ${message}`);
          return json({ error: message }, { status });
        }
      },
    },
  },
});