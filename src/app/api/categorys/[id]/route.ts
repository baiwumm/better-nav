import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

import { revalidatePublicPages } from "@/lib/server/revalidate";
import {
  badRequest,
  conflict,
  internalError,
  unauthorized,
} from "@/lib/server/api-response";
import { getSupabaseServerClient, requireUser } from "@/lib/supabase/server";
import { responseMessage } from "@/lib/utils";

/**
 * @description: 删除分类
 * @param {Request} request
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = await getSupabaseServerClient();
    // 校验登录（middleware 的 getClaims 仅解码 JWT，此处 getUser 验签兜底）
    const user = await requireUser();

    if (!user) {
      return unauthorized();
    }

    const { id } = await params;

    // 删除分类
    const { data, error } = await supabase
      .from("ds_categorys")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return internalError("删除分类失败，请稍后重试");
    }

    // 返回成功响应
    revalidatePublicPages();

    return NextResponse.json(responseMessage(data));
  } catch {
    return internalError();
  }
}

/**
 * @description: 修改分类
 * @param {Request} request
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const supabase = await getSupabaseServerClient();
    // 校验登录（middleware 的 getClaims 仅解码 JWT，此处 getUser 验签兜底）
    const user = await requireUser();

    if (!user) {
      return unauthorized();
    }

    // 获取动态参数
    const { id } = await params;
    // 解析请求体（仅保留可更新字段白名单，防止篡改 id 等受保护字段）
    let body: Record<string, unknown>;

    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return badRequest("请求体不是合法 JSON");
    }

    const allowedBody = Object.fromEntries(
      ["name", "sort"]
        .filter((key) => key in body)
        .map((key) => [key, body[key]]),
    );

    // 更新分类
    const { data, error } = await supabase
      .from("ds_categorys")
      .update(allowedBody)
      .eq("id", id)
      .select()
      .single();

    // 如果插入失败
    if (error) {
      // 判断是否违反唯一性约束（PostgreSQL 错误代码 23505）
      if (error.code === "23505") {
        return conflict("分类名称已存在！");
      }

      return internalError("修改分类失败，请稍后重试");
    }

    // 返回更新后的菜单数据
    revalidatePublicPages();

    return NextResponse.json(responseMessage(data));
  } catch {
    return internalError();
  }
}
