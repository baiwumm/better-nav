import type { NextRequest } from "next/server";

import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

import { RESPONSE, responseMessage } from "@/lib/utils";

// 公开可写的 API：客户端错误上报与首页访问计数发生在匿名访客侧，不能要求登录
const PUBLIC_WRITE_API_ROUTES = ["/api/client-errors", "/api/visit"];

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });
  const path = request.nextUrl.pathname;
  const isApiRoute = path.startsWith("/api");
  const isWriteApiRoute =
    isApiRoute && ["POST", "PUT", "PATCH", "DELETE"].includes(request.method);

  // 首页直接放行
  if (path === "/") {
    return supabaseResponse;
  }

  // OG 图片路由直接放行（无扩展名，会被 matcher 拦截导致分享时拿不到图）
  if (path === "/opengraph-image") {
    return supabaseResponse;
  }

  // 公开写接口直接放行（错误日志与访问计数均不要求登录）
  if (PUBLIC_WRITE_API_ROUTES.includes(path)) {
    return supabaseResponse;
  }

  const url = request.nextUrl.clone();
  const code = url.searchParams.get("code");

  // ✅ 只要有 code，立刻清理并跳首页
  if (code) {
    url.searchParams.delete("code");

    return NextResponse.rewrite(url);
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();

  const claims = data?.claims;

  // 已登录访问登录页：一律回首页（避免 claims 快照与 getUser 最新邮箱不一致时 /admin ↔ /login 302 循环）
  if (claims && path.startsWith("/login")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 未登录访问管理页面，一律跳登录页（注册已关闭，账号仅能由管理员在 Supabase Dashboard 添加，登录即可信）
  if (!claims && path.startsWith("/admin")) {
    const url = request.nextUrl.clone();

    url.pathname = "/login";

    return NextResponse.redirect(url);
  }

  // 写 API：未登录一律 401（路由内 requireUser 二次验签兜底）
  if (!claims && isWriteApiRoute) {
    return NextResponse.json(
      responseMessage(null, "未登录或无权限", RESPONSE.ERROR),
      { status: 401 },
    );
  }

  if (!claims && !isApiRoute && !path.startsWith("/login")) {
    const url = request.nextUrl.clone();

    url.pathname = "/login";

    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
