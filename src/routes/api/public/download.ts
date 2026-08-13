import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";

export const Route = createFileRoute("/api/public/download")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const fileId = url.searchParams.get("f") ?? "";
        const exp = Number(url.searchParams.get("e") ?? "0");
        const filename = url.searchParams.get("n") ?? "download";
        const sig = url.searchParams.get("s") ?? "";
        const secret = (import.meta as any).env.SSR ? process.env['DOWNLOAD_URL_SIGNING_SECRET'] : undefined;
        if (!fileId || !exp || !sig || !secret) return new Response("Bad request", { status: 400 });
        if (Date.now() / 1000 > exp) return new Response("Link expired", { status: 410 });
        const expected = createHmac("sha256", secret).update(`${fileId}.${exp}.${filename}`).digest("hex");
        const a = Buffer.from(sig, "hex");
        const b = Buffer.from(expected, "hex");
        if (a.length !== b.length || !timingSafeEqual(a, b)) return new Response("Invalid signature", { status: 401 });

        const { streamDriveFile } = await import("@/lib/drive.server");
        try {
          const driveRes = await streamDriveFile(fileId);
          const headers = new Headers();
          const ct = driveRes.headers.get("content-type") ?? "application/octet-stream";
          headers.set("Content-Type", ct);
          headers.set("Content-Disposition", `attachment; filename="${filename.replace(/"/g, "")}"`);
          const cl = driveRes.headers.get("content-length");
          if (cl) headers.set("Content-Length", cl);
          headers.set("Cache-Control", "private, no-store");
          return new Response(driveRes.body, { status: 200, headers });
        } catch (e) {
          return new Response("File unavailable", { status: 502 });
        }
      },
    },
  },
});
