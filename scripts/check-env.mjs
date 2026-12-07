#!/usr/bin/env node
/**
 * 校验 infisical 注入的环境变量是否齐备（只打印键名与 set/MISSING，绝不输出值）。
 *
 *   pnpm secrets:check
 *   infisical run --env prod -- node scripts/check-env.mjs
 *
 * 必需键：连库与 Supabase 客户端要用的 5 个。其余 `NEXT_PUBLIC_APP_*` / 备案 / 统计 ID
 * 都有缺省值，缺失不影响启动，故只作提示。
 * 退出码：全部存在 0；有缺失 1。
 */

const REQUIRED = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET",
  "SUPABASE_SECRET_KEY",
  "DATABASE_URL",
];

const optional = [
  "NEXT_PUBLIC_APP_NAME",
  "NEXT_PUBLIC_APP_TITLE",
  "NEXT_PUBLIC_APP_DESC",
  "NEXT_PUBLIC_APP_KEYWORDS",
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_ICP",
  "NEXT_PUBLIC_GUAN_ICP",
  "NEXT_PUBLIC_GOOGLE_ID",
  "NEXT_PUBLIC_CLARITY_ID",
];

const isSet = (key) => Boolean(String(process.env[key] ?? "").trim());
const missing = REQUIRED.filter((key) => !isSet(key));

for (const key of REQUIRED) {
  console.log(`${isSet(key) ? "set    " : "MISSING"} ${key}`);
}
for (const key of optional) {
  console.log(`${isSet(key) ? "set    " : "-      "} ${key}（可选）`);
}

if (missing.length > 0) {
  console.error(`\n缺失 ${missing.length} 个必需键：${missing.join(", ")}`);
  console.error("检查：已 infisical login、目录已 infisical init、命令带了 --env prod。");
  process.exitCode = 1;
} else {
  console.log(`\n${REQUIRED.length} 个必需键全部已注入。`);
}
