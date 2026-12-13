<script setup lang="ts">
import { useNav } from '@slidev/client'
import { disableTransition, showOverview } from '@slidev/client/state/storage.ts'
import { computed, useId } from 'vue'

const props = defineProps<{ step: number }>()
const { isPlaying, isPresenter, isPrintMode } = useNav()
const id = useId()
const snapshot = computed(
  () => isPrintMode.value || showOverview.value || (!isPlaying.value && !isPresenter.value),
)
const stage = computed(() => (snapshot.value || props.step >= 2 ? 2 : props.step > 0 ? 1 : 0))
const prompts = [
  '先看 x，它存的是整数，还是地址？',
  '第三行改的是 x 还是 p？',
  'x 从 3 变成了 5，p 里还是 x 的地址。',
]
</script>

<template>
  <div
    class="pointer-trace"
    :class="{ moving: !snapshot && !disableTransition, linked: stage > 0, written: stage === 2 }"
  >
    <svg
      viewBox="0 0 420 210"
      role="img"
      :aria-label="`变量 x 的值是 ${stage === 2 ? 5 : 3}${stage ? '，指针 p 存着 x 的地址' : ''}`"
    >
      <defs>
        <linearGradient :id="`${id}-face`" x2="0.3" y2="1">
          <stop stop-color="#31485f" />
          <stop offset="1" stop-color="#0a192c" />
        </linearGradient>
        <linearGradient :id="`${id}-wire`" gradientUnits="userSpaceOnUse" x1="154" x2="261">
          <stop stop-color="var(--aqua)" />
          <stop offset="1" stop-color="var(--chapter-tone)" />
        </linearGradient>
        <g :id="`${id}-cell`" stroke="currentColor" stroke-linejoin="round">
          <!-- Two rows of contacts and the recessed lower edge of the package. -->
          <path d="M-43 55h86 M-43 169h86" stroke-width="12" stroke-dasharray="6 10" opacity=".6" />
          <path d="M-68 79v70l15 15H55l13-13V79Z" fill="#0c182a" stroke-opacity=".55" />
          <path
            d="M-68 70l14-14H54l14 14v72l-14 14H-54l-14-14Z"
            :fill="`url(#${id}-face)`"
            stroke-width="1.6"
          />
          <path
            d="M-60 73l9-9H51l9 9v66l-9 9H-51l-9-9Z"
            fill="currentColor"
            fill-opacity=".065"
            stroke-opacity=".32"
          />
          <path d="M-68 86V70l14-14h34 M68 126v16l-14 14H25" stroke-width="2.6" />
          <circle cx="-47" cy="78" r="2.5" fill="currentColor" />
        </g>
      </defs>

      <g class="source">
        <g transform="translate(86 0)">
          <text y="32">
            指针
            <tspan>p</tspan>
          </text>
          <use :href="`#${id}-cell`" />
          <text y="121" class="value">&amp;x</text>
        </g>
        <g class="connection">
          <text x="210" y="90">指向</text>
          <path d="M154 106H261" :stroke="`url(#${id}-wire)`" stroke-width="2.5" />
          <circle cx="154" cy="106" r="4.5" fill="#0b1a2c" stroke="currentColor" stroke-width="2" />
          <path d="M251 99l15 7-15 7 3-7Z" fill="var(--chapter-tone)" />
          <g class="pulse" fill="var(--chapter-tone)">
            <circle cx="159" cy="106" r="12" opacity=".24" />
            <circle cx="159" cy="106" r="5" />
          </g>
        </g>
      </g>

      <g class="target">
        <text y="32">
          变量
          <tspan>x</tspan>
        </text>
        <use :href="`#${id}-cell`" />
        <text y="121" class="value before">3</text>
        <text y="121" class="value after">5</text>
      </g>
      <path d="M18 203H402" stroke="var(--copy)" opacity=".32" />
      <path d="M18 199v8m384-8v8" stroke="var(--chapter-tone)" />
    </svg>
    <div class="prompt" aria-live="polite">
      <span :key="stage">{{ prompts[stage] }}</span>
    </div>
  </div>
</template>

<style scoped>
.pointer-trace {
  --aqua: #89f0e3;
  width: 100%;
  aspect-ratio: 420 / 270;
  display: grid;
  grid-template-rows: 210fr 60fr;
  color: var(--ink);
  font: 19px/1.4 var(--body);
}

svg {
  display: block;
  width: 100%;
  fill: none;
  text-anchor: middle;
}

text {
  fill: var(--ink);
  font: 18px var(--body);
}

tspan,
.value {
  fill: currentColor;
  font: 600 23px var(--mono);
}

.value {
  font-size: 46px;
  filter: drop-shadow(0 0 10px color-mix(in srgb, currentColor 36%, transparent));
}

.source {
  color: var(--aqua);
  opacity: 0;
}

.connection text {
  fill: var(--copy);
  font-size: 16px;
}

.target {
  color: var(--chapter-tone);
  transform: translateX(210px);
}

.linked .target {
  transform: translateX(334px);
}

.pulse,
.after,
.written .before {
  opacity: 0;
}

.linked .source,
.written .after {
  opacity: 1;
}

.prompt {
  display: grid;
  place-items: center;
}

@media screen and (prefers-reduced-motion: no-preference) {
  .moving .target {
    transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .moving .source,
  .moving .value {
    transition: opacity 150ms ease-out;
  }

  .moving:not(.linked) .target,
  .moving.linked .source {
    transition-delay: 130ms;
  }

  .moving.written .pulse {
    animation: pointer-write 340ms ease-in-out;
  }

  .moving.written .value {
    transition-delay: 280ms;
  }

  .moving .prompt span {
    animation: pointer-answer 180ms ease-out both;
  }

  .moving.written .prompt span {
    animation-delay: 320ms;
  }
}

@keyframes pointer-write {
  15%,
  85% {
    opacity: 1;
  }
  to {
    transform: translateX(104px);
  }
}

@keyframes pointer-answer {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}
</style>
