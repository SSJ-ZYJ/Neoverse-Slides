# 架构总览

Neoverse-Slides 由两个独立的静态构建面组成，中间的契约是文稿 frontmatter。

## 构建面

| 构建面      | 输入                      | 输出                                             |
| ----------- | ------------------------- | ------------------------------------------------ |
| Nuxt 门户   | `apps/web/` 与生成的清单  | `apps/web/.output/public/index.html` 等          |
| Slidev 文稿 | `slides/<slug>/slides.md` | `apps/web/.output/public/slides/<slug>/present/` |

版本由根 `package.json` 维护。两套产物合并到同一静态目录后一起发布，不需要服务端运行时。

## 数据流

```text
slides/<slug>/slides.md frontmatter
        │
        ├─ scripts/generate-manifest.ts
        │     ├─ apps/web/public/data/slides.json      门户运行时清单
        │     ├─ apps/web/app/generated/slides.ts      类型化清单模块
        │     ├─ apps/web/public/sitemap.xml
        │     └─ apps/web/public/robots.txt
        │
        ├─ apps/web/nuxt.config.ts 派生预渲染路由 → Nuxt 静态渲染
        │
        └─ scripts/build-slides.ts → Slidev 构建 → 静态文稿站点
                                      └─ 补齐客户端路由入口
```

`scripts/verify-output.ts` 在两侧构建完成后校验：页面入口存在、清单声明的每套文稿都有放映页、门户引用了同步的设计系统样式、客户端包内含玻璃材质契约。

## 路由

| 路径                                                     | 来源            | 说明                         |
| -------------------------------------------------------- | --------------- | ---------------------------- |
| `/`                                                      | Nuxt            | 首页                         |
| `/slides`                                                | Nuxt            | 演示库，支持搜索、筛选与排序 |
| `/slides/<slug>/`                                        | Nuxt            | 详情页，内嵌预览与资源链接   |
| `/slides/<slug>/present/`                                | Slidev          | 独立放映入口                 |
| `/slides/<slug>/present/<n>/`                            | Slidev 回退入口 | 直接访问第 n 页              |
| `/slides/<slug>/present/overview/`                       | Slidev 回退入口 | 缩略图视图                   |
| `/slides/<slug>/present/presenter/<n>/`                  | Slidev 回退入口 | 讲者视图                     |
| `/slides/<slug>/present/entry/`、`notes/`、`notes-edit/` | Slidev 回退入口 | 内嵌入口与备注视图           |

Slidev 是单页应用，构建脚本把上述客户端路由复制为静态 `index.html`，普通静态主机的目录索引即可支撑深链刷新。

## 产物结构

```text
apps/web/.output/public/
├── index.html
├── _nuxt/                     门户脚本与样式
├── vendor/neoverse-ui.css     同步的设计系统样式
├── generated/                 封面与 PDF / PPTX 导出
├── slides/
│   ├── index.html
│   └── <slug>/
│       ├── index.html
│       └── present/...
├── sitemap.xml
└── robots.txt
```

`generated/` 与 `slides/*/present/` 由脚本产出，不手工编辑。

## 质量校验

校验分三层，全部是确定性检查：

| 层级 | 入口                  | 覆盖                                         |
| ---- | --------------------- | -------------------------------------------- |
| 格式 | `format:check`        | Biome 与 Prettier 的分工边界                 |
| 契约 | `check:docs`、`check` | 文档链接与行数预算、frontmatter、Nuxt 类型   |
| 产物 | `verify:output`       | 页面入口、清单与产物的对应、样式与运行时契约 |

仓库不维护浏览器自动化测试。此前的四套 Playwright 脚本依赖开发服务器、Chromium 与示例文稿：门户预览回归、布局审计与切页审计都引用已删除的主题示例文稿，第四套校验第三方设计系统的控件尺寸；这些结论与构建产物的确定性检查重复，维护成本高于收益，因此不再保留。视觉结论改由人工检查：布局、配色、字体、深色模式与 320px 窄屏。

## 构建顺序

`build:portal` → `build:slides` → `verify:output`。门户静态渲染依赖清单，文稿构建写入同一输出目录，校验必须在两者之后。

## 开发端口

| 项目                   | 端口                  |
| ---------------------- | --------------------- |
| Neoverse-UI            | `3000`                |
| Neoverse 主站（`dev`） | `3000`                |
| Neoverse-Docs          | `3001`                |
| Neoverse-Slides        | `3002` 起自动向后查找 |

`scripts/dev.ts` 在启动前探测端口，被占用时依次尝试到 `3099`。`NEOVERSE_SLIDES_HOST` 与 `NEOVERSE_SLIDES_PORT` 可覆盖起始值。

## 依赖策略

运行时依赖集中在根 `package.json` 的 `overrides`：`@neoverse-ui/*` 全仓库只保留一份版本，避免门户、主题与文稿解析到不同实例。直接依赖使用精确版本，锁文件随变更提交。版本约束见根 `AGENTS.md`。

仓库不使用 `patchedDependencies`。曾用于 `@unocss/transformer-directives` 与 `@shikijs/vitepress-twoslash` 的两个补丁所修正的问题已由上游修复，升级后删除。重新引入补丁须在此处记录原因、上游状态与移除条件。

主题与门户的目录职责、扩展方式分别见 `apps/web/AGENTS.md` 与 `packages/slidev-theme-neoverse/AGENTS.md`。
