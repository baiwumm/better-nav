# Better Nav 修复清单（按优先级排序）

- 对应审计：[AUDIT-2026-12-06.md](./AUDIT-2026-12-06.md)
- 基线：`main` @ `769bca3`
- 执行约定：按顺序逐项执行；每项完成后运行 `pnpm lint`（eslint + tsc --noEmit + 单测）及该项的专项验证，全部通过才提交；全程不推送，推送等待人工指令。
- 状态取值：`[ ] 待执行`、`[x] 已完成（提交号）`、`[~] 已完成（未提交）`、`[!] 未完成（原因）`、`[D] 需决策`
- 当前进度：R1–R9 已完成并提交；R10–R12 已拆分为 9 个独立提交；审计清单单独提交。全程未推送，其余事项待人工决策或进一步评估。

## 第一部分：可直接执行（不阻塞当前流程、收益明确）

| #   | 状态                    | 修复内容                                                                                                                             | 验收标准                                                     | 风险                                  | 对应审计项        |
| --- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------- | ----------------- |
| R1  | [x] 已完成（`d490024`） | `pnpm update cross-spawn minimatch`，仅改 lockfile                                                                                   | `pnpm audit` 为 0 漏洞；`pnpm lint` 通过                     | 极低（dev 链，semver 范围内）         | H1                |
| R2  | [x] 已完成（`4895e4a`） | 抽出 `pickWebsiteFields`，POST /api/websites 改用 INSERT 白名单，不再展开客户端 JSON                                                 | 新增单测覆盖白名单过滤与类型校验；`pnpm lint` 通过           | 低（字段集与现有表单一致）            | H2                |
| R3  | [x] 已完成（`c6ec4f3`） | 列表接口 `pageSize` 封顶、`like` 通配符转义；下拉 999 改为上限值                                                                     | 新增单测；`pnpm lint` 通过                                   | 低（封顶值 100，高于现有每页最大 50） | M6                |
| R4  | [x] 已完成（`9ada781`） | Footer 备案链接在环境变量为空时不渲染                                                                                                | `pnpm lint` 通过                                             | 低                                    | M8                |
| R5  | [x] 已完成（`ac324ea`） | TagInputs 回车判 `isComposing`                                                                                                       | `pnpm lint` 通过（已满足）；输入法实测待人工                 | 低                                    | M11               |
| R6  | [x] 已完成（`81d1a8d`） | 单删 / 批删成功后若当前页只剩被删行且非首页，回退一页                                                                                | `pnpm lint` 通过（已满足）；需人工在 /admin 回归（**待做**） | 低到中（hook 无自动化测试）           | M12               |
| R7  | [x] 已完成（`3a79eb2`） | 登录页移除 2 秒 `toast.clear()`                                                                                                      | `pnpm lint` 通过                                             | 低                                    | M11               |
| R8  | [x] 已完成（`e93e7d6`） | sitemap `lastmod` 无数据时省略；`ThemeSwitcher` aria-label 改中文（Footer 注释已随 R4 更正；OG 注释已随 R10 更正）                   | `pnpm lint` 通过                                             | 低                                    | L5 / L8 / L11     |
| R9  | [x] 已完成（`2b1a6cb`） | `package.json` 增加 `engines.node`，README / CONTRIBUTING 的 Node 要求对齐，`docs/code-standards.md` 补测试清单                      | `pnpm lint` 通过                                             | 低                                    | L7                |
| R10 | [x] 已完成（拆分提交）  | 清空 `.env.example` 备案号；修正 SECURITY / AGENTS / CONTRIBUTING 文档漂移；归档废弃鉴权指南；README 图片移出 `public`；更正 OG 注释 | `pnpm lint`、`pnpm build` 通过                               | 低                                    | L4 / L5 / L6 / L9 |
| R11 | [x] 已完成（`dc2e982`） | GitHub Actions 第三方 action 固定到 commit SHA；release 的 `contents: write` 收敛到发布 job                                          | Prettier 检查通过                                            | 低                                    | L10               |
| R12 | [x] 已完成（拆分提交）  | `get()` 移除 `any` 并补充原始值路径测试；上传与裁剪预览 object URL 生命周期清理；favicon 元数据去重                                  | `pnpm lint` 42/42、`pnpm build` 通过                         | 低                                    | L3 / L4 / L11     |

## 第二部分：需人工决策或进一步评估

| #   | 状态           | 事项                                                               | 需要决策的点                                                                                                 | 风险                             | 对应审计项 |
| --- | -------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | -------------------------------- | ---------- |
| D1  | [D]            | `eslint.config.mjs` 纳入核心规则集、关键 warn 升 error             | 禁改文件，需同意破例；升级后存量告警数量需评估                                                               | 中（可能一次暴露大量告警）       | H3         |
| D2  | [D]            | Dependabot 自动合并门禁补 build，或排除 next / `@next/*`           | 采用哪种策略；PR 上 build 需要可用的 Supabase 环境变量                                                       | 低                               | M1         |
| D3  | [D]            | Logo 上传缩放与压缩（建议限制边长 256px）                          | 是否改输出格式（WebP）；`next.config.ts` 的 `unoptimized` 是否保留                                           | 中（改变已存图与新增图的一致性） | M2         |
| D4  | [D]            | 字体切片或仅标题使用                                               | 是否保留全站等宽中文字体                                                                                     | 中（视觉变化）                   | M3         |
| D5  | [D]            | 点击计数改走 `/api`，supabase-js 按需加载；`package.json` 常量抽出 | 新增一个公开计数接口还是保留客户端 RPC                                                                       | 中                               | M4         |
| D6  | [D]            | 删除顺序改为先删库后清文件，按行内 `logo` 路径清理                 | 推翻现有「DB 零影响」设计取舍                                                                                | 中                               | M5         |
| D7  | [D]            | 分类列表的站点计数单独查询                                         | 用 RPC、计数列还是视图                                                                                       | 中                               | M6         |
| D8  | [D]            | 后台表头排序：接入服务端或移除                                     | 已确认当前为服务端分页 + 客户端排序，仅排当前页；需选择接入服务端排序或移除 UI                               | 中                               | M7         |
| D9  | [D]            | 唯一约束改为 `(name, category_id)`                                 | 需要线上库迁移，且要回写 `schema.sql`                                                                        | 中高（数据迁移）                 | M9         |
| D10 | [D]            | API 错误码语义化、401 统一跳登录                                   | 影响全部调用方与 `request()` 的错误分支                                                                      | 中                               | M10        |
| D11 | [D]            | CSP 改 nonce                                                       | 涉及 `src/proxy.ts` 与统计脚本（Clarity 内联脚本）                                                           | 中                               | M13        |
| D12 | [D]            | `src/lib/supabase/proxy.ts` 清理 `?code=` 遗留分支                 | 禁改文件                                                                                                     | 中                               | L1         |
| D13 | [D]            | `email` 列处置                                                     | 删列或触发器写入；其余文档与静态资源项已随 R10 完成                                                          | 低                               | L2         |
| D14 | [D]            | 登录成功改显式跳转、登录后回跳原页面；其余 L11 杂项                | 取决于 V4；服务状态文案、密码长度、键盘 / Ctrl 点击计数需产品确认                                            | 低到中                           | M11 / L11  |
| D15 | [D]            | 会话 cookie HttpOnly 加固评估                                      | 取决于 V5；需确认 `@supabase/ssr` 的 tokens-only 模式                                                        | 中                               | V5         |
| D16 | [D]            | 大版本依赖：motion 15、typescript 7                                | 人工评审 breaking changes；typescript-eslint 尚未支持 TS 7                                                   | 中高                             | 3.4        |
| D17 | [!] 部分待验证 | 待验证事项 V2–V6                                                   | V1 已关闭：accessor 列默认可排序，当前仅排当前页；OG 图已确认构建期静态生成，注释随 R10 更正。V2–V6 仍待验证 | —                                | 3.5        |
| D18 | [D]            | H4 与常规依赖升级                                                  | ESLint 插件 peer 支持风险，以及 Next 16.5、Supabase、React Aria、ESLint 等升级需人工评审                     | 中                               | H4 / 3.4   |
| D19 | [D]            | L3 剩余精简                                                        | Supabase 浏览器单例封装与重复大小校验是否继续收敛                                                            | 低                               | L3         |

## 执行日志

- R1：cross-spawn 7.0.6 → 7.1.2，minimatch 11.0.9 → 11.0.10，lockfile 10 行变动，`package.json` 未动。`pnpm audit` 输出 `No known vulnerabilities found`，`pnpm lint` 26/26 通过。提交 `d490024`。
- R2：新增 `src/lib/server/website-fields.ts` 与 `tests/website-fields.test.ts`（6 用例）；POST 改白名单 + 服务端必填 / 类型 / https 校验；PUT 共用同一函数且不再接受客户端 `logo`。首次 lint 暴露测试文件 6 处类型错误（tsc 生效），修正后 `pnpm lint` 通过，32/32。提交 `4895e4a`。
- R3：新增 `src/lib/list-query.ts` 与 `tests/list-query.test.ts`（6 用例）；两个列表 GET 接口改用 `parsePagination`（条数截断到 100）与 `containsPattern`；后台分类下拉 `pageSize` 改为 `MAX_PAGE_SIZE`。`pnpm lint` 通过，38/38。提交 `c6ec4f3`。说明：分类超过 100 个时下拉不再完整列出（此前上限 999）。
- R4：新增 `src/lib/icp-links.ts` 与 `tests/icp-links.test.ts`（3 用例）；Footer 改用 `buildIcpLinks`，未配置的备案项不渲染，两项都为空时保留空列以维持版权行居中。`pnpm lint` 通过，41/41。提交 `9ada781`。顺带更正了 Footer 上方与实现不符的「昵称自动跟随」注释（原属 R8）。
- R5：`tag-inputs.tsx` 回车处理前判断 `isComposing`。`pnpm lint` 通过，41/41。提交 `ac324ea`。
- R6：`use-admin-table-page` 新增 `refreshAfterDelete`，分类单删 / 站点单删 / 站点批删成功后改用。顺带证实了审计 M12 的推断：`table-core` 的 `table_autoResetPageIndex` 在 `manualPagination` 下默认不重置页码。`pnpm lint` 通过且 0 告警，41/41。提交 `81d1a8d`。**自动化门禁已过，但 /admin 的人工回归尚未进行**（末页仅一条时删除、末页批量全删）。
- R7：移除登录页 `setTimeout(toast.clear, 2000)`。`pnpm lint` 通过，0 告警，41/41。提交 `3a79eb2`。
- R8：`sitemap.ts` 两个 `lastModified` 兜底改为省略字段；`ThemeSwitcher` 的 `aria-label` 改为「切换主题」。`pnpm lint` 通过，0 告警，41/41。提交 `e93e7d6`。
- R9：`package.json` 增加 `engines.node >= 22.18.0`；README、CONTRIBUTING 对齐；`docs/code-standards.md` 补三个新测试文件并写明「接口入参校验抽成纯函数再测」。`pnpm lint` 通过，0 告警，41/41。提交 `2b1a6cb`。
- R10：清空 `.env.example` 的 ICP / 公安备案号（`23a8a23`）；SECURITY 移除不存在的 CodeQL 声明（`bcf2ff6`）；AGENTS / CONTRIBUTING 校准 `heroui-react` 与用户级 `ai-commit-trailer` 引用（`bcf2ff6`）；废弃鉴权指南移至 `docs/archive/`（`fe21f64`）；README 的 5 张图片移至 `docs/assets/`（`3393a2a`）；OG 注释改为「构建期静态生成」（`232c684`）。
- R11：`actions/checkout`、`pnpm/action-setup`、`actions/setup-node`、`dependabot/fetch-metadata` 全部固定到已验证的 commit SHA；release 默认权限改为 `contents: read`，仅发布 job 保留 `contents: write`。Prettier 检查通过。提交 `dc2e982`。
- R12：`get()` 的 `any` 改为 `unknown` 并增加原始值路径回归测试（`c6bacf8`）；`useFileUpload` 在卸载时释放 object URL，LogoUpload 在裁剪弹窗关闭、替换或卸载时释放预览 URL（`351fde5`）；favicon 只保留 `src/app/favicon.ico` 文件约定（`ebea260`）。`pnpm lint` 42/42、`pnpm build` 通过。

## 整体验证

| 检查               | 结果                                                                     |
| ------------------ | ------------------------------------------------------------------------ |
| `pnpm lint`        | R1–R12 全部通过；当前 ESLint 0 告警，单测 42/42                          |
| `pnpm audit`       | `No known vulnerabilities found`                                         |
| `pnpm build`       | 通过：编译、TypeScript、27/27 静态页面生成全部成功                       |
| `git diff --check` | 通过                                                                     |
| 提交 trailer       | 已有提交执行 `check --require-assisted-by`，0 失败；本清单提交前单独检查 |
| 提交 / 推送        | R10–R12 已拆分为 9 个独立提交；审计清单单独提交；全程未推送              |

本地 `.env` 已修正为完整的 Supabase URL、Publishable key 与 Storage bucket，旧 `ANON_KEY` / `ADMIN_EMAILS` 已清理；之前的构建环境阻塞已解除。

## 需要人工做的事

1. 在 `/admin` 回归 R6：末页仅一条时单删；末页全选批删。两种情况都应自动回到上一页，而不是停在空页。
2. 用中文输入法在新增站点的标签框里实测 R5：拼音组词时按回车只上屏，不应添加标签。
3. 逐项决策第二部分，建议先定 D1（`eslint.config.mjs`，禁改文件）、D2（Dependabot 自动合并门禁）与 D8（排序行为）。
4. 决定何时推送；推送仍等待人工指令。
