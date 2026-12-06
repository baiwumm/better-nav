import type { WebsiteSaveParams } from "@/types";

/**
 * @description: 站点可写字段的单一来源，新增（POST）与修改（PUT）共用。
 *
 * id / user_id / email / visitCount / created_at / updated_at 由数据库维护，
 * logo 路径由服务端根据上传文件写入——这些字段一律不接受客户端传入。
 * 改动这里的字段集时，同步检查后台表单（websites/components/save-modal.tsx）。
 */
const WRITABLE_FIELDS = [
  "category_id",
  "name",
  "desc",
  "url",
  "sort",
  "pinned",
  "vpn",
  "recommend",
  "commonlyUsed",
  "tags",
] as const;

type FieldType = "string" | "number" | "boolean" | "string[]";

const FIELD_TYPES: Record<(typeof WRITABLE_FIELDS)[number], FieldType> = {
  category_id: "string",
  name: "string",
  desc: "string",
  url: "string",
  sort: "number",
  pinned: "boolean",
  vpn: "boolean",
  recommend: "boolean",
  commonlyUsed: "boolean",
  tags: "string[]",
};

/**
 * @description: 从请求体中仅提取可写字段，白名单之外的一律丢弃
 */
export function pickWebsiteFields(
  body: Record<string, unknown> | null | undefined,
): Partial<WebsiteSaveParams> {
  if (!body || typeof body !== "object") {
    return {};
  }

  return Object.fromEntries(
    WRITABLE_FIELDS.filter((key) => key in body).map((key) => [key, body[key]]),
  ) as Partial<WebsiteSaveParams>;
}

/**
 * @description: 校验已提取字段的值类型，返回首个不合法项的提示；全部合法返回 null
 * （入参按宽松类型接收，因为此时的值正来自不可信的请求体）
 */
export function validateWebsiteFieldTypes(
  fields: Record<string, unknown>,
): string | null {
  for (const key of WRITABLE_FIELDS) {
    const value = fields[key];

    if (value === undefined) continue;

    const type = FIELD_TYPES[key];
    const isValid =
      type === "string[]"
        ? Array.isArray(value) &&
          value.every((item) => typeof item === "string")
        : type === "number"
          ? typeof value === "number" && Number.isFinite(value)
          : typeof value === type;

    if (!isValid) {
      return `字段 ${key} 的类型不正确`;
    }
  }

  return null;
}

/**
 * @description: 站点链接是否合法：必须能解析且为 https，与后台表单的校验规则一致
 */
export function isValidSiteUrl(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
