import { createServerFn } from "@tanstack/react-start";

const ADMIN_EMAIL = "miuacademy12@gmail.com";

export const setupAdminAccount = createServerFn({ method: "POST" }).handler(async () => {
  const password = process.env.ADMIN_INITIAL_PASSWORD;
  if (!password) throw new Error("ADMIN_INITIAL_PASSWORD secret is not set");
  if (password.length < 8) throw new Error("Password must be at least 8 characters");

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  // Find existing user by email (paginate through auth users)
  let existingId: string | null = null;
  let page = 1;
  while (page < 20) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const found = data.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL);
    if (found) { existingId = found.id; break; }
    if (data.users.length < 200) break;
    page++;
  }

  if (existingId) {
    const { error } = await supabaseAdmin.auth.admin.updateUserById(existingId, {
      password,
      email_confirm: true,
    });
    if (error) throw error;
    await supabaseAdmin
      .from("user_roles")
      .upsert({ user_id: existingId, role: "admin" }, { onConflict: "user_id,role" });
    return { ok: true, action: "updated", email: ADMIN_EMAIL };
  }

  const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password,
    email_confirm: true,
    user_metadata: { full_name: "MIU Admin" },
  });
  if (createErr) throw createErr;
  // Trigger will assign admin role, but ensure it as a safety net
  if (created.user) {
    await supabaseAdmin
      .from("user_roles")
      .upsert({ user_id: created.user.id, role: "admin" }, { onConflict: "user_id,role" });
  }
  return { ok: true, action: "created", email: ADMIN_EMAIL };
});
