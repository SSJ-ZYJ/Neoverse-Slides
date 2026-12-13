# AGENTS.md

本文件约束整个仓库。目录级约定写在对应目录的 `AGENTS.md` 中，修改前先读最近的一份。

## 仓库布局

```text
apps/web/                        Nuxt 门户（首页、演示库、详情页）
packages/slidev-theme-neoverse/  Slidev 主题（布局、组件、样式）
slides/<slug>/                   文稿源码、局部组件与静态资源
scripts/                         清单生成、构建、导出、校验脚本
config/                          站点常量、开发端口、质量阈值
docs/                            现行架构与规范文档
```

## 就近读取

| 改动对象             | 先读                                       |
| -------------------- | ------------------------------------------ |
| 门户页面、组合式函数 | `apps/web/AGENTS.md`                       |
| 主题布局、组件、样式 | `packages/slidev-theme-neoverse/AGENTS.md` |
| 文稿内容与排期       | `slides/AGENTS.md`                         |
| 构建、导出、校验脚本 | `scripts/AGENTS.md`                        |
| 文档本身             | `docs/AGENTS.md`                           |

## 强制约定

1. 文稿 frontmatter 是元数据唯一来源。禁止在 Nuxt 页面、配置或脚本中手工登记文稿。
2. 生成物只由脚本产出，不手改：`apps/web/app/generated/`、`apps/web/public/data/`、`apps/web/public/generated/`、`apps/web/public/slides/`、`apps/web/public/vendor/`。
3. 门户与文稿互不侵入。门户用 iframe 嵌入构建后的文稿地址，不注入主题参数、不覆盖样式。
4. 主题只使用 Neoverse-UI 公开组件与语义令牌，不复制组件材质，不用选择器改写组件内部样式。
5. 一套文稿只声明一次真实的画布、字体与配色；固定视觉的演讲可以自行指定配色，公共主题文稿保留 `colorSchema: auto`。
6. 新增或修改依赖后运行 `bun install` 并提交 `bun.lock`；直接依赖使用精确版本，不使用 `^` 或 `~`。
7. TypeScript 固定在 6.0.x。Slidev 与 Nuxt 的当前版本依赖 TS 6，升级到 7 会产生类型冲突。
8. 一个事实只在一处维护。命令、阈值、术语分别在 `package.json`、`config/quality-budgets.json`、`docs/terminology/terms.md` 维护，其余位置只链接。
9. 文档只描述当前状态，不写“已实现”“即将支持”，也不给现行事实标注日期。带日期的计划与验证快照不进入 `docs/`。

## 命令

`package.json` 是命令的唯一维护处，下表是用途索引。

| 命令                          | 用途                                             |
| ----------------------------- | ------------------------------------------------ |
| `bun run dev`                 | 同步样式、生成清单、启动门户与文稿热更新服务     |
| `bun run dev:slide <slug>`    | 单套文稿热更新                                   |
| `bun run generate:manifest`   | 由 frontmatter 生成清单、站点地图与 `robots.txt` |
| `bun run build:portal`        | 生成清单并静态渲染门户                           |
| `bun run build:slides`        | 构建全部已发布文稿                               |
| `bun run build`               | 门户 + 文稿 + 产物校验                           |
| `bun run build:release`       | 先导出封面 / PDF / PPTX，再完整构建              |
| `bun run export:slides`       | 导出全部已发布文稿的封面、PDF 与 PPTX            |
| `bun run export:slide <slug>` | 导出单套文稿                                     |
| `bun run check`               | 生成清单并做 Nuxt 类型检查                       |
| `bun run check:notes`         | 检查文稿入口是否含有讲者备注                     |
| `bun run check:docs`          | 校验文档相对链接与行数预算                       |
| `bun run check:slide <slug>`  | 校验单套文稿的 frontmatter                       |
| `bun run new:slide <slug>`    | 新建文稿骨架                                     |
| `bun run format`              | Biome 与 Prettier 格式化                         |
| `bun run format:check`        | 只检查格式                                       |
| `bun run lint:biome`          | 仅运行 Biome linter                              |
| `bun run verify:output`       | 校验构建产物的路径与样式契约                     |
| `bun run verify`              | 格式、lint、文档、类型、构建的完整校验           |

## 验证矩阵

| 改动                 | 必须执行                                                         |
| -------------------- | ---------------------------------------------------------------- |
| 任意源码、文档或配置 | `bun run verify`                                                 |
| 主题或文稿           | `bun run verify`，并人工检查封面、内容最多页、终页、深色与 320px |
| 依赖、构建或导出脚本 | `bun run verify`，并用 `bun run build:release` 抽查封面与 PDF    |

`bun run verify` 依次执行格式检查、lint、文档检查、类型检查与构建，CI 运行同一组命令。视觉结论不来自自动化：布局、配色与字体必须打开页面确认。

## 依赖与版本

- 精确版本以根 `package.json` 与 `bun.lock` 为唯一来源。`packageManager` 固定 Bun 版本，CI 使用同一版本。
- GitHub Actions 固定到具体版本，例如 `actions/checkout@v7.0.1`，不使用 `@v7` 浮动主标签；升级时同时核对运行器要求与 `bun-version`。
- `@neoverse-ui/*` 由根 `package.json` 的 `overrides` 收敛，门户、主题与文稿只解析到一份实例。
- `@slidev/parser` 与 `@slidev/cli` 保持同一版本。页数统计与宽高比解析直接调用解析器，不另写扫描逻辑。
- 不使用依赖补丁。历史上两个补丁修正的问题已由上游修复；重新引入补丁须在 `docs/architecture/overview.md` 的依赖策略中说明原因与范围。

## 文档与过程材料

- 现行事实写 `docs/`；目录职责写对应 `AGENTS.md`；术语写在 `docs/terminology/terms.md`。
- 新增文档需在 `docs/AGENTS.md` 的目录表中登记，否则视为孤立文档。
- 行数预算与例外登记在 `config/quality-budgets.json`，由 `check:docs` 校验。

## 提交

- 提交前 `git status --short` 只应包含预期改动。
- 不提交 `node_modules/`、构建产物、`apps/web/.output/` 与日志文件。
- 未经明确要求不执行 `commit`、`push`、`rebase` 或改写历史。
