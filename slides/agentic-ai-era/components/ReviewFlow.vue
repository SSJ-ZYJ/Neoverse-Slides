<script setup lang="ts">
const leads = {
  human: { label: '人工主导', icon: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM5 21a7 7 0 0 1 14 0' },
  automation: {
    label: '自动化主导',
    icon: 'M12 4v3M6 7h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3ZM8.5 12v2m7-2v2',
  },
}

defineProps<{
  groups: { lead: keyof typeof leads; steps: [string, string][] }[]
}>()
</script>

<template>
  <ol class="review-flow neoverse-shared-content">
    <template v-for="(group, i) in groups" :key="i">
      <li v-for="[name, task] in group.steps" :key="name" v-click="i || '+0'" :class="group.lead">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path :d="leads[group.lead].icon" />
        </svg>
        <strong>{{ name }}</strong>
        <span>{{ task }}</span>
        <span class="lead">{{ leads[group.lead].label }}</span>
      </li>
    </template>
  </ol>
</template>

<style scoped>
.review-flow {
  margin: 0;
  padding: 0;
  color: var(--copy);
  font: 17px/1.4 var(--body);
}
li {
  --signal: var(--success);
  position: relative;
  display: grid;
  grid-template-columns: 32px 224px 1fr auto;
  align-items: center;
  gap: 16px;
  min-height: 49px;
  margin: 0;
}
.automation {
  --signal: var(--neoverse-color-blue-300);
}
li + li::before {
  content: '↓';
  position: absolute;
  top: 0;
  translate: 0 -50%;
  width: 32px;
  text-align: center;
  font: 14px/1 var(--body);
}
svg {
  width: 32px;
  height: 32px;
  padding: 6px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--signal) 12%, transparent);
  fill: none;
  stroke: var(--signal);
  stroke-width: 1.8;
  stroke-linecap: round;
}
strong {
  color: var(--ink);
  font:
    500 17px/1.35 'Agentic Noto Sans',
    sans-serif;
}
.lead {
  color: var(--signal);
}
</style>
