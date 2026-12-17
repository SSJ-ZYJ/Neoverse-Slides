import type { UserConfig } from 'vite'

const serverRefPath = /^\/@server-(?:reactive|ref)\//
const slideInfoPath = /^\/__slidev\/slides\/\d+\.json$/

export default {
  plugins: [
    {
      name: 'neoverse-slidev-dev-base',
      apply: 'serve',
      enforce: 'pre',
      // A preload can reach the page URL before Slidev imports its absolute ID.
      // Keep one module per page so HMR invalidates both the body and frontmatter.
      resolveId: {
        order: 'pre',
        filter: { id: /^\/.+\.md__slidev_\d+\.(?:md|frontmatter)$/ },
        async handler(id, importer) {
          const suffix = id.lastIndexOf('__slidev_')
          const source = await this.resolve(id.slice(0, suffix), importer)
          if (source) return source.id + id.slice(suffix)
        },
      },
      // Both clients assume they own the origin. Keep requests inside the
      // current deck's proxy, including presenter reads and edits.
      transform(code, id) {
        if (serverRefPath.test(id)) {
          return code.replace(
            /fetch\(['"]\/@server-(?:reactive|ref)\/[^'"]+['"]/,
            'fetch(import.meta.url',
          )
        }
        if (id.includes('/@slidev/client/composables/useSlideInfo.ts')) {
          return code.replace('`/__slidev/slides/', 'import.meta.env.BASE_URL + `__slidev/slides/')
        }
      },
      configureServer(server) {
        const { base } = server.config
        if (base === '/') return
        // Slidev handles these APIs before Vite strips the base. Keep GETs
        // for server-ref modules intact so Vite can transform their imports.
        server.middlewares.use((req, _res, next) => {
          if (req.url?.startsWith(base)) {
            const path = req.url.slice(base.length - 1)
            if (slideInfoPath.test(path) || (req.method === 'POST' && serverRefPath.test(path))) {
              req.url = path
            }
          }
          next()
        })
      },
      // Slidev prefixes its dev entry and preload URLs before Vite's HTML
      // transform prefixes them again. Leave built HTML and root serves alone.
      transformIndexHtml: {
        order: 'pre',
        handler(html, context) {
          const base = context.server?.config.base
          if (!base || base === '/') return html
          return html.replaceAll(`src="${base}`, 'src="/').replaceAll(`href="${base}`, 'href="/')
        },
      },
    },
    {
      // Keep Slidev's reset below the design system rather than copying Ui* recipes.
      name: 'neoverse-slidev-reset-layer',
      enforce: 'pre',
      transform(code, id) {
        const file = id.split('?')[0]?.replaceAll('\\', '/')
        if (file?.endsWith('/@unocss/reset/tailwind.css')) {
          return {
            code: `@layer slidev-reset, theme, base, neoverse, components, utilities;\n@layer slidev-reset {\n${code}\n}`,
            map: null,
          }
        }
        if (file?.endsWith('/@neoverse-ui/tailwind/dist/index.css')) {
          return {
            code: `@layer slidev-reset, theme, base, neoverse, components, utilities;\n${code}`,
            map: null,
          }
        }
      },
    },
  ],
} satisfies UserConfig
