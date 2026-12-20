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
          <svg class="focus" viewBox="0 0 1261 150" aria-hidden="true" data-slidev-check-ignore>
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
  --pair-width: min(40%, 380px);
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
  width: calc((100% - 80px) / 3);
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
  left: calc(25% - var(--pair-width) / 2);
  width: var(--pair-width);
}
.pair .sample[data-source='B'] {
  left: 75%;
  width: var(--pair-width);
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 42px;
  font: 700 20px/1.3 var(--display);
}
.heading a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink);
  text-decoration: none;
}
.heading a:is(:hover, :focus-visible) {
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
  width: 18px;
  stroke-width: 2;
  color: var(--chapter-tone);
}
.sample,
.field {
  --signal: var(--danger);
}
.pass {
  --signal: var(--success);
}
.verdict {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--signal);
  font-size: 18px;
}
.verdict svg {
  width: 22px;
  color: inherit;
  stroke-width: 2.5;
}
.crop,
.blank {
  position: relative;
  height: 76px;
  filter: drop-shadow(0 10px 17px #0005);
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
  border-radius: 4px;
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
  border-radius: 4px;
  background:
    linear-gradient(45deg, #c8d8dd 50%, transparent 50%) top right / 26px 26px no-repeat,
    linear-gradient(-135deg, transparent 18.4px, #faf9f4 18.4px);
}
.comparison {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 48px;
  color: var(--chapter-tone);
  stroke-width: 3.6;
  transform: translate(-50%, -50%);
}
.extraction {
  position: absolute;
  top: 128px;
  width: 100%;
}
.field {
  display: grid;
  grid-template-columns: 74px 1fr 22px;
  align-items: center;
  box-sizing: border-box;
  height: 40px;
}
.field:nth-child(3) {
  border-top: 1px solid var(--rule);
}
.key {
  color: var(--copy);
  font-size: 17px;
}
.value {
  font-family: var(--mono);
}
.field.checked .value,
.field svg {
  color: var(--signal);
}
.field svg {
  width: 21px;
  stroke-width: 2.4;
}
.spotlight .sample.pass .crop {
  border-radius: 4px;
  box-shadow:
    0 0 0 2px var(--signal),
    0 0 42px color-mix(in srgb, var(--signal) 34%, transparent);
}
.spotlight .sample.pass .verdict {
  font-size: 21px;
}
.spotlight .sample:not(.pass) :is(.crop, .blank) {
  opacity: 0.52;
}
.spotlight .sample:not(.pass) .field.pass {
  opacity: 0.74;
}
.criterion {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  height: 64px;
  font-size: 21px;
}
.criterion span {
  color: var(--chapter-tone);
  font-weight: 700;
}
.visual .slash,
.field:not(.checked) svg,
.export-evidence:not(.pair) .comparison,
.visual .extraction,
.pair .sample[data-source='blank'] {
  opacity: 0;
  visibility: hidden;
}
@media screen and (prefers-reduced-motion: no-preference) {
  .field-steps .sample {
    transition:
      left 420ms var(--settle),
      width 420ms var(--settle);
  }
  .field-steps .crop {
    transition:
      height 360ms var(--settle),
      opacity 320ms ease,
      box-shadow 400ms ease;
  }
  .field-steps .extraction,
  .field-steps .sample[data-source='blank'] {
    transition:
      opacity 250ms 160ms,
      translate 320ms var(--settle) 160ms,
      visibility 0s 160ms;
  }
  .field-steps .visual .extraction,
  .field-steps .pair .sample[data-source='blank'] {
    translate: 0 10px;
    transition:
      opacity 120ms,
      translate 120ms,
      visibility 0s 120ms;
  }
  .field-steps .comparison,
  .field-steps .slash,
  .field-steps .field svg,
  .field-steps .field,
  .field-steps .value,
  .field-steps .verdict,
  .field-steps .blank {
    transition:
      opacity 240ms,
      color 240ms;
  }
  .slidev-page-active .field-steps .spotlight .verdict svg {
    animation: verdict-in 400ms var(--settle) backwards;
  }
}
@keyframes verdict-in {
  from {
    opacity: 0;
    transform: scale(0.6);
  }
}
</style>
