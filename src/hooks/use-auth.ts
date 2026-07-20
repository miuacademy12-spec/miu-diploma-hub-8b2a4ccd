import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

export type AppRole = "admin" | "teacher" | "student";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadRoles(uid: string) {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", uid);
      if (!active) return;
      setRoles(error ? [] : (data ?? []).map((r: any) => r.role as AppRole));
    }

    async function syncSession(s: Session | null) {
      if (!active) return;
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        await loadRoles(s.user.id);
      } else {
        setRoles([]);
      }
      if (active) setLoading(false);
    }

    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setLoading(true);
      void syncSession(s);
    });

    supabase.auth.getSession().then(({ data }) => syncSession(data.session));

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const isAdmin = roles.includes("admin");
  const isAuthenticated = !!user;

  async function signOut() {
    await supabase.auth.signOut();
  }

  return { session, user, roles, isAdmin, isAuthenticated, loading, signOut };
}
