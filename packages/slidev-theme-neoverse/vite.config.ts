// Keep Slidev's reset below the design system rather than copying Ui* recipes.
export default {
  plugins: [
    {
      name: 'neoverse-slidev-dev-base',
      apply: 'serve' as const,
      // Slidev prefixes its dev entry and preload URLs before Vite's HTML
      // transform prefixes them again. Leave built HTML and root serves alone.
      transformIndexHtml: {
        order: 'pre' as const,
        handler(html: string, context: { server?: { config: { base: string } } }) {
          const base = context.server?.config.base
          if (!base || base === '/') return html
          return html.replaceAll(`src="${base}`, 'src="/').replaceAll(`href="${base}`, 'href="/')
        },
      },
    },
    {
      name: 'neoverse-slidev-reset-layer',
      enforce: 'pre' as const,
      transform(code: string, id: string) {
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
}
