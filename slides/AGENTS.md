# slides

每套文稿一个目录，目录名即 slug，同时决定详情路径 `/slides/<slug>/` 与放映路径 `/slides/<slug>/present/`。

## 目录

```text
slides/<slug>/
├── slides.md            文稿源码，frontmatter 是元数据唯一来源
├── style.css            可选，只作用于本套文稿
├── fonts.css            可选，字体声明
├── components/          可选，本套文稿专用组件
├── layouts/             可选，本套文稿专用布局
└── public/              可选，字体、图片等随文稿发布的静态资源
```

共用能力放进 `packages/slidev-theme-neoverse/`，不要复制到文稿目录。

## frontmatter

必填：`title`、`description`、`date`、`tags`、`status`、`theme`、`author`、`category`、`lang`。

- `status: published` 进入门户、站点地图与构建产物；`status: draft` 只在本地预览。
- `theme` 使用 `neoverse`，除非该文稿确实需要独立主题。
- `cover` 可写相对路径（限定在本目录内）、`apps/web/public` 下的站点根路径或 HTTPS 地址；省略时使用导出生成的首屏封面。
- `updated`、`series`、`repository`、`aspectRatio` 可选。画幅不是 16:9 时用 `aspectRatio` 声明，门户据此调整预览比例。

## 写作

- 正文以 Markdown 为主：标题、段落、列表、表格、代码块。MDC 指令用于分组与样式钩子，Vue 组件只用于复杂视觉，不把整页写成 HTML 布局。
- 布局选择与插槽用法见 [docs/architecture/theme.md](../docs/architecture/theme.md)。
- 排版规则、MDC 缩进与讲者备注写法见 [docs/architecture/formatting.md](../docs/architecture/formatting.md#slidev-文稿)。
- 固定画布装不下时拆页或删减，不缩小字号、不加负 margin、不用 `overflow: hidden` 掩盖越界。
- 仓库内文稿不保留讲者备注；长解释另存于仓库外，页面只保留一个主结论。

## 新增文稿

```bash
bun run new:slide my-talk
bun run check:slide my-talk
bun run dev:slide my-talk
```

`new:slide` 生成封面、正文与结尾三页骨架，默认 `status: draft`。改成 `published` 前补齐作者、分类与语言。

## 验证

```bash
bun run build:slides:dev
bun run build
```

构建后打开 `/slides/<slug>/present/` 逐页检查：封面、内容最多页、终页、深色模式、长标题与深链刷新。自动化不能替代这一步。
