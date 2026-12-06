# 代码规范与质量门禁

> 拆分自 [AGENTS.md](../AGENTS.md)。写代码、补测试、提交前先读本文。

## Lint 规则

项目使用 ESLint + Prettier 进行代码格式化：

```bash
pnpm lint          # 检查代码（ESLint 零告警 + tsc --noEmit + pnpm test）
pnpm lint:fix      # 自动修复
pnpm test          # 仅跑单元测试
```

**必须遵守的规则：**

- 使用 `unused-imports` 插件移除未使用的导入
- 导入顺序：type > builtin > object > external > internal > parent > sibling > index
- 组件属性排序：callbacksLast > shorthandFirst > reservedFirst
- 自闭合组件标签：`<Component />` 而非 `<Component></Component>`
- `return` 语句前必须空一行
- 不写 `console.*` 调试输出（`no-console` 为 warn，但 `pnpm lint` 使用 `--max-warnings 0`，因此同样会失败）

## TypeScript 规范

- 所有组件和工具函数必须使用 TypeScript
- 未使用的变量以 `_` 前缀命名（如 `_unused`）
- 优先使用 `AppTableFeatures`、`AppColumnDef` 等项目统一类型

## 单元测试

项目用 **Node.js >= 22.18 自带的 `node --test`**（CI 使用 Node 24），不引入 jest/vitest。Node 可直接执行 `.ts`，
所以测试文件里 `import ... from "../src/lib/utils.ts"` 这类显式扩展名原生可解析
（`tsconfig.json` 里对应开了 `allowImportingTsExtensions`）。

因此当前**只能测纯函数**。涉及 React 渲染、hook 的用例需要 router context，
必须另配渲染器，本项目功能简单、暂不引入。

- `tests/sort.test.ts` — `sortWebsites` 四层排序优先级、非变异语义（防回归到原地 `.sort()`）
- `tests/utils.test.ts` — `formatBytes`（含越界收敛）、`get`、`responseMessage`、`formatDate`
- `tests/user-profile.test.ts` — 头像候选链（GitHub 身份 > 登录资料 > 本地兜底）与展示名回退链
- `tests/auth-redirect.test.ts` — OAuth 失败码归一化（`error_code=signup_disabled` 优先）、提示文案与安全站内回跳
- `tests/website-fields.test.ts` — 站点可写字段白名单、类型校验与 https 链接校验（`src/lib/server/website-fields.ts`）
- `tests/list-query.test.ts` — 列表接口分页解析（条数封顶）、服务端排序白名单与 `LIKE` 通配符转义（`src/lib/list-query.ts`）
- `tests/icp-links.test.ts` — 页脚备案链接按环境变量生成，未配置不渲染（`src/lib/icp-links.ts`）
- `tests/swr-progress.test.ts` — 并行 SWR 请求的进度条引用计数（`src/lib/swr-progress.ts`）

接口路由本身无法在 `node --test` 下运行，入参校验逻辑一律抽成 `src/lib` 下的纯函数再测，不要写在 route 文件里。

新增测试放 `tests/*.test.ts`，`pnpm test` 自动发现，`pnpm lint` 会一并执行。

## Git 提交规范

使用 Conventional Commits 格式，类型与 `.release-it.json` 的 CHANGELOG 分组保持一致：

```
feat: 新功能
fix: 修复
perf: 性能优化
refactor: 重构
style: 代码格式（不影响逻辑）
docs: 文档更新
test: 测试
ci: CI / 工作流
build: 构建配置
chore: 构建/工具变动
revert: 回退
```

会话中有 AI 参与时，必须按用户级 `ai-commit-trailer` skill（不在仓库内）追加 trailer：`Co-authored-by` 只写产品名与 registry 邮箱，模型名只进 `Assisted-by`。完整规则见 [AGENTS.md](../AGENTS.md) 的「AI 参与的提交」，提交前用该 skill 的 `check` 自检。
