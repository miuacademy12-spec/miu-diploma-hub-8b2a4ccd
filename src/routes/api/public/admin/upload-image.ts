import { createFileRoute } from "@tanstack/react-router";

const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE_MB = 5;

function json(data: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
}

async function ensureAdmin(request: Request) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const authHeader = request.headers.get("authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) throw new Error("Unauthorized");
  const token = authHeader.replace("Bearer ", "").trim();
  if (!token || token.split(".").length !== 3) throw new Error("Unauthorized");

  const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token);
  if (userError || !userData?.user?.id) throw new Error("Unauthorized");

  const { data: isAdmin, error: roleError } = await supabaseAdmin.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });
  if (roleError) throw new Error(roleError.message);
  if (!isAdmin) throw new Error("Forbidden");
}

export const Route = createFileRoute("/api/public/admin/upload-image")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          await ensureAdmin(request);

          const formData = await request.formData();
          const bucket = String(formData.get("bucket") ?? "teacher-photos");
          const file = formData.get("file");

          if (!(file instanceof File)) {
            return json({ error: "File is required" }, { status: 400 });
          }
          if (file.size > MAX_SIZE_MB * 1024 * 1024) {
            return json({ error: `Image must be less than ${MAX_SIZE_MB}MB` }, { status: 400 });
          }
          if (!ALLOWED_MIME.includes(file.type)) {
            return json({ error: "Only JPEG, PNG, WebP, or GIF images are allowed" }, { status: 400 });
          }

          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          // Ensure bucket exists and is public
          try {
            const { data: buckets } = await supabaseAdmin.storage.listBuckets();
            const exists = buckets?.some((b) => b.name === bucket);
            if (!exists) {
              await supabaseAdmin.storage.createBucket(bucket, {
                public: true,
                fileSizeLimit: MAX_SIZE_MB * 1024 * 1024,
                allowedMimeTypes: ALLOWED_MIME,
              });
            }
          } catch (_) {
            // Bucket may already exist — continue
          }

          // Unique filename preserving extension
          const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
          const sanitized = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
          const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}-${sanitized}`;
          const bytes = new Uint8Array(await file.arrayBuffer());

          const { data, error } = await supabaseAdmin.storage
            .from(bucket)
            .upload(uniqueName, bytes, {
              contentType: file.type,
              upsert: false,
            });

          if (error) {
            throw new Error(`Storage upload failed: ${error.message}`);
          }

          // Get public URL
          const { data: urlData } = supabaseAdmin.storage
            .from(bucket)
            .getPublicUrl(data.path);

          return json({
            url: urlData.publicUrl,
            path: `${bucket}/${data.path}`,
            size_kb: Math.round(file.size / 1024),
          });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Upload failed";
          const status =
            message === "Unauthorized" ? 401 :
            message === "Forbidden" ? 403 : 500;
          console.error(`[Image upload] ${message}`);
          return json({ error: message }, { status });
        }
      },
    },
  },
});
