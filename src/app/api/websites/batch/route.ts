import type { WebsiteBatchResult } from "@/types";
import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

import { revalidatePublicPages } from "@/lib/server/revalidate";
import {
  badRequest,
  internalError,
  unauthorized,
} from "@/lib/server/api-response";
import { getSupabaseServerClient, requireUser } from "@/lib/supabase/server";
import { responseMessage } from "@/lib/utils";

/** 单次批量操作的 id 数量上限，防止超大请求拖垮 Logo 清理 */
const MAX_BATCH_SIZE = 1000;

/** 请求体的宽松形态：字段逐个校验后再收窄，避免对判别联合做不安全的属性访问 */
interface RawBatchBody {
  action?: unknown;
  ids?: unknown;
  category_id?: unknown;
}

/** 校验并去重 ids：非空字符串数组且不超过上限，不合法返回 null */
function normalizeIds(ids: unknown): string[] | null {
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > MAX_BATCH_SIZE) {
    return null;
  }

  const unique = new Set<string>();

  for (const id of ids) {
    if (typeof id !== "string" || !id.trim()) return null;
    unique.add(id);
  }

  return Array.from(unique);
}

/**
 * @description: 网站批量操作（批量移动分类 / 批量删除）
 * 移动分类：单条 UPDATE ... IN 原子落库，分类不存在由外键约束兜底
 * 删除：先单条 DELETE ... IN 原子落库，再按行内 logo 路径尽力清理存储；
 * 存储清理失败不影响删除结果。
 * @param {Request} request
 */
export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    // 校验登录（middleware 的 getClaims 仅解码 JWT，此处 getUser 验签兜底）
    const user = await requireUser();

    if (!user) {
      return unauthorized();
    }

    let body: RawBatchBody | null = null;

    try {
      body = (await request.json()) as RawBatchBody;
    } catch {
      return badRequest();
    }

    const ids = normalizeIds(body?.ids);

    if (!body || !ids) {
      return badRequest();
    }

    if (body.action === "moveCategory") {
      const categoryId = body.category_id;

      if (typeof categoryId !== "string" || !categoryId.trim()) {
        return badRequest();
      }

      const { data, error } = await supabase
        .from("ds_websites")
        .update({ category_id: categoryId })
        .in("id", ids)
        .select("id");

      if (error) {
        return internalError("批量移动分类失败，请稍后重试");
      }

      const result: WebsiteBatchResult = { count: data?.length ?? 0 };

      revalidatePublicPages();

      return NextResponse.json(responseMessage(result));
    }

    if (body.action === "delete") {
      const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET!;

      // 1. 先原子删除数据库记录，并取回 Logo 路径
      const { data, error } = await supabase
        .from("ds_websites")
        .delete()
        .in("id", ids)
        .select("id, logo");

      if (error) {
        return internalError("批量删除网站失败，请稍后重试");
      }

      // 2. 按行内路径尽力清理 Logo；失败不影响主流程
      const paths = (data ?? [])
        .map((row) => row.logo)
        .filter((logo): logo is string => Boolean(logo));

      if (paths.length > 0) {
        await supabase.storage.from(bucket).remove(paths);
      }

      const result: WebsiteBatchResult = { count: data?.length ?? 0 };

      revalidatePublicPages();

      return NextResponse.json(responseMessage(result));
    }

    return badRequest();
  } catch {
    return internalError();
  }
}
