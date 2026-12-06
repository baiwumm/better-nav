/**
 * @description: 列表接口的入参解析与模糊查询转义（纯函数，客户端常量与服务端共用）。
 */

/** 默认页码（从 0 开始） */
export const DEFAULT_PAGE_INDEX = 0;

/** 默认每页条数 */
export const DEFAULT_PAGE_SIZE = 10;

/** 每页条数上限：后台分页器最大 50，分类下拉取 100，超出按上限截断 */
export const MAX_PAGE_SIZE = 100;

export interface ListPagination {
  pageIndex: number;
  pageSize: number;
}

export interface ListSort {
  field: string;
  ascending: boolean;
}

/**
 * @description: 解析列表排序参数。
 * 未提供排序时返回 undefined；字段或方向非法时返回 null。
 */
export function parseListSort(
  searchParams: URLSearchParams,
  allowedFields: readonly string[],
): ListSort | null | undefined {
  const field = searchParams.get("sort");
  const order = searchParams.get("order") ?? "desc";

  if (!field && !searchParams.has("order")) return undefined;
  if (!field || !allowedFields.includes(field)) return null;
  if (order !== "asc" && order !== "desc") return null;

  return { field, ascending: order === "asc" };
}

/**
 * @description: 解析 pageIndex / pageSize。
 * 非数字、页码为负、条数非正返回 null；条数超过上限时截断到 MAX_PAGE_SIZE，
 * 避免匿名请求用超大 pageSize 拖垮查询。
 */
export function parsePagination(
  searchParams: URLSearchParams,
): ListPagination | null {
  const pageIndex = Number(searchParams.get("pageIndex") || DEFAULT_PAGE_INDEX);
  const pageSize = Number(searchParams.get("pageSize") || DEFAULT_PAGE_SIZE);

  if (
    !Number.isInteger(pageIndex) ||
    !Number.isInteger(pageSize) ||
    pageIndex < 0 ||
    pageSize <= 0
  ) {
    return null;
  }

  return { pageIndex, pageSize: Math.min(pageSize, MAX_PAGE_SIZE) };
}

/**
 * @description: 转义 LIKE / ILIKE 通配符（% _ 与转义符 \），
 * 让用户输入的 % 与 _ 按字面量匹配。PostgreSQL 的 LIKE 默认转义符即反斜杠。
 */
export function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

/** 包成「包含」匹配模式 */
export function containsPattern(value: string): string {
  return `%${escapeLike(value)}%`;
}
