# 格式化与排版规范

Biome 负责 TypeScript、JavaScript、JSON、CSS 与 SVG，Prettier 负责 Vue 单文件组件与 Markdown（含 Slidev 文稿）。`.editorconfig` 统一编辑器基础设置，`.gitattributes` 统一换行。门户、主题与脚本共用同一套规则。

## 通用规则

| 项目                    | 规范                                                             |
| ----------------------- | ---------------------------------------------------------------- |
| 编码                    | UTF-8，不带 BOM                                                  |
| 换行                    | LF，文件末尾保留一个换行                                         |
| 缩进                    | 两个空格，不使用 Tab                                             |
| 行宽                    | 以 100 字符为自动换行目标，长字符串与链接允许超出                |
| JavaScript / TypeScript | 单引号，不加分号（`semicolons: asNeeded`），箭头函数参数保留括号 |
| 多行结构                | 使用尾随逗号（`trailingCommas: all`）                            |
| JSON / Vue 模板属性     | 双引号                                                           |
| Vue 单文件组件          | `script`、`template`、`style` 顶层标签及其内容不额外缩进         |
| CSS                     | 由 Biome 统一空格与缩进，不重排声明顺序                          |
| Markdown                | 保留段落原有换行，统一列表、表格与代码块                         |

格式化不负责命名、类型检查、CSS 属性排序或逻辑调整。导入顺序由 Biome 的 `organizeImports` 辅助动作在 `bun run format` 中应用。

## 工具分工

| 文件类型                                  | 格式化器 | 说明                               |
| ----------------------------------------- | -------- | ---------------------------------- |
| `.ts` / `.js` / `.json` / `.css` / `.svg` | Biome    | 规则见根目录 `biome.json`          |
| `.vue`                                    | Prettier | Biome 不支持 Vue SFC               |
| `slides/**/*.md`                          | Prettier | 使用 Slidev 插件的 `slidev` 解析器 |
| 其余 `.md`                                | Prettier | 普通 Markdown 解析器               |

`.prettierignore` 把 Biome 管理的文件类型排除在 Prettier 之外，两套工具互不重叠。`biome.json` 通过 `vcs.useIgnoreFile` 复用 `.gitignore`。

## Slidev 文稿

`slides/**/*.md` 使用 [Slidev 官方 Prettier 插件](https://github.com/slidevjs/prettier-plugin) 的 `slidev` 解析器。

文稿包含 MDC 指令、插槽与用于呈现的手动换行。插件会把正文交给普通 Markdown 格式化器，可能把列表后的 MDC 结束标记 `::` 缩进到列表内部，因此设置 `embeddedLanguageFormatting: "off"`：自动格式化只整理分页边界与讲者备注，保留正文与 YAML。正文按下列规则编写。

- 首部元数据从文件第一行的 `---` 开始。
- 页面元数据的起始 `---` 与第一条 YAML 之间不留空行，结束 `---` 与正文之间留一个空行。起始分隔符后的空行会让 Slidev 把 YAML 当成独立页面。
- YAML 使用两空格缩进。需要保持字符串类型的值使用单引号，例如 `date: '2026-10-08'`、`folio: '02'`。
- 无元数据的分页使用独占一行的 `---`，前后保留空行。
- MDC 开始与结束标记独占一行，缩进一致，不放进列表内部。
- 保留行末两个空格表示的显式换行。普通段落不按行宽折行。
- Slidev 将页面末尾的 HTML 注释解析为讲者备注，并可能编入公开产物；含讲者备注的文稿应保留在仓库外。
- 代码示例保留用于讲解的排版，需要格式化时单独处理。

带页面元数据的分页：

```text
# 第一页

第一页正文。

---
layout: default
folio: '02'
---

# 第二页

第二页正文。
```

## 命令

```bash
bun run format          # Biome + Prettier 写入
bun run format:check    # 只检查
bun run lint:biome      # 仅 Biome linter
bun run check:docs      # 文档链接与行数预算

bunx biome format --write apps/web/nuxt.config.ts
bunx prettier apps/web/app/app.vue --write
```

VS Code 的 `.vscode/extensions.json` 推荐 Biome、Prettier、Vue 与 Slidev 扩展。工作区默认格式化器是 Biome，`.vue` 与 Markdown 指向 Prettier，保存时格式化；Markdown 保存保留行末空格，避免删除显式换行。

## 排除范围

`.gitignore` 与 `.prettierignore` 排除依赖、构建产物、生成的清单与模块、导出文件、Slidev 预览、第三方样式、Bun 锁文件与本地环境文件。生成文件通过对应脚本更新，锁文件通过包管理器维护。

新增源码默认进入格式检查；新增生成目录时同步更新 `.gitignore` 与 `.prettierignore`，并在根 `AGENTS.md` 的生成物清单中登记。

只有确实需要固定排版的局部内容才使用 `biome-ignore` / `prettier-ignore`，并在附近说明原因。修改全局格式规则时同步更新本文档。

### CSS lint 例外

`biome.json` 的 `overrides` 对 `packages/slidev-theme-neoverse/styles/**/*.css` 与 `slides/*/style.css` 关闭 `noImportantStyles` 与 `noDescendingSpecificity`。这两处样式按文档结构与层叠顺序覆盖共享布局，选择器先后顺序本身承担语义，改写选择器或重排规则会改变渲染结果。关闭范围限定在样式文件，脚本与组件样式仍按默认规则检查。
