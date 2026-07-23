// Server-only Google Drive helper (called from server functions / routes)
const GATEWAY = "https://connector-gateway.lovable.dev/google_drive";

export function isGoogleDriveConfigured(): boolean {
  const lovable = process.env.LOVABLE_API_KEY;
  const drive = process.env.GOOGLE_DRIVE_API_KEY;
  const token = process.env.GOOGLE_DRIVE_ACCESS_TOKEN;
  return Boolean((lovable && drive) || token);
}

function driveHeaders() {
  const lovable = process.env.LOVABLE_API_KEY;
  const drive = process.env.GOOGLE_DRIVE_API_KEY;
  const token = process.env.GOOGLE_DRIVE_ACCESS_TOKEN;

  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  if (lovable && drive) {
    return {
      Authorization: `Bearer ${lovable}`,
      "X-Connection-Api-Key": drive,
    };
  }
  throw new Error("Google Drive কানেক্ট করা নেই! Supabase ফ্রি স্টোরেজ খালি রাখতে .env ফাইলে GOOGLE_DRIVE_ACCESS_TOKEN যুক্ত করুন।");
}

async function driveFetch(path: string, init: RequestInit = {}) {
  const token = process.env.GOOGLE_DRIVE_ACCESS_TOKEN;
  const url = token ? `https://www.googleapis.com${path}` : `${GATEWAY}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: { ...driveHeaders(), ...(init.headers as Record<string, string> | undefined) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Drive ${res.status}: ${body}`);
  }
  return res;
}

export async function findOrCreateFolder(name: string, parentId?: string): Promise<string> {
  if (!isGoogleDriveConfigured()) {
    throw new Error("Google Drive কানেক্ট করা নেই! Supabase ফ্রি স্টোরেজ খালি রাখতে .env ফাইলে GOOGLE_DRIVE_ACCESS_TOKEN যুক্ত করুন।");
  }
  const q = [
    `name='${name.replace(/'/g, "\\'")}'`,
    "mimeType='application/vnd.google-apps.folder'",
    "trashed=false",
    parentId ? `'${parentId}' in parents` : null,
  ].filter(Boolean).join(" and ");
  const listRes = await driveFetch(`/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=1`);
  const list = (await listRes.json()) as { files?: { id: string }[] };
  if (list.files && list.files.length > 0) return list.files[0].id;

  const createRes = await driveFetch(`/drive/v3/files?fields=id`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      mimeType: "application/vnd.google-apps.folder",
      parents: parentId ? [parentId] : undefined,
    }),
  });
  const created = (await createRes.json()) as { id: string };
  return created.id;
}

export async function uploadToDrive(opts: {
  folderId: string;
  name: string;
  mimeType: string;
  data: Uint8Array;
}): Promise<{ id: string; name: string; size: number }> {
  if (!isGoogleDriveConfigured()) {
    throw new Error("Google Drive কানেক্ট করা নেই! Supabase ফ্রি স্টোরেজ খালি রাখতে .env ফাইলে GOOGLE_DRIVE_ACCESS_TOKEN যুক্ত করুন।");
  }
  const boundary = "----miu" + Math.random().toString(36).slice(2);
  const metadata = JSON.stringify({ name: opts.name, parents: [opts.folderId] });
  const enc = new TextEncoder();
  const pre = enc.encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n` +
      `--${boundary}\r\nContent-Type: ${opts.mimeType}\r\n\r\n`
  );
  const post = enc.encode(`\r\n--${boundary}--`);
  const body = new Uint8Array(pre.length + opts.data.length + post.length);
  body.set(pre, 0);
  body.set(opts.data, pre.length);
  body.set(post, pre.length + opts.data.length);

  const res = await driveFetch(`/upload/drive/v3/files?uploadType=multipart&fields=id,name,size`, {
    method: "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body,
  });
  const json = (await res.json()) as { id: string; name: string; size?: string };
  try {
    await driveFetch(`/drive/v3/files/${json.id}/permissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "reader", type: "anyone" }),
    });
  } catch (permErr) {
    console.warn("[Drive] Failed to set public permission:", permErr);
  }
  return { id: json.id, name: json.name, size: Number(json.size ?? opts.data.length) };
}

export async function streamDriveFile(fileId: string): Promise<Response> {
  if (fileId.startsWith("sp:")) {
    const path = fileId.replace("sp:", "");
    const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    const downloadUrl = `${supabaseUrl}/storage/v1/object/public/${path}`;
    const res = await fetch(downloadUrl, {
      headers: { apikey: supabaseKey ?? "" },
    });
    if (!res.ok) throw new Error(`Supabase Storage fetch failed ${res.status}`);
    return res;
  }
  return driveFetch(`/drive/v3/files/${fileId}?alt=media`);
}

export async function deleteDriveFile(fileId: string): Promise<void> {
  if (fileId.startsWith("sp:")) {
    const path = fileId.replace("sp:", "");
    const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    const deleteUrl = `${supabaseUrl}/storage/v1/object/${path}`;
    await fetch(deleteUrl, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${supabaseKey}`, apikey: supabaseKey ?? "" },
    });
    return;
  }
  await driveFetch(`/drive/v3/files/${fileId}`, { method: "DELETE" });
}

export async function getDriveAccountInfo(): Promise<{
  connected: boolean;
  user?: { displayName: string; emailAddress: string; photoLink?: string };
  storageQuota?: { limit: number; usage: number; usageInDrive: number; usageInDriveTrash: number };
  error?: string;
}> {
  if (!isGoogleDriveConfigured()) {
    return { connected: false, error: "Google Drive Access Token missing in .env" };
  }
  try {
    const res = await driveFetch(`/drive/v3/about?fields=user,storageQuota`);
    const data = (await res.json()) as any;
    return {
      connected: true,
      user: data.user
        ? {
            displayName: data.user.displayName,
            emailAddress: data.user.emailAddress,
            photoLink: data.user.photoLink,
          }
        : undefined,
      storageQuota: data.storageQuota
        ? {
            limit: Number(data.storageQuota.limit ?? 0),
            usage: Number(data.storageQuota.usage ?? 0),
            usageInDrive: Number(data.storageQuota.usageInDrive ?? 0),
            usageInDriveTrash: Number(data.storageQuota.usageInDriveTrash ?? 0),
          }
        : undefined,
    };
  } catch (err: any) {
    return { connected: false, error: err?.message || "Failed to connect to Google Drive API" };
  }
}

export async function getDriveFilesList(): Promise<{
  files: Array<{
    id: string;
    name: string;
    mimeType: string;
    size?: number;
    createdTime?: string;
    webViewLink?: string;
  }>;
}> {
  if (!isGoogleDriveConfigured()) return { files: [] };
  try {
    const q = "trashed=false";
    const res = await driveFetch(
      `/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,mimeType,size,createdTime,webViewLink)&pageSize=50&orderBy=createdTime%20desc`
    );
    const data = (await res.json()) as any;
    return {
      files: (data.files ?? []).map((f: any) => ({
        id: f.id,
        name: f.name,
        mimeType: f.mimeType,
        size: Number(f.size ?? 0),
        createdTime: f.createdTime,
        webViewLink: f.webViewLink,
      })),
    };
  } catch (err) {
    console.warn("[Drive] Failed to list files:", err);
    return { files: [] };
  }
}

export async function uploadToSupabaseFallback(opts: {
  bucket: string;
  name: string;
  mimeType: string;
  data: Uint8Array;
}): Promise<{ id: string; name: string; size: number }> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  
  // Ensure the bucket name is valid for Supabase Storage (lowercase, alphanumeric, hyphens)
  const bucketName = opts.bucket.toLowerCase().replace(/[^a-z0-9-]/g, "-");
  
  // Ensure bucket exists
  try {
    const { data: buckets } = await supabaseAdmin.storage.listBuckets();
    const bucketExists = buckets?.some(b => b.name === bucketName);
    
    if (!bucketExists) {
      const { error: createError } = await supabaseAdmin.storage.createBucket(bucketName, {
        public: true,
        fileSizeLimit: 52428800 // 50MB
      });
      if (createError) {
        throw new Error(`Failed to create fallback storage bucket: ${createError.message}`);
      }
    }
  } catch (err: any) {
    console.warn(`[Supabase Storage] Error checking/creating bucket: ${err?.message}`);
  }

  // Generate a unique file name to avoid collisions
  const sanitizedOriginalName = opts.name.replace(/[^a-zA-Z0-9.-]/g, "_");
  const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}-${sanitizedOriginalName}`;
  
  const { data, error } = await supabaseAdmin.storage
    .from(bucketName)
    .upload(uniqueName, opts.data, {
      contentType: opts.mimeType,
      upsert: true
    });

  if (error) {
    throw new Error(`Fallback upload to Supabase Storage failed: ${error.message}`);
  }

  return {
    id: `sp:${bucketName}/${uniqueName}`,
    name: opts.name,
    size: opts.data.length
  };
}



