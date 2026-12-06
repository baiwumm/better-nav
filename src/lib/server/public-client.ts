import { createClient } from "@supabase/supabase-js";

/**
 * @description: 公开只读客户端（不读 cookies）。
 *
 * 公开读客户端不读取 cookie，适合首页、分类页、sitemap 与 llms.txt 等公开数据查询。
 * 读范围由 RLS 与 anon 列级授权限制，匿名访客拿到的数据与登录用户看到的公开数据一致。
 */
export function getSupabasePublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "缺少 NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY，无法读取公开数据",
    );
  }

  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
