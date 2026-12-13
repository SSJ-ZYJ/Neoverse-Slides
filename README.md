# Neoverse-Slides

`slides.shenshijun.space` 的文稿索引与发布平台：Nuxt 门户负责发现与检索，Slidev 负责逐套构建可独立放映的文稿。

## 快速开始

```bash
bun install
bun dev                    # 门户 + 已发布文稿热更新（含详情页预览）
bun run dev:slide <slug>   # 单套文稿热更新
bun run build              # 门户 + 文稿 + 产物校验
```

开发端口从 `3002` 起，被占用时自动向后寻找；`NEOVERSE_SLIDES_HOST` 与 `NEOVERSE_SLIDES_PORT` 可覆盖起始值。

开发时直接修改 `slides/<slug>/slides.md`、组件或样式；已打开的放映页和详情页预览会自动更新，无需构建。发布到静态站点时才需要运行 `bun run build`。

`bun dev` 的终端只接收 Nuxt 快捷键，Slidev 在后台提供热更新。要使用 Slidev 自己的交互快捷键，单独运行 `bun run dev:slide <slug>`。

## 目录

```text
apps/web/                        Nuxt 门户
packages/slidev-theme-neoverse/  Slidev 主题
slides/<slug>/slides.md          文稿源码
scripts/                         清单生成、文稿构建、导出与校验
config/                          站点、开发端口与质量阈值
docs/                            现行架构、部署、格式与主题文档
```

## 添加一套文稿

```bash
bun run new:slide my-talk
bun run dev:slide my-talk
```

在 frontmatter 中补齐 `title`、`description`、`date`、`tags`、`status`、`theme: neoverse`、`author`、`category` 与 `lang`。`status: published` 才会进入门户与站点地图，`status: draft` 只在本地可见。清单、详情路径与站点地图由脚本派生，不手工维护。

## 文档

| 文档                                                               | 内容                         |
| ------------------------------------------------------------------ | ---------------------------- |
| [AGENTS.md](AGENTS.md)                                             | 跨目录约束、命令与验证矩阵   |
| [docs/architecture/overview.md](docs/architecture/overview.md)     | 构建面、数据流、路由与产物   |
| [docs/architecture/theme.md](docs/architecture/theme.md)           | 布局、样式与编写约束         |
| [docs/architecture/formatting.md](docs/architecture/formatting.md) | 格式化工具分工与文稿排版规则 |
| [docs/architecture/deployment.md](docs/architecture/deployment.md) | 静态托管与发布               |
| [docs/terminology/terms.md](docs/terminology/terms.md)             | 术语与用词对照               |

提交前运行 `bun run verify`，它串联格式、lint、文档、类型与构建检查。
