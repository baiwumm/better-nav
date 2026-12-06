/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2026-10-09 10:00:00
 * @Description: 浏览器端 Supabase 客户端（模块级单例）
 */
"use client";
import type { SupabaseClient } from "@supabase/supabase-js";

import { useEffect, useState } from "react";

export function useSupabaseClient(): SupabaseClient | null {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);

  useEffect(() => {
    let mounted = true;

    import("@/lib/supabase/client")
      .then(({ getSupabaseBrowserClient }) => {
        if (mounted) setSupabase(getSupabaseBrowserClient());
      })
      .catch(() => {
        if (mounted) setSupabase(null);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return supabase;
}
