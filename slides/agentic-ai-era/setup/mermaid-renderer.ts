import type { MermaidRenderFn } from '@slidev/types'
import { renderAsync } from 'pele/lazy'

export default function setup(): MermaidRenderFn {
  return async (source, config) => {
    const { svg } = await renderAsync(source, {
      config,
      fontFamily: 'system-ui, "Microsoft YaHei", sans-serif',
      fontSize: 20,
      padding: 10,
    })
    return svg
  }
}
