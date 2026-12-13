# apps/web

Nuxt 门户。负责站点首页、演示库检索与文稿详情页，输出纯静态站点。

## 目录

| 路径                                 | 职责                                       |
| ------------------------------------ | ------------------------------------------ |
| `app/pages/`                         | `index`、`slides/index`、`slides/[slug]`   |
| `app/components/`                    | 页头、页脚、封面、嵌入预览                 |
| `app/composables/`                   | 文稿目录读取、站点配色                     |
| `app/plugins/`                       | 玻璃材质渲染、焦点模态                     |
| `modules/live-slides.ts`             | 开发时为已发布文稿启动 Slidev 并代理热更新 |
| `app/utils/`                         | 文案表、日期与语言格式化                   |
| `app/types/slide.ts`                 | 清单条目类型                               |
| `app/generated/slides.ts`            | 生成物：清单模块，禁止手改                 |
| `app/assets/css/`                    | 门户样式，按页面拆分                       |
| `public/`                            | 图标与生成物（封面、导出、文稿站点、样式） |
| `scripts/sync-neoverse-ui-styles.ts` | 复制已发布的 Neoverse-UI 消费样式          |
| `nuxt.config.ts`                     | 预渲染路由、样式入口、站点 head            |

## 数据流

1. `scripts/generate-manifest.ts` 扫描 `slides/*/slides.md`，写入 `public/data/slides.json`、`app/generated/slides.ts`、`public/sitemap.xml` 与 `public/robots.txt`。
2. `app/composables/useSlides.ts` 过滤出 `status: published` 的条目，供页面使用。
3. `nuxt.config.ts` 从同一清单派生预渲染路由，清单变化后必须重新生成再构建。

不手工登记文稿，不在页面内解析 frontmatter，不在组件中重复计算页数或资源路径。

## 样式

- 设计系统样式来自 `public/vendor/neoverse-ui.css`，由 `bun run ui:sync` 从 `@neoverse-ui/tailwind` 复制。不手改该文件。
- 门户样式只写布局与排版，颜色、间距与材质取语义令牌，不新造色板。
- 面板与控件默认用玻璃材质：`UiSurface` / `UiControlSurface` 传 `surface="glass-subtle"` 或 `glass-elevated`，页头与页脚挂 `material-glass-subtle` 并取 `--neoverse-material-background`。玻璃需要背景有色彩变化，页面底图由 `main.css` 的 `body` 渐变提供。
- 类名以页面为单位前缀，跨页面复用下沉到 `main.css` 或组件。

## 边界

- 详情页以同源 iframe 嵌入文稿。开发环境由 Slidev 热更新服务响应，发布环境使用静态产物。不追加配色参数，不写入 iframe，不把站点深浅设置传给文稿。
- 「开始放映」用 `target="_blank"` 与 `rel="noopener noreferrer"` 打开独立地址，不替换详情页。
- 详情页内的封面与预览区共享封面元素，页面切换使用 View Transitions；系统开启减少动态效果时退化为交叉淡入，不另写一套过渡。
- 页面文案集中在 `app/utils/portal.ts`，不在模板中散落字面量。
- 主导航使用 `UiTabs` 的 `pill` 形态：位置由 CSS 过渡驱动，切换时不做宽度弹性动画。选中项保存在本地 ref，点击即更新，路由随后同步，避免控件在受控值回流时抖动。不另写导航组件，也不用选择器改写控件内部样式。
- 页脚在 `app.vue` 中全站渲染。备案号是站点身份信息，写在 `config/site.ts`，链接指向工信部备案查询。

## 扩展

- 新增静态页：在 `app/pages/` 建立页面，并在 `nuxt.config.ts` 的预渲染路由中登记。
- 新增筛选维度：先扩展 `app/types/slide.ts` 与清单生成脚本，再改页面，避免前端字段先于数据出现。
- 新增第三方样式或脚本：优先用包提供的入口，加进 `ui:sync` 或 `nuxt.config.ts`，不复制粘贴源文件。

## 验证

```bash
bun run check
bun run build
```

改动涉及 320px 窄屏、深浅配色或嵌入预览时，人工检查演示库筛选与详情页。
