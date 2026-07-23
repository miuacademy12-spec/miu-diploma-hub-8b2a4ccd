import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

async function ensureAdmin(supabase: any, userId: string) {
  const { data } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (!data) throw new Error("Forbidden: admin only");
}

/* ---------------- Public reads ---------------- */

export const listDepartments = createServerFn({ method: "GET" }).handler(async () => {
  const { createClient } = await import("@supabase/supabase-js");
  const url = process.env.SUPABASE_URL!;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY!;
  const client = createClient(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { data, error } = await client
    .from("departments")
    .select("id, code, name_bn, name_en, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return data ?? [];
});

export const listSubjects = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({
    department_id: z.string().uuid().optional(),
    semester: z.number().int().min(1).max(8).optional(),
  }).parse(input))
  .handler(async ({ data }) => {
    const { createClient } = await import("@supabase/supabase-js");
    const url = process.env.SUPABASE_URL!;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY!;
    const client = createClient(url, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    let q = client.from("subjects").select("id, department_id, subject_code, name_bn, name_en, semester, sort_order")
      .eq("is_active", true);
    if (data.department_id) q = q.eq("department_id", data.department_id);
    if (data.semester) q = q.eq("semester", data.semester);
    const { data: rows, error } = await q.order("semester").order("sort_order");
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

/* ---------------- Authenticated: profile department + suggestions for user ---------------- */

export const setProfileDepartment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ department_id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await (context.supabase as any)
      .from("profiles").update({ department_id: data.department_id }).eq("id", context.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const getMyProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await (context.supabase as any)
      .from("profiles").select("id, full_name, department_id, current_semester").eq("id", context.userId).maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  });

/* Public list of suggestions filtered by semester + optional department */
export const listSuggestions = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({
    semester: z.number().int().min(1).max(8),
    department_id: z.string().uuid().optional(),
  }).parse(input))
  .handler(async ({ data }) => {
    const { createClient } = await import("@supabase/supabase-js");
    const url = process.env.SUPABASE_URL!;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY!;
    const client = createClient(url, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });
    let q = (client as any).from("short_suggestions").select(
      "id, title, description, cover_image_url, drive_file_id, semester_num, department_id, subject_id, subjects(id, name_bn, subject_code), sort_order"
    ).eq("is_active", true).eq("is_published", true).eq("semester_num", data.semester);
    if (data.department_id) q = q.eq("department_id", data.department_id);
    const { data: rows, error } = await q.order("sort_order");
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

/* ---------------- Admin CRUD ---------------- */

const suggestionInput = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().nullable().optional().transform((v) => v || null),
  semester_num: z.number().int().min(1).max(8),
  department_id: z.string().uuid(),
  subject_id: z.string().uuid().or(z.literal("")).nullable().optional().transform((v) => v || null),
  cover_image_url: z.string().trim().nullable().optional().transform((v) => v || null),
  drive_file_id: z.string().trim().nullable().optional().transform((v) => v || null),
  original_filename: z.string().trim().nullable().optional().transform((v) => v || null),
  drive_mime_type: z.string().trim().nullable().optional().transform((v) => v || null),
  file_size_kb: z.number().int().nullable().optional(),
  sort_order: z.number().int().optional(),
  is_active: z.boolean().optional(),
  is_published: z.boolean().optional(),
  login_required: z.boolean().optional(),
});

export const adminListSuggestions = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    semester: z.number().int().min(1).max(8).optional(),
    department_id: z.string().uuid().optional(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let q = (supabaseAdmin as any).from("short_suggestions").select(
      "id, title, semester_num, department_id, subject_id, cover_image_url, drive_file_id, original_filename, is_active, is_published, sort_order, departments(name_bn), subjects(name_bn, subject_code)"
    );
    if (data.semester) q = q.eq("semester_num", data.semester);
    if (data.department_id) q = q.eq("department_id", data.department_id);
    const { data: rows, error } = await q.order("semester_num").order("sort_order");
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const adminSaveSuggestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => suggestionInput.parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload: any = {
      title: data.title,
      description: data.description ?? null,
      semester_num: data.semester_num,
      semester: `${data.semester_num}`,
      department_id: data.department_id,
      subject_id: data.subject_id ?? null,
      cover_image_url: data.cover_image_url ?? null,
      drive_file_id: data.drive_file_id ?? null,
      original_filename: data.original_filename ?? null,
      drive_mime_type: data.drive_mime_type ?? null,
      file_size_kb: data.file_size_kb ?? null,
      sort_order: data.sort_order ?? 0,
      is_active: data.is_active ?? true,
      is_published: data.is_published ?? true,
      login_required: data.login_required ?? true,
    };
    const q = data.id
      ? (supabaseAdmin as any).from("short_suggestions").update(payload).eq("id", data.id).select("id").single()
      : (supabaseAdmin as any).from("short_suggestions").insert(payload).select("id").single();
    const { data: saved, error } = await q;
    if (error) throw new Error(error.message);
    return saved;
  });

export const adminDeleteSuggestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await (supabaseAdmin as any).from("short_suggestions").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/* ---------------- Admin: materials ---------------- */

const materialInput = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().nullable().optional().transform((v) => v || null),
  semester_num: z.number().int().min(1).max(8),
  department_id: z.string().uuid(),
  subject_id: z.string().uuid().or(z.literal("")).nullable().optional().transform((v) => v || null),
  subject: z.string().trim().nullable().optional().transform((v) => v || null),
  cover_image_url: z.string().trim().nullable().optional().transform((v) => v || null),
  drive_file_id: z.string().trim().nullable().optional().transform((v) => v || null),
  original_filename: z.string().trim().nullable().optional().transform((v) => v || null),
  drive_mime_type: z.string().trim().nullable().optional().transform((v) => v || null),
  file_size_kb: z.number().int().nullable().optional(),
  file_type: z.string().trim().nullable().optional(),
  sort_order: z.number().int().optional(),
  is_active: z.boolean().optional(),
  is_published: z.boolean().optional(),
  login_required: z.boolean().optional(),
});

export const adminListMaterials = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    semester: z.number().int().min(1).max(8).optional(),
    department_id: z.string().uuid().optional(),
    file_type: z.string().trim().optional(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let q = (supabaseAdmin as any).from("materials").select(
      "id, title, description, semester, semester_num, subject, department_id, subject_id, cover_image_url, drive_file_id, original_filename, drive_mime_type, file_size_kb, file_type, sort_order, is_active, is_published, login_required, departments(name_bn, code), subjects(name_bn, subject_code)"
    );
    if (data.semester) q = q.eq("semester_num", data.semester);
    if (data.department_id) q = q.eq("department_id", data.department_id);
    if (data.file_type) q = q.eq("file_type", data.file_type);
    const { data: rows, error } = await q.order("semester_num", { ascending: true, nullsFirst: false }).order("sort_order");
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const adminSaveMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => materialInput.parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let subjectName = data.subject ?? null;
    if (data.subject_id && !subjectName) {
      const { data: subjectRow } = await (supabaseAdmin as any)
        .from("subjects")
        .select("name_bn")
        .eq("id", data.subject_id)
        .maybeSingle();
      subjectName = subjectRow?.name_bn ?? null;
    }
    const semesterLabel: Record<number, string> = {
      1: "১ম পর্ব", 2: "২য় পর্ব", 3: "৩য় পর্ব", 4: "৪র্থ পর্ব",
      5: "৫ম পর্ব", 6: "৬ষ্ঠ পর্ব", 7: "৭ম পর্ব", 8: "৮ম পর্ব",
    };
    const payload: any = {
      title: data.title,
      description: data.description ?? null,
      semester_num: data.semester_num,
      semester: semesterLabel[data.semester_num] ?? `${data.semester_num}`,
      department_id: data.department_id,
      subject_id: data.subject_id ?? null,
      subject: subjectName,
      cover_image_url: data.cover_image_url ?? null,
      drive_file_id: data.drive_file_id ?? null,
      original_filename: data.original_filename ?? null,
      drive_mime_type: data.drive_mime_type ?? null,
      file_size_kb: data.file_size_kb ?? null,
      file_type: data.file_type ?? "notes",
      sort_order: data.sort_order ?? 0,
      is_active: data.is_active ?? true,
      is_published: data.is_published ?? true,
      is_public: !(data.login_required ?? true),
      login_required: data.login_required ?? true,
    };
    const q = data.id
      ? (supabaseAdmin as any).from("materials").update(payload).eq("id", data.id).select("id").single()
      : (supabaseAdmin as any).from("materials").insert(payload).select("id").single();
    const { data: saved, error } = await q;
    if (error) throw new Error(error.message);
    return saved;
  });

export const adminDeleteMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await (supabaseAdmin as any).from("materials").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/* ---------------- Admin: departments & subjects master ---------------- */

export const adminSaveDepartment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    id: z.string().uuid().optional(),
    code: z.string().trim().min(1),
    name_bn: z.string().trim().min(1),
    name_en: z.string().trim().min(1),
    sort_order: z.number().int().optional(),
    is_active: z.boolean().optional(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = {
      code: data.code, name_bn: data.name_bn, name_en: data.name_en,
      sort_order: data.sort_order ?? 0, is_active: data.is_active ?? true,
    };
    const q = data.id
      ? (supabaseAdmin as any).from("departments").update(payload).eq("id", data.id).select("id").single()
      : (supabaseAdmin as any).from("departments").insert(payload).select("id").single();
    const { data: saved, error } = await q;
    if (error) throw new Error(error.message);
    return saved;
  });

export const adminDeleteDepartment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await (supabaseAdmin as any).from("departments").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminSaveSubject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({
    id: z.string().uuid().optional(),
    department_id: z.string().uuid(),
    semester: z.number().int().min(1).max(8),
    subject_code: z.string().trim().min(1),
    name_bn: z.string().trim().min(1),
    name_en: z.string().trim().min(1),
    sort_order: z.number().int().optional(),
    is_active: z.boolean().optional(),
  }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = {
      department_id: data.department_id, semester: data.semester,
      subject_code: data.subject_code, name_bn: data.name_bn, name_en: data.name_en,
      sort_order: data.sort_order ?? 0, is_active: data.is_active ?? true,
    };
    const q = data.id
      ? (supabaseAdmin as any).from("subjects").update(payload).eq("id", data.id).select("id").single()
      : (supabaseAdmin as any).from("subjects").insert(payload).select("id").single();
    const { data: saved, error } = await q;
    if (error) throw new Error(error.message);
    return saved;
  });

export const adminDeleteSubject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await (supabaseAdmin as any).from("subjects").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const adminListAllSubjects = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await ensureAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await (supabaseAdmin as any).from("subjects")
      .select("id, department_id, semester, subject_code, name_bn, name_en, sort_order, is_active, departments(name_bn, code)")
      .order("department_id").order("semester").order("sort_order");
    if (error) throw new Error(error.message);
    return data ?? [];
  });
