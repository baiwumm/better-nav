import type { Category } from "@/types";
import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

import { PUBLIC_CATEGORY_SELECT } from "@/lib/server/columns";
import { revalidatePublicPages } from "@/lib/server/revalidate";
import { sortWebsites } from "@/lib/server/sort";
import { getSupabaseServerClient, requireUser } from "@/lib/supabase/server";
import {
  containsPattern,
  parseListSort,
  parsePagination,
} from "@/lib/list-query";
import { RESPONSE, responseMessage } from "@/lib/utils";

// 可写入字段白名单：id / user_id / email / created_at / updated_at 由数据库生成，不接受客户端传入
const ALLOWED_INSERT_FIELDS = ["name", "desc", "sort"] as const;
const ALLOWED_SORT_FIELDS = [
  "name",
  "sort",
  "created_at",
  "updated_at",
] as const;

/**
 * @description: 查询分类列表
 * @param {Request} request
 */
export async function GET(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    // 解析 URL 查询参数
    const searchParams = request.nextUrl.searchParams;
    const pagination = parsePagination(searchParams);
    const sort = parseListSort(searchParams, ALLOWED_SORT_FIELDS);
    const name = searchParams.get("name");

    // 判断参数
    if (!pagination || sort === null) {
      return NextResponse.json(
        responseMessage(null, "参数错误", RESPONSE.ERROR),
      );
    }

    const { pageIndex, pageSize } = pagination;

    // 计算分页
    const start = pageIndex * pageSize;
    const end = start + pageSize - 1;

    // 查询 sql
    let sqlQuery = supabase
      .from("ds_categorys")
      .select(PUBLIC_CATEGORY_SELECT, { count: "exact" })
      .range(start, end);

    if (sort) {
      sqlQuery = sqlQuery
        .order(sort.field, { ascending: sort.ascending })
        .order("created_at", { ascending: false });
    } else {
      sqlQuery = sqlQuery
        .order("sort", { ascending: false })
        .order("created_at", { ascending: false });
    }

    // 判断查询参数
    if (name) {
      sqlQuery = sqlQuery.like("name", containsPattern(name));
    }

    // 请求列表
    const { data, error, count } = await sqlQuery;

    // 执行失败
    if (error) {
      return NextResponse.json(
        responseMessage(null, error.message, RESPONSE.ERROR),
      );
    }

    if (data) {
      data.forEach((category: Category) => {
        if (category?.websites) {
          category.websites = sortWebsites(category.websites);
        }
      });
    }

    return NextResponse.json(
      responseMessage({
        list: data,
        total: count,
        page: pageIndex + 1,
        pageSize,
      }),
    );
  } catch (err) {
    return NextResponse.json(responseMessage(null, (err as Error).message, -1));
  }
}

/**
 * @description: 新增分类
 * @param {Request} request
 */
export async function POST(request: NextRequest) {
  try {
    const supabase = await getSupabaseServerClient();
    // 校验登录（middleware 的 getClaims 仅解码 JWT，此处 getUser 验签兜底）
    const user = await requireUser();

    if (!user) {
      return NextResponse.json(
        responseMessage(null, "未登录或无权限", RESPONSE.ERROR),
        { status: 401 },
      );
    }

    // 解析请求体（仅保留可写入字段白名单，防止篡改 id / user_id / email 等受保护字段）
    const body = (await request.json()) as Record<string, unknown>;
    const insertBody = Object.fromEntries(
      ALLOWED_INSERT_FIELDS.filter((key) => key in body).map((key) => [
        key,
        body[key],
      ]),
    );

    // 插入数据
    const { data, error } = await supabase
      .from("ds_categorys")
      .insert(insertBody)
      .select()
      .single();

    // 如果插入失败
    if (error) {
      // 判断是否违反唯一性约束（PostgreSQL 错误代码 23505）
      if (error.code === "23505") {
        return NextResponse.json(responseMessage(null, "分类名称已存在！", -1));
      }

      // 其他错误
      return NextResponse.json(
        responseMessage(null, error.message, RESPONSE.ERROR),
      );
    }

    revalidatePublicPages();

    return NextResponse.json(responseMessage(data));
  } catch (err) {
    return NextResponse.json(responseMessage(null, (err as Error).message, -1));
  }
}
