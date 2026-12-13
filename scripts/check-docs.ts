import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dir, '..')
const budgetsPath = path.join(root, 'config', 'quality-budgets.json')

interface BudgetConfig {
  docs: {
    readme: number
    agentsRoot: number
    agentsDir: number
    doc: number
  }
  exceptions: { path: string; reason: string; date: string; limit: number }[]
}

const fencePattern = /^\s*(```|~~~)/
const linkPattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g

function stripFences(content: string): string[] {
  const lines = content.split(/\r?\n/)
  const output: string[] = []
  let fenced = false

  for (const line of lines) {
    if (fencePattern.test(line)) fenced = !fenced
    output.push(fenced ? '' : line)
  }

  return output
}

async function exists(target: string): Promise<boolean> {
  try {
    await access(target)
    return true
  } catch {
    return false
  }
}

const ignoredDirectories = new Set([
  'node_modules',
  '.git',
  '.output',
  '.nuxt',
  '.slidev-build',
  'dist',
])

async function collectMarkdown(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const files: string[] = []

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (ignoredDirectories.has(entry.name)) continue
      files.push(...(await collectMarkdown(path.join(directory, entry.name))))
    } else if (entry.name.endsWith('.md')) {
      files.push(path.join(directory, entry.name))
    }
  }

  return files
}

function budgetFor(relativePath: string, config: BudgetConfig): number {
  const exception = config.exceptions.find((entry) => entry.path === relativePath)
  if (exception) return exception.limit
  if (relativePath === 'README.md') return config.docs.readme
  if (relativePath === 'AGENTS.md') return config.docs.agentsRoot
  if (path.basename(relativePath) === 'AGENTS.md') return config.docs.agentsDir
  return config.docs.doc
}

function extractRelativeLinks(content: string): string[] {
  const targets: string[] = []

  for (const line of stripFences(content)) {
    for (const match of line.matchAll(linkPattern)) {
      const target = match[1]
      if (!target) continue
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) continue
      targets.push(target)
    }
  }

  return targets
}

async function main() {
  const config = JSON.parse(await readFile(budgetsPath, 'utf8')) as BudgetConfig
  const files = await collectMarkdown(root)
  const problems: string[] = []
  const checked: string[] = []

  for (const exception of config.exceptions) {
    if (!exception.reason || !exception.date || !Number.isInteger(exception.limit)) {
      problems.push(`${exception.path}: exception 需要 reason、date 与 limit`)
    }
    if (!(await exists(path.join(root, exception.path)))) {
      problems.push(`${exception.path}: exception 指向的文件不存在`)
    }
  }

  for (const file of files.sort()) {
    const relativePath = path.relative(root, file).replaceAll('\\', '/')
    // Deck markdown is authored content, not repository documentation.
    if (relativePath.startsWith('slides/') && relativePath !== 'slides/AGENTS.md') continue

    const content = await readFile(file, 'utf8')
    const lines = content.split(/\r?\n/).length
    checked.push(relativePath)

    for (const target of extractRelativeLinks(content)) {
      const withoutFragment = target.split('#')[0]
      if (!withoutFragment) continue

      const resolved = path.resolve(path.dirname(file), decodeURI(withoutFragment))
      if (!resolved.startsWith(root)) {
        problems.push(`${relativePath}: 链接越出仓库 ${target}`)
        continue
      }
      if (!(await exists(resolved))) {
        problems.push(`${relativePath}: 链接目标不存在 ${target}`)
      }
    }

    const budget = budgetFor(relativePath, config)
    if (lines > budget) problems.push(`${relativePath}: ${lines} 行，超过预算 ${budget} 行`)
  }

  if (problems.length > 0) {
    for (const problem of problems) console.error(`✗ ${problem}`)
    throw new Error(`文档检查未通过：${problems.length} 项`)
  }

  console.log(`✓ ${checked.length} 份文档的链接与行数预算`)
}

await main()
