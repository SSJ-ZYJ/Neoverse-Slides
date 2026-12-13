import { access, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dir, '..')
const slug = process.argv[2]?.trim()
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  throw new Error('Usage: bun run new:slide <kebab-case-slug>')
}
const dir = path.join(root, 'slides', slug)
try {
  await access(dir)
  throw new Error(`Slide already exists: ${slug}`)
} catch (error) {
  if (error instanceof Error && error.message.startsWith('Slide already exists')) throw error
}
await mkdir(path.join(dir, 'public'), { recursive: true })
const today = new Date().toISOString().slice(0, 10)
await writeFile(
  path.join(dir, 'slides.md'),
  `---
title: New Presentation
description: Describe this presentation.
date: '${today}'
tags: []
status: draft
theme: neoverse
colorSchema: auto
transition: slide-left | slide-right
aspectRatio: 16/9
canvasWidth: 980
fonts:
  provider: none
mdc: true
layout: cover
eyebrow: Technical sharing
---

# New Presentation

用一句话说明这次分享的主题。

---
layout: default
eyebrow: Background
---

# 需要解决什么问题

交代背景与约束，再展开你的方案。

- 问题与影响
- 实现方法
- 结果与结论

---
layout: end
---

# 谢谢，继续交流

留下一个结论，或一个值得讨论的问题。
`,
  'utf8',
)
console.log(`Created slides/${slug}/slides.md`)
