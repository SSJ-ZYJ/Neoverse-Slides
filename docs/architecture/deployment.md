# 部署

站点为纯静态产物，可直接托管在任意支持目录索引的静态服务上。

## 产物

```text
apps/web/.output/public/
```

内含门户页面与逐套构建的 Slidev 文稿，以及 `sitemap.xml`、`robots.txt`。不需要服务端运行时或 SPA 重写规则：构建脚本把 Slidev 的客户端路由（`present/1/`、`present/overview/`、`present/presenter/1/` 等）落成真实目录入口，静态主机的目录索引即可支撑刷新与深链。

## 构建

常规发布：

```bash
bun install --frozen-lockfile
bun run build
```

该流程不需要 Chromium。详情页的「导出」入口可在兼容浏览器中导出 PDF、PPTX 或 PNG，不依赖预先生成的文件。`apps/web/public/generated/` 中已有的封面与导出文件会被清单自动识别并包含进产物。

需要重新生成封面、PDF 与 PPTX 时使用发布构建：

```bash
bunx playwright install --with-deps chromium   # 全新 Linux 环境首次执行
bun run build:release
```

Slide 导出依赖 Playwright Chromium。Windows 下 `bun install` 会安装对应浏览器。

导出需要 Chromium 在临时目录写入并回读 PDF。受限终端（进程沙箱、强管控的杀毒软件、无写权限的 `TEMP`）会以 `page.pdf: Protocol error (IO.read): Read failed` 失败；此时改用普通终端或在 CI 中执行导出，不影响 `bun run build`。

## 站点地址

站点地图与 `robots.txt` 的基准地址默认是 `https://slides.shenshijun.space`，由 `NEOVERSE_SLIDES_SITE_URL` 覆盖：

```bash
NEOVERSE_SLIDES_SITE_URL=https://preview.example.com bun run build
```

PowerShell：

```powershell
$env:NEOVERSE_SLIDES_SITE_URL = "https://preview.example.com"
bun run build
```

## Cloudflare Pages

| 设置项   | 值                                         |
| -------- | ------------------------------------------ |
| 框架预设 | None                                       |
| 构建命令 | `bun run build`                            |
| 输出目录 | `apps/web/.output/public`                  |
| Bun 版本 | 与 `package.json` 的 `packageManager` 一致 |

首次部署成功后绑定 `slides.shenshijun.space` 自定义域名。仅当构建环境具备 Chromium 系统依赖时才改用 `bun run build:release`。

## 其他静态托管

同一输出目录适用于 Netlify、Vercel 静态输出、GitHub Pages、Caddy、Nginx 或对象存储 + CDN。使用 Caddy 或 Nginx 时把 `apps/web/.output/public` 设为文档根目录，不把所有请求重写到 Nuxt 首页。
