<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ step: number }>()
const steps = [
  { label: 'Format', icon: 'M4 5h16M4 9h11M8 13h12M8 17h9' },
  { label: 'Compile', icon: 'M3 5h18v14H3zM6 9l3 3-3 3m6 0h6' },
  { label: 'Diff', icon: 'M4 8h8M8 4v8m4 4h8' },
  { label: '重跑', icon: 'M20 9a8 8 0 1 0-.5 7M20 4v5h-5' },
] as const
type LogPart = readonly [text: string, tone?: 'meta' | 'accent' | 'warning' | 'removed' | 'added']
const results: readonly { title: string; detail: string; output?: readonly LogPart[] }[] = [
  {
    title: '待运行 · expected.txt',
    detail: '公开版只应保留作品名和展位号，中间用一个制表符分隔。',
    output: [['失物招领地图\t'], ['A-17', 'accent']],
  },
  {
    title: 'Format',
    detail: '缩进对齐，输出没变。',
    output: [
      ['$ ', 'meta'],
      ['clang-format', 'accent'],
      [" --style='{BasedOnStyle: LLVM, "],
      ['IndentWidth: 4', 'accent'],
      ["}' -i catalog.c"],
    ],
  },
  {
    title: '编译 · stderr',
    detail: '有警告，仍编译成功（退出码 0）。',
    output: [
      ["catalog.c: In function 'main':\ncatalog.c:7:9: ", 'meta'],
      ['warning:', 'warning'],
      [' unused variable '],
      ["'debug'", 'warning'],
      [' [-Wunused-variable]\n    7 |     int debug = 0;\n      |         ', 'meta'],
      ['^~~~~', 'warning'],
    ],
  },
  {
    title: '比对 · Diff 节录',
    detail: '比对未通过（退出码 1）：实际输出多了一列。',
    output: [
      ['@@ -1 +1 @@\n', 'meta'],
      ['-失物招领地图\tA-17\n', 'removed'],
      ['+失物招领地图\tA-17', 'added'],
      ['\t仅供内部', 'warning'],
    ],
  },
  { title: '手动修正后重跑', detail: '编译无警告；diff 无输出，退出码 0。' },
]
const active = computed(() => Math.min(props.step, results.length - 1))
</script>

<template>
  <div class="catalog-diagnostics neoverse-shared-content">
    <ol
      class="check-track"
      aria-label="检查步骤"
      role="list"
      :data-active="active > 0"
      :style="{ '--tab-index': Math.max(0, active - 1) }"
    >
      <li
        v-for="(item, index) in steps"
        :key="item.label"
        :aria-current="active === index + 1 ? 'step' : undefined"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="item.icon" /></svg>
        {{ item.label }}
      </li>
    </ol>
    <div class="check-results" aria-live="polite">
      <div
        v-for="(result, index) in results"
        :key="result.title"
        class="check-result"
        :aria-hidden="index !== active"
      >
        <strong>{{ result.title }}</strong>
        <pre
          v-if="result.output"
        ><code><span v-for="([text, tone], part) in result.output" :key="part" :data-tone="tone">{{ text }}</span></code></pre>
        <div class="result-detail">{{ result.detail }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.catalog-diagnostics {
  display: grid;
  gap: 12px;
  color: var(--copy);
}
.check-track {
  --track-inset: 4px;
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0;
  padding: var(--track-inset);
  border: 1px solid var(--rule);
  border-radius: var(--neoverse-radius-md);
  background: var(--sheet);
  list-style: none;
}
.check-track::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset-block: var(--track-inset);
  inset-inline-start: var(--track-inset);
  box-sizing: border-box;
  width: calc((100% - 2 * var(--track-inset)) / 4);
  border: 1px solid color-mix(in srgb, var(--chapter-tone) 38%, var(--rule));
  border-radius: var(--neoverse-radius-sm);
  background: color-mix(in srgb, var(--chapter-tone) 12%, var(--sheet));
  opacity: 0;
  translate: calc(var(--tab-index) * 100%) 0;
}
.check-track[data-active='true']::before {
  opacity: 1;
}
.check-track li {
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 5px 0;
  font-size: 14px;
}
.check-track [aria-current='step'] {
  color: var(--chapter-tone);
}
.check-track svg {
  width: 18px;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
.check-results,
.check-result {
  display: grid;
}
.check-result {
  grid-area: 1 / 1;
  align-content: start;
  gap: 8px;
}
.check-result[aria-hidden='true'] {
  visibility: hidden;
  opacity: 0;
  translate: 0 5px;
}
.catalog-diagnostics strong {
  color: var(--ink);
}
.catalog-diagnostics pre {
  margin: 0;
  padding: 9px 10px;
  border: 1px solid var(--rule);
  border-radius: var(--neoverse-radius-md);
  background: var(--sheet);
  color: var(--ink);
  font: 14px/1.45 var(--mono);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
}
[data-tone='meta'] {
  color: var(--copy);
}
[data-tone='accent'],
[data-tone='warning'] {
  color: var(--chapter-tone);
}
[data-tone='warning'] {
  font-weight: 600;
}
[data-tone='removed'] {
  color: var(--danger);
}
[data-tone='added'] {
  color: var(--success);
}
.result-detail {
  font-size: 17px;
}
@media (prefers-reduced-motion: no-preference) {
  .check-track::before {
    transition:
      translate 300ms cubic-bezier(0.2, 0.75, 0.25, 1),
      opacity 160ms ease-out;
  }
  .check-track li {
    transition: color 180ms ease-out;
  }
  .check-result[aria-hidden='false'] {
    transition:
      opacity 180ms ease-out,
      translate 240ms ease-out;
  }
}
</style>
