# 主题与版式

`slidev-theme-neoverse` 提供 Neoverse 演示视觉。颜色、字体与组件材质来自 Neoverse-UI 语义令牌，画布几何与排版由主题维护。

## 基本设置

新建文稿默认包含封面、正文与结尾。画布 `980` 宽、16:9，运行时取整为 **980 × 551.25**。

```yaml
theme: neoverse
colorSchema: auto
transition: slide-left | slide-right
aspectRatio: 16/9
canvasWidth: 980
fonts:
  provider: none
mdc: true
themeConfig:
  brand: Neoverse
```

正文区扣除左右 `56px`、上 `48px`、下 `80px`，可用面积约 **868 × 423**。底部 `80px` 预留给页码，正文自然增长必须止步于该边界。内容放不下时拆页，不缩小字号硬塞。

`themeConfig.brand` 只用于封面页脚。主题不认识站点名称，未设置时页脚只显示标记。

## 布局

| 用途 | 布局         | 内容方式                                               |
| ---- | ------------ | ------------------------------------------------------ |
| 封面 | `cover`      | 默认内容、可选 `visual` 插槽，`eyebrow` 与 `meta` 属性 |
| 章节 | `section`    | 默认内容，`number` 与 `eyebrow` 属性                   |
| 正文 | `default`    | Markdown 标题、段落、列表与表格                        |
| 双栏 | `two-cols`   | 可选 `title` 插槽，正文放 `default` / `right`          |
| 步骤 | `steps`      | 标题与 frontmatter `steps` 数组，建议三到四步          |
| 观点 | `statement`  | 一到两行标题                                           |
| 引用 | `quote`      | 引文，`author` 属性注明来源                            |
| 对比 | `comparison` | `title` / `left` / `right` 插槽                        |
| 结束 | `end`        | 标题、短段落与链接                                     |

封面右栏由 `::visual::` 提供图片、视频或组件；未提供时不渲染该区域。布局只保留这九种，缺失的结构优先用 Markdown 与 `UiCard`、`UiStepFlow` 组合，不再新增相似布局。

### 卡片组合

卡片页由文稿自己的布局组合 `UiCard` 与主题的卡片类实现：

```vue
<div class="neoverse-shared-content neoverse-card-grid">
  <UiCard v-for="card in cards" :key="card.id">
    <h2 class="neoverse-card-title">{{ card.title }}</h2>
    <p class="neoverse-card-description">{{ card.description }}</p>
  </UiCard>
</div>
```

`neoverse-card-grid` 提供三列网格与间距，`neoverse-card-title` / `neoverse-card-description` 提供排版。组件材质与内部间距仍由 `UiCard` 维护。

### 双栏与标题插槽

```md
---
layout: two-cols
eyebrow: Design decision
---

::title::

# 背景与方案

::default::

### 背景

说明问题与约束。

::right::

### 方案

说明实现与取舍。
```

`steps` 消费 `UiStepFlow`，标题写在 Markdown 默认插槽，数据在当前页 frontmatter 中维护：

```md
---
layout: steps
steps:
  - id: draft
    title: 起草
    description: 先确定叙事与页面预算。
  - id: review
    title: 复核
    description: 逐页检查越界与遮挡。
---
```

`steps` 支持 `title`、`description` 及可选 `status` / `statusLabel`。序号写在标题里，不占用时间字段。共享组件区域不套用 Markdown 的列表缩进与段落间距，主题不覆盖组件字号或材质。

## 样式维护

`styles/tokens.css` 管理字号、间距与画布，`styles/base.css` 管理 Markdown 元素，`styles/layouts.css` 管理布局。强调色由共享语义 token 推导，深浅模式共用同一套样式。

页码与进度读取当前渲染页的上下文，保证演示、缩略图与打印视图各自显示正确页码。

切页使用 Slidev 原生 `slide-left | slide-right`：`550ms` 水平推入，前进从右、后退从左，跨页跳转按页码判断方向，移动过程保持不透明。系统开启减少动态效果时取消位移。

## 门户与演示的边界

门户详情页与「开始放映」使用同一放映地址。开发时同源代理将页面请求和热更新连接交给 Slidev，发布时由静态站点提供构建产物。门户不附加配色参数、不写入 iframe，也不把站点深浅设置传给演示。每份文稿独立声明画布、布局、字体、配色与切页效果。

公共主题文稿保留 `colorSchema: auto`，独立 Slidev 地址支持 `?theme=light` 或 `?theme=dark`；不指定时跟随 Slidev 偏好或系统设置。固定视觉编排的演讲可以自行指定配色。

PDF 与 PPTX 只在对应文件存在时显示，与其他动作共用工具栏。

## 编写约束

以下模式会造成内容不可见、重叠或越界：

- **页脚不预留空间**：正文自然增长会穿过页码。页眉、主区、页脚使用独立 grid 行，子项设置 `min-width: 0` / `min-height: 0`；正文不绝对定位到页脚区域。
- **复杂入场状态叠加整页转场**：通用入场类与整页转场同时生效时，标题可能缺失、列表越过页脚。普通内容始终可见，不把 `.v-enter` 等通用类用于整页内容。
- **类型选择器污染组件**：全局 `li`、`p`、`strong`、`a`、`h3`、`table` 规则会改变库组件排版。公开 `Ui*` 组件放在 `.neoverse-shared-content` 容器内，Markdown 规则排除其后代，`scoped` 中的 `:deep()` 也不能跨越该边界。
- **Slidev reset 覆盖库材质**：未分层的 UnoCSS reset 优先级高于库的 CSS layers。主题在 `vite.config.ts` 中将 reset 放入低优先级 `slidev-reset` 层；不复制 `.ui-surface` 边框、阴影或按钮样式来补偿。
- **紧行高导致文本相交**：大标题行高小于字体行框时，相邻行会相交。封面标题使用 `--neoverse-slide-display-leading`（`1.18`），并按实际中文、英文字体验证。
- **以构建成功代替可见性**：标题换行、长链接、组件固有高度与平台字体都会改变布局。`UiStepFlow` 在窄容器中纵向排列，不覆盖内部 CSS 强制横排。
- **只更新依赖不重建样式**：`@neoverse-ui/*` 升级后先运行 `bun run ui:sync`，再构建文稿；不手改 vendor CSS。
- **硬编码页码或总数**：从 `$page` / `$nav.total` 读取，全局当前页不能替代缩略图或 presenter 中的每页上下文。
- **误解组件内容 API**：`UiCard` 通过默认插槽接收内容，不把 `title` / `description` 属性渲染为正文。
- **假定 MDC 容器内一定有段落**：MDC 容器可能直接包含文本，样式应锚定实际容器。

## 单套文稿的独立样式

`slides/agentic-ai-era` 按「变化、推理、Agent、开发工具、软件质量、学习」六章组织，用两份外观相同的作品目录演示 PDF 打码的区别。现场操作和时间提示写在讲者备注中。

放映画布根据实际放映区在 16:10 与 16:9 之间连续适配；宽屏增加版心宽度，字号和图片比例不变。封面预览与默认导出保留 16:10。

- 整套文稿固定使用深色主题，放映、缩略图和导出保持一致。终端演示用 `scene: demo`，全幅视频用 `scene: movie`。`chapter` 指定章号，`plate: chapter` 按章选用全幅插画，章标题中用 `*…*` 标出的部分另起一行，以插画强调色显示。进入正文时插画平滑推近并淡出，正文底色只保留柔和的章色光晕。
- 开场页 `plate: opening` 只显示黑底白字的居中标题。第二页 `plate: title` 显示正式标题和活动信息，第三页 `plate: cover` 展开故事，均不显示页眉。开场与片尾视频用 `footer: false` 隐藏标志和页码。
- 正文左上显示章号、章名和 `eyebrow`，右上六段斜杠随章节逐段点亮。同章正文切页时，页眉分割线和章节指示条保持不动。章节大图页不显示页眉和指示条。标题与内容在页眉、页脚之间整体垂直居中。双栏页用 `::title::` 放通栏标题，`::default::` 和 `::aside::` 放两栏材料。
- 放映时可直接选中并复制文字和代码。「AI 的发展历程」并排呈现三个年份，用鼠标拖选文字，拖动轴线或空白处平移时间轴。触屏左右滑动也可平移。翻页键从当前位置继续推进，到达最末端后再翻页。概览和默认导出保留全部年份。
- `mermaid` 代码块由 [Pele](https://pele.run/) 渲染，节点、连线和文字跟随当前页的 Neoverse-UI 配色。
- 左下是 CA 标志，右下用本地 Noto Sans 显示「当前页/总页数」，仅变化的数字滚动。单页设置 `footnote: '措辞不等于事实核查.'` 后，注释显示在页码正上方，自带星号。注释只补充内容，不写操作提示。注释用 Noto Serif（中文用 Noto Serif SC），句号统一写 `.`，其他标点不变。正文对应位置写 `<sup class="field-note-ref">*</sup>`，图组则在 `PhotoPlate` 加 `noted`。切页时标题、图组、表格、代码块和交互卡片各自平滑过渡，页脚保持原位。启用减少动态效果后不做位移动画。
- 字体、两份虚构 PDF、讲稿配图和结尾原视频随文稿发布。点开图片可用 `UiImagePreview` 全屏预览，双击、滚轮或双指缩放后可拖动查看，底部工具栏可还原或关闭预览。修 Bug 对话使用 `UiCarousel` 手动翻阅。作品目录使用 `UiCard` 和 `UiButton` 对比文字提取结果，点击文件链接可自行复制核对。
- 尾声「反馈的机会」先展示插画。放映时按一次翻页，整屏压暗后盖上红章；再按一次进入下一页。回退一步可收起红章，打印保留原图。

## 交付前检查

```bash
bun run build:slides
bun run build
```

人工检查覆盖：封面、内容最多页、终页、长标题、深链刷新、前后切页、跨页跳转、缩略图、presenter、打印视图，以及门户 320px 窄屏。尊重减少动态效果设置，不为打印内容附加入场隐藏状态。
