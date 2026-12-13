import { spawn } from 'node:child_process'
import path from 'node:path'
import { createInterface } from 'node:readline'
import { stripVTControlCharacters } from 'node:util'
import { getPort } from 'get-port-please'
import { defineNuxtModule, useLogger } from 'nuxt/kit'
import { developmentConfig } from '../../../config/development'
import { slidesManifest } from '../app/generated/slides'

export default defineNuxtModule({
  meta: { name: 'live-slides' },
  async setup(_, nuxt) {
    if (!nuxt.options.dev) return

    const root = nuxt.options.rootDir
    const repo = path.resolve(root, '../..')
    const cli = path.join(repo, 'node_modules', '@slidev', 'cli', 'bin', 'slidev.mjs')
    nuxt.options.nitro.devProxy ??= {}
    nuxt.options.vite.server ??= {}
    nuxt.options.vite.server.proxy ??= {}
    let preferred: number = developmentConfig.slides.preferredPort
    for (const slide of slidesManifest) {
      if (slide.status !== 'published') continue
      const port = await getPort({
        host: 'localhost',
        port: preferred,
        portRange: [preferred, preferred + 100],
        random: false,
      })
      preferred = port + 1
      const base = slide.presentationPath
      const origin = `http://localhost:${port}`
      // Forward the entire slide namespace before Nuxt's Vite transforms
      // image ?import requests into URLs under the portal's own asset base.
      nuxt.options.vite.server.proxy[base] = { target: origin, changeOrigin: true }
      const entry = path.join(repo, 'slides', slide.slug, 'slides.md')
      const logger = useLogger(`slidev:${slide.slug}`)
      const server = spawn(process.execPath, [cli, entry, '--port', String(port), '--base', base], {
        cwd: repo,
        windowsHide: true,
        // Only Nuxt owns the terminal. Slidev's standalone CLI still gets a TTY.
        stdio: ['ignore', 'ignore', 'pipe'],
      })
      createInterface({ input: server.stderr }).on('line', (line: string) => {
        const message = stripVTControlCharacters(line).trimEnd()
        if (message) logger.warn(message)
      })
      const stop = () => {
        server.kill()
      }
      process.once('exit', stop)
      nuxt.hook('close', () => {
        process.off('exit', stop)
        stop()
      })
      server.once('error', (error) => logger.error(error))
      server.once('exit', (code) => {
        process.off('exit', stop)
        if (code && !server.killed) logger.error(`Exited with code ${code}`)
      })
      // Nitro owns the portal's WebSocket upgrade listener and strips the mount path.
      nuxt.options.nitro.devProxy[base] = {
        target: `${origin}${base}`,
        ws: true,
        changeOrigin: true,
      }
    }
  },
})
