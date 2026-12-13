import path from 'node:path'
import { getPort } from 'get-port-please'
import { developmentConfig } from '../config/development'

const root = path.resolve(import.meta.dir, '..')
const webRoot = path.join(root, 'apps', 'web')

function parsePort(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === '') return fallback

  const parsed = Number.parseInt(value, 10)

  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid NEOVERSE_SLIDES_PORT: ${value}`)
  }

  return parsed
}

const host = process.env.NEOVERSE_SLIDES_HOST ?? developmentConfig.portal.host
const preferredPort = parsePort(
  process.env.NEOVERSE_SLIDES_PORT,
  developmentConfig.portal.preferredPort,
)
const maxPort = Math.max(preferredPort, developmentConfig.portal.maxPort)

let port: number
try {
  port = await getPort({ host, port: preferredPort, portRange: [preferredPort, maxPort] })
} catch {
  throw new Error(`No available development port found in ${preferredPort}-${maxPort}`)
}

if (port === preferredPort) {
  console.log(`Neoverse Slides: http://${host}:${port}`)
} else {
  console.log(`Neoverse Slides: port ${preferredPort} is occupied; using http://${host}:${port}`)
}

const child = Bun.spawn(
  [process.execPath, 'x', 'nuxi', 'dev', '--host', host, '--port', String(port)],
  {
    cwd: webRoot,
    env: process.env,
    stdin: 'inherit',
    stdout: 'inherit',
    stderr: 'inherit',
  },
)

const exitCode = await child.exited
process.exit(exitCode)
