import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const webRoot = resolve(import.meta.dir, '..')
const source = Bun.resolveSync('@neoverse-ui/tailwind/index.css', webRoot)
const destination = resolve(webRoot, 'public', 'vendor', 'neoverse-ui.css')

await mkdir(dirname(destination), { recursive: true })
await copyFile(source, destination)

console.log(`Synced Neoverse UI styles: ${destination}`)
