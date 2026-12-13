<script setup lang="ts">
import { useNav } from '@slidev/client'
import { showOverview } from '@slidev/client/state/storage.ts'
import { computed } from 'vue'
import textA from '../assets/open-day-a.txt?raw'
import textB from '../assets/open-day-b.txt?raw'
import preview from '../assets/open-day.webp'

const props = defineProps<{ step: number }>()
const { isPrintMode } = useNav()
const stage = computed(() => (isPrintMode.value || showOverview.value ? 3 : props.step))

function inspect(id: 'A' | 'B' | 'blank', text: string) {
  const title = text.match(/失物招领地图/)?.[0]
  const booth = text.match(/\bA-17\b/)?.[0]
  const name = text.match(/litia/)?.[0]
  const phone = text.match(/16767676767/)?.[0]
  const fields = [
    { label: '作品名', value: title ?? '未找到', pass: !!title, required: true },
    { label: '展位号', value: booth ?? '未找到', pass: !!booth, required: true },
    { label: '姓名', value: name ?? '未检出', pass: !name, required: false },
    { label: '手机号', value: phone ?? '未检出', pass: !phone, required: false },
  ]
  return {
    id,
    href:
      id === 'blank'
        ? undefined
        : `${import.meta.env.BASE_URL}media/open-day-${id.toLowerCase()}.pdf`,
    fields,
    contactsAbsent: !name && !phone,
    all: fields.every((field) => field.pass),
  }
}

const samples = [inspect('A', textA), inspect('B', textB), inspect('blank', '')]
</script>

<template>
  <div
    class="export-evidence neoverse-shared-content"
    :class="{ pair: stage < 2, visual: stage === 0, spotlight: stage === 4 }"
  >
    <div class="proofs">
      <div
        v-for="sample in samples"
        :key="sample.id"
        class="sample"
        :data-source="sample.id"
        :class="{ pass: stage >= 3 ? sample.all : sample.contactsAbsent }"
      >
        <div class="heading">
          <a v-if="sample.href" :href="sample.href" target="_blank" rel="noopener" @click.stop>
            PDF {{ sample.id }}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 16 16 4M6 4h10v10" />
            </svg>
          </a>
          <span v-else>假设 · 空白页</span>
          <span v-if="stage >= 2" class="verdict">
            <svg v-if="stage === 4" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="sample.all ? 'M4 12l5 5L20 6' : 'M6 6l12 12M18 6 6 18'" />
            </svg>
            {{ (stage >= 3 ? sample.all : sample.contactsAbsent) ? '通过' : '未通过' }}
          </span>
        </div>

        <div v-if="sample.href" class="crop">
          <img :src="preview" :alt="`PDF ${sample.id} 页底：展位 A-17，联系信息处有黑框`" />
          <svg class="focus" viewBox="0 0 1261 150" aria-hidden="true">
            <path d="M615 12h-48v48m0 20v48h48m519 0h48V80m0-20V12h-48" />
          </svg>
        </div>
        <div v-else class="blank" aria-hidden="true" />

        <div class="extraction">
          <div
            v-for="field in sample.fields"
            :key="field.label"
            class="field"
            :class="{ checked: !field.required || stage >= 3, pass: field.pass }"
          >
            <span class="key">{{ field.label }}</span>
            <span class="value">{{ field.value }}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path :d="field.pass ? 'M4 12l5 5L20 6' : 'M6 6l12 12M18 6 6 18'" />
            </svg>
          </div>
        </div>
      </div>
      <svg class="comparison" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M6 17h36M6 31h36" />
        <path class="slash" d="M12 42 36 6" />
      </svg>
    </div>

    <div class="criterion" aria-live="polite">
      <template v-if="stage === 0"><span>看页底</span>两份 PDF 看起来有什么不同？</template>
      <template v-else-if="stage === 1"
        ><span>提取文字</span>哪份文件还能读出姓名和手机号？</template
      >
      <template v-else-if="stage === 2"><span>只查有无联系信息</span>空白页也能通过。</template>
      <template v-else-if="stage === 3"
        ><span>核对提取的文字</span>保留作品名和展位号，不能出现样例姓名和手机号。</template
      >
      <template v-else><span>最终判定</span>公开字段齐全，且未检出联系信息，才通过。</template>
    </div>
  </div>
</template>

<style scoped>
.export-evidence {
  --good: #78f5c6;
  --bad: #ff998e;
  --line: color-mix(in srgb, var(--copy) 25%, transparent);
  width: 100%;
  height: 352px;
  margin: 0;
  color: var(--ink);
  font: 18px/1.4 var(--body);
}
.proofs {
  position: relative;
  height: 288px;
}
.sample {
  position: absolute;
  top: 0;
  width: calc((100% - 64px) / 3);
}
.sample[data-source='A'] {
  left: 0;
}
.sample[data-source='B'] {
  left: 50%;
  transform: translateX(-50%);
}
.sample[data-source='blank'] {
  right: 0;
}
.pair .sample[data-source='A'] {
  left: calc(25% - 176px);
  width: 352px;
}
.pair .sample[data-source='B'] {
  left: 75%;
  width: 352px;
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 42px;
  font-size: 19px;
  font-weight: 600;
}
.heading a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink);
  font: 600 18px/1.4 var(--mono);
  text-decoration: none;
}
.heading a:hover,
.heading a:focus-visible {
  color: var(--chapter-tone);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.export-evidence svg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.heading svg {
  width: 17px;
  stroke-width: 2;
  color: var(--chapter-tone);
}
.sample,
.field {
  --signal: var(--bad);
}
.pass {
  --signal: var(--good);
}
.verdict {
  color: var(--signal);
}
.spotlight .verdict {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 9px;
  border: 1px solid color-mix(in srgb, var(--signal) 42%, transparent);
  border-radius: var(--neoverse-radius-pill);
  background: color-mix(in srgb, var(--signal) 12%, var(--sheet));
}
.verdict svg {
  width: 16px;
  color: inherit;
}
.spotlight .sample {
  isolation: isolate;
  height: 100%;
}
.spotlight .sample::before {
  position: absolute;
  z-index: -1;
  inset: -3px -10px -4px;
  border: 1px solid color-mix(in srgb, var(--signal) 40%, transparent);
  border-radius: var(--neoverse-radius-md);
  pointer-events: none;
  content: '';
}
.spotlight .sample.pass::before {
  border-color: var(--good);
  background: color-mix(in srgb, var(--good) 8%, transparent);
  box-shadow: 0 0 24px color-mix(in srgb, var(--good) 18%, transparent);
}
.spotlight .sample:not(.pass) {
  --veil: color-mix(in srgb, var(--sheet) 72%, transparent);
}
.spotlight .sample:not(.pass) :is(.crop, .blank)::after {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: '';
}
.spotlight .sample:not(.pass) .crop::after {
  border-radius: var(--neoverse-radius-md);
  background: var(--veil);
}
.spotlight .sample:not(.pass) .blank::after {
  background: linear-gradient(-135deg, transparent var(--paper-cut), var(--veil) var(--paper-cut));
}
.spotlight .sample:not(.pass) .field.pass {
  opacity: 0.68;
}
.crop,
.blank {
  position: relative;
  height: 76px;
}
.visual .crop {
  height: 246px;
}
.crop img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}
.focus {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  color: #006c65;
  stroke-width: 8;
}
.blank {
  --paper-cut: 18.4px;
  background:
    linear-gradient(45deg, #c8d8dd 50%, transparent 50%) top right / 26px 26px no-repeat,
    linear-gradient(-135deg, transparent var(--paper-cut), #faf9f4 var(--paper-cut));
}
.comparison {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 46px;
  color: var(--chapter-tone);
  stroke-width: 3;
  transform: translate(-50%, -50%);
}
.extraction {
  position: absolute;
  top: 128px;
  width: 100%;
}
.field {
  display: grid;
  grid-template-columns: 67px 1fr 22px;
  align-items: center;
  box-sizing: border-box;
  height: 40px;
}
.field + .field {
  border-top: 1px solid var(--line);
}
.key {
  color: var(--copy);
  font-size: 16px;
}
.value {
  font-family: var(--mono), var(--body);
}
.field.checked .value,
.field svg {
  color: var(--signal);
}
.field svg {
  width: 22px;
  stroke-width: 2.5;
}
.criterion {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  height: 64px;
  font-size: 20px;
}
.criterion span {
  color: var(--chapter-tone);
  font-weight: 600;
}
.criterion::before,
.criterion::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}
.visual .slash,
.field:not(.checked) svg,
.export-evidence:not(.pair) .comparison,
.visual .extraction,
.pair .sample[data-source='blank'] {
  opacity: 0;
  visibility: hidden;
}
.visual .extraction,
.pair .sample[data-source='blank'] {
  transform: translateY(8px);
}
@media (prefers-reduced-motion: no-preference) {
  .sample {
    transition:
      left 300ms ease,
      width 300ms ease;
  }
  .crop {
    transition: height 280ms ease;
  }
  .extraction,
  .sample[data-source='blank'] {
    transition:
      opacity 180ms 140ms,
      transform 180ms 140ms,
      visibility 0s 140ms;
  }
  .visual .extraction,
  .pair .sample[data-source='blank'] {
    transition:
      opacity 100ms,
      transform 100ms,
      visibility 0s 100ms;
  }
  .comparison,
  .slash,
  .field svg,
  .value,
  .verdict {
    transition:
      opacity 180ms,
      color 180ms;
  }
  .slidev-page-active .field-steps .spotlight .sample:not(.pass) :is(.crop, .blank)::after {
    animation: verdict-veil 420ms ease-out backwards;
  }
  .slidev-page-active .field-steps .spotlight .sample::before,
  .slidev-page-active .field-steps .spotlight .verdict svg {
    animation: verdict-in 260ms 100ms ease-out backwards;
  }
}
@keyframes verdict-veil {
  from {
    clip-path: inset(0 0 100% 0);
  }
  to {
    clip-path: inset(0);
  }
}
@keyframes verdict-in {
  from {
    opacity: 0;
  }
}
</style>
