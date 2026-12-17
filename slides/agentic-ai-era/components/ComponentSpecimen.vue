<script setup lang="ts">
import { UiButton, UiCard } from '@neoverse-ui/vue'
import { computed, ref } from 'vue'
import coveredText from '../assets/open-day-a.txt?raw'
import publicText from '../assets/open-day-b.txt?raw'
import preview from '../assets/open-day.webp'

const props = defineProps<{
  document?: boolean
  publicCopy?: boolean
  compare?: boolean
  download?: boolean
}>()
const selection = ref<'A' | 'B'>()
const edition = computed(() => selection.value ?? (props.publicCopy ? 'B' : 'A'))
const href = computed(
  () => `${import.meta.env.BASE_URL}media/open-day-${edition.value.toLowerCase()}.pdf`,
)
const lines = computed(() =>
  (edition.value === 'B' ? publicText : coveredText).trim().split(/(?<=\n)/),
)
</script>

<template>
  <div class="specimen neoverse-shared-content" @click.stop>
    <a v-if="document" class="exhibit" :href="href" target="_blank" rel="noopener">
      <img :src="preview" alt="社团巡礼周作品展演目录：失物招领地图，A-17，联系信息处有黑框" />
      <span>打开 PDF {{ edition }} ↗</span>
    </a>
    <UiCard v-else>
      <div class="sample-head">
        <span>{{ download ? `样张 ${edition} · 提取文字` : '提取的文字' }}</span>
        <!-- Slidev suspends arrow-key navigation while the link has focus. -->
        <a
          v-if="download"
          :href="href"
          download="作品目录.pdf"
          @click="($event.currentTarget as HTMLAnchorElement).blur()"
          >导出公开版 ↓</a
        >
        <a v-else :href="href" target="_blank" rel="noopener">打开 PDF {{ edition }} ↗</a>
      </div>
      <div class="sample-text" aria-live="polite" aria-atomic="true">
        <div :key="edition" class="extract" :data-edition="edition">
          <div v-for="(line, index) in lines" :key="index">{{ line }}</div>
        </div>
      </div>
      <UiButton v-if="compare" @click="selection = edition === 'A' ? 'B' : 'A'">
        切换到 {{ edition === 'B' ? 'A · 仅遮盖' : 'B · 公开版' }}
      </UiButton>
    </UiCard>
  </div>
</template>

<style scoped>
.specimen a {
  color: var(--chapter-tone);
  font: 700 17px/1.4 var(--body);
  text-decoration: none;
}
.specimen a:is(:hover, :focus-visible) {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.exhibit {
  display: grid;
  justify-items: center;
  gap: 13px;
}
.exhibit img {
  display: block;
  width: min(100%, 292px);
  border-radius: 5px;
  box-shadow:
    0 0 0 1px #ffffff80,
    0 18px 44px #0007,
    0 0 64px color-mix(in srgb, var(--chapter-tone) 20%, transparent);
}
.sample-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 550 20px/1.4 var(--display);
  color: var(--ink);
}
.sample-text {
  margin-top: 16px;
  padding-block: 14px 4px;
  border-top: 1px solid var(--rule);
  color: var(--copy);
  font: 17px/1.5 var(--body);
  white-space: pre-wrap;
}
.sample-text:not(:last-child) {
  margin-bottom: 17px;
}
.extract > :nth-child(2) {
  margin-top: 6px;
  color: var(--ink);
  font: 700 23px/1.45 var(--display);
}
.extract > :nth-last-child(2) {
  margin-top: 14px;
}
.extract > :last-child {
  color: var(--chapter-tone);
  font: 700 20px/1.45 var(--mono);
}
.extract[data-edition='A'] > :last-child {
  color: var(--danger);
}
@media screen and (prefers-reduced-motion: no-preference) {
  .slidev-page-active .field-steps .exhibit img {
    animation: exhibit-rise 640ms var(--settle) backwards;
    transition: translate 280ms var(--settle);
  }
  .field-steps .exhibit:is(:hover, :focus-visible) img {
    translate: 0 -4px;
  }
  .slidev-page-active .field-steps .extract > :last-child {
    animation: exhibit-rise 320ms var(--settle) backwards;
  }
}
@keyframes exhibit-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
