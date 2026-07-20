import { createFileRoute } from "@tanstack/react-router";

// Public image proxy for hero banners stored on Google Drive.
// Banners are meant to be publicly visible, so no signature is required.
export const Route = createFileRoute("/api/public/banner-image/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const fileId = params.id;
        if (!fileId || !/^[a-zA-Z0-9_-]{10,}$/.test(fileId)) {
          return new Response("Bad request", { status: 400 });
        }
        try {
          const { streamDriveFile } = await import("@/lib/drive.server");
          const driveRes = await streamDriveFile(fileId);
          const headers = new Headers();
          const ct = driveRes.headers.get("content-type") ?? "image/jpeg";
          headers.set("Content-Type", ct);
          const cl = driveRes.headers.get("content-length");
          if (cl) headers.set("Content-Length", cl);
          headers.set("Cache-Control", "public, max-age=604800, immutable");
          return new Response(driveRes.body, { status: 200, headers });
        } catch {
          return new Response("Image unavailable", { status: 502 });
        }
      },
    },
  },
});
