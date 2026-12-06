# 技术栈与环境变量

> 拆分自 [AGENTS.md](../AGENTS.md)。配置环境变量或新增站点常量前先读本文。

## 核心技术栈

Next.js 16 + React 19 + HeroUI v3 + Tailwind CSS v4 + Supabase + SWR + TanStack Table + Motion。

精确版本以根目录 `package.json` 为准，本文不维护版本号。

## 环境变量

必须配置，缺失会导致登录、后台写入或 Logo 上传异常：

| 变量 | 说明 |
|------|------|
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase 项目连接信息 |
| `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET` | Logo 存储桶名，代码中无兜底，必须与实际桶名一致（默认 `logos`） |

其余变量（站点名 / 描述 / ICP / 统计 ID 等）全部可选：留空则不渲染对应区块或从 metadata 中省略。完整清单与示例值见根目录 [`.env.example`](../.env.example)。

作者展示名固定为 GitHub 用户名（取自 `package.json` 的 git 地址 owner）；bio 与头像运行时从 GitHub 账户拉取并缓存一天，见 `src/lib/author.ts`。用户菜单头像按「GitHub 身份头像 → 登录资料头像 → 本地 `public/avatar.png`」兜底，见 `src/lib/user-profile.ts`。

配置步骤、初始化 SQL 的执行方式与部署验证见 [supabase-deployment.md](./supabase-deployment.md)。

另有 `DATABASE_URL`（数据库直连串）与 `SUPABASE_SECRET_KEY`（`sb_secret_` 密钥，可调 Auth Admin API）两个**本地运维变量**：应用运行时不读取，仅供本地 CLI / SQL 工具使用。因此它们不进 `.env.example`、不配到 Vercel；都是机密，不得加 `NEXT_PUBLIC_` 前缀。

Next.js 运行时会加载 `.env.local` 与 `.env`（均已被 gitignore，不提交）。新增环境变量时同步更新 `.env.example` 与 README 的环境变量清单。

## 站点级常量兜底

站点级常量（`APP_URL`/`APP_NAME`/`APP_TITLE` 等的兜底值）统一在 `src/lib/site.ts`，不要在 metadata / og 图 / sitemap / robots 各处重复写默认值。

SEO 相关常量也在同一处，改动前先看清各自用途：

| 常量 | 用途 |
|------|------|
| `APP_SEO_KEYWORD` | 标题主词（`常用网址导航`），必须与首页 / 分类页的 h1 一致 |
| `APP_SEO_TITLE` | `<title>`、OG、Twitter 共用的首页标题，主词前置 |
| `APP_SEO_DESC` | 60–120 字描述，以 `APP_DESC` 打底再补收录范围 |

## 公开页的渲染与缓存

首页、`/c/[id]` 与登录页由根布局统一按请求动态渲染，保证 CSP nonce 在响应头与 HTML 脚本中逐请求一致。公开数据仍通过 `getSupabasePublicClient()`（`src/lib/server/public-client.ts`）读取，避免把用户 cookie 带入公开查询。

内容写操作必须走 `/api`，并在写库成功后调用 `revalidatePublicPages()`（`src/lib/server/revalidate.ts`），刷新布局以及 `sitemap.xml`、`llms.txt`。

`sitemap.xml` 按小时重新生成，`lastmod` 取自数据库的 `updated_at`，不是请求时间；`llms.txt` 同样按小时重新生成，OG 图为构建期静态生成。
