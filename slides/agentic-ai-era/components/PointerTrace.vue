<script setup lang="ts">
import { useNav } from '@slidev/client'
import { disableTransition, showOverview } from '@slidev/client/state/storage.ts'
import { computed, useId } from 'vue'
import AiReply from './AiReply.vue'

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
    class="pointer-trace neoverse-shared-content"
    :class="{ moving: !snapshot && !disableTransition, linked: stage > 0, written: stage === 2 }"
  >
    <svg
      viewBox="0 0 420 224"
      role="img"
      :aria-label="`变量 x 的值是 ${stage === 2 ? 5 : 3}${stage ? '，指针 p 存着 x 的地址' : ''}`"
    >
      <defs>
        <linearGradient :id="`${id}-face`" x2="0.45" y2="1">
          <stop stop-color="#fff" stop-opacity=".2" />
          <stop offset=".55" stop-color="#fff" stop-opacity=".035" />
          <stop offset="1" stop-color="#fff" stop-opacity=".09" />
        </linearGradient>
        <linearGradient :id="`${id}-wire`" gradientUnits="userSpaceOnUse" x1="154" x2="261">
          <stop stop-color="var(--aqua)" />
          <stop offset="1" stop-color="var(--chapter-tone)" />
        </linearGradient>
        <g :id="`${id}-cell`" stroke="currentColor">
          <rect
            x="-68"
            y="77"
            width="136"
            height="112"
            rx="21"
            fill="currentColor"
            fill-opacity=".12"
            stroke-opacity=".45"
          />
          <rect x="-68" y="66" width="136" height="112" rx="21" fill="#0b1220" />
          <rect
            x="-68"
            y="66"
            width="136"
            height="112"
            rx="21"
            fill="currentColor"
            fill-opacity=".11"
            stroke-opacity=".5"
          />
          <rect x="-68" y="66" width="136" height="112" rx="21" :fill="`url(#${id}-face)`" />
          <path d="M-68 88q0-22 22-22h92q22 0 22 22" stroke="#fff" stroke-opacity=".55" />
        </g>
      </defs>

      <g class="source">
        <g transform="translate(86 0)">
          <text y="39">
            指针
            <tspan>p</tspan>
          </text>
          <use :href="`#${id}-cell`" />
          <text y="139" class="value">&amp;x</text>
        </g>
        <g class="connection">
          <text x="210" y="105">指向</text>
          <path d="M154 122H261" :stroke="`url(#${id}-wire)`" stroke-width="2.5" />
          <circle cx="154" cy="122" r="4.5" fill="#0b1220" stroke="currentColor" stroke-width="2" />
          <path d="M251 115l15 7-15 7 3-7Z" fill="var(--chapter-tone)" />
          <g class="pulse" fill="var(--chapter-tone)">
            <circle cx="159" cy="122" r="12" opacity=".24" />
            <circle cx="159" cy="122" r="5" />
          </g>
        </g>
      </g>

      <g class="target">
        <text y="39">
          变量
          <tspan>x</tspan>
        </text>
        <use :href="`#${id}-cell`" />
        <text y="139" class="value before">3</text>
        <text y="139" class="value after">5</text>
      </g>
    </svg>
    <div class="prompt" aria-live="polite">
      <AiReply :key="stage">{{ prompts[stage] }}</AiReply>
    </div>
  </div>
</template>

<style scoped>
.pointer-trace {
  --aqua: #89f0e3;
  width: 100%;
  display: grid;
  justify-items: center;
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
  font-size: 50px;
  filter: drop-shadow(0 0 10px color-mix(in srgb, currentColor 36%, transparent));
}

.source {
  color: var(--aqua);
  opacity: 0;
}

.connection text {
  fill: var(--copy);
  font-size: 18px;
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
  width: 100%;
}

.prompt .ai-reply {
  display: grid;
  align-items: center;
  min-height: 4em;
}

@media screen and (prefers-reduced-motion: no-preference) {
  .moving .target {
    transition: transform 400ms var(--settle);
  }

  .moving .source {
    transition: opacity 220ms ease;
  }

  .moving .value {
    transition:
      opacity 180ms ease,
      translate 300ms var(--settle);
  }

  .moving:not(.written) .after {
    translate: 0 10px;
  }

  .moving.written .before {
    translate: 0 -10px;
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
    animation: pointer-answer 300ms var(--settle) both;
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
