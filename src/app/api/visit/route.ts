import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

import { badRequest, internalError } from "@/lib/server/api-response";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { responseMessage } from "@/lib/utils";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** 公开访问计数：只接受站点 id，写操作由 security definer RPC 完成。 */
export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return badRequest("请求体不是合法 JSON");
  }

  const id =
    body && typeof body === "object" && "id" in body
      ? (body as { id?: unknown }).id
      : undefined;

  if (typeof id !== "string" || !UUID_PATTERN.test(id)) {
    return badRequest("站点 id 不合法");
  }

  try {
    const supabase = await getSupabaseServerClient();
    const { error } = await supabase.rpc("increment_visit_count", {
      row_id: id,
    });

    if (error) {
      return internalError("访问计数失败，请稍后重试");
    }

    return NextResponse.json(responseMessage({ received: true }));
  } catch {
    return internalError("访问计数失败，请稍后重试");
  }
}
