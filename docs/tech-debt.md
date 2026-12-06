# 已知技术欠账

> 拆分自 [AGENTS.md](../AGENTS.md)。评估优化、重构或代码审查前先读本文，避免重复评估；如需处理其中任何一项，先与人工确认。

记录在案、暂不处理的项：

| 欠账 | 说明 |
|------|------|
| `use-admin-table-page` 无测试 | 内部走 `useSwrQuery` → `@bprogress/next` 的 `useProgress`，需要 router context。覆盖它必须引入 vitest + testing-library + jsdom，已评估后决定不引（项目功能简单）。它是目前风险最集中的未覆盖代码，改动时需人工回归 `/admin` 里分类、站点两个列表 Tab |
| `react-aria` 在 node_modules 中有 4 份副本 | 来源是 devDependency 链（`eslint-plugin-jsx-a11y` → `@adobe/react-spectrum`），与根依赖是否显式声明无关，删掉也减不了副本。不影响生产包 |
| 首页全量数据下推客户端 | 首页按请求动态渲染，8 分类 / 72 站点全量下发到客户端，数据量未到需要分页的规模 |
| 匿名函数 props | 存量代码仍有违反 `vercel-react-best-practices` 的匿名函数 props，新代码须避免 |
| `formatBytes` 输出无空格 | 拼接为 `"1KB"` 而非 `"1 KB"`，属既有输出格式，改动会牵动所有引用处文案 |
| 分类页使用 UUID 路径 | `/c/<id>` 直接复用 `ds_categorys.id`，可被收录但 URL 不可读。换 slug 需要给线上库加列 + 唯一索引 + anon 列授权，还要同步 `PUBLIC_CATEGORY_FIELDS` 与后台表单，暂缓 |
| 分类页缺独有导语 | `ds_categorys.desc` 是半接通状态：表里有列、`/api` 的 INSERT 白名单也有，但 anon 列授权、`PUBLIC_CATEGORY_FIELDS` 与后台表单都没接。不补的话 8 个分类页只是首页子集，内容偏薄 |
| `llms.txt` 收益不可验证 | 只对会解析机器可读清单的引擎有意义，Google 官方明确说不需要。保持输出正确即可，不要围绕它做优化 |
| TypeScript 7 暂缓 | `typescript-eslint` 尚未支持 TS 7，当前继续使用 TypeScript 6 |
| 会话 Cookie HttpOnly 暂缓 | 当前 Supabase SSR 方案需要浏览器读取会话，暂不调整认证架构 |
| 生产触发器与初始化脚本不一致 | 生产库使用 `handle_ds_*` 触发器，`schema.sql` 使用 `set_updated_at`；当前已修复 email 引用，但两套触发器模型仍需人工决定是否统一 |
