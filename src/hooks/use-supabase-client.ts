/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2026-10-09 10:00:00
 * @Description: 浏览器端 Supabase 客户端（模块级单例）
 */
"use client";
import type { SupabaseClient } from "@supabase/supabase-js";

import { useEffect, useState } from "react";

// 模块级缓存：整个应用复用同一个客户端。
let cachedClient: SupabaseClient | undefined;

export function useSupabaseClient(): SupabaseClient | null {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);

  useEffect(() => {
    let mounted = true;

    import("@/lib/supabase/client")
      .then(({ getSupabaseBrowserClient }) => {
        cachedClient ??= getSupabaseBrowserClient();

        if (mounted) setSupabase(cachedClient);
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
