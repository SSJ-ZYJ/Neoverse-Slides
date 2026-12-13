<template>
  <div class="slidev-layout neoverse-steps">
    <p v-if="eyebrow" class="neoverse-eyebrow">{{ eyebrow }}</p>
    <slot />
    <div v-if="steps?.length" class="neoverse-shared-content">
      <UiStepFlow :items="steps" :aria-label="ariaLabel" />
    </div>
    <SlideChrome />
  </div>
</template>

<script setup lang="ts">
import { UiStepFlow, type StepFlowItem } from '@neoverse-ui/vue'

defineProps<{ eyebrow?: string; steps?: readonly StepFlowItem[]; ariaLabel?: string }>()
</script>
