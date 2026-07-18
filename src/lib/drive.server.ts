// Server-only Google Drive helper (called from server functions / routes)
const GATEWAY = "https://connector-gateway.lovable.dev/google_drive";

function driveHeaders() {
  const lovable = process.env.LOVABLE_API_KEY;
  const drive = process.env.GOOGLE_DRIVE_API_KEY;
  if (!lovable || !drive) throw new Error("Google Drive connector is not linked (LOVABLE_API_KEY / GOOGLE_DRIVE_API_KEY missing)");
  return {
    Authorization: `Bearer ${lovable}`,
    "X-Connection-Api-Key": drive,
  };
}

async function driveFetch(path: string, init: RequestInit = {}) {
  const res = await fetch(`${GATEWAY}${path}`, {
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
  const q = [
    `name='${name.replace(/'/g, "\\'")}'`,
    "mimeType='application/vnd.google-apps.folder'",
    "trashed=false",
    parentId ? `'${parentId}' in parents` : null,
  ].filter(Boolean).join(" and ");
  const listRes = await driveFetch(`/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=1`);
  const list = await listRes.json() as { files?: { id: string }[] };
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
  const created = await createRes.json() as { id: string };
  return created.id;
}

export async function uploadToDrive(opts: {
  folderId: string;
  name: string;
  mimeType: string;
  data: Uint8Array;
}): Promise<{ id: string; name: string; size: number }> {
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
  const json = await res.json() as { id: string; name: string; size?: string };
  // Make file readable by anyone with the link so download proxy can stream it
  await driveFetch(`/drive/v3/files/${json.id}/permissions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "reader", type: "anyone" }),
  });
  return { id: json.id, name: json.name, size: Number(json.size ?? opts.data.length) };
}

export async function streamDriveFile(fileId: string): Promise<Response> {
  return driveFetch(`/drive/v3/files/${fileId}?alt=media`);
}

export async function deleteDriveFile(fileId: string): Promise<void> {
  await driveFetch(`/drive/v3/files/${fileId}`, { method: "DELETE" });
}
