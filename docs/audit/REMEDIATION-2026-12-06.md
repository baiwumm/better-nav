# Better Nav 修复清单（按优先级排序）

- 对应审计：[AUDIT-2026-12-06.md](./AUDIT-2026-12-06.md)
- 基线：`main` @ `769bca3`
- 执行约定：按顺序逐项执行；每项完成后运行 `pnpm lint`（eslint + tsc --noEmit + 单测）及该项的专项验证，全部通过才提交；全程不推送，推送等待人工指令。
- 状态取值：`[ ] 待执行`、`[x] 已完成（提交号）`、`[~] 已完成（未提交）`、`[!] 未完成（原因）`、`[D] 需决策`
- 当前进度：R1–R12 与 D1–D14、D18–D19 已完成并提交；D15 与 D16 的 TypeScript 7 经人工决定保持现状；D17 的 V3/V6 待验证；3 个数据库迁移已在生产执行并自检通过。全程未推送。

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

| #   | 状态                                      | 事项                                                      | 需要决策的点                                                                             | 风险   | 对应审计项 |
| --- | ----------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------ | ---------- |
| D1  | [x] 已完成（`39cb9e3`）                   | `eslint.config.mjs` 纳入核心规则集、关键 warn 升 error    | 已启用核心推荐规则、`--max-warnings 0`，并修掉暴露的存量问题                             | 中     | H3         |
| D2  | [x] 已完成（`8ffa736`）                   | Dependabot 排除 `next` / `@next/*` 自动合并               | 普通 patch/minor 继续自动合并，Next 系依赖转人工评审                                     | 低     | M1         |
| D3  | [x] 已完成（`913a962`）                   | Logo 裁剪缩放并输出 WebP                                  | 最长边 256px、WebP 质量 0.85；旧图不变                                                   | 中     | M2         |
| D4  | [x] 已完成（`d55fd6f`，后按人工要求恢复） | 全文使用 Maple Mono CN                                    | 人工选择全文 Maple，接受约 1.77MB 字体首屏加载；保留 font-display: swap 与 unicode-range | 中     | M3         |
| D5  | [x] 已完成（`81033e6`）                   | 点击计数改 `/api/visit` + `sendBeacon`，Supabase 动态加载 | 首页卡片不再直接依赖 supabase-js；proxy 仅追加公开计数路由                               | 中     | M4         |
| D6  | [x] 已完成（`f8c4ef2`）                   | 删除先删库，再按行内 `logo` 清理                          | 存储清理失败不影响删除结果                                                               | 中     | M5         |
| D7  | [x] 已完成（`3d92208`）                   | 分类列表改读 `security_invoker` 计数视图                  | 不再嵌套返回全部站点；生产迁移已执行，8 分类 / 72 站点计数正常                           | 中     | M6         |
| D8  | [x] 已完成（`8ee8b2d`）                   | 后台表头接入服务端排序                                    | 白名单字段排序，非法参数 400，排序回第一页                                               | 中     | M7         |
| D9  | [x] 已完成（`f2d1a51`）                   | 网站名称改为 `(name, category_id)` 唯一                   | 允许跨分类同名；生产迁移已执行，旧全局唯一约束已移除                                     | 中高   | M9         |
| D10 | [x] 已完成（`feafa16`）                   | API 统一 400/401/409/500，隐藏原始异常                    | 请求层 401 统一回登录，业务错误码兼容 SWR                                                | 中     | M10        |
| D11 | [x] 已完成（`9564e43` + 后续修复）        | CSP nonce + `strict-dynamic`，HTML 路由动态渲染           | nonce 同时写入请求/响应头并传给主题、GA、Clarity；CSP 与 HTML nonce 已逐请求对齐         | 中     | M13        |
| D12 | [x] 已完成（`7dc2d62`）                   | proxy 清理 `?code=` 遗留分支                              | OAuth code 交换只保留在 `/auth/callback`                                                 | 中     | L1         |
| D13 | [x] 已完成（`e35a096`）                   | 删除未使用的 `email` 列                                   | 类型、schema、文档同步；生产迁移已执行，两表 email 列均已删除                            | 低     | L2         |
| D14 | [x] 已完成（`ac8c285`）                   | 登录安全回跳、状态文案、密码策略、modified click          | 邮箱与 OAuth 保留站内 `next`，只统计普通左键点击                                         | 低到中 | M11 / L11  |
| D15 | [!] 暂缓（人工决定）                      | 会话 cookie HttpOnly 加固评估                             | 人工决定保持现状，不改认证架构                                                           | 中     | V5         |
| D16 | [!] 部分完成（`512047f`）                 | motion 15 已升级；TypeScript 7 暂缓                       | typescript-eslint 尚未支持 TS 7；人工决定继续暂缓                                        | 中高   | 3.4        |
| D17 | [!] 部分完成                              | V1、V2、V4 与 OG 静态生成已确认                           | V3 输入法浏览器实测、V6 pnpm 行为仍待确认；V5 随 D15 保持现状                            | —      | 3.5        |
| D18 | [x] 已完成（`8f519f2` / `095db3d`）       | ESLint 固定 9.39.5，常规依赖升级                          | Next 16.5、Supabase 2.120、React Aria 3.54/1.23 等已通过 lint/build/audit                | 中     | H4 / 3.4   |
| D19 | [x] 已完成（`d2fd220`）                   | 精简 Supabase 单例与重复大小校验                          | 保留动态加载，统一文件校验入口                                                           | 低     | L3         |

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
- D1：启用 JS 核心推荐规则，关键格式与未使用规则升 error，lint 增加 `--max-warnings 0`；提交 `39cb9e3`。
- D2：Dependabot 自动合并排除 `next` 与 `@next/*`；提交 `8ffa736`。
- D3：Logo 裁剪最长边 256px，输出 WebP 质量 0.85；提交 `913a962`。
- D4：曾改为正文系统字体、Maple 仅用于标题（`d55fd6f`）；后按人工要求恢复全文 Maple Mono CN，接受相应首屏字体体积。
- D5：新增公开 `/api/visit`，卡片用 `sendBeacon`，Supabase 客户端动态加载，Header 常量移出 `package.json`；提交 `81033e6`。
- D6：单删与批删先删库，再按行内 `logo` 路径尽力清理存储；提交 `f8c4ef2`。
- D7：分类列表改读 `ds_categorys_with_counts` 视图；提交 `3d92208`，生产迁移已执行并自检通过。
- D8：分类与网站列表接入白名单服务端排序；提交 `8ee8b2d`。
- D9：网站名称唯一约束改为 `(name, category_id)`；提交 `f2d1a51`，生产迁移已执行并自检通过。
- D10：API 统一 400/401/409/500，内部错误泛化，请求层 401 回登录；提交 `feafa16`。
- D11：CSP 脚本策略改 nonce + `strict-dynamic`；提交 `9564e43`。后续修复将 CSP/nonce 写入请求头，HTML 路由改动态渲染，并向 ThemeProvider、GA、Clarity 传递 nonce；首页、登录页、分类页均验证 CSP 与 HTML nonce 一致。
- D12：删除 proxy 的 `?code=` 遗留 rewrite；提交 `7dc2d62`。
- D13：删除未使用 `email` 列并同步类型与文档；提交 `e35a096`，生产迁移已执行并自检通过。
- D14：邮箱与 OAuth 安全回跳、移除虚假状态、放宽密码策略、只统计普通左键点击；提交 `ac8c285`。
- D15：人工决定保持现状，不调整会话 cookie 与认证架构。
- D16：motion 升级 15.0.1；提交 `512047f`。TypeScript 7 经人工决定继续暂缓。
- D17：V1、V2、V4 与 OG 静态生成已确认；V3、V6 保留待验证；V5 随 D15 保持现状。
- D18：ESLint 固定 9.39.5（`8f519f2`）；Next 16.5、Supabase 2.120、React Aria 3.54/1.23 及常规 patch 升级（`095db3d`）。
- D19：移除多余 Supabase 单例缓存与重复大小校验；提交 `d2fd220`。
- V2：`revalidatePublicPages()` 显式刷新 `/sitemap.xml` 与 `/llms.txt`；提交 `a3a28a9`。

## 整体验证

| 检查               | 结果                                                                                                                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm lint`        | 通过：ESLint 0 告警，TypeScript 通过，单测 46/46                                                                                                                                                 |
| `pnpm audit`       | `No known vulnerabilities found`                                                                                                                                                                 |
| `pnpm build`       | 通过：Next.js 16.5.0，24/24 静态页面生成成功；HTML 路由按请求动态渲染                                                                                                                            |
| 数据库迁移         | 三个生产迁移均执行成功；视图、复合唯一约束、email 删除自检通过                                                                                                                                   |
| 本地 HTTP 验证     | `/`、`/login`、分类页、`/sitemap.xml`、`/llms.txt`、`/opengraph-image` 均 200；`/admin` 307 到登录；分类 API 200，非法排序 400，计数 API 合法/非法参数分别 200/400；CSP 与 HTML nonce 逐请求一致 |
| `git diff --check` | 通过                                                                                                                                                                                             |
| 提交 trailer       | `check --require-assisted-by --range origin/main..HEAD` 扫描 38 个提交，0 失败                                                                                                                   |
| 提交 / 推送        | 代码修复 38 个独立提交；审计清单单独提交；全程未推送                                                                                                                                             |

本地 `.env` 已修正为完整的 Supabase URL、Publishable key 与 Storage bucket，旧 `ANON_KEY` / `ADMIN_EMAILS` 已清理；之前的构建环境阻塞已解除。

## 需要人工做的事

1. 三个数据库迁移已在生产执行并通过自检，无需再次手动执行。
2. 在 `/admin` 回归 R6：末页仅一条时单删；末页全选批删。两种情况都应自动回到上一页，而不是停在空页。
3. 用中文输入法在新增站点的标签框里实测 R5；并在生产模式回归 D11 的 GA / Clarity / Vercel Analytics 脚本。
4. 完成 D17 的剩余验证：输入法浏览器差异、pnpm 行为；D15 与 TypeScript 7 保持现状。
5. 决定何时推送；推送仍等待人工指令。
