import { createFileRoute } from "@tanstack/react-router";

// Serves hero banner image bytes directly from Supabase with aggressive
// browser + CDN caching. The DB row stores a base64 data URL — decoding
// it here keeps the /rest/v1/hero_banners JSON payload tiny.
export const Route = createFileRoute("/api/public/hero-banner/$id")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const id = params.id;
        if (!/^[0-9a-fA-F-]{36}$/.test(id)) {
          return new Response("Bad request", { status: 400 });
        }

        const url = new URL(request.url);
        const wantMobile = url.searchParams.get("m") === "1";

        const supaUrl = (import.meta as any).env.SSR ? process.env['SUPABASE_URL'] : undefined;
        const supaKey = (import.meta as any).env.SSR ? process.env['SUPABASE_PUBLISHABLE_KEY'] : undefined;
        if (!supaUrl || !supaKey) {
          return new Response("Server not configured", { status: 500 });
        }

        try {
          const res = await fetch(
            `${supaUrl}/rest/v1/hero_banners?id=eq.${id}&select=image_url,mobile_image_url,updated_at`,
            { headers: { apikey: supaKey, Accept: "application/json" } },
          );
          if (!res.ok) return new Response("Not found", { status: 404 });
          const rows = (await res.json()) as Array<{
            image_url: string | null;
            mobile_image_url: string | null;
            updated_at: string | null;
          }>;
          const row = rows[0];
          if (!row) return new Response("Not found", { status: 404 });

          const dataUrl =
            (wantMobile ? row.mobile_image_url : row.image_url) ||
            row.image_url ||
            row.mobile_image_url;
          if (!dataUrl) return new Response("No image", { status: 404 });

          const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
          if (!match) {
            // Not a data URL — probably an http(s) URL; redirect.
            if (/^https?:\/\//i.test(dataUrl)) {
              return Response.redirect(dataUrl, 302);
            }
            return new Response("Invalid image", { status: 415 });
          }
          const mime = match[1];
          const bytes = Uint8Array.from(atob(match[2]), (c) => c.charCodeAt(0));

          const etag = `"${id}-${wantMobile ? "m" : "d"}-${row.updated_at ?? ""}"`;
          if (request.headers.get("if-none-match") === etag) {
            return new Response(null, { status: 304, headers: { ETag: etag } });
          }

          return new Response(bytes, {
            status: 200,
            headers: {
              "Content-Type": mime,
              "Content-Length": String(bytes.byteLength),
              "Cache-Control": "public, max-age=31536000, immutable",
              ETag: etag,
            },
          });
        } catch {
          return new Response("Image unavailable", { status: 502 });
        }
      },
    },
  },
});
