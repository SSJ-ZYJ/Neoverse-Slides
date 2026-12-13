<script setup lang="ts">
import { UiButton, UiCard } from '@neoverse-ui/vue'
import { computed, ref } from 'vue'
import coveredText from '../assets/open-day-a.txt?raw'
import publicText from '../assets/open-day-b.txt?raw'
import preview from '../assets/open-day.webp'

const props = defineProps<{ document?: boolean; publicCopy?: boolean; compare?: boolean }>()
const selection = ref<'A' | 'B'>()
const edition = computed(() => selection.value ?? (props.publicCopy ? 'B' : 'A'))
const href = computed(
  () => `${import.meta.env.BASE_URL}media/open-day-${edition.value.toLowerCase()}.pdf`,
)
const text = computed(() => (edition.value === 'B' ? publicText : coveredText).trim())
</script>

<template>
  <div class="neoverse-shared-content" @click.stop>
    <a v-if="document" class="exhibit" :href="href" target="_blank" rel="noopener">
      <img :src="preview" alt="社团巡礼周作品展演目录：失物招领地图，A-17，联系信息处有黑框" />
      <span>打开 PDF {{ edition }} ↗</span>
    </a>
    <UiCard v-else>
      <div class="sample-head">
        <span>PDF {{ edition }}　/　提取的文字</span>
        <a :href="href" target="_blank" rel="noopener">打开 PDF {{ edition }} ↗</a>
      </div>
      <div class="sample-text" aria-live="polite">{{ text }}</div>
      <UiButton v-if="compare" @click="selection = edition === 'A' ? 'B' : 'A'">
        切换到 {{ edition === 'B' ? 'A · 仅遮盖' : 'B · 公开版' }}
      </UiButton>
    </UiCard>
  </div>
</template>

<style scoped>
a {
  color: var(--accent);
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
.exhibit {
  display: grid;
  justify-items: center;
  gap: 16px;
  font-size: 15px;
}
.exhibit img {
  max-width: min(100%, 326px);
  max-height: 328px;
  box-shadow: var(--neoverse-shadow-md);
}
.sample-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: var(--copy);
}
.sample-text {
  margin-block: 12px;
  padding: 16px 18px;
  white-space: pre-wrap;
  border-radius: var(--neoverse-radius-md);
  background: var(--sheet);
  color: var(--ink);
  font: 17px/1.7 var(--body);
}
</style>
