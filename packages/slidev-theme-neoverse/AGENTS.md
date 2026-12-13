# slidev-theme-neoverse

本地 Slidev 主题。供 `slides/*/slides.md` 通过 `theme: neoverse` 引用。

## 目录

| 路径                 | 职责                                             |
| -------------------- | ------------------------------------------------ |
| `layouts/`           | 9 个页面布局，由 frontmatter 的 `layout` 选择    |
| `components/`        | 页眉页脚、页码、进度与封面标记                   |
| `styles/tokens.css`  | 画布尺寸、字号阶梯、间距                         |
| `styles/base.css`    | Markdown 元素排版                                |
| `styles/layouts.css` | 布局几何                                         |
| `styles/index.ts`    | 样式入口，先加载 Neoverse-UI，再叠加本主题       |
| `setup/main.ts`      | 安装焦点模态；把 URL 的 `?theme=` 同步到深浅模式 |
| `vite.config.ts`     | 把 Slidev 的 UnoCSS reset 压到低优先级图层       |

## 图层与优先级

`@unocss/reset` 由 Slidev 引入且未分层，会压过库的 CSS layers。`vite.config.ts` 把它包进 `slidev-reset` 层，与 `@neoverse-ui/tailwind` 的图层顺序对齐。不要在主题里复制 `.ui-surface` 的边框、阴影或按钮样式来补偿优先级问题。

## 组件边界

- 步骤使用 `UiStepFlow`，卡片页由文稿布局组合 `UiCard` 与主题的 `neoverse-card-*` 类。主题只负责外层布局，不覆盖组件内部字号、内边距、材质。
- 全局 `li`、`p`、`strong`、`a`、`h3`、`table` 规则会污染库组件。Markdown 规则必须排除 `.neoverse-shared-content` 的后代，`scoped` 样式中的 `:deep()` 同样不能跨越该边界。
- 页码与进度从当前渲染页的 `$page` / `$nav.total` 读取，不硬编码总数。缩略图、presenter 与打印视图各自渲染，全局当前页不能替代。
- 浏览器标签使用站点品牌；演示画布不继承站点品牌。封面页脚的品牌文案由文稿的 `themeConfig.brand` 提供，未设置时不渲染。

## 画布预算

`canvasWidth: 980` 与 `aspectRatio: 16/9` 在运行时取整为 980 × 551.25。布局扣除左右 `56px`、上 `48px`、下 `80px` 后使用主区，正文自然增长必须止步于页脚上方。内容放不下时拆页或删减，不使用整页 `scale`、负 margin、缩小正文字号或 `overflow: hidden`。

具体分区尺寸、各布局的插槽用法与失败案例见 [docs/architecture/theme.md](../../docs/architecture/theme.md)。

## 扩展

- 新增布局：在 `layouts/` 建立组件，复用 `tokens.css` 的变量，并在 `docs/architecture/theme.md` 的布局表中登记用途与内容方式。
- 新增共享组件：优先使用 Neoverse-UI 已有能力；确实需要主题级组件时放进 `components/`，不放入单套文稿的目录。
- 升级 `@neoverse-ui/*`：同步根 `package.json` 的 `overrides`，运行 `bun run ui:sync` 后再构建文稿。

## 验证

```bash
bun run build:slides
bun run build
```

主题改动必须打开实际页面核对封面、正文、终页与深浅两种配色；构建成功不代表内容可见。
