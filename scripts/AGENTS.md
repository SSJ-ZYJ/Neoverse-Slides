# scripts

构建与校验脚本。全部通过 `package.json` 暴露入口，不直接在 CI 中调用未登记脚本。

## 脚本

| 脚本                    | 职责                                                     |
| ----------------------- | -------------------------------------------------------- |
| `generate-manifest.ts`  | 扫描 frontmatter，生成清单、站点地图与 `robots.txt`      |
| `build-slides.ts`       | 逐套构建已发布文稿；`--dev-public` 写入门户 public 目录  |
| `export-slides.ts`      | 导出封面、PDF、PPTX；带 slug 参数时只处理一套            |
| `verify-output.ts`      | 校验产物路径与 Neoverse-UI 样式 / 运行时契约             |
| `check-slide-notes.ts`  | 检查文稿入口是否含有讲者备注                             |
| `check-docs.ts`         | 校验文档相对链接与行数预算                               |
| `check-slide.ts`        | 校验单套文稿 frontmatter                                 |
| `new-slide.ts`          | 生成文稿骨架                                             |
| `dev.ts`                | 探测可用端口并启动 Nuxt 开发服务器                       |
| `dev-slide.ts`          | 启动单套文稿的 Slidev 开发服务器                         |
| `lib/slide-metadata.ts` | frontmatter 解析与校验，错误信息带 `slides/<slug>` 前缀  |
| `lib/slide-source.ts`   | 页数统计（`@slidev/parser`）与 Slidev 客户端路由回退清单 |

## 约定

- 一个脚本一个职责。新增检查写成独立的 `check-*.ts`，不并入现有脚本。
- 解析逻辑放 `lib/`，脚本只做流程编排；`generate-manifest.ts`、`build-slides.ts`、`export-slides.ts`、`check-slide.ts` 共用同一份解析实现。
- 文稿语义交给 Slidev：页数用 `@slidev/parser` 的 `parseSync().slides.length`，宽高比用同包的 `parseAspectRatio`。不按 `---` 文本扫描推断页数。
- 导出色彩由文稿 frontmatter 决定，`slidev export` 不传 `--dark`。公共等待参数集中在 `export-slides.ts` 的 `commonExportFlags`。
- 端口探测使用 `get-port-please`，不自行实现监听探测。
- 失败时抛出带上下文的错误并以非零码退出，不吞异常、不打印后继续。
- 路径一律用 `node:path` 拼接，不写字面量分隔符，保证 Windows 与 Linux 行为一致。
- 写入生成物前先确保目录存在；删除生成物使用 `rm` 的 `force` 选项，避免二次运行失败。
- 新增脚本时同步三处：本文件表格、根 `AGENTS.md` 的命令索引、`package.json` 的 `scripts`。

## 构建顺序

`build:portal` 先于 `build:slides`：门户静态渲染需要清单，文稿构建写入门户的 `.output/public`。`verify:output` 在两者之后运行。

导出不参与常规构建。`build:release` 先生成封面与文档导出，再由清单自动识别并挂到详情页。

## 验证

```bash
bun run check:docs
bun run build
```

修改构建或导出逻辑后，用单套文稿跑一次 `bun run export:slide <slug>` 确认 Chromium 路径与产物命名。
