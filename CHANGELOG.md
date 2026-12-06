# Changelog

## [4.1.0](https://github.com/baiwumm/better-nav/compare/v4.0.4...v4.1.0) (2026-12-06)

### ✨ Features | 新功能

* **admin:** 接入服务端列表排序 ([8ee8b2d](https://github.com/baiwumm/better-nav/commit/8ee8b2d898b78b99e77910c3a73241ba3c7008b7))
* **db:** 网站名称改为分类内唯一 ([f2d1a51](https://github.com/baiwumm/better-nav/commit/f2d1a51fe709445c2886a7ecf6d8b1b4593e60e8))
* **seo:** 补充 Google 与 Bing 站点所有权验证标记 ([5fa29bd](https://github.com/baiwumm/better-nav/commit/5fa29bda6ca149fb4aabd2ee23eb0ee6aec850e3))

### 🐛 Bug Fixes | Bug 修复

* **admin:** 标签输入在输入法组词期间不再响应回车 ([ac324ea](https://github.com/baiwumm/better-nav/commit/ac324ea9c0636552a6aded624842706ce35a3e39))
* **admin:** 删除后当前页删空时自动退回上一页 ([81d1a8d](https://github.com/baiwumm/better-nav/commit/81d1a8d41e4ae58ec11e47b87395008c3d7b86e1))
* **admin:** 释放 Logo 预览的 object URL ([351fde5](https://github.com/baiwumm/better-nav/commit/351fde5716be5983611dd00116e64d50f90455b1))
* **api:** 列表接口限制每页条数并转义模糊查询通配符 ([c6ec4f3](https://github.com/baiwumm/better-nav/commit/c6ec4f368322dd59cc9a2fcdf3d832a920398085))
* **api:** 统一错误状态码并隐藏内部异常 ([feafa16](https://github.com/baiwumm/better-nav/commit/feafa16620aee173e652e5130217ade655c64228))
* **api:** 新增站点接口补字段白名单与类型校验 ([4895e4a](https://github.com/baiwumm/better-nav/commit/4895e4a2b1eb594c5fe6c29a316423eddf8e7167))
* **auth:** 移除 proxy 的 code 遗留分支 ([7dc2d62](https://github.com/baiwumm/better-nav/commit/7dc2d62dfa9f375d5ba939ae189fc24e93881e42))
* **cache:** 显式刷新 sitemap 与 llms ([a3a28a9](https://github.com/baiwumm/better-nav/commit/a3a28a9e43f8d813a977dde59813b1ebb439048f))
* **db:** 修复删列后 INSERT 触发器引用 email ([cf8d68c](https://github.com/baiwumm/better-nav/commit/cf8d68c1b0df3bb15e0160377beb67e2b4fa54bc))
* **deps:** 将 ESLint 固定到 9.39.5 ([8f519f2](https://github.com/baiwumm/better-nav/commit/8f519f23288192a5ea75a4041e4594eaf70b1af4))
* **deps:** 升级 cross-spawn 与 minimatch 以修复安全告警 ([d490024](https://github.com/baiwumm/better-nav/commit/d4900248a58bfeb08bb7298e20986b7b0401f09a))
* **footer:** 备案链接在环境变量未配置时不再渲染 ([9ada781](https://github.com/baiwumm/better-nav/commit/9ada781adb119035edd63155366722f4e7fd7fa1))
* **lint:** 修复 OG 图片的跨平台 ESLint 误报 ([233d06d](https://github.com/baiwumm/better-nav/commit/233d06d59902c346f66329784b7708f95aac57c9))
* **login:** 移除登录提交后 2 秒清空全部 toast 的逻辑 ([3a79eb2](https://github.com/baiwumm/better-nav/commit/3a79eb2f80f23b1d77339d3f4598d3a83ea42bed))
* **login:** 支持安全回跳并优化登录交互 ([ac8c285](https://github.com/baiwumm/better-nav/commit/ac8c28571710599fcc16355748ee362ae2da7a05))
* **metadata:** 仅保留文件约定 favicon ([ebea260](https://github.com/baiwumm/better-nav/commit/ebea260fac9fbaad7c01900414e4682d2685f9ce))
* **security:** 对齐 CSP nonce 与动态脚本 ([c9fa5cc](https://github.com/baiwumm/better-nav/commit/c9fa5cc602634232c2fb8b1c0316b5a82e52bd14))
* **security:** CSP 脚本策略改用 nonce ([9564e43](https://github.com/baiwumm/better-nav/commit/9564e43953742c6f6c426ab8cd4608338170bd1e))
* **seo:** sitemap 读不到更新时间时省略 lastmod ([e93e7d6](https://github.com/baiwumm/better-nav/commit/e93e7d6df3db3af2da37cbc01a91cdda98cfed6d))
* **storage:** 删除站点先删库再清理 Logo ([f8c4ef2](https://github.com/baiwumm/better-nav/commit/f8c4ef2d5fdeb3a0b1abd7229eeca5033df59d4a))
* **swr:** 并行请求共享进度条引用计数 ([8c994b3](https://github.com/baiwumm/better-nav/commit/8c994b3ca155c68ca0b32419c87bb99669789d85))
* **ui:** 移除全局路由转场动画 ([856a0ae](https://github.com/baiwumm/better-nav/commit/856a0ae93d85b2a6b4671d7c60b33c9eb9ebbb67))

### 🎫 Chores | 其他更新

* 声明 Node 版本约束并同步测试清单文档 ([2b1a6cb](https://github.com/baiwumm/better-nav/commit/2b1a6cbccadb54680eb22685b511c984c48fcb32))
* **deps:** 升级 motion 到 15 ([512047f](https://github.com/baiwumm/better-nav/commit/512047f206ec126ba3485001b91648d6444086e9))
* **deps:** 升级 Next 与常规依赖 ([095db3d](https://github.com/baiwumm/better-nav/commit/095db3d0f00c6fd3379a8188e60147e3ef84a646))
* **deps:** 升级 theme-switch-animation 到 0.7.1 ([8b4570a](https://github.com/baiwumm/better-nav/commit/8b4570a6eb7aae9639e89a9f415c8cb9c2110a1f))
* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([#11](https://github.com/baiwumm/better-nav/issues/11)) ([9e4e01d](https://github.com/baiwumm/better-nav/commit/9e4e01dfbdbf84cf7bab8f35a4665af241661b4b))
* **deps:** bump minimatch from 11.0.9 to 11.0.10 ([#12](https://github.com/baiwumm/better-nav/issues/12)) ([995246a](https://github.com/baiwumm/better-nav/commit/995246a09124998c4b9911bc84796b674b476a38))
* **deps:** bump the npm-minor-patch group with 8 updates ([#10](https://github.com/baiwumm/better-nav/issues/10)) ([769bca3](https://github.com/baiwumm/better-nav/commit/769bca3dac28f33ee7d1e077af2559cea2bb4a36))
* **env:** 清空示例备案号 ([23a8a23](https://github.com/baiwumm/better-nav/commit/23a8a231c35a3daa7c13606bddcbb432eda6137c))
* **lint:** 启用核心规则并强化质量门禁 ([39cb9e3](https://github.com/baiwumm/better-nav/commit/39cb9e3402110972cedc7bfd45e1a26831cf12e3))

### 📝 Documentation | 文档

* 将项目文档同步为当前现状 ([d64d442](https://github.com/baiwumm/better-nav/commit/d64d4424ef1d2f660f6986165bc5acf2fe6e111f))
* 删除已闭环审计与历史归档 ([2280f48](https://github.com/baiwumm/better-nav/commit/2280f48a528bc22e345b7a7532847da3df86eae5))
* 校准安全扫描与 Agent 工具引用 ([bcf2ff6](https://github.com/baiwumm/better-nav/commit/bcf2ff6e73f5a9baa7b1bd3c1b5d68243ecafab3))
* **audit:** 更新后续修复执行结果 ([27757e8](https://github.com/baiwumm/better-nav/commit/27757e83c4c98d51f1b704a35740deddae5675b1))
* **audit:** 记录两项依赖与认证决策 ([39ef9b4](https://github.com/baiwumm/better-nav/commit/39ef9b4c5307dc4292ef690aed6c32fc9f4ce396))
* **audit:** 记录审计修复进度与待决策项 ([f1de602](https://github.com/baiwumm/better-nav/commit/f1de6027e579678a22f4698754de00fdc1c67d33))
* **audit:** 记录生产迁移与本地验证结果 ([f3804c7](https://github.com/baiwumm/better-nav/commit/f3804c7945bb8287149a51764cc937b4928335b1))
* **auth:** 归档废弃的邮箱白名单迁移指南 ([fe21f64](https://github.com/baiwumm/better-nav/commit/fe21f64a1210ea4105119a60530f56b076f463e8))
* **og:** 更正 OG 图片生成与缓存注释 ([232c684](https://github.com/baiwumm/better-nav/commit/232c684956d70d683b10e398de4d5a210873daf8))
* **readme:** 将截图移出公开资源目录 ([3393a2a](https://github.com/baiwumm/better-nav/commit/3393a2a24a7d4adf77f2dfd2f0f1e584408a340f))

### 💄 Styles | 风格

* **font:** 恢复全文 Maple 字体 ([863b066](https://github.com/baiwumm/better-nav/commit/863b066dbeb99c150b240b49348d5c518f25313e))

### ♻ Code Refactoring | 代码重构

* **db:** 删除未使用的 email 列 ([e35a096](https://github.com/baiwumm/better-nav/commit/e35a09606e2ee6f216943dc0e1c4235527551fa1))
* **hooks:** 精简客户端单例与重复校验 ([d2fd220](https://github.com/baiwumm/better-nav/commit/d2fd22036fbed93d326a781bd7fe5007fff26a44))
* **utils:** 移除嵌套读取的 any 类型 ([c6bacf8](https://github.com/baiwumm/better-nav/commit/c6bacf809b83fb64fa91e7d09a9956a9d0739429))

### ⚡ Performance Improvements | 性能优化

* **admin:** 分类列表改读站点计数视图 ([3d92208](https://github.com/baiwumm/better-nav/commit/3d92208e13e69f3eb02e7f1d1210cf975dc0100b))
* **font:** 正文使用系统字体 ([d55fd6f](https://github.com/baiwumm/better-nav/commit/d55fd6f386848ec94e35fd237b59d698399b0970))
* **home:** 点击计数改公开 API 并延迟加载 Supabase ([81033e6](https://github.com/baiwumm/better-nav/commit/81033e6c92191aa6491fcb4f4a33df73a3467854))
* **logo:** 裁剪后缩放并输出 WebP ([913a962](https://github.com/baiwumm/better-nav/commit/913a96294218c9007a94b240cd803ebd6d5c4ce3))

### 🔧 Continuous Integration | CI 配置

* 固定第三方 Action 并收紧发布权限 ([dc2e982](https://github.com/baiwumm/better-nav/commit/dc2e9828e28b7ea69f96f2e3d45206883ab8e2db))
* 将 Next.js 依赖排除自动合并 ([8ffa736](https://github.com/baiwumm/better-nav/commit/8ffa73663e31ed51b9152af67a71b04793871085))
* **deps:** 升级 fetch-metadata 到 v3.1.0 ([0bc1248](https://github.com/baiwumm/better-nav/commit/0bc12482d259dd20e72474dc9babc65e3411631c)), references [#9](https://github.com/baiwumm/better-nav/issues/9)

## [4.0.4](https://github.com/baiwumm/better-nav/compare/v4.0.3...v4.0.4) (2026-11-24)

### 🔧 Continuous Integration | CI 配置

* **release:** 发版改为 tag 触发，复检后由 workflow 建 Release ([d0816e1](https://github.com/baiwumm/better-nav/commit/d0816e17c138d82552f401a8b2a0af4e0eded556))

## [4.0.3](https://github.com/baiwumm/better-nav/compare/v4.0.2...v4.0.3) (2026-11-23)

### ✨ Features | 新功能

* **seo:** 公开页改 ISR 并抽出不带 cookie 的只读客户端 ([36b5cc6](https://github.com/baiwumm/better-nav/commit/36b5cc63be79726e036eea9a42365c91bc2b1717))
* **seo:** 首页元信息前置主词并补结构化数据 ([917dd73](https://github.com/baiwumm/better-nav/commit/917dd73aaafcf5dd0ad901a98b337423cb8c433f))
* **seo:** 新增分类落地页与 llms.txt ([4b75631](https://github.com/baiwumm/better-nav/commit/4b75631a81b6ff0062d6ed51fa967762698223e3))

### 🐛 Bug Fixes | Bug 修复

* **seo:** 修正 sitemap lastmod 与 robots 屏蔽范围 ([657a7ab](https://github.com/baiwumm/better-nav/commit/657a7ab1bed21ca017d67e4eadb00d1a3ff9a80e))
* **structured-data:** 移除未使用的导入 ([8bb6c06](https://github.com/baiwumm/better-nav/commit/8bb6c0672321065170c62a079afb5059ea7e761d))

### 🎫 Chores | 其他更新

* 统一行尾为 LF 并标记二进制资源 ([201bb42](https://github.com/baiwumm/better-nav/commit/201bb42b36f78c37425b3aee74aad226e92bfcb4))
* **assets:** 兜底头像替换为 avatar.png（512x512） ([cf91e17](https://github.com/baiwumm/better-nav/commit/cf91e175b627f37ff60f50359af621d621fc06b0))
* **deps:** 升级 release-it 以修复 basic-ftp 告警 ([bbf24dc](https://github.com/baiwumm/better-nav/commit/bbf24dc9bcd05c736826e9caad1477a87a526b17)), references [#7](https://github.com/baiwumm/better-nav/issues/7) [#7](https://github.com/baiwumm/better-nav/issues/7)
* **deps:** bump motion from 13.5.1 to 14.14.0 ([#8](https://github.com/baiwumm/better-nav/issues/8)) ([190f7ff](https://github.com/baiwumm/better-nav/commit/190f7ff30f28941530c0b13301b732e446719c8f))
* **deps:** bump the npm-minor-patch group across 1 directory with 12 updates ([#7](https://github.com/baiwumm/better-nav/issues/7)) ([9c9aec3](https://github.com/baiwumm/better-nav/commit/9c9aec377dfa12285b02be46eb9f4d880bcd24ea))

### 📝 Documentation | 文档

* 同步 ISR、分类页与提交规范 ([f2057a6](https://github.com/baiwumm/better-nav/commit/f2057a66921620d3fb6aa677c8ca1a1623cb4cf0))
* **agents:** 明确 AI 参与提交的 trailer 写法 ([b7cbb60](https://github.com/baiwumm/better-nav/commit/b7cbb6053e4b2d58ff0175dc5bc4056496f32645))
* **github:** 补齐社区健康文件与 issue/PR/讨论模板 ([03506be](https://github.com/baiwumm/better-nav/commit/03506be36efe1f0f2d89ad268c9f0bcda1112ef2))

### 💄 Styles | 风格

* **home:** 移除首页可见的标题与导语 ([a4983a1](https://github.com/baiwumm/better-nav/commit/a4983a1bef39d643f91854c85982c2131e0fb5c1))

### ⚡ Performance Improvements | 性能优化

* **seo:** 首屏图标即时加载并补齐外链 rel ([962434e](https://github.com/baiwumm/better-nav/commit/962434e7184976890ba6db2e6eada0ed0c2cb7fb))

### 🔧 Continuous Integration | CI 配置

* **dependabot:** 仅对 minor/patch 开启自动合并 ([d0d4c35](https://github.com/baiwumm/better-nav/commit/d0d4c356380a4ac9075953596bd20f2d78cef003))
* **github:** 新增 CI 与 Dependabot 配置 ([2b63dc6](https://github.com/baiwumm/better-nav/commit/2b63dc681d1aee7afb5f21ac6102421f62f42e09))

## [4.0.2](https://github.com/baiwumm/better-nav/compare/v4.0.1...v4.0.2) (2026-11-09)

### 🐛 Bug Fixes | Bug 修复

* **routing:** 未知路径返回 404，仅 /admin 跳登录页 ([28fc14e](https://github.com/baiwumm/better-nav/commit/28fc14e96a22932131b950434e015b2b8dd0238a))

## [4.0.1](https://github.com/baiwumm/better-nav/compare/v4.0.0...v4.0.1) (2026-11-09)

### ✨ Features | 新功能

* **security:** 补安全响应头与生产环境 CSP ([1a0251b](https://github.com/baiwumm/better-nav/commit/1a0251b65d65e6f393069b8cfda9a0eec1a6988f))
* **seo:** 首页补 canonical，后台与登录页 noindex ([23b8143](https://github.com/baiwumm/better-nav/commit/23b81431bf25d340ff54163b07e6a2b9d7f888a1))

### 🐛 Bug Fixes | Bug 修复

* **api:** 公开接口只返回字段白名单，隐藏 email 与 user_id ([f992144](https://github.com/baiwumm/better-nav/commit/f992144aee81ca7d64d4ab91b9a5304ea12a371e))
* **db:** 访问计数固定 +1，匿名改为列级授权 ([25e1712](https://github.com/baiwumm/better-nav/commit/25e1712d0587ddd195f540558da4b0fd40f5f29d))

### 🎫 Chores | 其他更新

* **types:** 提交 next-env.d.ts，避免全新 clone 缺少 Next 类型增强 ([855d11b](https://github.com/baiwumm/better-nav/commit/855d11bb4a009a33a429f226165c1af236bab496))

### 📝 Documentation | 文档

* 同步访问计数与匿名列权限说明 ([fbd16f0](https://github.com/baiwumm/better-nav/commit/fbd16f027cf90052db115eecc96ca927e7495ad2))

### 💄 Styles | 风格

* 统一 prettier 行尾策略并修复遗留格式告警 ([15ad331](https://github.com/baiwumm/better-nav/commit/15ad3312edbae21cfb411ebf745d5d375de56072))

## [4.0.0](https://github.com/baiwumm/better-nav/compare/v3.11.0...v4.0.0) (2026-11-09)

### ⚠ BREAKING CHANGES

* **auth:** 部署需配置 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY，
  并从 Vercel 移除已废弃的 ADMIN_EMAILS 与 ANON_KEY

### ✨ Features | 新功能

* **auth:** OAuth 回调路由与登录失败提示 ([efab1fc](https://github.com/baiwumm/better-nav/commit/efab1fc46627da0b740fc03fba336ad5f3e53e35))
* **og:** 作者信息自动取自 GitHub 账户，移除作者环境变量 ([83a5fa8](https://github.com/baiwumm/better-nav/commit/83a5fa870ade4f6d2122f01a98e193b7ce609c5d))

### 🐛 Bug Fixes | Bug 修复

* **auth:** 用户头像改候选链解析，header 与 dropdown 共用同一地址 ([c47d70a](https://github.com/baiwumm/better-nav/commit/c47d70a9da350b690d545d58245325ba9c8609eb))
* **auth:** 登录按钮 pending 状态互斥，点击哪个只有哪个转圈 ([57726b1](https://github.com/baiwumm/better-nav/commit/57726b12ae39c7c17752116908e0febfabcbdc2d))
* **og:** Footer 移出客户端包，GitHub 请求回归服务端 ([f5026e5](https://github.com/baiwumm/better-nav/commit/f5026e5c5eb41c7997d27502f91c5608c7572fa5))
* **og:** 移除未使用的 avatarFallback 解构 ([b1c784e](https://github.com/baiwumm/better-nav/commit/b1c784eb7505c0ad2600f4afe9da353cbf8524e9))
* **ui:** footer 三列布局推迟到 lg，窄屏改单列堆叠并禁断行 ([366165a](https://github.com/baiwumm/better-nav/commit/366165aaf199721fe2897331ec69218e5bd9feb7))
* **ui:** footer 三行堆叠时备案行与其他两行对齐居中 ([045de66](https://github.com/baiwumm/better-nav/commit/045de662933c073b0201e9614891b6e33eaf140e))

### 🎫 Chores | 其他更新

* **deps:** 升级 Next 16.4.5 安全版与全量范围内依赖 ([3277de2](https://github.com/baiwumm/better-nav/commit/3277de29b490158d6a95589cc6c8ed89cc0d77bf))
* 清理无引用静态资源与冗余依赖声明 ([9742366](https://github.com/baiwumm/better-nav/commit/974236638c32f861463571d0b4340e6f91eb0652))
* 移除 release.yml 中已删除的 migrate-tags 脚本引用 ([0e39e4f](https://github.com/baiwumm/better-nav/commit/0e39e4ff3001384870bb684dc8af0407a2c52f45))

### 📝 Documentation | 文档

* 修正 README 在线预览域名为 nav.baiwumm.com ([d8fa205](https://github.com/baiwumm/better-nav/commit/d8fa205534ebacfb0c18440b586c9ce6a647b5c2))
* 按 agent 文档标准收敛 AGENTS.md，同步修正 README 与 docs ([25c7b0e](https://github.com/baiwumm/better-nav/commit/25c7b0ef3e8bde104ca6d84b0403f970f8b8217e))
* 新增 Supabase 部署与 Agent 操作手册，精简 README ([9f164a9](https://github.com/baiwumm/better-nav/commit/9f164a974dc473c49d9614d949e33c171f458933))
* 更换 README 封面为瑞士国际·克莱因蓝浅色风格 ([75a8087](https://github.com/baiwumm/better-nav/commit/75a80872ae67e3c8ae43eb9700df5305da13d372))

### ♻ Code Refactoring | 代码重构

* **auth:** 登录鉴权改为「已登录即可写」，切换 publishable key ([209f585](https://github.com/baiwumm/better-nav/commit/209f585268ae83ba03103b69b93092269eed0551))

### 🔧 Continuous Integration | CI 配置

* Actions 运行时升级到 Node 24，消除 Node 20 弃用警告 ([5733484](https://github.com/baiwumm/better-nav/commit/5733484a9db1a6686cea5b00787e4a9cd7af711f))

## [3.11.0](https://github.com/baiwumm/better-nav/compare/v3.10.5...v3.11.0) (2026-10-12)

### ✨ Features | 新功能

* 客户端错误上报接入 error 边界，补全路由 loading ([ac0f719](https://github.com/baiwumm/better-nav/commit/ac0f71969cb125445a46709de2e8ce365bfa1f3e))

### 🐛 Bug Fixes | Bug 修复

* BackTop 进度圆环补充 aria-label，消除滚动时 react-aria 告警刷屏 ([d9db4e0](https://github.com/baiwumm/better-nav/commit/d9db4e02afa100a25fc2fd34352899ac8bcb5d90))
* 修复生产依赖缺失与浏览器端 Supabase 客户端重复创建 ([80cd927](https://github.com/baiwumm/better-nav/commit/80cd92720b89243190a582c0af6cb7b781dd4d97))
* 接口字段白名单、登出容错与非变异排序 ([373bff4](https://github.com/baiwumm/better-nav/commit/373bff48aa6911283cf77e9f22ca4a0a2a6b2575))
* 滚动条样式收敛至 :root 并常驻 scrollbar-gutter stable，修复带滚动条页面 Modal 退场卡死 ([52128ec](https://github.com/baiwumm/better-nav/commit/52128ec7d1ed6fcdc0266d9610b5b8773d4e409e))
* 移除首页分类网格 content-visibility，修复悬停位移与阴影被裁剪 ([c63d337](https://github.com/baiwumm/better-nav/commit/c63d33797aca37ccb60f3423cb81ef910c70a916))
* 站点名称改走 site.ts 统一兜底，修复缺少 NEXT_PUBLIC_APP_NAME 环境时预渲染崩溃 ([08af7a8](https://github.com/baiwumm/better-nav/commit/08af7a8a7163c12eb5e29dfca9c91aa1eae9f440))

### 🎫 Chores | 其他更新

* 删除已完成使命的 tag 迁移脚本 ([1c15108](https://github.com/baiwumm/better-nav/commit/1c151082b5d76941fafe8040c5e10a8de6298ac6))
* 移除死代码、修正过期配置并补全 PWA manifest ([2d1cf22](https://github.com/baiwumm/better-nav/commit/2d1cf225ecef852fcba4f00410c971932219033a))

### 📝 Documentation | 文档

* 删除已实施完成的网站批量操作计划文档 ([221696f](https://github.com/baiwumm/better-nav/commit/221696fa494cda8a91c370eb3594f85afb9e6a61))
* 同步 AGENTS.md 与 README 的技术栈、环境变量与结构说明 ([55db07e](https://github.com/baiwumm/better-nav/commit/55db07e9c19479e23670a6b7c758f1a1f73ab1eb))
* 拆分 AGENTS.md 详细内容至 docs/ 目录 ([8234443](https://github.com/baiwumm/better-nav/commit/8234443f29826b9b3cca074877359dda0f09ed84))
* 校正 AGENTS.md 结构图、禁改清单的例外条件，并记录技术欠账 ([d6bab02](https://github.com/baiwumm/better-nav/commit/d6bab029bf1a66f93dd0ac943818698f1e938f72))
* 补充 CI 一键发版入口说明 ([3a3e9b3](https://github.com/baiwumm/better-nav/commit/3a3e9b3624fa4a58d8b3908726a226aeecdf2a73))

### ♻ Code Refactoring | 代码重构

* 后台列表页抽取共享组件与状态机 ([560e2e9](https://github.com/baiwumm/better-nav/commit/560e2e99d5c17638de4ea527f1c4f0fd6ea63a5b))

### ⚡ Performance Improvements | 性能优化

* 请求超时、定时器优化与裁剪器按需加载 ([2877303](https://github.com/baiwumm/better-nav/commit/28773035c68d3532461f5054859e7cdec9a64f55))
* 首页改用 SSR 直出，并统一站点级常量兜底 ([3d08469](https://github.com/baiwumm/better-nav/commit/3d084698f79ecff3e07105a85dedffec7d692ec7))

### ✅ Tests | 测试

* 补充纯函数单元测试并收紧类型配置 ([2f50e52](https://github.com/baiwumm/better-nav/commit/2f50e5289bd983e1d413e5f2f77386f9906fe606))

## [3.10.5](https://github.com/baiwumm/better-nav/compare/v3.10.4...v3.10.5) (2026-10-09)

### ✨ Features | 新功能

* **assets:** 新增 README 封面图与 OG 预览图 ([1121e3a](https://github.com/baiwumm/better-nav/commit/1121e3ab130e1d65bec2cfca471cb56e66dc3cb9))

### 🎫 Chores | 其他更新

* **deps:** 升级 heroui、next、theme-switch-animation 等依赖 ([8f85965](https://github.com/baiwumm/better-nav/commit/8f85965c91500e35d705467ee587e7a630b7331d))
* lockfile 记录 packageManager 依赖，修复 CI frozen 安装 ([dbc5925](https://github.com/baiwumm/better-nav/commit/dbc5925f40df8a4c875d3d33d0bada0c645d4001))
* **release:** 发版 tag 增加 v 前缀并迁移历史 tag 与 Release ([99e1f2a](https://github.com/baiwumm/better-nav/commit/99e1f2a0dc24a437c5f0e01d69f05835ab0cfbd8))

### 🔧 Continuous Integration | CI 配置

* 升级 theme-switch-animation 到 0.4.0 版本 ([89e0b12](https://github.com/baiwumm/better-nav/commit/89e0b12ee29dfefba7a655bfe7c9e3afccf3a045))
* 新增 GitHub Actions 自动发版工作流 ([7035c0b](https://github.com/baiwumm/better-nav/commit/7035c0b1c0753c3733044679a462f50ff5b1c9a0))

## [3.10.4](https://github.com/baiwumm/better-nav/compare/v3.10.3...v3.10.4) (2026-09-22)

### 🐛 Bug Fixes | Bug 修复

* **CategoryIndicator:** 调整悬停状态下的颜色样式 ([d553096](https://github.com/baiwumm/better-nav/commit/d5530963ead084970b48964ec66befd37652e6ad))

### 🎫 Chores | 其他更新

* **deps:** 升级 theme-switch-animation 依赖包到 v0.2.0 版本 ([ca16de3](https://github.com/baiwumm/better-nav/commit/ca16de34a0e5ca54d6e89f7b50cb246008bcaa42))

## [3.10.3](https://github.com/baiwumm/better-nav/compare/v3.10.2...v3.10.3) (2026-09-20)

### ✨ Features | 新功能

* **supabase:** 新增数据库初始化脚本，开箱即可建表 ([c0a367d](https://github.com/baiwumm/better-nav/commit/c0a367de96fd40f9f1c43df600630b684ada2f96))

## [3.10.2](https://github.com/baiwumm/better-nav/compare/v3.10.1...v3.10.2) (2026-09-17)

### ✨ Features | 新功能

* **websites:** 网站列表支持多选与批量移动分类、批量删除 ([8914179](https://github.com/baiwumm/better-nav/commit/8914179e20f2f0d2d9a7d56b684c2ad3fb83b3ea))

### 🐛 Bug Fixes | Bug 修复

* **websites:** 修复网站管理中分类选择器的值处理问题 ([986f09f](https://github.com/baiwumm/better-nav/commit/986f09f358ae4dcfba18dffc8f113d047dc5bb47))

## [3.10.1](https://github.com/baiwumm/better-nav/compare/v3.10.0...v3.10.1) (2026-09-15)

### ✨ Features | 新功能

* 添加 theme-switch-animation 依赖包 ([3642dab](https://github.com/baiwumm/better-nav/commit/3642dab74dbdb10f7ff9422ad2085e29a4446910))
* **ThemeSwitcher:** 使用新的主题动画库替换自定义钩子 ([d95e3f1](https://github.com/baiwumm/better-nav/commit/d95e3f1cde4df462e58808570e5db9413903a26f))

## [3.10.0](https://github.com/baiwumm/better-nav/compare/v3.9.0...v3.10.0) (2026-09-14)

### ✨ Features | 新功能

* **websites:** 添加选择器清空按钮功能 ([1d1cfe1](https://github.com/baiwumm/better-nav/commit/1d1cfe1eb27f972ed88dd4cd90a515f187eaeb04))

### 🐛 Bug Fixes | Bug 修复

* **table:** 修复 TanStack Table v9 升级遗留的类型错误 ([4999b8c](https://github.com/baiwumm/better-nav/commit/4999b8c4b21f197cce45e95d56b63577dfd98ddd))

### 🎫 Chores | 其他更新

* **deps:** 更新 @heroui/react 和相关依赖包版本 ([ac81781](https://github.com/baiwumm/better-nav/commit/ac817811380de2e41bb75c263d9466d62ec99a70))

### ♻ Code Refactoring | 代码重构

* 合并网站保存与 Logo 上传为单接口 ([553bd25](https://github.com/baiwumm/better-nav/commit/553bd25526034f2abbc46d65897d0d16d842ab9d))

## [3.9.0](https://github.com/baiwumm/better-nav/compare/v3.8.5...v3.9.0) (2026-09-04)

### 🐛 Bug Fixes | Bug 修复

* 修复 Server Component 中修改 cookie 报错 ([ebc2f25](https://github.com/baiwumm/better-nav/commit/ebc2f25b90608be93df5011d1a1bb7dadf24ba9a))

### 🎫 Chores | 其他更新

* 升级所有依赖包到最新版本 ([9ee2d7e](https://github.com/baiwumm/better-nav/commit/9ee2d7eb85106f4fac080a20c0d8200d087d0f50))
* add vercel-react-best-practices skill and update AGENTS.md ([2172628](https://github.com/baiwumm/better-nav/commit/2172628c24f378482a1286e898352d5247f6d929))
* replace eslint config with better-admin's and fix lint issues ([6b6da79](https://github.com/baiwumm/better-nav/commit/6b6da79c76988d73a0fd1d3f9239556dd2d99cd0))

### ♻ Code Refactoring | 代码重构

* 将远程 Maple Mono CN 字体改为自托管方式 ([c292a4b](https://github.com/baiwumm/better-nav/commit/c292a4b4cb1139c827cd2ff7d813afa0e02d5da9))
* apply vercel-react-best-practices - extract useCallback for event handlers ([e0100f7](https://github.com/baiwumm/better-nav/commit/e0100f73bb674070264141bafa7f351e41c02c15))

## [3.8.5](https://github.com/baiwumm/better-nav/compare/v3.8.4...v3.8.5) (2026-08-12)

### ✨ Features | 新功能

* **auth:** 登录鉴权加固 - 三层管理员白名单与 RLS 兜底 ([f6e6de7](https://github.com/baiwumm/better-nav/commit/f6e6de76abc96addb31ce464385d161d2993f764))

### ♻ Code Refactoring | 代码重构

* **request:** 以 SWR 替换手写 useRequest 保持行为一致 ([4ce723c](https://github.com/baiwumm/better-nav/commit/4ce723c275bcf75b17719cf05df475a36a8e5a43))

## [3.8.4](https://github.com/baiwumm/better-nav/compare/v3.8.3...v3.8.4) (2026-08-12)

### 🎫 Chores | 其他更新

* **lint:** 升级 ESLint 至 v10 并同步 eslint 配置 ([c408858](https://github.com/baiwumm/better-nav/commit/c408858601d140315ac8873d2d54fedc09c76b22))

### 💄 Styles | 风格

* **backtop:** 移除回到顶部按钮 hover 阴影 ([cd5ebdc](https://github.com/baiwumm/better-nav/commit/cd5ebdc83c0e39ea892412de8228c38a76b96889))

## [3.8.3](https://github.com/baiwumm/better-nav/compare/v3.8.2...v3.8.3) (2026-08-11)

### 🎫 Chores | 其他更新

* **lint:** 修复 ESLint 检查不通过的问题 ([18465ff](https://github.com/baiwumm/better-nav/commit/18465ffaea031ff4971cafd7cd6a42d2b0c3d7a9))

### ♻ Code Refactoring | 代码重构

* 优化首屏与运行时性能并加固 API 鉴权 ([e94f60b](https://github.com/baiwumm/better-nav/commit/e94f60bea8dba87c0682fcb58f7d8311a2e3ba22))

## [3.8.2](https://github.com/baiwumm/better-nav/compare/v3.8.1...v3.8.2) (2026-08-11)

### 🐛 Bug Fixes | Bug 修复

* **admin:** 修复编辑网站时 Logo 被上一次新增的 Logo 覆盖 ([e0125a4](https://github.com/baiwumm/better-nav/commit/e0125a493ef2079be5d78827e3f5e696d1ef3845))
* **admin:** Logo 裁剪框跟随原图比例，支持非正方形图片 ([2824929](https://github.com/baiwumm/better-nav/commit/28249291aa51f5711e6c092642c33f6f0373779e))

### 🎫 Chores | 其他更新

* **deps:** 升级 Next.js 至 16.3.0 及配套依赖 ([9fc4ea4](https://github.com/baiwumm/better-nav/commit/9fc4ea43bf1d27d5a228139c55567fb308737640))

## [3.8.1](https://github.com/baiwumm/better-nav/compare/v3.8.0...v3.8.1) (2026-08-11)

### 🎫 Chores | 其他更新

* **deps:** 升级 HeroUI 至 3.2.4 并更新 Agent 文档索引 ([ba42748](https://github.com/baiwumm/better-nav/commit/ba427488ee386295ecb1a578189dfad940afc2e4))

## [3.8.0](https://github.com/baiwumm/better-nav/compare/v3.7.1...v3.8.0) (2026-08-11)

### ✨ Features | 新功能

* **home:** 首页新增右侧分类锚点指示器 ([198b580](https://github.com/baiwumm/better-nav/commit/198b580b04d7bf5e77b8980ad1d734180f808977))
* **transition:** 路由转场支持前进/后退方向感知滑动 ([c62cd58](https://github.com/baiwumm/better-nav/commit/c62cd589e76595ad1edf019604adef1a75feaf8f))

### 🐛 Bug Fixes | Bug 修复

* **home:** 修复客户端导航回首页时一直 loading ([041e950](https://github.com/baiwumm/better-nav/commit/041e9508ef49064a88a7cf7b45a16d9d009987af))
* **home:** 移除 Suspense 流式取数，修复客户端导航卡加载 ([7816bd4](https://github.com/baiwumm/better-nav/commit/7816bd473be66c93d408674619b4f5868214c778))
* **not-found:** 404页面适配暗黑模式并改用HeroUI Typography ([b305cdd](https://github.com/baiwumm/better-nav/commit/b305cdd311bf25fdd8b5b253e0d6d99a96c4a419))
* **og-image, proxy:** 重写OpenGraph图片生成并放行OG路由 ([880e463](https://github.com/baiwumm/better-nav/commit/880e46383647fd668ad9f3ad42476b807dda892a)), closes [#0a0a0a](https://github.com/baiwumm/better-nav/issues/0a0a0a)
* **transition:** 路由转场改为串行，先退出旧视图再进入新视图 ([7456b25](https://github.com/baiwumm/better-nav/commit/7456b255a8771fa407464d85ea250906bc524315))

### 🎫 Chores | 其他更新

* **home:** 移除全局 loading，admin 段单独保留路由加载态 ([b62415c](https://github.com/baiwumm/better-nav/commit/b62415cc4d08d03bc72f977e8b5f85eebbec22b6))

### ♻ Code Refactoring | 代码重构

* **backtop:** 优化回顶交互动画并修复滚动到顶后未隐藏 ([fa7bc54](https://github.com/baiwumm/better-nav/commit/fa7bc54c5c9eda760ba3ac87bea8c964c01021ae))
* **home:** 首页数据改为服务端取数 (RSC + Suspense) ([4a6a4f2](https://github.com/baiwumm/better-nav/commit/4a6a4f2d1aa7be2e4ebabfa7aae8aa94669cfa70))
* **typography:** 首页分类标题/登录应用名/用户菜单名改用Typography组件 ([aed5ee0](https://github.com/baiwumm/better-nav/commit/aed5ee05185528460f267b3f39467b1d95631d7f))

### ⚡ Performance Improvements | 性能优化

* **home:** 修复首页卡片出场动画并优化加载性能 ([cea463b](https://github.com/baiwumm/better-nav/commit/cea463bf3e51db043894cc1bfa3952989607332e))

## [3.7.1](https://github.com/baiwumm/better-nav/compare/v3.7.0...v3.7.1) (2026-08-05)

### 🐛 Bug Fixes | Bug 修复

* **globals.css:** 修正全局主题的OKLCH色彩配置 ([df637c0](https://github.com/baiwumm/better-nav/commit/df637c0dbae5df50de5685e9d3eea26da842daac))
* **layout, og-image:** 修复站点URL配置并优化OpenGraph图片生成 ([5ad223a](https://github.com/baiwumm/better-nav/commit/5ad223a358fc235f2d909afc7d62c9b86e93428d))

## [3.7.0](https://github.com/baiwumm/better-nav/compare/v3.6.6...v3.7.0) (2026-08-05)

### ⚠ BREAKING CHANGES

* 移除了ProgressBridge组件和相关API
```

* ``` ([214b8ca](https://github.com/baiwumm/better-nav/commit/214b8cacf2052924d10cde11e62bbc175932ccae))

### ✨ Features | 新功能

* **app:** 重命名应用、新增暗色模式适配与动态OpenGraph图片 ([a97b275](https://github.com/baiwumm/better-nav/commit/a97b2757d570e4571e6f7fc884b4da30dca41f4c))
* **heroui-react:** 新增HeroUI v3 React组件库技能工具集 ([c61a263](https://github.com/baiwumm/better-nav/commit/c61a2634814d538741e2eea305a6f1b6d0eb22d9))

### 🐛 Bug Fixes | Bug 修复

* **home:** 优化首页初始加载状态的判断逻辑 ([266634d](https://github.com/baiwumm/better-nav/commit/266634d613625f9320984eb6dd3d7efdaf81f2e7))
* **proxy:** 调整api路由认证处理与代理配置 ([a2d6a0f](https://github.com/baiwumm/better-nav/commit/a2d6a0fb701d2828c05c7ab9a1f7af917aef7008))

### 🎫 Chores | 其他更新

* **project:** 重命名项目为better-nav并更新全局配置 ([9f0eadb](https://github.com/baiwumm/better-nav/commit/9f0eadb59b1512c3a23efd2ca82eb7c7bca7973f))

### 📝 Documentation | 文档

* **readme:** 重命名项目为Better Nav并精简文档内容 ([d76dd09](https://github.com/baiwumm/better-nav/commit/d76dd094e36634ac13fe2d295fc97f833d95fd57))

### 💄 Styles | 风格

* **BackTop:** 调整组件配色，统一使用前景色与默认色 ([605b97b](https://github.com/baiwumm/better-nav/commit/605b97b00da8b549d019432d47d889e8107f5e4f))
* **eslint:** 使用 @antfu/eslint-config 统一代码风格 ([407066e](https://github.com/baiwumm/better-nav/commit/407066e1d4ab3d8f93a24f4919f273d250961bb4))

### ♻ Code Refactoring | 代码重构

* 拆分版权环境变量并优化元数据配置 ([00ee6cd](https://github.com/baiwumm/better-nav/commit/00ee6cde5278f2fb759efa4c5d5211a6bf9baa34))

### 👷‍ Build System | 构建

* **next-config:** 移除baiwumm图片远程域名配置 ([2a39223](https://github.com/baiwumm/better-nav/commit/2a392239597c761c974009f7f44eb659d7413f6b))

## [3.6.6](https://github.com/baiwumm/better-nav/compare/v3.6.5...v3.6.6) (2026-07-22)

### ⚡ Performance Improvements | 性能优化

* **layout:** 优化布局结构 ([5f6cae1](https://github.com/baiwumm/better-nav/commit/5f6cae181b86a84919e4e33d3def3ef73f465512))

## [3.6.5](https://github.com/baiwumm/better-nav/compare/v3.6.4...v3.6.5) (2026-07-15)

### 💄 Styles | 风格

* 优化加载和错误界面 UI ([c6cf809](https://github.com/baiwumm/better-nav/commit/c6cf809ddd959e6bda1dba042433258bf2f89987))

### ⚡ Performance Improvements | 性能优化

* 删除 LoadingContent 组件 ([d3ad5f8](https://github.com/baiwumm/better-nav/commit/d3ad5f87d636718615c8402d5c93b7ae74f2bd41))

## [3.6.4](https://github.com/baiwumm/better-nav/compare/v3.6.3...v3.6.4) (2026-07-07)

### 💄 Styles | 风格

* UI 调整 ([81ef0d0](https://github.com/baiwumm/better-nav/commit/81ef0d0185ec4cda66c0012ee60aa8b25cf15b3b))

## [3.6.3](https://github.com/baiwumm/better-nav/compare/v3.6.2...v3.6.3) (2026-07-07)

### ✨ Features | 新功能

* 安装 react-easy-crop 包，新增 Logo 裁剪功能 ([779c476](https://github.com/baiwumm/better-nav/commit/779c476d26e6e6bb7587dafa12131293c1d54e2a))

## [3.6.2](https://github.com/baiwumm/better-nav/compare/v3.6.1...v3.6.2) (2026-07-07)

### ⚡ Performance Improvements | 性能优化

* 样式调整，细节优化 ([3c32837](https://github.com/baiwumm/better-nav/commit/3c328376d252e338487fe4c7f08bb929fd9878e4))

## [3.6.1](https://github.com/baiwumm/better-nav/compare/v3.6.0...v3.6.1) (2026-07-07)

### ✨ Features | 新功能

* 更新 demo 截图 ([9ee34a8](https://github.com/baiwumm/better-nav/commit/9ee34a8ceed5bd9d522c11142e462436e3fe7064))
* 新增 @number-flow/react 和 lunar-typescript 包 ([ebad052](https://github.com/baiwumm/better-nav/commit/ebad0528fbf150d00d51d057317c4e296d7b43f1))
* **Header:** 顶部增加实时时间 ([37a2e46](https://github.com/baiwumm/better-nav/commit/37a2e46651b039c105e0f3e2755b1eb65bfe9d52))

### ⚡ Performance Improvements | 性能优化

* 优化 Image 组件的警告 ([4fb5c2e](https://github.com/baiwumm/better-nav/commit/4fb5c2e5e4577765ce11e2794d5852a83b8af0d5))

### 🔧 Continuous Integration | CI 配置

* 使用默认端口 ([5091a4f](https://github.com/baiwumm/better-nav/commit/5091a4fc932eec12e1f85fd04bc0e350bd8cce48))

## [3.6.0](https://github.com/baiwumm/better-nav/compare/v3.5.3...v3.6.0) (2026-07-06)

### ✨ Features | 新功能

* 更新 demo 截图 ([c36c979](https://github.com/baiwumm/better-nav/commit/c36c9792111ef18fe0437162e122e77f6717a36a))
* 优化首页  UI 样式排版 ([67be9ee](https://github.com/baiwumm/better-nav/commit/67be9ee2be9b0ac0c0d473a5a0c87e956f1e83d6))

### 💄 Styles | 风格

* 优化首页卡片加载样式 ([888d297](https://github.com/baiwumm/better-nav/commit/888d29739b313d265435ddd0cf805cebda5e825f))

### ⚡ Performance Improvements | 性能优化

* 去掉 @bprogress/core 包 ([ad8dc4c](https://github.com/baiwumm/better-nav/commit/ad8dc4c3926736bd80faadeeed1875f5067b2254))
* 去掉 query-string 包 ([a6b89dc](https://github.com/baiwumm/better-nav/commit/a6b89dc7df3a5524990dda25da1ba16140e7ea0b))

## [3.5.3](https://github.com/baiwumm/better-nav/compare/v3.5.2...v3.5.3) (2026-07-01)

### ✨ Features | 新功能

* 更新 demo 截图 ([f4a3e3d](https://github.com/baiwumm/better-nav/commit/f4a3e3d0dabb8e60078dd99a838290e64613b704))
* 更新包版本 ([59d8539](https://github.com/baiwumm/better-nav/commit/59d8539de8beee30f7670e405c42913f031654a7))

### 🐛 Bug Fixes | Bug 修复

* 修复编辑时，Logo 保存丢失的问题 ([b5e8ff7](https://github.com/baiwumm/better-nav/commit/b5e8ff74ac2519ea5ec339997c80774069ffb98e))

### 💄 Styles | 风格

* 优化 UI 主题样式 ([31a95c3](https://github.com/baiwumm/better-nav/commit/31a95c3546ba68c8c6fc0d5e6dfd61b2a835d982))
* **components:** 更新 Status 组件 variant 样式 ([c4a1b8d](https://github.com/baiwumm/better-nav/commit/c4a1b8dde2acaddfa59ff907fcb307352da435bd))

### ⚡ Performance Improvements | 性能优化

* 删除 umami 统计代码 ([4ea16b7](https://github.com/baiwumm/better-nav/commit/4ea16b7127a762a6122ae76599deafc41f951a5b))

### 🔧 Continuous Integration | CI 配置

* 更新 Hero UI 版本 ([9c2ffcb](https://github.com/baiwumm/better-nav/commit/9c2ffcbf5c11e030d786d394e1a654d75df283c2))
* 降低 eslint 到 v9 版本 ([b354db1](https://github.com/baiwumm/better-nav/commit/b354db12be7494a139fa7d9f96cc443b3cd0e613))

## [3.5.2](https://github.com/baiwumm/better-nav/compare/v3.5.1...v3.5.2) (2026-03-16)

### ⚡ Performance Improvements | 性能优化

* 删除 ProgressCircle 组件 ([8287c5f](https://github.com/baiwumm/better-nav/commit/8287c5f7994eb938e5b4baa5629c80fed27737ef))
* **BackTop:** 使用 Hero UI 的 ProgressCircle 组件，优化卡顿 ([54f1a4d](https://github.com/baiwumm/better-nav/commit/54f1a4d33f6dc121c62c15d3f3de52f259ab1475))

### 🔧 Continuous Integration | CI 配置

* 更新 Hero UI 版本 ([0f442ce](https://github.com/baiwumm/better-nav/commit/0f442ce5f076af0bf9a78b7ba33c48eab3cdb758))

## [3.5.1](https://github.com/baiwumm/better-nav/compare/v3.5.0...v3.5.1) (2026-03-11)

### 💄 Styles | 风格

* **FullLoading:** 样式优化 ([ecb22af](https://github.com/baiwumm/better-nav/commit/ecb22affbf94dbc0aa8c7f9fbae6fdb46cf7b3ff))

## [3.5.0](https://github.com/baiwumm/better-nav/compare/v3.4.11...v3.5.0) (2026-03-11)

### ✨ Features | 新功能

* 更新 demo 图 ([bd5b6ed](https://github.com/baiwumm/better-nav/commit/bd5b6ed099391dfc7a8a0773d03bc9ebb2844556))
* **DataTablePagination:** 分页使用 HeroUI 的 Pagination 组件 ([00fb216](https://github.com/baiwumm/better-nav/commit/00fb216af1c303ad4d6c54d2d3f9175df6666e49))

### 💄 Styles | 风格

* **UserAvatar:** 样式调整 ([42dc85d](https://github.com/baiwumm/better-nav/commit/42dc85de5667998154f269001c5545de998e68d0))

### ⚡ Performance Improvements | 性能优化

* 禁止 Image 图片优化 ([c327ade](https://github.com/baiwumm/better-nav/commit/c327ade445de64035d53ba21a6b8618ff7b3b9e0))
* 删除 AppSettings 组件，保持页面功能简洁 ([69449d8](https://github.com/baiwumm/better-nav/commit/69449d8390ac1866edceee25e5e2027a4d43215b))
* 删除没用的代码 ([01ed13b](https://github.com/baiwumm/better-nav/commit/01ed13b4443592c860f61b3425679e559b423bb7))
* 统一项目 Loading 状态 ([bec520d](https://github.com/baiwumm/better-nav/commit/bec520dd0c3352c607fab27c6e0038cf0a9d7eff))
* 细节调整优化 ([06e4042](https://github.com/baiwumm/better-nav/commit/06e40420cf4c6ee4331efe9decf9afe6d30af8a6))
* 细节优化 ([68f3b2b](https://github.com/baiwumm/better-nav/commit/68f3b2b6981108f1ffddb3bf01148d155cea6695))
* **Categorys:** 优化代码逻辑 ([cd95156](https://github.com/baiwumm/better-nav/commit/cd95156303d1206cc7698e6b64193f918ebbb402))
* **Websites:** 优化代码逻辑 ([5c54011](https://github.com/baiwumm/better-nav/commit/5c54011b014a60ec889ef1d4bc5e74b2c7c5839e))

### 🔧 Continuous Integration | CI 配置

* 更新 heroui 版本 ([cb47b43](https://github.com/baiwumm/better-nav/commit/cb47b4366656d6884a47ae97131a98604b7a52ad))
* 移除 zustand 包 ([0951d47](https://github.com/baiwumm/better-nav/commit/0951d4703c2c3c70c5d28b10c6d5911b27219387))

## [3.4.11](https://github.com/baiwumm/better-nav/compare/v3.4.10...v3.4.11) (2026-02-25)

### ✨ Features | 新功能

* 修改 apple 图标 ([5da1060](https://github.com/baiwumm/better-nav/commit/5da1060c2ae606b6e4ef3de7b1290f42dfd892ab))
* TS 类型和细节优化 ([91e77b9](https://github.com/baiwumm/better-nav/commit/91e77b9f10258327a45781fcff8a071df62b2f8a))

### 💄 Styles | 风格

* import 排序 ([6091784](https://github.com/baiwumm/better-nav/commit/609178402affe93e83b7074f3e9a8bc63b550709))

### ⚡ Performance Improvements | 性能优化

* **proxy:** 中间件过滤 api 接口 ([761eaec](https://github.com/baiwumm/better-nav/commit/761eaec469080cc445fad32853508b36b02856cc))

## [3.4.10](https://github.com/baiwumm/better-nav/compare/v3.4.9...v3.4.10) (2026-02-07)

### 🐛 Bug Fixes | Bug 修复

* **Websites:** 修复编辑时 Logo 回显报错的问题 ([1977817](https://github.com/baiwumm/better-nav/commit/197781708f4de91d26ec4a18388c9d35443de31e))

### 🎫 Chores | 其他更新

* Release v3.4.9 ([2ceeda7](https://github.com/baiwumm/better-nav/commit/2ceeda7a8fddafd332499cde487f03fea8a11fa1))
## [3.4.8](https://github.com/baiwumm/better-nav/compare/v3.4.9...v3.4.10) (2026-02-05)

### 🎫 Chores | 其他更新

* Release v3.4.8 ([6c61e93](https://github.com/baiwumm/better-nav/commit/6c61e939cdd61e12b4e0d462e38600e202833696))

## [3.4.8](https://github.com/baiwumm/better-nav/compare/v3.4.9...v3.4.9) (2026-02-05)

### 🎫 Chores | 其他更新

* Release v3.4.8 ([6c61e93](https://github.com/baiwumm/better-nav/commit/6c61e939cdd61e12b4e0d462e38600e202833696))

## [3.4.8](https://github.com/baiwumm/better-nav/compare/v3.4.7...v3.4.8) (2026-02-05)

### ✨ Features | 新功能

* **store:** 添加“主题动画”配置开关 ([8df0798](https://github.com/baiwumm/better-nav/commit/8df0798a4984b196e46379bcbfe06f2b63328fa4))

## [3.4.7](https://github.com/baiwumm/better-nav/compare/v3.4.6...v3.4.7) (2026-02-05)

### ✨ Features | 新功能

* 更新 Logo 链接生成方式 ([20d6f81](https://github.com/baiwumm/better-nav/commit/20d6f81bcccb3cee6e9cbdbfa2954fd7a3cf59f9))

## [3.4.6](https://github.com/baiwumm/better-nav/compare/v3.4.5...v3.4.6) (2026-02-04)

### ✨ Features | 新功能

* 新增 AppSettings 组件 ([0bd9f9f](https://github.com/baiwumm/better-nav/commit/0bd9f9f795653a70ace8091f380ee255d11e3231))

### 💄 Styles | 风格

* 细节优化 ([3cfa41d](https://github.com/baiwumm/better-nav/commit/3cfa41d955b51ef20f0957bb4e2e38f382e5308a))

## [3.4.5](https://github.com/baiwumm/better-nav/compare/v3.4.4...v3.4.5) (2026-02-03)

### ✨ Features | 新功能

* **NotFound:** 添加 404 页面 ([7feafa6](https://github.com/baiwumm/better-nav/commit/7feafa6da99ab871a59cc5f5e59d246b1a311fbd))

## [3.4.4](https://github.com/baiwumm/better-nav/compare/v3.4.3...v3.4.4) (2026-02-03)

### ✨ Features | 新功能

* 添加统计代码 ([06f2471](https://github.com/baiwumm/better-nav/commit/06f24712611b721b0089a7159086ba336a310cd6))
* update README.md ([ec5c534](https://github.com/baiwumm/better-nav/commit/ec5c534564894fabfddb36453fa87b1075e35b13))

## [3.4.3](https://github.com/baiwumm/better-nav/compare/v3.4.2...v3.4.3) (2026-02-02)

### ⚡ Performance Improvements | 性能优化

* **admin:** 优化分类接口请求逻辑 ([6b2a6e9](https://github.com/baiwumm/better-nav/commit/6b2a6e97a67dddb3c8705481d0726f0349cfb383))

## [3.4.2](https://github.com/baiwumm/better-nav/compare/v3.4.1...v3.4.2) (2026-02-02)

### 💄 Styles | 风格

* 调整卡片主题色 ([e1ba5d7](https://github.com/baiwumm/better-nav/commit/e1ba5d7c5cef44926330587f772054dc7a3a46e3))

## [3.4.1](https://github.com/baiwumm/better-nav/compare/v3.4.0...v3.4.1) (2026-02-02)

### ✨ Features | 新功能

* 删除网站的同时，应该也删除该网站下的 logo 文件 ([3ce8f88](https://github.com/baiwumm/better-nav/commit/3ce8f885b080457c1c070264c4b867c6061a59be))
* 修复中间件没有 过滤 Api 接口的问题 ([9a45213](https://github.com/baiwumm/better-nav/commit/9a45213a9d05294dd0acd0047a93a72e37f3ad1d))

## [3.4.0](https://github.com/baiwumm/better-nav/compare/v3.3.0...v3.4.0) (2026-01-30)

### ✨ Features | 新功能

* 动态设置边框动画颜色，细节调整 ([ad50774](https://github.com/baiwumm/better-nav/commit/ad507743da7c59f5a9f31a5e21f5d789b28e7677))
* 完成首页网站卡片的渲染 ([9e562ce](https://github.com/baiwumm/better-nav/commit/9e562ce1e335ba7a7295aaf22b73107ea0c82d48))
* **Home:** 添加“常用”标签 ([cbc832a](https://github.com/baiwumm/better-nav/commit/cbc832aa5136489341a60908cf8d507c841f946c))

### ⚡ Performance Improvements | 性能优化

* **LogoUpload:** 代码逻辑优化 ([47dd197](https://github.com/baiwumm/better-nav/commit/47dd197a1b489bec47c1a6742f60ca95c915a263))

## [3.3.0](https://github.com/baiwumm/better-nav/compare/v3.2.0...v3.3.0) (2026-01-29)

### ✨ Features | 新功能

* **categotys:** 细节优化 ([333a7da](https://github.com/baiwumm/better-nav/commit/333a7da85c7db2df24cc54503b7a50149edf38f4))
* **config:** 添加 Images 配置 ([8f30bed](https://github.com/baiwumm/better-nav/commit/8f30bed41fd98b5574f5ca1bd6a44af96dbcb5c1))
* **websites:** 完成 Logo 上传的功能 ([bbcdb85](https://github.com/baiwumm/better-nav/commit/bbcdb8520f1c204185219409e72dfe5b26118d9d))
* **websites:** 完成《网站列表》模块的 CURD 功能开发 ([b3a2b68](https://github.com/baiwumm/better-nav/commit/b3a2b68485cc353c634b7f16567683d249e49df1))

### ⚡ Performance Improvements | 性能优化

* 细节调整优化 ([9303b16](https://github.com/baiwumm/better-nav/commit/9303b166758b66c22618a370b60a11b6ce5ef75a))

## [3.2.0](https://github.com/baiwumm/better-nav/compare/v3.1.0...v3.2.0) (2026-01-28)

### ✨ Features | 新功能

* **Categorys:** 完成《网站分类》的 CURD 逻辑 ([8254ff5](https://github.com/baiwumm/better-nav/commit/8254ff5a8c6255dd4e3f43928fc3e35dcb977dfd))
* **Categorys:** 完善网站分类列表排版逻辑 ([0a13aef](https://github.com/baiwumm/better-nav/commit/0a13aef83b90ecc8d553b2568ebb3163bcbfba9c))
* **DataTablePagination:** 新增表格分页组件 ([c93ba97](https://github.com/baiwumm/better-nav/commit/c93ba97e4f6872e68ccf821422de55fc2c80b9a2))

### 💄 Styles | 风格

* 主题配色调整 ([2b34cfd](https://github.com/baiwumm/better-nav/commit/2b34cfd7e51198d7e86aef88d2b7ad9249d6a68b))

## [3.1.0](https://github.com/baiwumm/better-nav/compare/v3.0.0...v3.1.0) (2026-01-27)

### ✨ Features | 新功能

* 安装 Shadcn UI 库 ([5dc659e](https://github.com/baiwumm/better-nav/commit/5dc659e6ab340817dc460cc17acaa47dd0e83234))
* 更改 supabase 调用方式 ([580e338](https://github.com/baiwumm/better-nav/commit/580e338d64e303f4916cd85f3d5d8595654674dd))
* 完成《网站分类》模块的接口开发 ([55d2c7c](https://github.com/baiwumm/better-nav/commit/55d2c7c6c451102eb7e04a6f331c08ab3e762239))
* 完成登录逻辑 ([b437f4e](https://github.com/baiwumm/better-nav/commit/b437f4e0a04ff7b0c648a4ba1590df231ca2794b))
* 完善 SEO 元信息 ([a51cdec](https://github.com/baiwumm/better-nav/commit/a51cdec0b09d2cf7ceaaf03e68fa752d9f3e611d))
* **layout:** 完成页面的基本布局排版 ([a3f3d07](https://github.com/baiwumm/better-nav/commit/a3f3d0785db9682a5664eedf32b4bed2703dc8dd))

### 🐛 Bug Fixes | Bug 修复

* 修复 OAuth 登录失败的问题 ([abdcf3f](https://github.com/baiwumm/better-nav/commit/abdcf3faa60777f7af671092d415486fed536c54))

### 💄 Styles | 风格

* UI 更换为 Hero UI ([45bf572](https://github.com/baiwumm/better-nav/commit/45bf5725298dd7959d913338f1e55b34283112b5))

### ♻ Code Refactoring | 代码重构

* 使用 Next.js16.x 重构 ([ebb4d51](https://github.com/baiwumm/better-nav/commit/ebb4d51bfe42e743a3553eea64993d57f13d4ec0))
